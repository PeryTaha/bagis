#!/bin/bash

# StellarCare Contract Deployment Script
# This script builds and deploys the Soroban smart contract to Stellar testnet

set -e

echo "🚀 StellarCare Contract Deployment"
echo "=================================="
echo ""

# Check if stellar CLI is installed
if ! command -v stellar &> /dev/null; then
    echo "❌ Stellar CLI not found. Please install it first:"
    echo "   cargo install --locked stellar-cli --features opt"
    exit 1
fi

# Check if we're in the right directory
if [ ! -f "contract/Cargo.toml" ]; then
    echo "❌ Please run this script from the project root directory"
    exit 1
fi

echo "📦 Building contract..."
cd contract
cargo build --target wasm32-unknown-unknown --release
cd ..

echo "✅ Contract built successfully"
echo ""

# Check if STELLAR_SECRET_KEY is set
if [ -z "$STELLAR_SECRET_KEY" ]; then
    echo "⚠️  STELLAR_SECRET_KEY environment variable not set"
    echo "   Please set it with your testnet secret key:"
    echo "   export STELLAR_SECRET_KEY=S..."
    echo ""
    echo "   You can generate a testnet account at:"
    echo "   https://laboratory.stellar.org/#account-creator?network=test"
    exit 1
fi

echo "🌐 Deploying to Stellar Testnet..."
echo ""

# Deploy contract
CONTRACT_ID=$(stellar contract deploy \
    --wasm contract/target/wasm32-unknown-unknown/release/stellarcare_contract.wasm \
    --network testnet \
    --source-account "$STELLAR_SECRET_KEY" 2>&1 | tail -n 1)

if [ -z "$CONTRACT_ID" ]; then
    echo "❌ Deployment failed"
    exit 1
fi

echo "✅ Contract deployed successfully!"
echo ""
echo "📝 Contract ID: $CONTRACT_ID"
echo ""

# Get public key from secret
PUBLIC_KEY=$(stellar keys address "$STELLAR_SECRET_KEY" 2>/dev/null || echo "")

if [ -n "$PUBLIC_KEY" ]; then
    echo "🔧 Initializing contract..."
    stellar contract invoke \
        --id "$CONTRACT_ID" \
        --network testnet \
        --source-account "$STELLAR_SECRET_KEY" \
        -- initialize \
        --admin "$PUBLIC_KEY"
    
    echo "✅ Contract initialized"
    echo ""
fi

echo "📋 Next Steps:"
echo "1. Copy the Contract ID above"
echo "2. Update frontend/.env with:"
echo "   NEXT_PUBLIC_CONTRACT_ID=$CONTRACT_ID"
echo ""
echo "3. (Optional) Create sample campaigns:"
echo "   ./scripts/create-sample-campaigns.sh $CONTRACT_ID"
echo ""
echo "🎉 Deployment complete!"
