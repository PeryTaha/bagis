# StellarCare Frontend

Modern Next.js frontend for the StellarCare decentralized medical donation platform.

## Features

- 🎨 Modern, responsive UI with Tailwind CSS
- 👛 Freighter wallet integration
- 📱 Mobile-friendly design
- ⚡ Fast page loads with Next.js 14
- 🔒 Secure transaction signing
- 📊 Real-time campaign progress tracking

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- Freighter wallet browser extension

## Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Update .env.local with your contract ID
# NEXT_PUBLIC_CONTRACT_ID=your_contract_id_here
```

## Development

```bash
# Start development server
npm run dev

# Open http://localhost:3000
```

## Build for Production

```bash
# Create optimized build
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Home page (campaign list)
│   ├── campaign/[id]/     # Campaign detail page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── WalletConnect.tsx  # Wallet connection
│   ├── CampaignCard.tsx   # Campaign card
│   ├── ProgressBar.tsx    # Progress indicator
│   └── DonateModal.tsx    # Donation modal
├── services/              # Business logic
│   ├── stellar.ts         # Freighter wallet integration
│   └── contract.ts        # Smart contract calls
└── types/                 # TypeScript types
    └── index.ts
```

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_STELLAR_HORIZON_URL=https://horizon-testnet.stellar.org
NEXT_PUBLIC_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_CONTRACT_ID=your_contract_id_here
NEXT_PUBLIC_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
```

## Freighter Wallet Setup

1. Install [Freighter](https://www.freighter.app/) browser extension
2. Create or import a wallet
3. Switch to **Testnet** network
4. Get test XLM from [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=test)

## Usage

### Connect Wallet

1. Click "Connect Wallet" in the header
2. Approve connection in Freighter popup
3. Your address and balance will appear

### Browse Campaigns

- View all active campaigns on the home page
- See progress bars and funding status
- Click "View Details" for more information

### Make a Donation

1. Open a campaign detail page
2. Click "Donate Now"
3. Enter or select an amount
4. Confirm transaction in Freighter
5. Wait for confirmation

## Troubleshooting

### Wallet Won't Connect

- Ensure Freighter is installed and unlocked
- Check that you're on Testnet network
- Refresh the page and try again

### Transactions Failing

- Verify you have sufficient XLM balance
- Check that contract ID is correctly configured
- Ensure you're on Stellar Testnet

### Contract Not Found

- Deploy the smart contract first
- Update `NEXT_PUBLIC_CONTRACT_ID` in `.env.local`
- Restart the development server

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: Stellar SDK v11
- **Wallet**: Freighter API

## Contributing

This is an educational project. Feel free to fork and experiment!

## License

MIT
