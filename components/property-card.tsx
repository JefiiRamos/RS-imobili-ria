import Link from 'next/link'
import { Bed, Bath, Square } from 'lucide-react'

interface Property {
  id: number
  name: string
  price: string
  image: string
  bedrooms: number
  bathrooms: number
  area: number
}

interface PropertyCardProps {
  property: Property
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/imoveis/${property.id}`}>
      <div className="group cursor-pointer overflow-hidden rounded-lg bg-[#0a2d4d] hover:shadow-xl transition-all duration-300">
        {/* Image Container */}
        <div className="relative overflow-hidden h-48">
          <img
            src={property.image || "/placeholder.svg"}
            alt={property.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001a2e] via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#d4a574] transition-colors">
            {property.name}
          </h3>
          <p className="text-[#d4a574] font-bold text-lg mb-4">
            {property.price}
          </p>

          {/* Features */}
          <div className="flex gap-4 text-gray-300 text-sm border-t border-[#1a4d6d] pt-4">
            <div className="flex items-center gap-1">
              <Bed size={16} />
              <span>{property.bedrooms} quartos</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath size={16} />
              <span>{property.bathrooms} banheiros</span>
            </div>
            <div className="flex items-center gap-1">
              <Square size={16} />
              <span>{property.area} m²</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
