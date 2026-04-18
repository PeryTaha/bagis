'use client'

import { useState } from 'react'
import { sendXLMPayment, isValidStellarAddress, formatXLM } from '@/services/payment'
import { getWalletAddress } from '@/services/stellar'

export default function TestPayment() {
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [memo, setMemo] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handleSendPayment = async () => {
    try {
      setLoading(true)
      setResult(null)

      // Validate inputs
      if (!isValidStellarAddress(recipient)) {
        setResult({ success: false, message: 'Invalid Stellar address' })
        return
      }

      const amountNum = parseFloat(amount)
      if (isNaN(amountNum) || amountNum <= 0) {
        setResult({ success: false, message: 'Invalid amount' })
        return
      }

      // Get sender address
      const senderAddress = await getWalletAddress()
      if (!senderAddress) {
        setResult({ success: false, message: 'Please connect your wallet first' })
        return
      }

      // Send payment
      const paymentResult = await sendXLMPayment(
        senderAddress,
        recipient,
        amount,
        memo || undefined
      )

      setResult(paymentResult)

      if (paymentResult.success) {
        // Clear form on success
        setRecipient('')
        setAmount('')
        setMemo('')
      }
    } catch (error: any) {
      setResult({ success: false, message: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold mb-6">Test XLM Payment</h1>
        
        <div className="space-y-4">
          {/* Recipient */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Recipient Address
            </label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none font-mono text-sm"
            />
            {recipient && !isValidStellarAddress(recipient) && (
              <p className="text-xs text-red-600 mt-1">Invalid Stellar address format</p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Amount (XLM)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="10.00"
              min="0"
              step="0.01"
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
            />
          </div>

          {/* Memo */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Memo (Optional)
            </label>
            <input
              type="text"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="Payment description"
              maxLength={28}
              className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
            />
            <p className="text-xs text-gray-500 mt-1">Max 28 characters</p>
          </div>

          {/* Send Button */}
          <button
            onClick={handleSendPayment}
            disabled={loading || !recipient || !amount}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Sending...
              </span>
            ) : (
              'Send Payment'
            )}
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className={`mt-6 p-4 rounded-lg ${
            result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
          }`}>
            <p className={`font-semibold ${result.success ? 'text-green-800' : 'text-red-800'}`}>
              {result.success ? '✅ Success!' : '❌ Failed'}
            </p>
            <p className={`text-sm mt-1 ${result.success ? 'text-green-700' : 'text-red-700'}`}>
              {result.message}
            </p>
            {result.success && result.hash && (
              <div className="mt-2">
                <p className="text-xs text-green-600">Transaction Hash:</p>
                <a
                  href={`https://stellar.expert/explorer/testnet/tx/${result.hash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-blue-600 hover:underline break-all"
                >
                  {result.hash}
                </a>
              </div>
            )}
          </div>
        )}

        {/* Info */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            ⚠️ <strong>Testnet Only:</strong> This sends real transactions on Stellar testnet using test XLM.
          </p>
          <p className="text-xs text-yellow-700 mt-2">
            Get test XLM from: <a href="https://laboratory.stellar.org/#account-creator?network=test" target="_blank" rel="noopener noreferrer" className="underline">Stellar Laboratory</a>
          </p>
        </div>

        {/* Quick Test Addresses */}
        <div className="mt-6">
          <p className="text-sm font-semibold mb-2">Quick Test (Testnet Addresses):</p>
          <div className="space-y-2">
            <button
              onClick={() => setRecipient('GAIH3ULLFQ4DGSECF2AR555KZ4KNDGEKN4AFI4SU2M7B43MGK3QJZNSR')}
              className="text-xs text-blue-600 hover:underline"
            >
              Use Test Address 1
            </button>
            <br />
            <button
              onClick={() => setRecipient('GCDNJUBQSX7AJWLJACMJ7I4BC3Z47BQUTMHEICZLE6MU4KQBRYG5JY6B')}
              className="text-xs text-blue-600 hover:underline"
            >
              Use Test Address 2
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
