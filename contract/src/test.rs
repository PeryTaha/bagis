#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env, String};

#[test]
fn test_initialize() {
    let env = Env::default();
    let contract_id = env.register_contract(None, StellarCareContract);
    let client = StellarCareContractClient::new(&env, &contract_id);
    
    let admin = Address::generate(&env);
    
    client.initialize(&admin);
    
    let count = client.get_campaign_count();
    assert_eq!(count, 0);
}

#[test]
fn test_create_campaign() {
    let env = Env::default();
    env.mock_all_auths();
    
    let contract_id = env.register_contract(None, StellarCareContract);
    let client = StellarCareContractClient::new(&env, &contract_id);
    
    let admin = Address::generate(&env);
    let owner = Address::generate(&env);
    
    client.initialize(&admin);
    
    let campaign_id = client.create_campaign(
        &owner,
        &String::from_str(&env, "John Doe"),
        &String::from_str(&env, "Help John Fight Cancer"),
        &String::from_str(&env, "John needs urgent medical treatment..."),
        &1000_0000000, // 1000 XLM
        &String::from_str(&env, "https://example.com/image.jpg"),
    );
    
    assert_eq!(campaign_id, 1);
    
    let campaign = client.get_campaign(&campaign_id).unwrap();
    assert_eq!(campaign.id, 1);
    assert_eq!(campaign.raised_amount, 0);
    assert_eq!(campaign.status, CampaignStatus::Active);
}

#[test]
fn test_donate() {
    let env = Env::default();
    env.mock_all_auths();
    
    let contract_id = env.register_contract(None, StellarCareContract);
    let client = StellarCareContractClient::new(&env, &contract_id);
    
    let admin = Address::generate(&env);
    let owner = Address::generate(&env);
    let donor = Address::generate(&env);
    
    client.initialize(&admin);
    
    let campaign_id = client.create_campaign(
        &owner,
        &String::from_str(&env, "Jane Smith"),
        &String::from_str(&env, "Help Jane"),
        &String::from_str(&env, "Description..."),
        &1000_0000000,
        &String::from_str(&env, "https://example.com/image.jpg"),
    );
    
    // Donate
    client.donate(&campaign_id, &donor, &100_0000000); // 100 XLM
    
    let campaign = client.get_campaign(&campaign_id).unwrap();
    assert_eq!(campaign.raised_amount, 100_0000000);
    assert_eq!(campaign.status, CampaignStatus::Active);
}

#[test]
fn test_campaign_completion() {
    let env = Env::default();
    env.mock_all_auths();
    
    let contract_id = env.register_contract(None, StellarCareContract);
    let client = StellarCareContractClient::new(&env, &contract_id);
    
    let admin = Address::generate(&env);
    let owner = Address::generate(&env);
    let donor = Address::generate(&env);
    
    client.initialize(&admin);
    
    let campaign_id = client.create_campaign(
        &owner,
        &String::from_str(&env, "Test Patient"),
        &String::from_str(&env, "Test Campaign"),
        &String::from_str(&env, "Description..."),
        &1000_0000000, // Target: 1000 XLM
        &String::from_str(&env, "https://example.com/image.jpg"),
    );
    
    // Donate enough to complete
    client.donate(&campaign_id, &donor, &1000_0000000);
    
    let campaign = client.get_campaign(&campaign_id).unwrap();
    assert_eq!(campaign.status, CampaignStatus::Completed);
}

#[test]
fn test_list_campaigns() {
    let env = Env::default();
    env.mock_all_auths();
    
    let contract_id = env.register_contract(None, StellarCareContract);
    let client = StellarCareContractClient::new(&env, &contract_id);
    
    let admin = Address::generate(&env);
    let owner = Address::generate(&env);
    
    client.initialize(&admin);
    
    // Create multiple campaigns
    for i in 1..=5 {
        client.create_campaign(
            &owner,
            &String::from_str(&env, "Patient"),
            &String::from_str(&env, "Campaign"),
            &String::from_str(&env, "Description"),
            &(i as i128 * 100_0000000),
            &String::from_str(&env, "https://example.com/image.jpg"),
        );
    }
    
    let campaigns = client.list_campaigns(&0, &3);
    assert_eq!(campaigns.len(), 3);
    
    let all_campaigns = client.list_campaigns(&0, &10);
    assert_eq!(all_campaigns.len(), 5);
}
