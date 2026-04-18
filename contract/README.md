# StellarCare Smart Contract

Soroban smart contract for managing medical donation campaigns on Stellar blockchain.

## Features

- Create donation campaigns
- Process donations
- Track campaign progress
- Automatic campaign completion
- Event emission for transparency

## Build

```bash
cargo build --target wasm32-unknown-unknown --release
```

## Test

```bash
cargo test
```

## Deploy to Testnet

```bash
# Build optimized WASM
cargo build --target wasm32-unknown-unknown --release

# Deploy
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/stellarcare_contract.wasm \
  --network testnet \
  --source YOUR_SECRET_KEY

# Initialize contract
stellar contract invoke \
  --id CONTRACT_ID \
  --network testnet \
  --source YOUR_SECRET_KEY \
  -- initialize \
  --admin YOUR_PUBLIC_KEY
```

## Contract Functions

### `initialize(admin: Address)`
Initialize the contract with an admin address. Can only be called once.

### `create_campaign(...) -> u64`
Create a new donation campaign. Returns campaign ID.

Parameters:
- `owner`: Campaign creator address
- `patient_name`: Patient's name
- `title`: Campaign title
- `description`: Full description
- `target_amount`: Target amount in stroops (1 XLM = 10^7 stroops)
- `image_url`: Campaign image URL

### `donate(campaign_id: u64, donor: Address, amount: i128)`
Donate to a campaign. Automatically marks campaign as completed when target is reached.

### `get_campaign(campaign_id: u64) -> Option<Campaign>`
Retrieve campaign details by ID.

### `get_campaign_count() -> u64`
Get total number of campaigns.

### `list_campaigns(start: u64, limit: u64) -> Vec<Campaign>`
List campaigns with pagination.

### `update_campaign_status(campaign_id: u64, new_status: CampaignStatus)`
Update campaign status. Only campaign owner can call this.

## Data Structures

### Campaign
```rust
{
    id: u64,
    owner: Address,
    patient_name: String,
    title: String,
    description: String,
    target_amount: i128,
    raised_amount: i128,
    image_url: String,
    status: CampaignStatus,
    created_at: u64,
}
```

### CampaignStatus
- `Active`: Campaign is accepting donations
- `Completed`: Target reached or manually completed
- `Cancelled`: Campaign cancelled by owner

## Events

- `created`: Emitted when campaign is created
- `donated`: Emitted when donation is made
- `updated`: Emitted when campaign status is updated

## Security Notes

- All state-changing functions require proper authorization
- Input validation on amounts and IDs
- Campaign owner verification for updates
- Immutable campaign data (except raised_amount and status)

## Testing

Run the test suite:
```bash
cargo test -- --nocapture
```

Tests cover:
- Contract initialization
- Campaign creation
- Donation processing
- Campaign completion
- Pagination
