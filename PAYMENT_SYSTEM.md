# 💰 StellarCare Ödeme Sistemi

## 🎯 Sistem Nasıl Çalışıyor?

### Genel Akış

```
┌─────────────────┐
│  Kampanya Sahibi │
│  (Hasta/Aile)   │
└────────┬────────┘
         │
         │ 1. Kampanya Oluştur
         ↓
┌─────────────────────────┐
│   Smart Contract        │
│   (Blockchain)          │
│   - Kampanya bilgileri  │
│   - Hedef tutar         │
│   - Cüzdan adresi       │
└────────┬────────────────┘
         │
         │ 2. Kampanya Yayınla
         ↓
┌─────────────────────────┐
│   Frontend (Web)        │
│   - Kampanya listesi    │
│   - Detay sayfası       │
└────────┬────────────────┘
         │
         │ 3. Bağış Yap
         ↓
┌─────────────────────────┐
│   Bağışçı               │
│   (Freighter Cüzdan)    │
└────────┬────────────────┘
         │
         │ 4. XLM Transfer
         ↓
┌─────────────────────────┐
│   Stellar Network       │
│   (Blockchain)          │
└────────┬────────────────┘
         │
         │ 5. Para Gönder
         ↓
┌─────────────────────────┐
│   Kampanya Sahibi       │
│   Cüzdanı               │
│   ✅ XLM Alındı         │
└─────────────────────────┘
```

## 💸 Bağış Akışı (Detaylı)

### Adım 1: Kullanıcı Bağış Yapmak İster

```typescript
// Kullanıcı "Bağış Yap" butonuna tıklar
<button onClick={() => setShowDonateModal(true)}>
  Bağış Yap
</button>
```

### Adım 2: Miktar Seçimi

```typescript
// DonateModal.tsx
const [amount, setAmount] = useState('')

// Kullanıcı miktar girer: 100 XLM
```

### Adım 3: Freighter Cüzdan Kontrolü

```typescript
// services/stellar.ts
const walletAddress = await getWalletAddress()

if (!walletAddress) {
  throw new Error('Lütfen cüzdanınızı bağlayın')
}
```

### Adım 4: İşlem Oluşturma

```typescript
// services/contract.ts
export async function donate(
  campaignId: number,
  donorAddress: string,
  amountInStroops: number
) {
  // 1. Kampanya sahibinin adresini al
  const campaign = await getCampaign(campaignId)
  const campaignOwner = campaign.owner
  
  // 2. XLM transfer işlemi oluştur
  const transaction = new StellarSdk.TransactionBuilder(account, {
    fee: StellarSdk.BASE_FEE,
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(
      StellarSdk.Operation.payment({
        destination: campaignOwner,  // ← Kampanya sahibine gönder
        asset: StellarSdk.Asset.native(), // XLM
        amount: xlmAmount,
      })
    )
    .addMemo(StellarSdk.Memo.text(`StellarCare Campaign #${campaignId}`))
    .build()
}
```

### Adım 5: Freighter ile İmzalama

```typescript
// services/stellar.ts
const signedXdr = await window.freighterApi.signTransaction(
  transaction.toXDR()
)
```

**Freighter Popup:**
```
┌─────────────────────────────┐
│  Freighter Wallet           │
├─────────────────────────────┤
│  İşlemi Onayla              │
│                             │
│  Gönderen: GXXX...XXX       │
│  Alıcı:    GYYY...YYY       │
│  Miktar:   100 XLM          │
│  Ücret:    0.00001 XLM      │
│                             │
│  [İptal]  [Onayla]          │
└─────────────────────────────┘
```

### Adım 6: Blockchain'e Gönderme

```typescript
// İmzalı işlemi Stellar ağına gönder
const result = await server.sendTransaction(signedTx)

// Onay bekle (3-5 saniye)
if (result.status === 'SUCCESS') {
  console.log('✅ Bağış başarılı!')
}
```

### Adım 7: Smart Contract Güncelleme

```rust
// contract/src/lib.rs
pub fn donate(
    env: Env,
    campaign_id: u64,
    donor: Address,
    amount: i128,
) {
    // Kampanyayı al
    let mut campaign = get_campaign(campaign_id);
    
    // Toplanan tutarı güncelle
    campaign.raised_amount += amount;
    
    // Hedef tutara ulaşıldı mı?
    if campaign.raised_amount >= campaign.target_amount {
        campaign.status = CampaignStatus::Completed;
    }
    
    // Kaydet
    save_campaign(campaign);
}
```

## 🔐 Güvenlik

### 1. Cüzdan Kontrolü
```typescript
// Her işlemde cüzdan kontrolü
donor.require_auth()
```

### 2. Miktar Validasyonu
```typescript
if (amount <= 0) {
  throw new Error('Geçersiz miktar')
}
```

### 3. Kampanya Sahibi Doğrulama
```typescript
// Smart contract'ta
campaign.owner.require_auth()
```

### 4. Blockchain Güvenliği
- Tüm işlemler Stellar blockchain'de
- Değiştirilemez kayıtlar
- Şeffaf işlem geçmişi

## 💡 Para Akışı Örnekleri

### Örnek 1: Basit Bağış

```
Bağışçı: Alice (GABC...123)
Kampanya Sahibi: Bob (GDEF...456)
Miktar: 50 XLM

Akış:
1. Alice "50 XLM Bağışla" tıklar
2. Freighter açılır, Alice onaylar
3. 50 XLM Alice'in cüzdanından çıkar
4. 50 XLM Bob'un cüzdanına girer
5. Smart contract: raised_amount += 50
6. Frontend güncellenir
```

### Örnek 2: Hedef Tutara Ulaşma

```
Kampanya: Ahmet'in Ameliyatı
Hedef: 1000 XLM
Mevcut: 950 XLM

Bağış: 100 XLM

Akış:
1. Bağış yapılır: 100 XLM
2. Yeni toplam: 950 + 100 = 1050 XLM
3. Hedef aşıldı! (1050 >= 1000)
4. Smart contract: status = Completed
5. Kampanya "Tamamlandı" olarak işaretlenir
```

## 🔄 İşlem Ücretleri

### Stellar Network Ücretleri

```
İşlem Ücreti: 0.00001 XLM (sabit)
Minimum Bakiye: 1 XLM (hesap için)

Örnek:
- 100 XLM bağış
- Ücret: 0.00001 XLM
- Toplam: 100.00001 XLM
- Kampanya sahibi alır: 100 XLM
```

### Platform Komisyonu

```
StellarCare Komisyonu: %0 ❌

Tüm bağışlar %100 kampanya sahibine gider!
```

## 📊 Bağış Takibi

### Blockchain Explorer

Her işlem Stellar Explorer'da görülebilir:

```
https://stellar.expert/explorer/testnet/tx/HASH
```

### Smart Contract Events

```rust
// Her bağışta event yayınlanır
env.events().publish(
    (symbol_short!("donated"), campaign_id),
    (donor, amount)
);
```

### Frontend Güncelleme

```typescript
// Bağış sonrası kampanya yeniden yüklenir
const updatedCampaign = await getCampaign(campaignId)
setCampaign(updatedCampaign)
```

## 🎯 Gerçek Dünya Kullanımı

### Testnet (Şu An)
- Test XLM kullanılır
- Gerçek değeri yok
- Öğrenme ve test için

### Mainnet (Production)
- Gerçek XLM kullanılır
- Gerçek para transferi
- Güvenlik denetimi gerekli
- Yasal uyumluluk şart

## 🚀 Gelecek Özellikler

### 1. Otomatik Para Çekme
```rust
// Hedef tutara ulaşınca otomatik transfer
if campaign.raised_amount >= campaign.target_amount {
    transfer_to_owner(campaign.owner, campaign.raised_amount);
}
```

### 2. Geri Ödeme
```rust
// Kampanya iptal edilirse bağışları iade et
pub fn refund_campaign(campaign_id: u64) {
    // Tüm bağışçılara para iadesi
}
```

### 3. Kısmi Çekim
```rust
// Kampanya devam ederken kısmi çekim
pub fn withdraw_partial(campaign_id: u64, amount: i128) {
    // Belirli miktar çek
}
```

### 4. Multi-Token Desteği
```typescript
// XLM dışında USDC, EURC vb.
donate(campaignId, amount, 'USDC')
```

## 📱 Mobil Ödeme

### Freighter Mobile
```
1. Mobil cihazda Freighter uygulaması
2. QR kod ile bağış
3. Tek dokunuşla onay
```

## ❓ Sık Sorulan Sorular

**S: Para nereye gidiyor?**
A: Doğrudan kampanya sahibinin Stellar cüzdanına.

**S: StellarCare para tutuyor mu?**
A: Hayır! Tüm transferler peer-to-peer.

**S: Bağışımı geri alabilir miyim?**
A: Blockchain işlemleri geri alınamaz. Ancak kampanya sahibi iade edebilir.

**S: Ücretler ne kadar?**
A: Sadece Stellar network ücreti: 0.00001 XLM

**S: Güvenli mi?**
A: Evet! Stellar blockchain güvenliği + Freighter cüzdan koruması.

---

**Özet:** StellarCare, merkezi olmayan bir ödeme sistemi kullanır. Tüm bağışlar blockchain üzerinden doğrudan kampanya sahibine gider. Şeffaf, güvenli ve düşük maliyetli! 🚀
