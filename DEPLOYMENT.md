# StellarCare Deployment Guide

Complete guide for deploying StellarCare to Stellar testnet.

## Prerequisites

### 1. Install Stellar CLI

```bash
cargo install --locked stellar-cli --features opt
```

Verify installation:
```bash
stellar --version
```

### 2. Install Rust

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustup target add wasm32-unknown-unknown
```

### 3. Install Node.js

Download from [nodejs.org](https://nodejs.org/) or use nvm:
```bash
nvm install 18
nvm use 18
```

## Step-by-Step Deployment

### Step 1: Generate Testnet Account

```bash
# Generate new keypair
stellar keys generate stellarcare-admin --network testnet

# Get public key
stellar keys address stellarcare-admin

# Fund account with test XLM
# Visit: https://laboratory.stellar.org/#account-creator?network=test
# Or use Friendbot:
curl "https://friendbot.stellar.org?addr=YOUR_PUBLIC_KEY"
```

### Step 2: Build Smart Contract

```bash
cd contract

# Build optimized WASM
cargo build --target wasm32-unknown-unknown --release

# Verify build
ls -lh target/wasm32-unknown-unknown/release/stellarcare_contract.wasm
```

### Step 3: Deploy Contract

```bash
# Deploy to testnet
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/stellarcare_contract.wasm \
  --network testnet \
  --source stellarcare-admin

# Save the Contract ID that's returned
# Example: CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD2KM
```

### Step 4: Initialize Contract

```bash
# Get your public key
PUBLIC_KEY=$(stellar keys address stellarcare-admin)

# Initialize contract
stellar contract invoke \
  --id YOUR_CONTRACT_ID \
  --network testnet \
  --source stellarcare-admin \
  -- initialize \
  --admin $PUBLIC_KEY
```

### Step 5: Test Contract

```bash
# Create a test campaign
stellar contract invoke \
  --id YOUR_CONTRACT_ID \
  --network testnet \
  --source stellarcare-admin \
  -- create_campaign \
  --owner $PUBLIC_KEY \
  --patient_name "Test Patient" \
  --title "Test Campaign" \
  --description "This is a test campaign" \
  --target_amount 1000000000 \
  --image_url "https://example.com/image.jpg"

# Get campaign count
stellar contract invoke \
  --id YOUR_CONTRACT_ID \
  --network testnet \
  --source stellarcare-admin \
  -- get_campaign_count
```

### Step 6: Configure Frontend

```bash
cd ../frontend

# Copy environment template
cp .env.example .env.local

# Edit .env.local
nano .env.local
```

Add your contract ID:
```env
NEXT_PUBLIC_CONTRACT_ID=YOUR_CONTRACT_ID_HERE
```

### Step 7: Install Frontend Dependencies

```bash
npm install
```

### Step 8: Run Frontend

Development:
```bash
npm run dev
```

Production:
```bash
npm run build
npm start
```

## Verification

### 1. Check Contract Deployment

```bash
stellar contract info \
  --id YOUR_CONTRACT_ID \
  --network testnet
```

### 2. Check Account Balance

```bash
stellar account balance \
  --id YOUR_PUBLIC_KEY \
  --network testnet
```

### 3. Test Frontend

1. Open http://localhost:3000
2. Install Freighter wallet
3. Switch to Testnet
4. Connect wallet
5. Try viewing campaigns

## Troubleshooting

### Contract Deployment Fails

**Error**: "Account not found"
- Solution: Fund your account with test XLM from Friendbot

**Error**: "Insufficient balance"
- Solution: Get more test XLM from Friendbot

### Frontend Can't Connect

**Error**: "Contract ID not configured"
- Solution: Check `.env.local` has correct `NEXT_PUBLIC_CONTRACT_ID`

**Error**: "Freighter not installed"
- Solution: Install Freighter browser extension

### Transaction Fails

**Error**: "Network mismatch"
- Solution: Ensure Freighter is on Testnet network

**Error**: "Insufficient XLM"
- Solution: Fund your wallet with test XLM

## Production Deployment (Mainnet)

⚠️ **WARNING**: This is an educational project. Do not deploy to mainnet without:

1. Professional security audit
2. Legal compliance review
3. Proper testing
4. Insurance and liability coverage
5. User verification systems
6. Regulatory approval

To deploy to mainnet (not recommended):

```bash
# Use mainnet network
stellar contract deploy \
  --wasm contract/target/wasm32-unknown-unknown/release/stellarcare_contract.wasm \
  --network mainnet \
  --source YOUR_MAINNET_ACCOUNT

# Update frontend .env.local
NEXT_PUBLIC_STELLAR_NETWORK=mainnet
NEXT_PUBLIC_STELLAR_HORIZON_URL=https://horizon.stellar.org
NEXT_PUBLIC_SOROBAN_RPC_URL=https://soroban-rpc.stellar.org
```

## Automated Deployment

Use the provided scripts:

```bash
# Setup testnet account
./scripts/setup-testnet.sh

# Deploy contract
./scripts/deploy.sh
```

## Monitoring

### Check Contract Activity

```bash
# View recent transactions
stellar contract events \
  --id YOUR_CONTRACT_ID \
  --network testnet
```

### Monitor Account

```bash
# Watch account activity
stellar account watch \
  --id YOUR_PUBLIC_KEY \
  --network testnet
```

## Updating Contract

To update the contract:

```bash
# Rebuild
cd contract
cargo build --target wasm32-unknown-unknown --release

# Deploy new version
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/stellarcare_contract.wasm \
  --network testnet \
  --source stellarcare-admin

# Update frontend with new Contract ID
```

## Backup

Always backup your keys:

```bash
# Keys are stored in
~/.stellar/keys/

# Backup
cp -r ~/.stellar/keys/ ~/stellarcare-keys-backup/
```

## Support

- Stellar Documentation: https://developers.stellar.org/
- Soroban Docs: https://soroban.stellar.org/
- Discord: https://discord.gg/stellar

## Next Steps

1. Create sample campaigns for demo
2. Test donation flow
3. Customize UI/branding
4. Add more features
5. Prepare workshop presentation
