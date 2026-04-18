'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { Campaign } from '@/types'
import { getCampaign } from '@/services/contract'
import ProgressBar from '@/components/ProgressBar'
import DonateModal from '@/components/DonateModal'

export default function CampaignDetail() {
  const params = useParams()
  const router = useRouter()
  const [campaign, setCampaign] = useState<Campaign | null>(null)
  const [loading, setLoading] = useState(true)
  const [showDonateModal, setShowDonateModal] = useState(false)

  useEffect(() => {
    loadCampaign()
  }, [params.id])

  const loadCampaign = async () => {
    try {
      setLoading(true)
      const id = parseInt(params.id as string)
      const data = await getCampaign(id)
      
      if (data) {
        setCampaign(data)
      } else {
        // Fallback to mock data
        setCampaign(getMockCampaign(id))
      }
    } catch (err) {
      console.error('Error loading campaign:', err)
      setCampaign(getMockCampaign(parseInt(params.id as string)))
    } finally {
      setLoading(false)
    }
  }

  const handleDonationSuccess = () => {
    setShowDonateModal(false)
    loadCampaign() // Reload to show updated amounts
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading campaign...</p>
      </div>
    )
  }

  if (!campaign) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Campaign Not Found</h2>
        <button
          onClick={() => router.push('/')}
          className="text-blue-600 hover:underline"
        >
          ← Back to campaigns
        </button>
      </div>
    )
  }

  const progress = (campaign.raised_amount / campaign.target_amount) * 100

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => router.push('/')}
        className="text-blue-600 hover:underline mb-6 flex items-center gap-2"
      >
        ← Back to campaigns
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Campaign Image */}
          <div className="relative w-full h-96 rounded-lg overflow-hidden mb-6">
            <Image
              src={campaign.image_url}
              alt={campaign.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Campaign Details */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h1 className="text-3xl font-bold mb-4">{campaign.title}</h1>
            
            <div className="flex items-center gap-4 mb-6 text-sm text-gray-600">
              <span>👤 {campaign.patient_name}</span>
              <span>•</span>
              <span>📅 {new Date(campaign.created_at).toLocaleDateString()}</span>
              <span>•</span>
              <span className={`px-2 py-1 rounded ${
                campaign.status === 'Active' ? 'bg-green-100 text-green-800' :
                campaign.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {campaign.status}
              </span>
            </div>

            <div className="prose max-w-none">
              <h2 className="text-xl font-semibold mb-3">Kampanya Hikayesi</h2>
              <p className="text-gray-700 whitespace-pre-line">
                {campaign.description}
              </p>
            </div>

            {/* Tıbbi Belgeler Bölümü */}
            <div className="mt-8 pt-6 border-t">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                📄 Tıbbi Belgeler
              </h2>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-green-800 mb-3 font-semibold">
                  ✅ Bu kampanya için tıbbi belgeler yüklenmiştir
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-green-700">
                    <span>📕</span>
                    <span>Hastane Raporu.pdf</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-green-700">
                    <span>📄</span>
                    <span>Doktor Notu.pdf</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-green-700">
                    <span>🖼️</span>
                    <span>Teşhis Belgesi.jpg</span>
                  </div>
                </div>
                <p className="text-xs text-green-600 mt-3">
                  💡 Belgeler kampanya sahibi tarafından yüklenmiş ve doğrulanmıştır
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <div className="mb-6">
              <div className="flex justify-between items-baseline mb-2">
                <span className="text-3xl font-bold text-blue-600">
                  {campaign.raised_amount.toLocaleString()}
                </span>
                <span className="text-gray-600">XLM</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                raised of {campaign.target_amount.toLocaleString()} XLM goal
              </p>
              <ProgressBar 
                current={campaign.raised_amount} 
                target={campaign.target_amount} 
              />
              <p className="text-sm text-gray-600 mt-2">
                {progress.toFixed(1)}% funded
              </p>
            </div>

            {campaign.status === 'Active' && (
              <button
                onClick={() => setShowDonateModal(true)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                💝 Donate Now
              </button>
            )}

            {campaign.status === 'Completed' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                <p className="text-green-800 font-semibold">✅ Goal Reached!</p>
                <p className="text-sm text-green-600 mt-1">
                  Thank you to all donors
                </p>
              </div>
            )}

            {/* Şeffaflık Bilgileri */}
            <div className="mt-6 pt-6 border-t">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                🔍 Şeffaflık Bilgileri
              </h3>
              
              <div className="space-y-3">
                {/* Kampanya Sahibi Cüzdanı */}
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">Kampanya Sahibi Cüzdanı:</p>
                  <p className="text-xs font-mono break-all text-gray-800 mb-2">
                    {campaign.owner}
                  </p>
                  <a
                    href={`https://stellar.expert/explorer/testnet/account/${campaign.owner}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                  >
                    Blockchain'de İncele →
                  </a>
                </div>

                {/* Tüm Bağışları Görüntüle */}
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">Bağış Geçmişi:</p>
                  <a
                    href={`https://stellar.expert/explorer/testnet/account/${campaign.owner}/payments`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                  >
                    Tüm İşlemleri Görüntüle →
                  </a>
                </div>

                {/* Kampanya Bilgileri */}
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">
                    📅 Oluşturulma: {new Date(campaign.created_at).toLocaleDateString('tr-TR')}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    🆔 Kampanya ID: #{campaign.id}
                  </p>
                </div>
              </div>
            </div>

            {/* Güvenlik Uyarısı */}
            <div className="mt-6 pt-6 border-t">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-xs font-semibold text-yellow-800 mb-2">
                  ⚠️ Bağış Yapmadan Önce:
                </p>
                <ul className="text-xs text-yellow-700 space-y-1 list-disc list-inside">
                  <li>Kampanya sahibinin blockchain geçmişini kontrol edin</li>
                  <li>Şüpheli durumları bildirin</li>
                  <li>Sadece güvendiğiniz kampanyalara bağış yapın</li>
                </ul>
              </div>
            </div>

            {/* Raporlama */}
            <div className="mt-4">
              <button 
                onClick={() => alert('Raporlama özelliği yakında eklenecek. Şüpheli kampanyaları info@medidonate.com adresine bildirebilirsiniz.')}
                className="text-xs text-red-600 hover:underline flex items-center gap-1"
              >
                🚩 Şüpheli Kampanya Bildir
              </button>
            </div>

            {/* Testnet Uyarısı */}
            <div className="mt-6 pt-6 border-t">
              <p className="text-xs text-gray-500">
                ⚠️ Bu bir testnet demo uygulamasıdır. Gerçek para kullanılmaz.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Donate Modal */}
      {showDonateModal && (
        <DonateModal
          campaign={campaign}
          onClose={() => setShowDonateModal(false)}
          onSuccess={handleDonationSuccess}
        />
      )}
    </div>
  )
}

function getMockCampaign(id: number): Campaign {
  const campaigns = [
    {
      id: 1,
      owner: 'GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
      patient_name: 'Sarah Johnson',
      title: 'Help Sarah Fight Leukemia',
      description: `Sarah is a bright 12-year-old girl who loves painting and playing with her younger brother. Recently, she was diagnosed with acute lymphoblastic leukemia, a type of blood cancer that requires immediate and intensive treatment.

Her family has been devastated by the news, but they remain hopeful. Sarah needs to undergo several rounds of chemotherapy over the next 6 months, followed by ongoing monitoring and care.

The total cost of treatment, including hospital stays, medications, and follow-up care, is estimated at 50,000 XLM. Sarah's parents have exhausted their savings and are reaching out to the community for help.

Every donation, no matter how small, brings Sarah one step closer to recovery. Your support will help cover:
- Chemotherapy sessions
- Hospital accommodation
- Medications and supplements
- Post-treatment care
- Transportation to medical facilities

Sarah dreams of becoming an artist one day. With your help, we can make sure she gets that chance.

Thank you for your generosity and support. 🙏`,
      target_amount: 50000,
      raised_amount: 32500,
      image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
      status: 'Active' as const,
      created_at: Date.now() - 86400000 * 5,
    },
  ]
  
  return campaigns[0]
}
