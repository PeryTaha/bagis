# MediDonate - Decentralized Medical Donation Platform 🏥
 site video link:  https://www.loom.com/share/5a3a54aec91341e5af61a19f1c7a213a
A blockchain-based crowdfunding platform for medical campaigns built on Stellar Soroban smart contracts.

> 🌟 **Built for Stellar Journey to Mastery - Monthly Builder Challenge**
> 
> This project demonstrates the power of Stellar blockchain for social good, enabling transparent and borderless medical crowdfunding.

> ⚠️ **Educational Prototype**: This is a demo project for workshops and hackathons. Not intended for production use with real medical data.

## 🎯 Project Overview

**Problem**: Traditional medical crowdfunding platforms suffer from:
- Lack of transparency in fund management
- High transaction fees (5-10%)
- Limited international accessibility
- Slow payment processing
- Trust issues with intermediaries

**Solution**: MediDonate leverages Stellar blockchain to provide:
- ✅ **Transparent**: All donations recorded on-chain
- ✅ **Low-cost**: Minimal transaction fees (~$0.00001)
- ✅ **Fast**: 3-5 second transaction finality
- ✅ **Global**: Borderless payments with XLM
- ✅ **Secure**: Smart contract-enforced rules
- ✅ **Trustless**: No intermediaries needed

## 🌟 Features

- 🏥 Browse medical donation campaigns
- 💰 **Real XLM payments** via Freighter wallet
- 👛 Seamless wallet integration
- 📊 Real-time progress tracking
- 🔗 Soroban smart contract powered
- 🎨 Modern, responsive UI
- ⚡ Instant blockchain transactions
- 🔒 Secure payment signing

## 🚀 Deployed Contract (Testnet)
https://stellar.expert/explorer/testnet/tx/d79a2351d28db32e782a90d687095b62099e2 
08c95c9ab7dacb6e1230dc06c83
<img width="1880" height="810" alt="image" src="https://github.com/user-attachments/assets/daeea4bd-5129-4e09-bf46-2669d8f266bc" />

| | |
|---|---|
| **Contract ID** | `CA7HRTZY67OMLFFSVOCBNWCII5NJHCYDTZHVTML7IDRTS7WJU2R2E7QJ` |
| **Network** | Stellar Testnet |
| **Admin** | `GCCNRLJMQM6KVLMCHLLLOCTD3OYTQNUSYA7IIIH27PIEVYYZZMANSJKU` |
| **Explorer** | [View on Stellar Expert](https://stellar.expert/explorer/testnet/contract/CA7HRTZY67OMLFFSVOCBNWCII5NJHCYDTZHVTML7IDRTS7WJU2R2E7QJ) |
| **Deployed** | April 2026 |

> The contract is live on Stellar Testnet. You can interact with it directly using the Stellar CLI or via the frontend.

```bash
# Query campaign count
stellar contract invoke \
  --id CA7HRTZY67OMLFFSVOCBNWCII5NJHCYDTZHVTML7IDRTS7WJU2R2E7QJ \
  --network testnet \
  --source <your-key> \
  -- get_campaign_count
```

## 🏗️ Architecture

```
Frontend (Next.js + TypeScript)
    ↓
Freighter Wallet
    ↓
Stellar Testnet
    ↓
Soroban Smart Contract (Rust)
```

## 📁 Project Structure

```
medidonate/
├── contract/          # Soroban smart contract (Rust)
├── frontend/          # Next.js frontend (TypeScript)
├── scripts/           # Deployment scripts
└── README.md
```

## 🚀 Quick Start

### Method 1: Docker (Recommended) 🐳

**Easiest way - Everything runs with one command!**

```bash
# Prerequisites: Docker & Docker Compose installed
# Download: https://www.docker.com/products/docker-desktop/

# Clone and start
git clone https://github.com/yourusername/medidonate.git
cd medidonate
docker-compose up -d

# Access application
# Frontend: http://localhost:3000
# Stellar Horizon: http://localhost:8000
```

**What you get:**
- ✅ Local Stellar testnet node
- ✅ Frontend application
- ✅ Everything configured and ready
- ✅ One command to rule them all!

📖 **Detailed Docker guide**: See [DOCKER.md](DOCKER.md)

---

### Method 2: Manual Setup

### Prerequisites

- Node.js 18+
- Rust & Cargo
- Stellar CLI (`cargo install --locked stellar-cli --features opt`)
- Docker (optional)
- Freighter Wallet browser extension

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/stellarcare.git
cd stellarcare
```

### 2. Setup Testnet Account

```bash
# Make scripts executable
chmod +x scripts/*.sh

# Run setup script
./scripts/setup-testnet.sh
```

This will:
- Generate a testnet keypair
- Fund your account with test XLM
- Set up environment variables

### 3. Deploy Smart Contract

```bash
# Set your secret key (from setup script)
export STELLAR_SECRET_KEY=$(stellar keys show testnet-account)

# Deploy contract
./scripts/deploy.sh
```

Copy the Contract ID from the output.

### 4. Configure Frontend

```bash
cd frontend

# Copy environment file
cp .env.example .env.local

# Edit .env.local and add your Contract ID
# NEXT_PUBLIC_CONTRACT_ID=your_contract_id_here
```

### 5. Run Frontend

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 6. Connect Freighter Wallet

- Install [Freighter Wallet](https://www.freighter.app/)
- Switch to **Testnet** network
- Get test XLM from [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=test)
- Click "Connect Wallet" in the app

## 🛠️ Tech Stack

- **Smart Contract**: Rust, Soroban SDK
- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Blockchain**: Stellar Testnet
- **Wallet**: Freighter
- **SDK**: @stellar/stellar-sdk

## 📝 Smart Contract Functions

- `initialize()` - Initialize contract
- `create_campaign()` - Create new campaign
- `donate()` - Donate to campaign
- `get_campaign()` - Get campaign details
- `list_campaigns()` - List all campaigns
- `get_campaign_count()` - Get total campaigns

## 🎯 Roadmap

- [x] Core donation functionality
- [x] Campaign listing
- [x] Wallet integration
- [ ] Campaign creation UI
- [ ] Donation history
- [ ] Campaign updates
- [ ] Multi-token support

## 📸 Screenshots

[Screenshots will be added here]

## 🤝 Contributing

This is an educational project. Feel free to fork and experiment!

## 📄 License

MIT License - See LICENSE file

## ⚠️ Disclaimer

This is a prototype for educational purposes only. Not audited for production use. Do not use with real funds or sensitive medical data.

---

Built with ❤️ for Stellar workshops
