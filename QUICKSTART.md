# 🚀 StellarCare - Hızlı Başlangıç Rehberi

Bu rehber, projeyi 10 dakikada çalıştırmanız için hazırlanmıştır.

## 📋 Ön Gereksinimler

Bilgisayarınızda bunlar yüklü olmalı:

- **Node.js** (v18 veya üzeri) - [İndir](https://nodejs.org/)
- **npm** (Node.js ile birlikte gelir)
- **Rust & Cargo** - [İndir](https://rustup.rs/)
- **Freighter Wallet** - [Chrome Extension](https://www.freighter.app/)

### Kurulum Kontrolü

Terminal'de şunları çalıştırın:

```bash
node --version    # v18.0.0 veya üzeri olmalı
npm --version     # 9.0.0 veya üzeri olmalı
cargo --version   # 1.70.0 veya üzeri olmalı
```

## 🎯 Adım Adım Kurulum

### 1. Projeyi İndirin

```bash
# GitHub'dan klonlayın (veya ZIP indir)
git clone https://github.com/yourusername/stellarcare.git
cd stellarcare
```

### 2. Frontend Kurulumu

```bash
# Frontend klasörüne girin
cd frontend

# Bağımlılıkları yükleyin (2-3 dakika sürer)
npm install

# Environment dosyasını oluşturun
cp .env.example .env.local
```

### 3. Frontend'i Başlatın

```bash
# Development server'ı başlatın
npm run dev
```

✅ Tarayıcınızda açın: **http://localhost:3000**

### 4. Freighter Wallet Kurulumu

1. **Freighter'ı yükleyin**: [Chrome Extension](https://www.freighter.app/)
2. **Yeni cüzdan oluşturun** veya mevcut cüzdanı import edin
3. **Testnet'e geçin**:
   - Freighter'ı açın
   - Settings > Network > **Testnet** seçin
4. **Test XLM alın**:
   - [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=test) adresine gidin
   - "Generate keypair" tıklayın
   - Public key'i kopyalayın
   - "Get test network lumens" tıklayın
   - Freighter'a import edin (Settings > Import > Secret Key)

### 5. Uygulamayı Test Edin

1. **Wallet'ı bağlayın**:
   - Sağ üstteki "Connect Wallet" butonuna tıklayın
   - Freighter popup'ında "Approve" tıklayın

2. **Kampanyaları görüntüleyin**:
   - Ana sayfada kampanya kartlarını göreceksiniz
   - Bir kampanyaya tıklayın

3. **Bağış yapın** (Demo mode):
   - "Donate Now" butonuna tıklayın
   - Miktar girin (örn: 10 XLM)
   - "Donate" tıklayın

## 🎨 Ekran Görüntüleri

Proje çalıştığında şunları göreceksiniz:

- ✅ Ana sayfa ile kampanya listesi
- ✅ Kampanya detay sayfası
- ✅ Wallet bağlantı butonu
- ✅ Bağış modal penceresi

## 🔧 Sorun Giderme

### "npm install" Hatası

```bash
# Node modüllerini temizleyin
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 Kullanımda

```bash
# Farklı port kullanın
npm run dev -- -p 3001
```

### Freighter Bağlanmıyor

1. Freighter extension'ın yüklü olduğundan emin olun
2. Testnet'te olduğunuzu kontrol edin
3. Sayfayı yenileyin (F5)
4. Tarayıcıyı yeniden başlatın

### "Module not found" Hatası

```bash
# TypeScript tiplerini yeniden yükleyin
cd frontend
npm install --save-dev @types/node @types/react @types/react-dom
```

## 📱 Mobil Test

Mobil görünümü test etmek için:

1. Chrome DevTools açın (F12)
2. Device Toolbar'ı açın (Ctrl+Shift+M)
3. iPhone veya Android seçin

## 🚀 Production Build

Production için build almak:

```bash
cd frontend
npm run build
npm start
```

## 📚 Sonraki Adımlar

### Smart Contract Deploy Etmek İsterseniz:

1. **Stellar CLI yükleyin**:
```bash
cargo install --locked stellar-cli --features opt
```

2. **Testnet hesabı oluşturun**:
```bash
./scripts/setup-testnet.sh
```

3. **Contract'ı deploy edin**:
```bash
./scripts/deploy.sh
```

4. **Contract ID'yi frontend'e ekleyin**:
```bash
# frontend/.env.local dosyasını düzenleyin
NEXT_PUBLIC_CONTRACT_ID=your_contract_id_here
```

### Daha Fazla Bilgi:

- 📖 [Tam Deployment Rehberi](DEPLOYMENT.md)
- 🎤 [Workshop Sunumu](WORKSHOP.md)
- 🐙 [GitHub Setup](GITHUB_SETUP.md)

## ✅ Başarı Kontrolü

Proje başarıyla çalışıyorsa:

- [ ] http://localhost:3000 açılıyor
- [ ] Kampanya kartları görünüyor
- [ ] "Connect Wallet" butonu var
- [ ] Freighter popup açılıyor
- [ ] Kampanya detay sayfası çalışıyor
- [ ] Bağış modal'ı açılıyor

## 🎉 Tebrikler!

StellarCare başarıyla çalışıyor! 

Sorularınız için:
- GitHub Issues açın
- Discord'da sorun
- README.md'yi okuyun

---

**Not**: Bu testnet üzerinde çalışan bir demo projedir. Gerçek para kullanılmaz, sadece test XLM kullanılır.
