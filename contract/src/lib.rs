#![no_std]

use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, Vec, symbol_short};

// Campaign status enum
#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum CampaignStatus {
    Active,
    Completed,
    Cancelled,
}

// Campaign data structure
#[contracttype]
#[derive(Clone, Debug)]
pub struct Campaign {
    pub id: u64,
    pub owner: Address,
    pub patient_name: String,
    pub title: String,
    pub description: String,
    pub target_amount: i128,
    pub raised_amount: i128,
    pub image_url: String,
    pub status: CampaignStatus,
    pub created_at: u64,
}

// Storage keys
#[contracttype]
pub enum DataKey {
    Admin,
    CampaignCount,
    Campaign(u64),
}

#[contract]
pub struct StellarCareContract;

#[contractimpl]
impl StellarCareContract {
    
    /// Initialize the contract with an admin address
    pub fn initialize(env: Env, admin: Address) {
        // Ensure not already initialized
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("Already initialized");
        }
        
        // Set admin
        env.storage().instance().set(&DataKey::Admin, &admin);
        
        // Initialize campaign counter
        env.storage().instance().set(&DataKey::CampaignCount, &0u64);
    }
    
    /// Create a new campaign
    pub fn create_campaign(
        env: Env,
        owner: Address,
        patient_name: String,
        title: String,
        description: String,
        target_amount: i128,
        image_url: String,
    ) -> u64 {
        // Require owner authorization
        owner.require_auth();
        
        // Validate inputs
        if target_amount <= 0 {
            panic!("Target amount must be positive");
        }
        
        // Get and increment campaign count
        let mut count: u64 = env.storage().instance()
            .get(&DataKey::CampaignCount)
            .unwrap_or(0);
        
        count += 1;
        
        // Create campaign
        let campaign = Campaign {
            id: count,
            owner: owner.clone(),
            patient_name,
            title,
            description,
            target_amount,
            raised_amount: 0,
            image_url,
            status: CampaignStatus::Active,
            created_at: env.ledger().timestamp(),
        };
        
        // Store campaign
        env.storage().instance().set(&DataKey::Campaign(count), &campaign);
        env.storage().instance().set(&DataKey::CampaignCount, &count);
        
        // Emit event
        env.events().publish((symbol_short!("created"), count), owner);
        
        count
    }
    
    /// Donate to a campaign
    pub fn donate(
        env: Env,
        campaign_id: u64,
        donor: Address,
        amount: i128,
    ) {
        // Require donor authorization
        donor.require_auth();
        
        // Validate amount
        if amount <= 0 {
            panic!("Donation amount must be positive");
        }
        
        // Get campaign
        let mut campaign: Campaign = env.storage().instance()
            .get(&DataKey::Campaign(campaign_id))
            .expect("Campaign not found");
        
        // Check if campaign is active
        if campaign.status != CampaignStatus::Active {
            panic!("Campaign is not active");
        }
        
        // Update raised amount
        campaign.raised_amount += amount;
        
        // Check if target reached
        if campaign.raised_amount >= campaign.target_amount {
            campaign.status = CampaignStatus::Completed;
        }
        
        // Store updated campaign
        env.storage().instance().set(&DataKey::Campaign(campaign_id), &campaign);
        
        // Transfer tokens from donor to campaign owner
        // Note: In production, this would use token.transfer()
        // For this demo, we assume the transfer happens off-chain via Stellar SDK
        
        // Emit event
        env.events().publish(
            (symbol_short!("donated"), campaign_id),
            (donor, amount)
        );
    }
    
    /// Get campaign by ID
    pub fn get_campaign(env: Env, campaign_id: u64) -> Option<Campaign> {
        env.storage().instance().get(&DataKey::Campaign(campaign_id))
    }
    
    /// Get total number of campaigns
    pub fn get_campaign_count(env: Env) -> u64 {
        env.storage().instance()
            .get(&DataKey::CampaignCount)
            .unwrap_or(0)
    }
    
    /// List campaigns with pagination
    pub fn list_campaigns(env: Env, start: u64, limit: u64) -> Vec<Campaign> {
        let count = Self::get_campaign_count(env.clone());
        let mut campaigns = Vec::new(&env);
        
        let end = if start + limit > count {
            count
        } else {
            start + limit
        };
        
        for i in start..end {
            if let Some(campaign) = env.storage().instance().get(&DataKey::Campaign(i + 1)) {
                campaigns.push_back(campaign);
            }
        }
        
        campaigns
    }
    
    /// Update campaign status (only owner)
    pub fn update_campaign_status(
        env: Env,
        campaign_id: u64,
        new_status: CampaignStatus,
    ) {
        // Get campaign
        let mut campaign: Campaign = env.storage().instance()
            .get(&DataKey::Campaign(campaign_id))
            .expect("Campaign not found");
        
        // Require owner authorization
        campaign.owner.require_auth();
        
        // Update status
        campaign.status = new_status;
        
        // Store updated campaign
        env.storage().instance().set(&DataKey::Campaign(campaign_id), &campaign);
        
        // Emit event
        env.events().publish(
            (symbol_short!("updated"), campaign_id),
            campaign.owner
        );
    }
}

#[cfg(test)]
mod test;
