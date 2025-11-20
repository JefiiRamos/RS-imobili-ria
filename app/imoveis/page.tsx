'use client'

import { useState, useMemo } from 'react'
import PropertyModal from '@/components/property-modal'
import PropertyCard from '@/components/property-card'
import { Filter } from 'lucide-react'

const allProperties = [
  {
    id: 1,
    name: 'Residência Alameda',
    price: 'R$ 1.200.000',
    image: '/modern-house-with-pool-alameda.jpg',
    bedrooms: 4,
    bathrooms: 3,
    area: 350,
    type: 'Casa',
    location: 'Alameda',
  },
  {
    id: 2,
    name: 'Apartamento Central',
    price: 'R$ 850.000',
    image: '/luxury-apartment-downtown.jpg',
    bedrooms: 3,
    bathrooms: 2,
    area: 200,
    type: 'Apartamento',
    location: 'Centro',
  },
  {
    id: 3,
    name: 'Cobertura VistaMar',
    price: 'R$ 2.500.000',
    image: '/luxury-penthouse-ocean-view.jpg',
    bedrooms: 5,
    bathrooms: 4,
    area: 450,
    type: 'Cobertura',
    location: 'Frente ao Mar',
  },
  {
    id: 4,
    name: 'Casa Moderna',
    price: 'R$ 1.500.000',
    image: '/contemporary-house-architecture.jpg',
    bedrooms: 4,
    bathrooms: 3,
    area: 380,
    type: 'Casa',
    location: 'Vila Mariana',
  },
  {
    id: 5,
    name: 'Apartamento Premium',
    price: 'R$ 1.800.000',
    image: '/luxury-modern-house-exterior-night.jpg',
    bedrooms: 4,
    bathrooms: 3,
    area: 280,
    type: 'Apartamento',
    location: 'Ibirapuera',
  },
  {
    id: 6,
    name: 'Casa Luxo Jardins',
    price: 'R$ 3.200.000',
    image: '/placeholder.svg?key=92jk1',
    bedrooms: 6,
    bathrooms: 5,
    area: 550,
    type: 'Casa',
    location: 'Jardins',
  },
  {
    id: 7,
    name: 'Apartamento Executivo',
    price: 'R$ 950.000',
    image: '/placeholder.svg?key=8s9k2',
    bedrooms: 3,
    bathrooms: 2,
    area: 220,
    type: 'Apartamento',
    location: 'Consolação',
  },
  {
    id: 8,
    name: 'Cobertura Duplex',
    price: 'R$ 2.800.000',
    image: '/placeholder.svg?key=1k3m9',
    bedrooms: 5,
    bathrooms: 4,
    area: 480,
    type: 'Cobertura',
    location: 'Vila Olimpia',
  },
]

export default function PropertiesPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 4000000])
  const [bedroomFilter, setBedroomFilter] = useState<number | null>(null)

  const filteredProperties = useMemo(() => {
    return allProperties.filter((property) => {
      const price = parseInt(property.price.replace(/\D/g, ''))
      const matchesType = !selectedType || property.type === selectedType
      const matchesPrice = price >= priceRange[0] && price <= priceRange[1]
      const matchesBedrooms = !bedroomFilter || property.bedrooms >= bedroomFilter
      return matchesType && matchesPrice && matchesBedrooms
    })
  }, [selectedType, priceRange, bedroomFilter])

  const types = ['Casa', 'Apartamento', 'Cobertura']

  return (
    <main className="min-h-screen bg-[#001a2e]">
      <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />

      {/* Page Header */}
      <section className="bg-linear-to-b from-[#0a2d4d] to-[#001a2e] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px- sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-white mb-4">Nossos Imóveis</h1>
          <p className="text-gray-300 text-lg">
            Encontre o imóvel perfeito entre nossa seleção exclusiva
          </p>
        </div>
      </section>

      {/* Filters and Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1">
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 sticky top-24 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-8">
                  <Filter size={20} className="text-[#d4a574]" />
                  <h2 className="text-xl font-bold text-white">Filtros</h2>
                </div>

                {/* Type Filter */}
                <div className="mb-6">
                  <h3 className="text-white font-semibold mb-3 text-sm">Tipo de Imóvel</h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => setSelectedType(null)}
                      className={`relative w-full text-left py-1 transition-colors ${
                        selectedType === null
                          ? 'text-white font-semibold after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-100'
                          : 'text-gray-300 hover:text-white after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300'
                      }`}
                    >
                      Todos
                    </button>
                    {types.map((type) => (
                      <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`relative w-full text-left py-1 transition-colors ${
                          selectedType === type
                            ? 'text-white font-semibold after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-100'
                            : 'text-gray-300 hover:text-white after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bedroom Filter */}
                <div className="mb-6">
                  <h3 className="text-white font-semibold mb-3 text-sm">Quartos</h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => setBedroomFilter(null)}
                      className={`relative w-full text-left py-1 transition-colors ${
                        bedroomFilter === null
                          ? 'text-white font-semibold after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-100'
                          : 'text-gray-300 hover:text-white after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300'
                      }`}
                    >
                      Qualquer um
                    </button>
                    {[2, 3, 4, 5].map((bedrooms) => (
                      <button
                        key={bedrooms}
                        onClick={() => setBedroomFilter(bedrooms)}
                        className={`relative w-full text-left py-1 transition-colors ${
                          bedroomFilter === bedrooms
                            ? 'text-white font-semibold after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-100'
                            : 'text-gray-300 hover:text-white after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300'
                        }`}
                      >
                        {bedrooms}+ quartos
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="text-white font-semibold mb-3 text-sm">Faixa de Preço</h3>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="4000000"
                      step="100000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full cursor-pointer"
                    />
                    <p className="text-gray-300 text-sm">
                      Até R$ {(priceRange[1] / 1000000).toFixed(1)}M
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Properties Grid */}
            <div className="lg:col-span-3">
              <div className="mb-6">
                <p className="text-gray-300">
                  {filteredProperties.length} imóvel{filteredProperties.length !== 1 ? 'is' : ''} encontrado{filteredProperties.length !== 1 ? 's' : ''}
                </p>
              </div>

              {filteredProperties.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProperties.map((property) => (
                    <PropertyCard key={property.id} property={property} onClick={() => setSelectedProperty(property as any)} />
                  ))}
                </div>
              ) : (
                <div className="bg-[#0a2d4d] rounded-lg p-12 text-center">
                  <p className="text-gray-300 text-lg mb-2">Nenhum imóvel encontrado</p>
                  <p className="text-gray-400">
                    Tente ajustar seus filtros para ver mais resultados
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
