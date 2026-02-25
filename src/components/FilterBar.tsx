'use client'

import { useState } from 'react'
import { Search, Filter } from 'lucide-react'

interface FilterBarProps {
  sectors: {
    id: string
    code: string
    name: string
    color?: string | null
  }[]
}

export function FilterBar({ sectors }: FilterBarProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSector, setSelectedSector] = useState('all')

  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="搜索企业名称、产品..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl
                         focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
                         transition-all"
            />
          </div>

          {/* Sector Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-slate-400" />
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl
                         focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
                         transition-all cursor-pointer"
            >
              <option value="all">全部板块</option>
              {sectors.map((sector) => (
                <option key={sector.id} value={sector.code}>
                  {sector.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
