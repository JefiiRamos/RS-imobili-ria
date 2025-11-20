import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PropertyCard from '@/components/property-card'

const featuredProperties = [
  {
    id: 1,
    name: 'Residência Alameda',
    price: 'R$ 1.200.000',
    image: '/modern-house-with-pool-alameda.jpg',
    bedrooms: 4,
    bathrooms: 3,
    area: 350,
  },
  {
    id: 2,
    name: 'Apartamento Central',
    price: 'R$ 850.000',
    image: '/luxury-apartment-downtown.jpg',
    bedrooms: 3,
    bathrooms: 2,
    area: 200,
  },
  {
    id: 3,
    name: 'Cobertura VistaMar',
    price: 'R$ 2.500.000',
    image: '/luxury-penthouse-ocean-view.jpg',
    bedrooms: 5,
    bathrooms: 4,
    area: 450,
  },
  {
    id: 4,
    name: 'Casa Moderna',
    price: 'R$ 1.500.000',
    image: '/contemporary-house-architecture.jpg',
    bedrooms: 4,
    bathrooms: 3,
    area: 380,
  },
]

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-[#001a2e] pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight text-balance">
                Encontre o imóvel dos seus sonhos.
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed max-w-md">
                Soluções Imobiliárias com credibilidade e excelência.
              </p>
              <Link
                href="/imoveis"
                className="inline-flex items-center gap-2 px-8 py-3 bg-[#d4a574] text-[#001a2e] rounded-lg font-bold hover:bg-[#b8935f] transition-colors"
              >
                Ver imóveis disponíveis
              </Link>
            </div>

            <div className="flex-1 relative h-96 lg:h-96">
              <img
                src="/luxury-modern-house-exterior-night.jpg"
                alt="Imóvel em destaque"
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20 bg-[#001a2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Imóveis em Destaque</h2>
            <p className="text-gray-300 text-lg">
              Confira nossa seleção de propriedades premium
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/imoveis"
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-[#d4a574] text-[#d4a574] rounded-lg font-bold hover:bg-[#d4a574] hover:text-[#001a2e] transition-colors"
            >
              Ver todos os imóveis
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-[#0a2d4d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d4a574] rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[#001a2e]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Credibilidade</h3>
              <p className="text-gray-300">
                Mais de 15 anos de experiência no mercado imobiliário
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d4a574] rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[#001a2e]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Excelência</h3>
              <p className="text-gray-300">
                Atendimento de qualidade e soluções personalizadas
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-[#d4a574] rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[#001a2e]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Segurança</h3>
              <p className="text-gray-300">
                Transações seguras e documentação completa
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
