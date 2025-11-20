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
  onClick: () => void
}

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  return (
      <div onClick={onClick} className="group cursor-pointer overflow-hidden rounded-lg bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300">
        {/* Image Container */}
        <div className="relative overflow-hidden h-52">
          <img
            src={property.image || "/placeholder.svg"}
            alt={property.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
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
      </div>
  )
}
