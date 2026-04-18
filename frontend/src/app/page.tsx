'use client'

import { useEffect, useState } from 'react'
import CampaignCard from '@/components/CampaignCard'
import { Campaign } from '@/types'
import { listCampaigns } from '@/services/contract'

export default function Home() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadCampaigns()
  }, [])

  const loadCampaigns = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Load from localStorage first (user created campaigns)
      const localCampaigns = JSON.parse(localStorage.getItem('medidonate_campaigns') || '[]')
      const mockCampaigns = getMockCampaigns()
      
      // Merge: local campaigns first, then mock
      const allCampaigns = [...localCampaigns, ...mockCampaigns]
      setCampaigns(allCampaigns)
    } catch (err) {
      console.error('Error loading campaigns:', err)
      setCampaigns(getMockCampaigns())
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center mb-16 animate-fadeIn">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          MediDonate
        </h1>
        <p className="text-xl text-gray-600 mb-2">
          Stellar Üzerinde Merkezi Olmayan Tıbbi Bağış Platformu
        </p>
        <p className="text-sm text-gray-500">
          🔒 Şeffaf • 🌍 Sınırsız • ⚡ Anında
        </p>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-3xl font-bold text-blue-600">{campaigns.length}</div>
          <div className="text-gray-600 mt-2">Aktif Kampanya</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-3xl font-bold text-green-600">
            {campaigns.reduce((sum, c) => sum + c.raised_amount, 0).toLocaleString()}
          </div>
          <div className="text-gray-600 mt-2">Toplanan XLM</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="text-3xl font-bold text-purple-600">
            {campaigns.reduce((sum, c) => sum + 1, 0)}
          </div>
          <div className="text-gray-600 mt-2">Bağışçı</div>
        </div>
      </section>

      {/* Campaigns Section */}
      <section>
        <h2 className="text-3xl font-bold mb-8">Aktif Kampanyalar</h2>

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Kampanyalar yükleniyor...</p>
          </div>
        )}

        {error && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800">{error}</p>
            <p className="text-sm text-yellow-600 mt-2">Aşağıda demo veriler gösteriliyor.</p>
          </div>
        )}

        {!loading && campaigns.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600 text-lg">Henüz kampanya yok.</p>
            <p className="text-gray-500 text-sm mt-2">İlk kampanyayı siz oluşturun!</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      </section>
    </div>
  )
}

// Mock data for demo purposes
function getMockCampaigns(): Campaign[] {
  return [
    {
      id: 1,
      owner: 'GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
      patient_name: 'Sarah Johnson',
      title: 'Help Sarah Fight Leukemia',
      description: 'Sarah is a 12-year-old girl diagnosed with acute lymphoblastic leukemia. She needs urgent chemotherapy treatment...',
      target_amount: 50000,
      raised_amount: 32500,
      image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
      status: 'Active',
      created_at: Date.now() - 86400000 * 5,
    },
    {
      id: 2,
      owner: 'GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
      patient_name: 'Michael Chen',
      title: 'Heart Surgery for Michael',
      description: 'Michael needs an urgent heart valve replacement surgery. The procedure costs are beyond his family\'s means...',
      target_amount: 75000,
      raised_amount: 18000,
      image_url: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800',
      status: 'Active',
      created_at: Date.now() - 86400000 * 3,
    },
    {
      id: 3,
      owner: 'GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
      patient_name: 'Emma Rodriguez',
      title: 'Spinal Surgery for Emma',
      description: 'Emma suffered a severe spinal injury in an accident. She needs corrective surgery to walk again...',
      target_amount: 100000,
      raised_amount: 45000,
      image_url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800',
      status: 'Active',
      created_at: Date.now() - 86400000 * 7,
    },
  ]
}
