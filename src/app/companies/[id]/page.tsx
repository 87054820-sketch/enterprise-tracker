import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { MapPin, DollarSign, Building2, Globe, Calendar, Users } from 'lucide-react'
import Link from 'next/link'

// 生成静态参数
export async function generateStaticParams() {
  const companies = await prisma.company.findMany({
    select: { id: true }
  })
  
  return companies.map((company) => ({
    id: company.id
  }))
}

interface PageProps {
  params: { id: string }
}

export default async function CompanyDetailPage({ params }: PageProps) {
  const company = await prisma.company.findUnique({
    where: { id: params.id },
    include: {
      sector: true,
      subCategories: true
    }
  })

  if (!company) {
    notFound()
  }

  const sectorColors: Record<string, string> = {
    marketing_ai: 'bg-violet-100 text-violet-700 border-violet-200',
    medical_ai: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    industrial_ai: 'bg-amber-100 text-amber-700 border-amber-200',
    media_ai: 'bg-rose-100 text-rose-700 border-rose-200',
    general_ai: 'bg-blue-100 text-blue-700 border-blue-200',
    gaming_ai: 'bg-pink-100 text-pink-700 border-pink-200',
  }

  const sectorColor = sectorColors[company.sector.code] || 'bg-slate-100 text-slate-700'

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link 
            href="/" 
            className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            ← 返回列表
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Company Header */}
        <div className="bg-white rounded-2xl p-8 shadow-card border border-slate-100 mb-6">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">{company.name}</h1>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-3 border ${sectorColor}`}>
                {company.sector.name}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            {company.country && (
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin className="w-5 h-5 text-slate-400" />
                <span>{company.country} · {company.city}</span>
              </div>
            )}
            {company.foundedYear && (
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar className="w-5 h-5 text-slate-400" />
                <span>成立于 {company.foundedYear}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 基本信息 */}
          <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">基本信息</h2>
            
            <div className="space-y-4">
              {company.productCategory && (
                <div className="flex items-center gap-3">
                  <Building2 className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">产品类别</p>
                    <p className="text-slate-900">{company.productCategory}</p>
                  </div>
                </div>
              )}

              {company.valuation && (
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">估值/融资</p>
                    <p className="text-slate-900">{company.valuation}</p>
                  </div>
                </div>
              )}

              {company.fundingStage && (
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">融资阶段</p>
                    <p className="text-slate-900">{company.fundingStage}</p>
                  </div>
                </div>
              )}

              {company.website && (
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">官网</p>
                    <a 
                      href={company.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {company.website}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 子维度 */}
          <div className="bg-white rounded-2xl p-6 shadow-card border border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">业务领域</h2>
            
            {company.subCategories.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {company.subCategories.map((sub) => (
                  <span
                    key={sub.name}
                    className="px-3 py-1.5 bg-slate-50 text-slate-700 text-sm rounded-lg border border-slate-200"
                  >
                    {sub.name}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 text-sm">暂无分类信息</p>
            )}
          </div>
        </div>

        {/* 数据质量提示 */}
        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-sm text-amber-800">
            💡 数据来源于数据库，部分信息可能需要补充完善。
          </p>
        </div>
      </div>
    </main>
  )
}
