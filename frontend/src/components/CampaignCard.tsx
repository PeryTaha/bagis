'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Campaign } from '@/types'
import ProgressBar from './ProgressBar'

interface CampaignCardProps {
  campaign: Campaign
}

export default function CampaignCard({ campaign }: CampaignCardProps) {
  const progress = (campaign.raised_amount / campaign.target_amount) * 100

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 animate-fadeIn">
      {/* Image */}
      <div className="relative h-48 w-full">
        <Image
          src={campaign.image_url}
          alt={campaign.title}
          fill
          className="object-cover"
        />
        <div className="absolute top-2 right-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            campaign.status === 'Active' ? 'bg-green-500 text-white' :
            campaign.status === 'Completed' ? 'bg-blue-500 text-white' :
            'bg-gray-500 text-white'
          }`}>
            {campaign.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
          {campaign.title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-1">
          👤 {campaign.patient_name}
        </p>
        
        {/* Blockchain Doğrulanabilir Badge */}
        <div className="mb-3">
          <span className="inline-flex items-center gap-1 text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full border border-green-200">
            ✓ Blockchain'de Doğrulanabilir
          </span>
        </div>

        <p className="text-sm text-gray-700 mb-4 line-clamp-2">
          {campaign.description}
        </p>

        {/* Progress */}
        <div className="mb-4">
          <ProgressBar 
            current={campaign.raised_amount} 
            target={campaign.target_amount} 
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-sm font-semibold text-blue-600">
              {campaign.raised_amount.toLocaleString()} XLM
            </span>
            <span className="text-xs text-gray-500">
              of {campaign.target_amount.toLocaleString()} XLM
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {progress.toFixed(1)}% funded
          </p>
        </div>

        {/* Action Button */}
        <Link href={`/campaign/${campaign.id}`}>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
            Detayları Gör
          </button>
        </Link>
      </div>
    </div>
  )
}
