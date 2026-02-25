'use client'

import { Building2, MapPin, DollarSign, ExternalLink } from 'lucide-react'

interface CompanyCardProps {
  company: {
    id: string
    name: string
    country?: string | null
    city?: string | null
    productCategory?: string | null
    valuation?: string | null
    fundingStage?: string | null
    website?: string | null
    sector: {
      name: string
      code: string
    }
    subCategories: {
      name: string
    }[]
  }
}

const sectorColors: Record<string, string> = {
  marketing_ai: 'bg-violet-100 text-violet-700 border-violet-200',
  medical_ai: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  industrial_ai: 'bg-amber-100 text-amber-700 border-amber-200',
  media_ai: 'bg-rose-100 text-rose-700 border-rose-200',
  general_ai: 'bg-blue-100 text-blue-700 border-blue-200',
  gaming_ai: 'bg-pink-100 text-pink-700 border-pink-200',
}

export function CompanyCard({ company }: CompanyCardProps) {
  const sectorColor = sectorColors[company.sector.code] || 'bg-slate-100 text-slate-700'

  return (
    <div className="card group cursor-pointer">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
            {company.name}
          </h3>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-2 border ${sectorColor}`}>
            {company.sector.name}
          </span>
        </div>
        
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <ExternalLink className="w-5 h-5 text-slate-400" />
        </div>
      </div>

      {/* Info */}
      <div className="space-y-3">
        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <MapPin className="w-4 h-4 text-slate-400" />
          <span>{company.country} · {company.city}</span>
        </div>

        {/* Product Category */}
        {company.productCategory && (
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Building2 className="w-4 h-4 text-slate-400" />
            <span>{company.productCategory}</span>
          </div>
        )}

        {/* Valuation */}
        {company.valuation && (
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="w-4 h-4 text-slate-400" />
            <span className="font-medium text-slate-900">{company.valuation}</span>
            {company.fundingStage && (
              <span className="text-slate-500">· {company.fundingStage}</span>
            )}
          </div>
        )}
      </div>

      {/* Sub Categories */}
      {company.subCategories.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="flex flex-wrap gap-1.5">
            {company.subCategories.slice(0, 3).map((sub) => (
              <span
                key={sub.name}
                className="px-2 py-0.5 bg-slate-50 text-slate-600 text-xs rounded-md"
              >
                {sub.name}
              </span>
            ))}
            {company.subCategories.length > 3 && (
              <span className="px-2 py-0.5 text-slate-400 text-xs">
                +{company.subCategories.length - 3}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
