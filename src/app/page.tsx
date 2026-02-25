import { prisma } from '@/lib/prisma'
import { CompanyCard } from '@/components/CompanyCard'
import { FilterBar } from '@/components/FilterBar'

// 生成静态页面时获取数据
async function getCompanies() {
  const companies = await prisma.company.findMany({
    include: {
      sector: true,
      subCategories: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  })
  return companies
}

async function getSectors() {
  const sectors = await prisma.sector.findMany({
    where: { isActive: true },
    select: { id: true, code: true, name: true, color: true }
  })
  return sectors
}

export default async function Home() {
  const [companies, sectors] = await Promise.all([getCompanies(), getSectors()])

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                企业追踪平台
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                共 {companies.length} 家企业
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500">V0.2</span>
            </div>
          </div>
        </div>
      </header>

      {/* Filter Bar */}
      <FilterBar sectors={sectors} />

      {/* Company Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      </div>
    </main>
  )
}
