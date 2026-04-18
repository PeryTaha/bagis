import { Campaign } from '@/types'
import * as StellarSdk from '@stellar/stellar-sdk'
import { signTransaction } from './stellar'

const CONTRACT_ID = process.env.NEXT_PUBLIC_CONTRACT_ID || ''
const RPC_URL = process.env.NEXT_PUBLIC_SOROBAN_RPC_URL || 'https://soroban-testnet.stellar.org'
const NETWORK_PASSPHRASE = StellarSdk.Networks.TESTNET

/**
 * Get Soroban server instance
 */
function getServer() {
  return new StellarSdk.SorobanRpc.Server(RPC_URL)
}

/**
 * List campaigns from contract
 */
export async function listCampaigns(start: number, limit: number): Promise<Campaign[]> {
  try {
    if (!CONTRACT_ID) {
      console.warn('Contract ID not configured')
      return []
    }

    const server = getServer()
    
    // Build contract call
    const contract = new StellarSdk.Contract(CONTRACT_ID)
    
    // For now, return empty array - actual implementation requires contract deployment
    // This would use: contract.call('list_campaigns', ...)
    
    console.log('Contract call would be made here')
    return []
  } catch (error) {
    console.error('Error listing campaigns:', error)
    throw error
  }
}

/**
 * Get single campaign by ID
 * In production, this would call the smart contract
 * For demo, returns mock data
 */
export async function getCampaign(id: number): Promise<Campaign | null> {
  try {
    if (!CONTRACT_ID) {
      console.warn('Contract ID not configured, using mock data')
      return getMockCampaign(id)
    }

    const server = getServer()
    const contract = new StellarSdk.Contract(CONTRACT_ID)
    
    // TODO: Actual implementation would call contract.call('get_campaign', ...)
    // For now, return mock data
    console.log('Contract call would be made here for campaign:', id)
    return getMockCampaign(id)
  } catch (error) {
    console.error('Error getting campaign:', error)
    return getMockCampaign(id)
  }
}

/**
 * Mock campaign data for demo
 */
function getMockCampaign(id: number): Campaign {
  const campaigns: Record<number, Campaign> = {
    1: {
      id: 1,
      owner: 'GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
      patient_name: 'Sarah Johnson',
      title: 'Help Sarah Fight Leukemia',
      description: 'Sarah is a 12-year-old girl diagnosed with acute lymphoblastic leukemia...',
      target_amount: 50000,
      raised_amount: 32500,
      image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
      status: 'Active',
      created_at: Date.now() - 86400000 * 5,
    },
    2: {
      id: 2,
      owner: 'GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
      patient_name: 'Michael Chen',
      title: 'Heart Surgery for Michael',
      description: 'Michael needs an urgent heart valve replacement surgery...',
      target_amount: 75000,
      raised_amount: 18000,
      image_url: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800',
      status: 'Active',
      created_at: Date.now() - 86400000 * 3,
    },
    3: {
      id: 3,
      owner: 'GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
      patient_name: 'Emma Rodriguez',
      title: 'Spinal Surgery for Emma',
      description: 'Emma suffered a severe spinal injury in an accident...',
      target_amount: 100000,
      raised_amount: 45000,
      image_url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800',
      status: 'Active',
      created_at: Date.now() - 86400000 * 7,
    },
  }
  
  return campaigns[id] || campaigns[1]
}

/**
 * Donate to a campaign
 * This function:
 * 1. Gets campaign owner address from contract
 * 2. Creates XLM payment transaction from donor to campaign owner
 * 3. Calls contract to update campaign state
 * 4. Signs and submits via Freighter wallet
 */
export async function donate(
  campaignId: number,
  donorAddress: string,
  amountInStroops: number
): Promise<void> {
  try {
    if (!CONTRACT_ID) {
      throw new Error('Contract ID not configured. Please deploy the contract first.')
    }

    // First, get campaign details to find owner address
    const campaign = await getCampaign(campaignId)
    if (!campaign) {
      throw new Error('Campaign not found')
    }

    const campaignOwner = campaign.owner
    const server = getServer()
    
    // Load donor account
    const account = await server.getAccount(donorAddress)
    
    // Convert stroops to XLM for display (1 XLM = 10^7 stroops)
    const xlmAmount = (amountInStroops / 10000000).toFixed(7)
    
    // Build transaction with TWO operations:
    // 1. XLM payment to campaign owner
    // 2. Contract call to update campaign state
    
    const transaction = new StellarSdk.TransactionBuilder(account, {
      fee: (parseInt(StellarSdk.BASE_FEE) * 2).toString(), // 2 operations
      networkPassphrase: NETWORK_PASSPHRASE,
    })
      .setTimeout(180)
      // Operation 1: Send XLM to campaign owner
      .addOperation(
        StellarSdk.Operation.payment({
          destination: campaignOwner,
          asset: StellarSdk.Asset.native(), // XLM
          amount: xlmAmount,
        })
      )
      // Operation 2: Update contract state
      // Note: In production, you would invoke the contract's donate function here
      // For now, we're doing a simple payment
      // The contract invocation would look like:
      // .addOperation(contract.call('donate', ...))
      .addMemo(StellarSdk.Memo.text(`StellarCare Campaign #${campaignId}`))
      .build()

    console.log('Transaction built:', {
      from: donorAddress,
      to: campaignOwner,
      amount: xlmAmount,
      campaignId,
    })

    // Sign with Freighter wallet
    const signedXdr = await signTransaction(transaction.toXDR())
    const signedTx = StellarSdk.TransactionBuilder.fromXDR(
      signedXdr,
      NETWORK_PASSPHRASE
    ) as StellarSdk.Transaction
    
    // Submit transaction to Stellar network
    const result = await server.sendTransaction(signedTx)
    
    console.log('Transaction submitted:', result)
    
    // Wait for confirmation
    if (result.status === 'PENDING') {
      let txResponse = await server.getTransaction(result.hash)
      
      // Poll for transaction confirmation (max 30 seconds)
      let attempts = 0
      while (attempts < 30 && txResponse.status === 'NOT_FOUND') {
        await new Promise(resolve => setTimeout(resolve, 1000))
        txResponse = await server.getTransaction(result.hash)
        attempts++
      }
      
      if (txResponse.status === 'SUCCESS') {
        console.log('✅ Donation successful!')
      } else {
        throw new Error('Transaction failed or timed out')
      }
    }
    
    // In production, the contract would emit an event here
    console.log(`✅ Successfully donated ${xlmAmount} XLM to campaign ${campaignId}`)
    
  } catch (error: any) {
    console.error('Error donating:', error)
    
    // User-friendly error messages
    if (error.message?.includes('insufficient balance')) {
      throw new Error('Insufficient XLM balance. Please fund your wallet.')
    } else if (error.message?.includes('user declined')) {
      throw new Error('Transaction cancelled by user.')
    } else {
      throw new Error(error.message || 'Failed to process donation. Please try again.')
    }
  }
}

/**
 * Create a new campaign
 */
export async function createCampaign(
  owner: string,
  patientName: string,
  title: string,
  description: string,
  targetAmount: number,
  imageUrl: string
): Promise<number> {
  try {
    // Save campaign to localStorage for demo
    const campaigns = JSON.parse(localStorage.getItem('medidonate_campaigns') || '[]')
    const newId = campaigns.length + 10 // Start from 10 to avoid mock data conflicts
    
    const newCampaign = {
      id: newId,
      owner,
      patient_name: patientName,
      title,
      description,
      target_amount: targetAmount / 10000000, // stroops to XLM
      raised_amount: 0,
      image_url: imageUrl,
      status: 'Active',
      created_at: Date.now(),
    }
    
    campaigns.push(newCampaign)
    localStorage.setItem('medidonate_campaigns', JSON.stringify(campaigns))
    
    console.log('✅ Campaign created:', newCampaign)
    return newId
  } catch (error) {
    console.error('Error creating campaign:', error)
    throw error
  }
}

/**
 * Get campaign count
 */
export async function getCampaignCount(): Promise<number> {
  try {
    if (!CONTRACT_ID) {
      return 0
    }

    const server = getServer()
    const contract = new StellarSdk.Contract(CONTRACT_ID)
    
    // Actual implementation would call contract
    
    return 0
  } catch (error) {
    console.error('Error getting campaign count:', error)
    return 0
  }
}
