'use client'

import { useState } from 'react'
import { Campaign } from '@/types'
import { donate } from '@/services/contract'
import { getWalletAddress } from '@/services/stellar'

interface DonateModalProps {
  campaign: Campaign
  onClose: () => void
  onSuccess: () => void
}

export default function DonateModal({ campaign, onClose, onSuccess }: DonateModalProps) {
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const presetAmounts = [10, 25, 50, 100]

  const handleDonate = async () => {
    try {
      setLoading(true)
      setError(null)

      const donationAmount = parseFloat(amount)
      if (isNaN(donationAmount) || donationAmount <= 0) {
        setError('Please enter a valid amount')
        return
      }

      // Minimum donation check
      if (donationAmount < 1) {
        setError('Minimum donation is 1 XLM')
        return
      }

      const walletAddress = await getWalletAddress()
      if (!walletAddress) {
        setError('Please connect your wallet first')
        return
      }

      // Check if campaign owner address is valid
      if (!campaign.owner || campaign.owner.startsWith('GXXX')) {
        setError('⚠️ Demo mode: Campaign owner address not configured. In production, this would send XLM to the campaign owner.')
        
        // Simulate success for demo
        setTimeout(() => {
          alert(`✅ Demo: Would have sent ${donationAmount} XLM to campaign owner!\n\nIn production:\n- XLM transfers from your wallet\n- Goes to campaign owner\n- Smart contract updates state\n- Transaction recorded on blockchain`)
          onSuccess()
        }, 2000)
        return
      }

      // Convert XLM to stroops (1 XLM = 10^7 stroops)
      const stroops = Math.floor(donationAmount * 10000000)

      // Process donation (sends real XLM via Freighter)
      await donate(campaign.id, walletAddress, stroops)

      alert(`✅ Successfully donated ${donationAmount} XLM!\n\nTransaction confirmed on Stellar testnet. 🎉`)
      onSuccess()
    } catch (err: any) {
      console.error('Donation error:', err)
      setError(err.message || 'Failed to process donation. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 animate-fadeIn">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold">Bağış Yap</h2>
            <p className="text-sm text-gray-600 mt-1">{campaign.title}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Campaign Info */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">Mevcut Durum</p>
              <p className="text-lg font-semibold text-blue-600">
                {campaign.raised_amount.toLocaleString()} XLM
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Hedef</p>
              <p className="text-lg font-semibold">
                {campaign.target_amount.toLocaleString()} XLM
              </p>
            </div>
          </div>
        </div>

        {/* Preset Amounts */}
        <div className="mb-4">
          <p className="text-sm font-semibold mb-2">Hızlı Seçim</p>
          <div className="grid grid-cols-4 gap-2">
            {presetAmounts.map((preset) => (
              <button
                key={preset}
                onClick={() => setAmount(preset.toString())}
                className={`py-2 px-3 rounded-lg border-2 transition-colors ${
                  amount === preset.toString()
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                {preset} XLM
              </button>
            ))}
          </div>
        </div>

        {/* Custom Amount */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2">
            Özel Miktar (XLM)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Miktar girin"
            min="0"
            step="0.01"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none"
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {/* Info */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-6">
          <p className="text-xs font-semibold text-yellow-800 mb-2">
            ⚠️ Güvenli Bağış İçin Kontrol Listesi:
          </p>
          <ul className="text-xs text-yellow-700 space-y-1">
            <li className="flex items-start gap-2">
              <span>✓</span>
              <span>Kampanya sahibinin cüzdan adresini blockchain'de kontrol ettim</span>
            </li>
            <li className="flex items-start gap-2">
              <span>✓</span>
              <span>Kampanya hikayesi gerçekçi ve detaylı</span>
            </li>
            <li className="flex items-start gap-2">
              <span>✓</span>
              <span>Şüpheli bir durum görmüyorum</span>
            </li>
            <li className="flex items-start gap-2">
              <span>✓</span>
              <span>Bağış miktarı bütçeme uygun</span>
            </li>
          </ul>
          <div className="mt-3 pt-3 border-t border-yellow-300">
            <a
              href={`https://stellar.expert/explorer/testnet/account/${campaign.owner}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-600 hover:underline font-semibold flex items-center gap-1"
            >
              🔍 Kampanya Sahibini Blockchain'de İncele →
            </a>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6">
          <p className="text-xs text-blue-800">
            💡 <strong>Blockchain Şeffaflığı:</strong> Tüm bağışlar Stellar blockchain'de kayıtlıdır. 
            Paranın nereye gittiğini herkes görebilir.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
            disabled={loading}
          >
            İptal
          </button>
          <button
            onClick={handleDonate}
            disabled={loading || !amount}
            className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                İşleniyor...
              </span>
            ) : (
              `${amount || '0'} XLM Bağışla`
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
