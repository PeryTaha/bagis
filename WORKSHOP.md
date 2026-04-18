# StellarCare Workshop Guide

Bu doküman, StellarCare projesini workshop veya hackathon'da sunmak için hazırlanmıştır.

## 🎯 Proje Özeti

**StellarCare**, Stellar blockchain üzerinde çalışan merkezi olmayan bir tıbbi bağış platformudur. Hastalar için kampanya oluşturulabilir ve dünya çapından bağışlar toplanabilir.

### Temel Özellikler

- ✅ Blockchain tabanlı şeffaf bağış sistemi
- ✅ Freighter wallet entegrasyonu
- ✅ Gerçek zamanlı kampanya takibi
- ✅ Soroban smart contract ile güvenli işlemler
- ✅ Modern ve kullanıcı dostu arayüz

## 🏗️ Mimari

```
┌─────────────────────────────────────┐
│   Frontend (Next.js + TypeScript)   │
│   - Campaign listesi                │
│   - Bağış yapma arayüzü             │
│   - Wallet bağlantısı               │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Freighter Wallet               │
│      - Kimlik doğrulama             │
│      - İşlem imzalama               │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Stellar Testnet                │
│      - XLM transferleri             │
│      - Smart contract çalıştırma    │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   Soroban Smart Contract (Rust)     │
│   - Kampanya yönetimi               │
│   - Bağış işlemleri                 │
│   - Veri saklama                    │
└─────────────────────────────────────┘
```

## 💡 Neden Stellar?

1. **Hızlı**: 3-5 saniyede işlem onayı
2. **Ucuz**: Çok düşük işlem ücretleri
3. **Global**: Sınır ötesi ödemeler
4. **Güvenli**: Kanıtlanmış blockchain teknolojisi
5. **Kolay**: Geliştirici dostu SDK'lar

## 🎨 Demo Senaryosu

### 1. Giriş (2 dakika)
- Projeyi tanıt
- Problemi açıkla: Geleneksel bağış platformlarının sorunları
- Çözümü göster: Blockchain tabanlı şeffaf sistem

### 2. Teknik Mimari (3 dakika)
- Smart contract yapısını açıkla
- Frontend teknolojilerini göster
- Stellar entegrasyonunu anlat

### 3. Canlı Demo (5 dakika)

#### Adım 1: Ana Sayfa
```
- Kampanya listesini göster
- İstatistikleri vurgula
- UI/UX özelliklerini göster
```

#### Adım 2: Kampanya Detayı
```
- Bir kampanyaya tıkla
- Hasta hikayesini göster
- İlerleme çubuğunu vurgula
```

#### Adım 3: Wallet Bağlantısı
```
- "Connect Wallet" butonuna tıkla
- Freighter popup'ını göster
- Bağlantıyı onayla
- Bakiyeyi göster
```

#### Adım 4: Bağış Yapma
```
- "Donate Now" butonuna tıkla
- Miktar seç (örn: 50 XLM)
- İşlemi onayla
- Başarı mesajını göster
- Güncellenmiş tutarı göster
```

### 4. Kod İncelemesi (3 dakika)

#### Smart Contract
```rust
// Kampanya oluşturma
pub fn create_campaign(
    env: Env,
    owner: Address,
    patient_name: String,
    title: String,
    description: String,
    target_amount: i128,
    image_url: String,
) -> u64 {
    // Kampanya oluştur ve ID döndür
}

// Bağış yapma
pub fn donate(
    env: Env,
    campaign_id: u64,
    donor: Address,
    amount: i128,
) {
    // Bağışı işle ve kampanyayı güncelle
}
```

#### Frontend
```typescript
// Wallet bağlantısı
const handleConnect = async () => {
  const addr = await connectWallet()
  setAddress(addr)
}

// Bağış yapma
const handleDonate = async () => {
  await donate(campaignId, walletAddress, amount)
}
```

### 5. Soru & Cevap (2 dakika)

## 📊 Sunum İçin Ekran Görüntüleri

### 1. Ana Sayfa
- Kampanya kartları grid görünümü
- İstatistik kartları
- Header ve wallet bağlantısı

### 2. Kampanya Detay
- Büyük kampanya görseli
- Hasta hikayesi
- İlerleme çubuğu
- Bağış butonu

### 3. Bağış Modal
- Miktar seçimi
- Hızlı seçim butonları
- İşlem onayı

### 4. Wallet Bağlantısı
- Freighter popup
- Bağlı wallet durumu
- Bakiye gösterimi

### 5. Kod Örnekleri
- Smart contract fonksiyonları
- Frontend component'leri
- Wallet entegrasyonu

## 🎤 Konuşma Notları

### Açılış
> "Merhaba! Bugün sizlere StellarCare'i tanıtacağım. Bu, Stellar blockchain üzerinde çalışan merkezi olmayan bir tıbbi bağış platformu. Geleneksel bağış platformlarının aksine, tamamen şeffaf, güvenli ve global bir çözüm sunuyor."

### Problem
> "Mevcut bağış platformlarında şeffaflık eksikliği, yüksek komisyonlar ve sınır ötesi ödemelerde zorluklar var. StellarCare bu sorunları blockchain teknolojisi ile çözüyor."

### Çözüm
> "Stellar blockchain kullanarak, bağışlar anında ve düşük maliyetle gerçekleşiyor. Smart contract'lar sayesinde tüm işlemler şeffaf ve değiştirilemez. Herkes bağışların nereye gittiğini görebiliyor."

### Teknik Detaylar
> "Backend'de Rust ile yazılmış Soroban smart contract'ları kullanıyoruz. Frontend Next.js ve TypeScript ile geliştirildi. Freighter wallet entegrasyonu ile kullanıcılar güvenli bir şekilde bağış yapabiliyor."

### Demo
> "Şimdi canlı bir demo yapalım. Burada aktif kampanyaları görüyorsunuz. Bir kampanyaya tıklayalım... Hasta hikayesini ve ilerlemeyi görebiliyoruz. Wallet'ımı bağlayıp bağış yapalım..."

### Kapanış
> "StellarCare, blockchain teknolojisinin sosyal fayda için nasıl kullanılabileceğini gösteriyor. Testnet üzerinde çalışan bu prototip, gerçek dünya uygulamaları için bir başlangıç noktası."

## 🚀 Canlı Demo Hazırlığı

### Önceden Yapılacaklar

1. **Test Kampanyaları Oluştur**
   - En az 3 farklı kampanya
   - Gerçekçi hasta hikayeleri
   - Çeşitli hedef tutarlar

2. **Wallet Hazırla**
   - Freighter yüklü ve testnet'te
   - Yeterli test XLM bakiyesi
   - Bağlantı test edilmiş

3. **Tarayıcı Hazırlığı**
   - Gereksiz sekmeleri kapat
   - Zoom seviyesini ayarla
   - Freighter popup'ı test et

4. **Yedek Plan**
   - Ekran görüntüleri hazır
   - Video kaydı yedekte
   - İnternet bağlantısı yedekli

### Demo Sırası Checklist

- [ ] Tarayıcıyı tam ekran yap
- [ ] Ana sayfayı göster
- [ ] Kampanyaları gez
- [ ] Bir kampanya detayına gir
- [ ] Wallet'ı bağla
- [ ] Bağış yap
- [ ] Başarı mesajını göster
- [ ] Güncellenmiş tutarı göster

## 📝 Sık Sorulan Sorular

### "Gerçek para mı kullanılıyor?"
> Hayır, bu testnet üzerinde çalışıyor. Test XLM kullanıyoruz, gerçek değeri yok.

### "Mainnet'e deploy edilebilir mi?"
> Teknik olarak evet, ama önce güvenlik denetimi, yasal uyumluluk ve kullanıcı doğrulama sistemleri gerekli.

### "Neden Ethereum değil de Stellar?"
> Stellar, düşük maliyetli ve hızlı işlemler için optimize edilmiş. Özellikle ödeme ve transfer işlemleri için ideal.

### "Smart contract güvenli mi?"
> Bu bir prototip. Production için profesyonel güvenlik denetimi şart.

### "Kampanya oluşturma özelliği var mı?"
> Backend'de var, frontend'e eklenebilir. MVP için sadece görüntüleme ve bağış odaklandık.

## 🎁 Bonus Özellikler (Gelecek)

- [ ] Kampanya oluşturma UI
- [ ] Bağış geçmişi
- [ ] Kampanya güncellemeleri
- [ ] Sosyal medya paylaşımı
- [ ] Email bildirimleri
- [ ] Multi-token desteği (USDC, vb.)
- [ ] Mobil uygulama
- [ ] KYC entegrasyonu

## 📚 Kaynaklar

- [Stellar Docs](https://developers.stellar.org/)
- [Soroban Docs](https://soroban.stellar.org/)
- [Next.js Docs](https://nextjs.org/docs)
- [Freighter Wallet](https://www.freighter.app/)

## 🏆 Workshop Başarı Kriterleri

- ✅ Proje çalışır durumda
- ✅ Demo akıcı ve hatasız
- ✅ Kod temiz ve anlaşılır
- ✅ Dokümantasyon eksiksiz
- ✅ README profesyonel
- ✅ GitHub repo düzenli

## 💪 İyi Şanslar!

Bu proje, blockchain teknolojisinin sosyal fayda için nasıl kullanılabileceğini gösteriyor. Workshop'ta başarılar! 🚀
