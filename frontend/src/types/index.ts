export interface Campaign {
  id: number
  owner: string
  patient_name: string
  title: string
  description: string
  target_amount: number
  raised_amount: number
  image_url: string
  status: 'Active' | 'Completed' | 'Cancelled'
  created_at: number
}

export interface WalletState {
  address: string | null
  balance: string
  connected: boolean
}
