# GitHub Repository Setup Guide

StellarCare projenizi GitHub'a yüklemek ve profesyonel bir görünüm kazandırmak için rehber.

## 📝 Repository Açıklaması

### Kısa Açıklama (Description)
```
🏥 Decentralized medical crowdfunding platform built on Stellar Soroban smart contracts
```

### Uzun Açıklama (README başlangıcı için)
```markdown
# StellarCare 🏥

A blockchain-powered medical donation platform that brings transparency and accessibility to healthcare crowdfunding.

Built with Stellar Soroban smart contracts, StellarCare enables patients worldwide to receive donations instantly with minimal fees and complete transparency.

> ⚠️ **Educational Prototype**: This is a demo project for workshops and hackathons. Not intended for production use.
```

## 🏷️ Repository Topics (Tags)

Şu topic'leri ekleyin:
```
stellar
soroban
blockchain
web3
crowdfunding
nextjs
typescript
rust
smart-contracts
defi
healthcare
donation-platform
freighter-wallet
testnet
hackathon
```

## 📸 Ekran Görüntüleri

### 1. Ana Sayfa (Homepage)
**Dosya adı**: `screenshots/01-homepage.png`

**İçermeli:**
- Header ve logo
- "Connect Wallet" butonu
- Hero section
- İstatistik kartları (Active Campaigns, XLM Raised, Network)
- Kampanya kartları grid görünümü
- Footer

**Çekim için:**
- Tam ekran (1920x1080 veya 1440x900)
- En az 3 kampanya görünür olsun
- Wallet bağlı değil (Connect Wallet butonu görünsün)

---

### 2. Kampanya Detay Sayfası
**Dosya adı**: `screenshots/02-campaign-detail.png`

**İçermeli:**
- Büyük kampanya görseli
- Hasta adı ve kampanya başlığı
- Detaylı açıklama
- İlerleme çubuğu
- Raised/Target tutarlar
- "Donate Now" butonu
- Campaign owner adresi

**Çekim için:**
- Scroll yaparak tüm içeriği göster
- Veya 2 ayrı screenshot (üst ve alt kısım)

---

### 3. Wallet Bağlantısı
**Dosya adı**: `screenshots/03-wallet-connect.png`

**İçermeli:**
- Freighter popup penceresi
- Veya bağlı wallet durumu
- Adres ve bakiye gösterimi
- Dropdown menü açık

**Çekim için:**
- Wallet bağlıyken header'ı yakından çek
- Dropdown menüyü aç

---

### 4. Bağış Modal
**Dosya adı**: `screenshots/04-donate-modal.png`

**İçermeli:**
- Bağış modal penceresi
- Hızlı seçim butonları (10, 25, 50, 100 XLM)
- Custom amount input
- Campaign progress bilgisi
- Testnet uyarısı
- Donate butonu

**Çekim için:**
- Modal açıkken arka plan hafif blur
- Bir miktar seçili olsun

---

### 5. Başarılı Bağış
**Dosya adı**: `screenshots/05-success.png`

**İçermeli:**
- Başarı mesajı (alert veya toast)
- Güncellenmiş kampanya tutarları
- Yeni progress bar durumu

**Çekim için:**
- Bağış sonrası ekran
- Değişiklikleri vurgula

---

### 6. Kod Görünümü (Opsiyonel)
**Dosya adı**: `screenshots/06-code-preview.png`

**İçermeli:**
- Smart contract kodu (lib.rs)
- Veya frontend component kodu
- Syntax highlighting ile

**Çekim için:**
- VS Code veya IDE'den
- Önemli fonksiyonları göster

---

### 7. Mobile Görünüm
**Dosya adı**: `screenshots/07-mobile.png`

**İçermeli:**
- Mobil responsive görünüm
- Ana sayfa veya kampanya detayı

**Çekim için:**
- Chrome DevTools mobile view
- iPhone veya Android boyutu

---

## 📁 Screenshot Klasör Yapısı

```
stellarcare/
├── screenshots/
│   ├── 01-homepage.png
│   ├── 02-campaign-detail.png
│   ├── 03-wallet-connect.png
│   ├── 04-donate-modal.png
│   ├── 05-success.png
│   ├── 06-code-preview.png (opsiyonel)
│   └── 07-mobile.png (opsiyonel)
└── README.md
```

## 🎨 README'ye Ekleme

README.md dosyanıza şunu ekleyin:

```markdown
## 📸 Screenshots

### Homepage
![Homepage](screenshots/01-homepage.png)

### Campaign Detail
![Campaign Detail](screenshots/02-campaign-detail.png)

### Wallet Connection
![Wallet Connect](screenshots/03-wallet-connect.png)

### Donation Modal
![Donate Modal](screenshots/04-donate-modal.png)

### Successful Donation
![Success](screenshots/05-success.png)
```

## 🎬 Demo Video (Opsiyonel)

Bir demo video çekmek isterseniz:

### Video İçeriği (2-3 dakika)
1. **Giriş** (10 sn)
   - Logo ve proje adı
   - Kısa açıklama

2. **Ana Sayfa** (20 sn)
   - Kampanyaları göster
   - Scroll yap

3. **Kampanya Detayı** (30 sn)
   - Bir kampanyaya tıkla
   - Detayları göster

4. **Wallet Bağlantısı** (20 sn)
   - Connect Wallet
   - Freighter onayı

5. **Bağış Yapma** (40 sn)
   - Donate Now
   - Miktar seç
   - İşlemi onayla
   - Başarı mesajı

6. **Kapanış** (10 sn)
   - GitHub linki
   - Teşekkür

### Video Araçları
- **OBS Studio** (ücretsiz, profesyonel)
- **Loom** (kolay, tarayıcı tabanlı)
- **QuickTime** (Mac için)

### Video Yükleme
- YouTube (unlisted veya public)
- README'ye embed et:
```markdown
## 🎬 Demo Video

[![StellarCare Demo](https://img.youtube.com/vi/YOUR_VIDEO_ID/0.jpg)](https://www.youtube.com/watch?v=YOUR_VIDEO_ID)
```

## 🎯 GitHub Repository Özellikleri

### About Section
```
🏥 Decentralized medical crowdfunding on Stellar blockchain

Website: https://stellarcare.vercel.app (deploy sonrası)
Topics: stellar, soroban, blockchain, web3, nextjs, rust
```

### README Badges

README.md başına ekleyin:

```markdown
![Stellar](https://img.shields.io/badge/Stellar-Testnet-blue)
![Soroban](https://img.shields.io/badge/Soroban-Smart%20Contract-purple)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Rust](https://img.shields.io/badge/Rust-Latest-orange)
![License](https://img.shields.io/badge/License-MIT-green)
```

### Social Preview Image

1920x1000 boyutunda bir görsel oluşturun:
- Proje logosu
- "StellarCare" başlığı
- "Decentralized Medical Crowdfunding"
- Stellar logosu

GitHub Settings > Social preview > Upload image

## 📋 Repository Checklist

Yüklemeden önce kontrol edin:

- [ ] README.md eksiksiz
- [ ] LICENSE dosyası var (MIT önerilir)
- [ ] .gitignore doğru yapılandırılmış
- [ ] Screenshots klasörü ve görseller
- [ ] DEPLOYMENT.md rehberi
- [ ] WORKSHOP.md (varsa)
- [ ] package.json ve Cargo.toml güncel
- [ ] Hassas bilgiler temizlenmiş (.env dosyaları)
- [ ] Commit mesajları anlamlı
- [ ] Branch yapısı düzenli (main/develop)

## 🚀 İlk Commit

```bash
# Git başlat
git init

# Dosyaları ekle
git add .

# İlk commit
git commit -m "🎉 Initial commit: StellarCare - Decentralized medical crowdfunding platform"

# Remote ekle
git remote add origin https://github.com/yourusername/stellarcare.git

# Push
git branch -M main
git push -u origin main
```

## 🌟 GitHub Features

### Issues
Örnek issue'lar oluşturun:
- [ ] Add campaign creation UI
- [ ] Implement donation history
- [ ] Add email notifications
- [ ] Mobile app development

### Projects
Bir project board oluşturun:
- **To Do**: Gelecek özellikler
- **In Progress**: Üzerinde çalışılanlar
- **Done**: Tamamlananlar

### Wiki (Opsiyonel)
- Architecture overview
- Smart contract documentation
- Frontend component guide
- Deployment guide

## 🎊 Tanıtım

Projeyi tanıtmak için:

1. **Twitter/X**
   ```
   🚀 Just launched StellarCare! 
   
   A decentralized medical crowdfunding platform built on @StellarOrg Soroban smart contracts.
   
   ✨ Features:
   - Transparent donations
   - Instant transfers
   - Low fees
   - Global access
   
   Check it out: [GitHub link]
   
   #Stellar #Soroban #Web3 #Blockchain
   ```

2. **LinkedIn**
   - Daha detaylı açıklama
   - Teknik detaylar
   - Öğrenme deneyimi

3. **Dev.to / Medium**
   - Tam makale yazın
   - Geliştirme süreci
   - Karşılaşılan zorluklar
   - Çözümler

4. **Stellar Discord**
   - #showcase kanalında paylaş
   - Topluluktan feedback al

## 📊 Analytics (Opsiyonel)

GitHub Insights'ı takip edin:
- Star sayısı
- Fork sayısı
- Ziyaretçi istatistikleri
- Clone sayısı

## 🎯 Hedefler

- [ ] 50+ GitHub stars
- [ ] 10+ forks
- [ ] 5+ contributors
- [ ] Stellar showcase'de yer alma
- [ ] Hackathon kazanma 🏆

İyi şanslar! 🚀
