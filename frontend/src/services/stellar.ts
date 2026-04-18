// Freighter wallet - direct window API, no package needed

declare global {
  interface Window {
    freighterApi?: any
  }
}

const WALLET_KEY = 'medidonate_wallet'

export async function connectWallet(): Promise<string> {
  // Try Freighter first
  if (typeof window !== 'undefined' && window.freighterApi) {
    try {
      await window.freighterApi.requestAccess()
      const key = await window.freighterApi.getPublicKey()
      localStorage.setItem(WALLET_KEY, key)
      return key
    } catch (e) {
      throw e
    }
  }
  throw new Error('NO_FREIGHTER')
}

export function disconnectWallet(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(WALLET_KEY)
  }
}

export async function getWalletAddress(): Promise<string | null> {
  if (typeof window === 'undefined') return null
  
  // Check localStorage first (persists across components)
  const saved = localStorage.getItem(WALLET_KEY)
  if (saved) return saved
  
  // Try Freighter
  if (window.freighterApi) {
    try {
      const connected = await window.freighterApi.isConnected()
      if (connected) {
        const key = await window.freighterApi.getPublicKey()
        localStorage.setItem(WALLET_KEY, key)
        return key
      }
    } catch (e) {}
  }
  
  return null
}

export async function getWalletBalance(address: string): Promise<string> {
  try {
    const r = await fetch(`https://horizon-testnet.stellar.org/accounts/${address}`)
    if (!r.ok) return '0'
    const data = await r.json()
    const xlm = data.balances?.find((b: any) => b.asset_type === 'native')
    return xlm ? xlm.balance : '0'
  } catch (e) {
    return '0'
  }
}

export async function signTransaction(xdr: string): Promise<string> {
  if (!window.freighterApi) throw new Error('Freighter not found')
  return await window.freighterApi.signTransaction(xdr, {
    network: 'TESTNET',
    networkPassphrase: 'Test SDF Network ; September 2015',
  })
}
