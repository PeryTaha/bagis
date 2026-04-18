# 🌟 Stellar Ağı Entegrasyonu

## 📚 Stellar Nedir?

Stellar, hızlı ve düşük maliyetli ödemeler için tasarlanmış bir blockchain ağıdır.

### Temel Özellikler:
- ⚡ **Hızlı**: 3-5 saniyede işlem onayı
- 💰 **Ucuz**: İşlem başına ~$0.00001
- 🌍 **Global**: Sınır ötesi ödemeler
- 🔒 **Güvenli**: Kanıtlanmış blockchain teknolojisi

## 🏗️ Projede Nasıl Kullanıldı?

### 1. Stellar SDK Kurulumu

```bash
npm install @stellar/stellar-sdk
```

```typescript
// package.json
{
  "dependencies": {
    "@stellar/stellar-sdk": "^11.3.0"
  }
}
```

### 2. Horizon API Bağlantısı

Horizon, Stellar blockchain'e erişim sağlayan REST API'dir.

```typescript
// services/stellar.ts
import * as StellarSdk from '@stellar/stellar-sdk'

const HORIZON_URL = 'https://horizon-testnet.stellar.org'
const server = new StellarSdk.Horizon.Server(HORIZON_URL)
```

**Horizon API Endpoints:**
```
GET /accounts/{address}        → Hesap bilgisi
GET /accounts/{address}/payments → Ödeme geçmişi
POST /transactions             → İşlem gönder
GET /ledgers                   → Blockchain durumu
```

### 3. Freighter Wallet Entegrasyonu

Freighter, Stellar için MetaMask gibi bir cüzdan extension'ıdır.

```typescript
// Freighter API'ye erişim
declare global {
  interface Window {
    freighterApi?: {
      isConnected: () => Promise<boolean>
      getPublicKey: () => Promise<string>
      signTransaction: (xdr: string) => Promise<string>
      getNetwork: () => Promise<string>
      setAllowed: () => Promise<void>
    }
  }
}
```

**Freighter Fonksiyonları:**

#### a) Cüzdan Bağlama
```typescript
export async function connectWallet(): Promise<string> {
  // 1. Freighter yüklü mü kontrol et
  if (!window.freighterApi) {
    throw new Error('Freighter not installed')
  }

  // 2. İzin iste
  await window.freighterApi.setAllowed()
  
  // 3. Public key al
  const publicKey = await window.freighterApi.getPublicKey()
  // Örnek: GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
  
  // 4. Network kontrol et
  const network = await window.freighterApi.getNetwork()
  // 'TESTNET' veya 'PUBLIC'
  
  return publicKey
}
```

#### b) Bakiye Sorgulama
```typescript
export async function getWalletBalance(address: string): Promise<string> {
  // Horizon API'den hesap bilgisi al
  const response = await fetch(
    `https://horizon-testnet.stellar.org/accounts/${address}`
  )
  
  const account = await response.json()
  
  // XLM bakiyesini bul
  const xlmBalance = account.balances.find(
    (b: any) => b.asset_type === 'native'
  )
  
  return xlmBalance.balance // Örnek: "1234.5678900"
}
```

### 4. İşlem (Transaction) Oluşturma

Stellar'da her işlem bir Transaction Builder ile oluşturulur:

```typescript
// services/contract.ts
export async function donate(
  campaignId: number,
  donorAddress: string,
  amountInStroops: number
) {
  // 1. Horizon server'a bağlan
  const server = new StellarSdk.Horizon.Server(HORIZON_URL)
  
  // 2. Bağışçı hesabını yükle
  const account = await server.loadAccount(donorAddress)
  
  // 3. İşlem oluştur
  const transaction = new StellarSdk.TransactionBuilder(account, {
    fee: StellarSdk.BASE_FEE, // 100 stroops = 0.00001 XLM
    networkPassphrase: StellarSdk.Networks.TESTNET,
  })
    .addOperation(
      // XLM ödeme operasyonu
      StellarSdk.Operation.payment({
        destination: campaignOwnerAddress,
        asset: StellarSdk.Asset.native(), // XLM
        amount: '100.0000000', // 7 ondalık basamak
      })
    )
    .addMemo(
      // İşleme not ekle
      StellarSdk.Memo.text(`Campaign #${campaignId}`)
    )
    .setTimeout(180) // 3 dakika timeout
    .build()
  
  // 4. İşlemi XDR formatına çevir
  const xdr = transaction.toXDR()
  
  return xdr
}
```

### 5. İşlem İmzalama (Freighter ile)

```typescript
export async function signTransaction(xdr: string): Promise<string> {
  // Freighter'a işlemi gönder
  const signedXdr = await window.freighterApi!.signTransaction(xdr, {
    network: 'TESTNET',
    networkPassphrase: 'Test SDF Network ; September 2015',
  })
  
  // İmzalı XDR döner
  return signedXdr
}
```

**Kullanıcı Görünümü:**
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
│  Memo:     Campaign #1      │
│                             │
│  [İptal]  [Onayla] ✅       │
└─────────────────────────────┘
```

### 6. İşlemi Blockchain'e Gönderme

```typescript
// İmzalı XDR'ı Transaction'a çevir
const signedTx = StellarSdk.TransactionBuilder.fromXDR(
  signedXdr,
  StellarSdk.Networks.TESTNET
)

// Horizon'a gönder
const result = await server.submitTransaction(signedTx)

console.log('Transaction Hash:', result.hash)
// Örnek: 3389e9f0f1a65f19736cacf544c2e825313e8447f569233bb8db39aa607c8889
```

### 7. İşlem Onayını Bekleme

```typescript
if (result.status === 'PENDING') {
  // İşlem henüz onaylanmadı, bekle
  let attempts = 0
  
  while (attempts < 30) {
    const txResponse = await server.getTransaction(result.hash)
    
    if (txResponse.status === 'SUCCESS') {
      console.log('✅ İşlem onaylandı!')
      break
    }
    
    await new Promise(resolve => setTimeout(resolve, 1000))
    attempts++
  }
}
```

## 🔄 Tam İşlem Akışı

```
1. Kullanıcı "Bağış Yap" tıklar
   ↓
2. Frontend: Transaction oluştur
   const tx = new TransactionBuilder(...)
   ↓
3. Frontend: XDR formatına çevir
   const xdr = tx.toXDR()
   ↓
4. Freighter: İşlemi imzala
   const signedXdr = await freighterApi.signTransaction(xdr)
   ↓
5. Frontend: İmzalı işlemi gönder
   const result = await server.submitTransaction(signedTx)
   ↓
6. Stellar Network: İşlemi doğrula
   - Bakiye kontrolü
   - İmza kontrolü
   - Fee kontrolü
   ↓
7. Stellar Network: Blockchain'e ekle
   - Ledger'a yaz
   - Consensus ile onayla
   ↓
8. Frontend: Onay al
   result.status === 'SUCCESS' ✅
   ↓
9. Smart Contract: Durumu güncelle
   campaign.raised_amount += amount
```

## 🌐 Testnet vs Mainnet

### Testnet (Şu An Kullanılan)
```typescript
const HORIZON_URL = 'https://horizon-testnet.stellar.org'
const NETWORK_PASSPHRASE = 'Test SDF Network ; September 2015'
```

**Özellikler:**
- Test XLM kullanılır (gerçek değeri yok)
- Friendbot'tan ücretsiz XLM alınır
- Geliştirme ve test için
- Herkese açık

### Mainnet (Production)
```typescript
const HORIZON_URL = 'https://horizon.stellar.org'
const NETWORK_PASSPHRASE = 'Public Global Stellar Network ; September 2015'
```

**Özellikler:**
- Gerçek XLM kullanılır
- Borsalardan XLM satın alınır
- Production uygulamalar için
- Gerçek para transferi

## 🔐 Güvenlik

### 1. Private Key Yönetimi
```typescript
// ❌ YANLIŞ: Private key'i kodda tutma
const secretKey = 'SXXXXXXXXXXXXX'

// ✅ DOĞRU: Freighter cüzdan kullan
const publicKey = await freighterApi.getPublicKey()
```

### 2. Network Doğrulama
```typescript
const network = await freighterApi.getNetwork()
if (network !== 'TESTNET') {
  throw new Error('Lütfen Testnet kullanın')
}
```

### 3. Miktar Validasyonu
```typescript
if (amount <= 0) {
  throw new Error('Geçersiz miktar')
}

if (amount > balance) {
  throw new Error('Yetersiz bakiye')
}
```

## 📊 Stellar Hesap Yapısı

```json
{
  "id": "GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  "account_id": "GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  "sequence": "123456789",
  "balances": [
    {
      "balance": "1234.5678900",
      "asset_type": "native" // XLM
    },
    {
      "balance": "500.0000000",
      "asset_type": "credit_alphanum4",
      "asset_code": "USDC",
      "asset_issuer": "GXXXXXXX..."
    }
  ],
  "signers": [...],
  "thresholds": {...}
}
```

## 💡 Önemli Kavramlar

### 1. Stroops
```
1 XLM = 10,000,000 stroops
1 stroop = 0.0000001 XLM

Örnek:
100 XLM = 1,000,000,000 stroops
```

### 2. Base Fee
```
Minimum işlem ücreti: 100 stroops = 0.00001 XLM
```

### 3. Minimum Balance
```
Her hesap minimum 1 XLM tutmalı
```

### 4. Sequence Number
```
Her işlemde artan benzersiz numara
Replay attack'leri önler
```

## 🛠️ Kullanılan Stellar SDK Fonksiyonları

```typescript
// Server
new StellarSdk.Horizon.Server(url)
server.loadAccount(address)
server.submitTransaction(tx)
server.getTransaction(hash)

// Transaction Builder
new StellarSdk.TransactionBuilder(account, options)
.addOperation(operation)
.addMemo(memo)
.setTimeout(seconds)
.build()

// Operations
StellarSdk.Operation.payment({...})
StellarSdk.Operation.createAccount({...})
StellarSdk.Operation.changeTrust({...})

// Assets
StellarSdk.Asset.native() // XLM
StellarSdk.Asset.custom(code, issuer)

// Networks
StellarSdk.Networks.TESTNET
StellarSdk.Networks.PUBLIC
```

## 🎯 Özet

StellarCare'de Stellar entegrasyonu 3 ana bileşenden oluşuyor:

1. **Stellar SDK**: Blockchain ile iletişim
2. **Horizon API**: Hesap ve işlem sorguları
3. **Freighter Wallet**: Kullanıcı kimlik doğrulama ve işlem imzalama

Tüm ödemeler blockchain üzerinden, merkezi olmayan şekilde gerçekleşiyor! 🚀
