'use client'

import { useState, useMemo } from 'react'
import PropertyModal from '@/components/property-modal'
import PropertyCard from '@/components/property-card'
import { Filter } from 'lucide-react'

export interface Property {
  id: string | number
  name: string
  price: string
  image: string
  bedrooms: number
  bathrooms: number
  area: number
  type?: string
  location?: string | null
  description?: string | null
  galleryImages?: string[]
  finalidade?: string // Venda ou Aluguel
}

interface PropertiesListProps {
  properties: Property[]
  tipos: string[]
}

export default function PropertiesList({ properties, tipos }: PropertiesListProps) {
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000000])
  const [bedroomFilter, setBedroomFilter] = useState<number | null>(null)
  const [finalidadeFilter, setFinalidadeFilter] = useState<string | null>(null) // Filtro de aluguel/venda

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const price = parseInt(property.price.replace(/\D/g, ''))
      const matchesType = !selectedType || property.type === selectedType
      const matchesPrice = price >= priceRange[0] && price <= priceRange[1]
      const matchesBedrooms = !bedroomFilter || property.bedrooms >= bedroomFilter
      // Comparação case-insensitive para finalidade (pode ter variações: Venda/venda, Aluguel/aluguel)
      const matchesFinalidade = !finalidadeFilter || 
        (property.finalidade && property.finalidade.toLowerCase() === finalidadeFilter.toLowerCase())
      return matchesType && matchesPrice && matchesBedrooms && matchesFinalidade
    })
  }, [properties, selectedType, priceRange, bedroomFilter, finalidadeFilter])

  // Calcular preço máximo para o slider
  const maxPrice = useMemo(() => {
    if (properties.length === 0) return 10000000
    return Math.max(...properties.map((p) => parseInt(p.price.replace(/\D/g, '')) || 0))
  }, [properties])

  return (
    <>
      <PropertyModal property={selectedProperty as any} onClose={() => setSelectedProperty(null)} />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1">
          <div className="bg-white/5 border border-white/10 rounded-lg p-6 sticky top-24 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-8">
              <Filter size={20} className="text-[#d4a574]" />
              <h2 className="text-xl font-bold text-white">Filtros</h2>
            </div>

            {/* Finalidade Filter (Aluguel/Venda) */}
            <div className="mb-6">
              <h3 className="text-white font-semibold mb-3 text-sm">Finalidade</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setFinalidadeFilter(null)}
                  className={`relative w-full text-left py-1 transition-colors ${
                    finalidadeFilter === null
                      ? 'text-white font-semibold after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-100'
                      : 'text-gray-300 hover:text-white after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300'
                  }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setFinalidadeFilter('Venda')}
                  className={`relative w-full text-left py-1 transition-colors ${
                    finalidadeFilter === 'Venda'
                      ? 'text-white font-semibold after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-100'
                      : 'text-gray-300 hover:text-white after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300'
                  }`}
                >
                  Venda
                </button>
                <button
                  onClick={() => setFinalidadeFilter('Aluguel')}
                  className={`relative w-full text-left py-1 transition-colors ${
                    finalidadeFilter === 'Aluguel'
                      ? 'text-white font-semibold after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-100'
                      : 'text-gray-300 hover:text-white after:absolute after:bg-[#d4a574] after:bottom-[-4px] after:left-0 after:h-[2px] after:w-full after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300'
                  }`}
                >
                  Aluguel
                </button>
              </div>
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
                {tipos.map((type) => (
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
                {[2, 3, 4, 5, 6].map((bedrooms) => (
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
                  max={maxPrice}
                  step={Math.max(100000, Math.floor(maxPrice / 100))}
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
                <PropertyCard key={property.id} property={property as any} onClick={() => setSelectedProperty(property)} />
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
    </>
  )
}



