/**
 * Direct Stellar payment utilities
 * These functions handle XLM transfers via Freighter wallet
 */

import * as StellarSdk from '@stellar/stellar-sdk'
import { signTransaction } from './stellar'

const HORIZON_URL = process.env.NEXT_PUBLIC_STELLAR_HORIZON_URL || 'https://horizon-testnet.stellar.org'
const NETWORK_PASSPHRASE = StellarSdk.Networks.TESTNET

/**
 * Send XLM payment from one account to another
 * This is the core payment function used for donations
 */
export async function sendXLMPayment(
  fromAddress: string,
  toAddress: string,
  amount: string,
  memo?: string
): Promise<{ success: boolean; hash: string; message: string }> {
  try {
    const server = new StellarSdk.Horizon.Server(HORIZON_URL)
    
    // Load sender account
    const account = await server.loadAccount(fromAddress)
    
    // Build transaction
    const transaction = new StellarSdk.TransactionBuilder(account, {
      fee: StellarSdk.BASE_FEE,
      networkPassphrase: NETWORK_PASSPHRASE,
    })
      .addOperation(
        StellarSdk.Operation.payment({
          destination: toAddress,
          asset: StellarSdk.Asset.native(),
          amount: amount,
        })
      )
      .setTimeout(180)
    
    // Add memo if provided
    if (memo) {
      transaction.addMemo(StellarSdk.Memo.text(memo))
    }
    
    const builtTx = transaction.build()
    
    // Sign with Freighter
    const signedXdr = await signTransaction(builtTx.toXDR())
    const signedTx = StellarSdk.TransactionBuilder.fromXDR(
      signedXdr,
      NETWORK_PASSPHRASE
    ) as StellarSdk.Transaction
    
    // Submit to network
    const result = await server.submitTransaction(signedTx)
    
    return {
      success: true,
      hash: result.hash,
      message: 'Payment successful',
    }
  } catch (error: any) {
    console.error('Payment error:', error)
    
    // Parse error messages
    let message = 'Payment failed'
    
    if (error.response?.data?.extras?.result_codes) {
      const codes = error.response.data.extras.result_codes
      if (codes.transaction === 'tx_insufficient_balance') {
        message = 'Insufficient XLM balance'
      } else if (codes.transaction === 'tx_bad_auth') {
        message = 'Transaction not authorized'
      } else {
        message = `Transaction failed: ${codes.transaction}`
      }
    } else if (error.message?.includes('user declined')) {
      message = 'Transaction cancelled by user'
    }
    
    return {
      success: false,
      hash: '',
      message,
    }
  }
}

/**
 * Check if an account exists on the network
 */
export async function checkAccountExists(address: string): Promise<boolean> {
  try {
    const server = new StellarSdk.Horizon.Server(HORIZON_URL)
    await server.loadAccount(address)
    return true
  } catch (error) {
    return false
  }
}

/**
 * Get account balance in XLM
 */
export async function getAccountBalance(address: string): Promise<string> {
  try {
    const server = new StellarSdk.Horizon.Server(HORIZON_URL)
    const account = await server.loadAccount(address)
    
    const xlmBalance = account.balances.find(
      (balance: any) => balance.asset_type === 'native'
    )
    
    return xlmBalance ? xlmBalance.balance : '0'
  } catch (error) {
    console.error('Error fetching balance:', error)
    return '0'
  }
}

/**
 * Get transaction history for an account
 */
export async function getTransactionHistory(
  address: string,
  limit: number = 10
): Promise<any[]> {
  try {
    const server = new StellarSdk.Horizon.Server(HORIZON_URL)
    const transactions = await server
      .transactions()
      .forAccount(address)
      .limit(limit)
      .order('desc')
      .call()
    
    return transactions.records
  } catch (error) {
    console.error('Error fetching transaction history:', error)
    return []
  }
}

/**
 * Get payment operations for an account
 */
export async function getPaymentHistory(
  address: string,
  limit: number = 10
): Promise<any[]> {
  try {
    const server = new StellarSdk.Horizon.Server(HORIZON_URL)
    const payments = await server
      .payments()
      .forAccount(address)
      .limit(limit)
      .order('desc')
      .call()
    
    return payments.records.filter((record: any) => record.type === 'payment')
  } catch (error) {
    console.error('Error fetching payment history:', error)
    return []
  }
}

/**
 * Validate Stellar address format
 */
export function isValidStellarAddress(address: string): boolean {
  try {
    StellarSdk.StrKey.decodeEd25519PublicKey(address)
    return address.startsWith('G') && address.length === 56
  } catch {
    return false
  }
}

/**
 * Format XLM amount for display
 */
export function formatXLM(amount: number | string): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 7,
  })
}

/**
 * Convert stroops to XLM
 */
export function stroopsToXLM(stroops: number): number {
  return stroops / 10000000
}

/**
 * Convert XLM to stroops
 */
export function xlmToStroops(xlm: number): number {
  return Math.floor(xlm * 10000000)
}
