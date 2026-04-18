'use client'

import { useState, useEffect } from 'react'
import { connectWallet, disconnectWallet, getWalletAddress, getWalletBalance } from '@/services/stellar'

export default function WalletConnect() {
  const [address, setAddress] = useState<string | null>(null)
  const [balance, setBalance] = useState<string>('0')
  const [loading, setLoading] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [showManual, setShowManual] = useState(false)
  const [manualAddr, setManualAddr] = useState('')

  useEffect(() => {
    setTimeout(async () => {
      const addr = await getWalletAddress()
      if (addr) { setAddress(addr); loadBalance(addr) }
    }, 500)
  }, [])

  const loadBalance = async (addr: string) => {
    const bal = await getWalletBalance(addr)
    setBalance(bal)
  }

  const handleConnect = async () => {
    setLoading(true)
    try {
      const addr = await connectWallet()
      setAddress(addr)
      loadBalance(addr)
    } catch (e: any) {
      // Freighter yok, manuel giriş göster
      setShowManual(true)
    } finally {
      setLoading(false)
    }
  }

  const handleManual = async () => {
    if (!manualAddr || manualAddr.length !== 56 || !manualAddr.startsWith('G')) {
      alert('Geçersiz adres! G ile başlamalı ve 56 karakter olmalı.')
      return
    }
    // localStorage'a kaydet ki diğer sayfalar da görsün
    localStorage.setItem('medidonate_wallet', manualAddr)
    setAddress(manualAddr)
    loadBalance(manualAddr)
    setShowManual(false)
  }

  const fmt = (addr: string) => `${addr.slice(0, 4)}...${addr.slice(-4)}`

  if (!address) {
    return (
      <div>
        {!showManual ? (
          <button
            onClick={handleConnect}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? <><div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" /> Bağlanıyor...</> : '👛 Cüzdan Bağla'}
          </button>
        ) : (
          <div className="bg-white border rounded-lg p-3 shadow-lg w-72">
            <p className="text-xs text-gray-500 mb-2">Stellar cüzdan adresinizi girin:</p>
            <input
              autoFocus
              type="text"
              value={manualAddr}
              onChange={e => setManualAddr(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleManual()}
              placeholder="GXXX..."
              className="w-full px-2 py-1 border rounded text-xs font-mono mb-2"
            />
            <div className="flex gap-2">
              <button onClick={handleManual} className="flex-1 bg-green-600 text-white text-xs py-1 rounded">Bağlan</button>
              <button onClick={() => setShowManual(false)} className="flex-1 bg-gray-200 text-gray-700 text-xs py-1 rounded">İptal</button>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="bg-green-50 hover:bg-green-100 text-green-800 font-semibold py-2 px-4 rounded-lg flex items-center gap-2 border border-green-200"
      >
        <span className="w-2 h-2 bg-green-500 rounded-full" />
        <span className="hidden sm:inline">{fmt(address)}</span>
        <span className="text-xs text-green-600">{parseFloat(balance).toFixed(2)} XLM</span>
      </button>

      {showDropdown && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setShowDropdown(false)} />
          <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border py-2 z-20">
            <div className="px-4 py-2 border-b">
              <p className="text-xs text-gray-500">Bağlı Adres</p>
              <p className="text-xs font-mono break-all mt-1">{address}</p>
            </div>
            <div className="px-4 py-2 border-b">
              <p className="text-xs text-gray-500">Bakiye</p>
              <p className="text-lg font-semibold">{parseFloat(balance).toFixed(4)} XLM</p>
            </div>
            <div className="px-4 py-2 border-b">
              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded">Testnet</span>
            </div>
            <button onClick={() => { disconnectWallet(); setAddress(null); setBalance('0'); setShowDropdown(false) }}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">
              Bağlantıyı Kes
            </button>
          </div>
        </>
      )}
    </div>
  )
}
