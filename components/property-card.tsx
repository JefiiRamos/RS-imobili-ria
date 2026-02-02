'use client'

import { Bed, Bath, Square } from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Property {
  id: number | string
  name: string
  price: string
  image: string
  bedrooms: number
  bathrooms: number
  area: number
  finalidade?: string
  lancamentoInfo?: string | null
  infoFinanciamento?: string | null
}

interface PropertyCardProps {
  property: Property
  onClick?: () => void
}

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  const [imageError, setImageError] = useState(false)
  const [imageSrc, setImageSrc] = useState(property.image || "/placeholder.jpg")

  // Atualiza a imagem quando a propriedade mudar
  useEffect(() => {
    if (property.image) {
      setImageSrc(property.image)
      setImageError(false)
    } else {
      setImageSrc("/placeholder.jpg")
    }
  }, [property.image])

  const handleImageError = () => {
    if (!imageError && imageSrc !== "/placeholder.jpg") {
      setImageError(true)
      setImageSrc("/placeholder.jpg")
    }
  }

  const cardContent = (
    <>
      {/* Image Container */}
      <div className="relative overflow-hidden h-52 bg-gray-800">
        <img
          src={imageSrc}
          alt={property.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={handleImageError}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {property.finalidade && (
            <span className="px-2 py-1 bg-[#d4a574] text-[#001a2e] text-xs font-semibold rounded">
              {property.finalidade}
            </span>
          )}
          {property.lancamentoInfo && (
            <span className="px-2 py-1 bg-emerald-600/90 text-white text-xs font-semibold rounded">
              Lançamento
            </span>
          )}
          {property.infoFinanciamento && (
            <span className="px-2 py-1 bg-blue-600/90 text-white text-xs font-semibold rounded">
              Financiamento
            </span>
          )}
        </div>
        <div className="absolute top-4 right-4 px-3 py-1.5 bg-black/40 backdrop-blur-sm border border-white/20 rounded-lg text-white text-sm font-semibold">
          {property.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-white mb-3 truncate group-hover:text-[#d4a574] transition-colors">
          {property.name}
        </h3>

        {/* Features */}
        <div className="flex justify-between items-center text-gray-400 text-xs border-t border-white/10 pt-4">
          <div className="flex items-center gap-1">
            <Bed size={14} className="text-[#d4a574]" />
            <span>{property.bedrooms} Qts.</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath size={14} className="text-[#d4a574]" />
            <span>{property.bathrooms} Ban.</span>
          </div>
          <div className="flex items-center gap-1">
            <Square size={16} />
            <span>{property.area} m²</span>
          </div>
        </div>
      </div>
    </>
  )

  // Se onClick for fornecido, usar div com onClick (comportamento antigo)
  // Caso contrário, usar Link para navegar para a página do imóvel
  if (onClick) {
    return (
      <div 
        onClick={onClick} 
        className="group cursor-pointer overflow-hidden rounded-lg bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
      >
        {cardContent}
      </div>
    )
  }

  return (
    <Link 
      href={`/imoveis/${property.id}`}
      className="group block overflow-hidden rounded-lg bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
    >
      {cardContent}
    </Link>
  )
}
