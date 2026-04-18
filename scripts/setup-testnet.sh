#!/bin/bash

# StellarCare Testnet Setup Script
# This script helps you set up a testnet account and fund it

set -e

echo "🌟 StellarCare Testnet Setup"
echo "============================"
echo ""

# Check if stellar CLI is installed
if ! command -v stellar &> /dev/null; then
    echo "❌ Stellar CLI not found. Installing..."
    echo ""
    echo "Please run:"
    echo "  cargo install --locked stellar-cli --features opt"
    exit 1
fi

echo "This script will help you:"
echo "1. Generate a new testnet keypair (or use existing)"
echo "2. Fund your account with test XLM"
echo "3. Set up your environment"
echo ""

read -p "Do you want to generate a new keypair? (y/n): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🔑 Generating new keypair..."
    
    # Generate identity
    stellar keys generate testnet-account --network testnet
    
    PUBLIC_KEY=$(stellar keys address testnet-account)
    
    echo ""
    echo "✅ Keypair generated!"
    echo "📝 Public Key: $PUBLIC_KEY"
    echo ""
    echo "⚠️  IMPORTANT: Your secret key is stored in:"
    echo "   ~/.stellar/keys/testnet-account.json"
    echo "   Keep this file safe and never share it!"
    echo ""
else
    read -p "Enter your public key (G...): " PUBLIC_KEY
fi

echo "💰 Funding account with test XLM..."
echo ""

# Fund account using Friendbot
FRIENDBOT_URL="https://friendbot.stellar.org?addr=$PUBLIC_KEY"
curl -s "$FRIENDBOT_URL" > /dev/null

if [ $? -eq 0 ]; then
    echo "✅ Account funded successfully!"
    echo ""
    
    # Check balance
    echo "💵 Checking balance..."
    BALANCE=$(stellar account balance --id "$PUBLIC_KEY" --network testnet 2>/dev/null || echo "Error")
    
    if [ "$BALANCE" != "Error" ]; then
        echo "   Balance: $BALANCE XLM"
    fi
else
    echo "❌ Failed to fund account. Please try manually at:"
    echo "   https://laboratory.stellar.org/#account-creator?network=test"
fi

echo ""
echo "📋 Environment Setup:"
echo ""
echo "Add this to your shell profile (~/.bashrc or ~/.zshrc):"
echo ""
echo "export STELLAR_SECRET_KEY=\$(stellar keys show testnet-account)"
echo "export STELLAR_PUBLIC_KEY=$PUBLIC_KEY"
echo ""
echo "Or for this session only:"
echo "export STELLAR_SECRET_KEY=\$(stellar keys show testnet-account)"
echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Deploy the contract: ./scripts/deploy.sh"
echo "2. Start the frontend: cd frontend && npm run dev"
