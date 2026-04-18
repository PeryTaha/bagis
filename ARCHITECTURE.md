# 🏗️ StellarCare Mimari

## 📊 Sistem Mimarisi

```
┌─────────────────────────────────────────────────────────────┐
│                     KULLANICI (Tarayıcı)                     │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Ana Sayfa  │  │   Kampanya   │  │   Kampanya   │      │
│  │   (Liste)    │  │   Detay      │  │   Oluştur    │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                            │                                 │
└────────────────────────────┼─────────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │  Next.js        │
                    │  Frontend       │
                    │  (TypeScript)   │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
┌───────▼────────┐  ┌────────▼────────┐  ┌───────▼────────┐
│  Stellar SDK   │  │  Freighter API  │  │  Services      │
│  (Blockchain)  │  │  (Wallet)       │  │  (Business)    │
└───────┬────────┘  └────────┬────────┘  └───────┬────────┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
                    ┌────────▼────────┐
                    │  Freighter      │
                    │  Wallet         │
                    │  Extension      │
                    └────────┬────────┘
                             │
┌────────────────────────────┼──────────────────────────────────┐
│                   STELLAR TESTNET                             │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Horizon    │  │   Soroban    │  │   Stellar    │      │
│  │   API        │  │   RPC        │  │   Core       │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                  │                  │              │
│         └──────────────────┴──────────────────┘              │
│                            │                                 │
│                   ┌────────▼────────┐                        │
│                   │  Smart Contract │                        │
│                   │  (Rust/Soroban) │                        │
│                   └─────────────────┘                        │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```

## 🔄 Veri Akışı

### 1. Kampanya Görüntüleme

```
Kullanıcı
   ↓ (Sayfa açar)
Frontend (page.tsx)
   ↓ (listCampaigns çağrısı)
Services (contract.ts)
   ↓ (Smart contract sorgusu)
Stellar Network
   ↓ (Kampanya verileri)
Smart Contract
   ↓ (JSON response)
Frontend
   ↓ (Render)
Kullanıcı (Kampanyaları görür)
```

### 2. Bağış Yapma

```
Kullanıcı
   ↓ (Bağış Yap tıklar)
DonateModal
   ↓ (Miktar girer)
Services (contract.ts)
   ↓ (Transaction oluştur)
Stellar SDK
   ↓ (XDR formatı)
Freighter Wallet
   ↓ (Kullanıcı onaylar)
Stellar Network
   ↓ (İşlem doğrula)
Blockchain
   ↓ (XLM transfer)
Kampanya Sahibi Cüzdanı
   ↓ (Para alır)
Smart Contract
   ↓ (Durum güncelle)
Frontend
   ↓ (Başarı mesajı)
Kullanıcı (Onay görür)
```

### 3. Kampanya Oluşturma

```
Kullanıcı
   ↓ (Form doldurur)
CreateCampaign Page
   ↓ (Görsel yükle)
Image Upload
   ↓ (URL al)
Services (contract.ts)
   ↓ (createCampaign çağrısı)
Freighter Wallet
   ↓ (İşlem imzala)
Smart Contract
   ↓ (Kampanya kaydet)
Blockchain
   ↓ (Kampanya ID döner)
Frontend
   ↓ (Ana sayfaya yönlendir)
Kullanıcı (Kampanyayı görür)
```

## 📁 Klasör Yapısı ve Sorumluluklar

```
stellarcare/
│
├── contract/                    # Smart Contract (Rust)
│   ├── src/
│   │   ├── lib.rs              # Ana contract kodu
│   │   │   ├── initialize()    → Contract başlat
│   │   │   ├── create_campaign() → Kampanya oluştur
│   │   │   ├── donate()        → Bağış işle
│   │   │   ├── get_campaign()  → Kampanya getir
│   │   │   └── list_campaigns() → Kampanyaları listele
│   │   └── test.rs             # Contract testleri
│   └── Cargo.toml              # Rust bağımlılıkları
│
├── frontend/                    # Web Uygulaması (Next.js)
│   ├── src/
│   │   ├── app/                # Sayfalar (App Router)
│   │   │   ├── page.tsx        → Ana sayfa (kampanya listesi)
│   │   │   ├── layout.tsx      → Root layout (Header/Footer)
│   │   │   ├── create/
│   │   │   │   └── page.tsx    → Kampanya oluşturma formu
│   │   │   └── campaign/[id]/
│   │   │       └── page.tsx    → Kampanya detay sayfası
│   │   │
│   │   ├── components/         # React Componentleri
│   │   │   ├── Header.tsx      → Navigasyon + Wallet butonu
│   │   │   ├── WalletConnect.tsx → Freighter bağlantısı
│   │   │   ├── CampaignCard.tsx → Kampanya kartı
│   │   │   ├── ProgressBar.tsx → İlerleme çubuğu
│   │   │   └── DonateModal.tsx → Bağış modal penceresi
│   │   │
│   │   ├── services/           # İş Mantığı
│   │   │   ├── stellar.ts      → Freighter wallet fonksiyonları
│   │   │   │   ├── connectWallet()
│   │   │   │   ├── getWalletAddress()
│   │   │   │   ├── getWalletBalance()
│   │   │   │   └── signTransaction()
│   │   │   │
│   │   │   ├── contract.ts     → Smart contract etkileşimi
│   │   │   │   ├── listCampaigns()
│   │   │   │   ├── getCampaign()
│   │   │   │   ├── donate()
│   │   │   │   └── createCampaign()
│   │   │   │
│   │   │   └── payment.ts      → Ödeme yardımcı fonksiyonları
│   │   │       ├── sendXLMPayment()
│   │   │       ├── getAccountBalance()
│   │   │       └── formatXLM()
│   │   │
│   │   └── types/              # TypeScript Tipleri
│   │       └── index.ts        → Campaign, WalletState vb.
│   │
│   ├── public/                 # Statik dosyalar
│   ├── package.json            # Node bağımlılıkları
│   └── Dockerfile              # Docker image
│
├── scripts/                     # Yardımcı scriptler
│   ├── deploy.sh               → Contract deploy
│   └── setup-testnet.sh        → Testnet hesap oluştur
│
├── docker-compose.yml          # Docker orchestration
├── README.md                   # Proje dokümantasyonu
└── .gitignore                  # Git ignore kuralları
```

## 🔌 API Entegrasyonları

### 1. Stellar Horizon API

```typescript
// Hesap bilgisi
GET https://horizon-testnet.stellar.org/accounts/{address}

// Ödeme geçmişi
GET https://horizon-testnet.stellar.org/accounts/{address}/payments

// İşlem gönder
POST https://horizon-testnet.stellar.org/transactions
```

### 2. Soroban RPC

```typescript
// Contract çağrısı
POST https://soroban-testnet.stellar.org/
{
  "jsonrpc": "2.0",
  "method": "invokeContractFunction",
  "params": {...}
}
```

### 3. Freighter Wallet API

```typescript
// Tarayıcı extension API
window.freighterApi.getPublicKey()
window.freighterApi.signTransaction(xdr)
window.freighterApi.getNetwork()
```

## 🔐 Güvenlik Katmanları

```
┌─────────────────────────────────────┐
│  1. Frontend Validasyon             │
│     - Input kontrolü                │
│     - Miktar limitleri              │
│     - Format doğrulama              │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│  2. Freighter Wallet                │
│     - Private key koruması          │
│     - İşlem onayı                   │
│     - Network kontrolü              │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│  3. Stellar Network                 │
│     - İmza doğrulama                │
│     - Bakiye kontrolü               │
│     - Sequence number               │
└──────────────┬──────────────────────┘
               ↓
┌─────────────────────────────────────┐
│  4. Smart Contract                  │
│     - Authorization check           │
│     - Business logic                │
│     - State validation              │
└─────────────────────────────────────┘
```

## 📊 State Yönetimi

### Frontend State (React)

```typescript
// Component state
const [campaigns, setCampaigns] = useState<Campaign[]>([])
const [loading, setLoading] = useState(false)
const [error, setError] = useState<string | null>(null)

// Wallet state
const [address, setAddress] = useState<string | null>(null)
const [balance, setBalance] = useState<string>('0')
```

### Blockchain State (Smart Contract)

```rust
// Persistent storage
pub struct Campaign {
    pub id: u64,
    pub owner: Address,
    pub raised_amount: i128,
    pub target_amount: i128,
    pub status: CampaignStatus,
}

// Storage keys
DataKey::Campaign(id)
DataKey::CampaignCount
```

## 🚀 Deployment Akışı

```
1. Development
   ├── npm run dev (Frontend)
   └── cargo test (Contract)

2. Build
   ├── npm run build (Frontend)
   └── cargo build --release (Contract)

3. Deploy Contract
   ├── stellar contract deploy
   └── stellar contract invoke --initialize

4. Deploy Frontend
   ├── docker build
   └── docker-compose up

5. Production
   ├── Vercel/Netlify (Frontend)
   └── Stellar Mainnet (Contract)
```

## 💡 Teknoloji Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: @stellar/stellar-sdk
- **Wallet**: Freighter API

### Backend (Smart Contract)
- **Language**: Rust
- **Framework**: Soroban SDK
- **Network**: Stellar Testnet
- **Storage**: Blockchain state

### DevOps
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **CI/CD**: GitHub Actions (opsiyonel)
- **Hosting**: Vercel/Netlify + Stellar

## 🎯 Özet

StellarCare, 3 katmanlı bir mimari kullanıyor:

1. **Frontend (Next.js)**: Kullanıcı arayüzü
2. **Wallet (Freighter)**: Kimlik doğrulama ve işlem imzalama
3. **Blockchain (Stellar)**: Veri saklama ve ödeme işlemleri

Tüm sistem merkezi olmayan (decentralized) şekilde çalışıyor! 🚀
