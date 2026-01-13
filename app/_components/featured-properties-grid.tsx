'use client'

import { useState } from 'react'
import PropertyCard from '@/components/property-card'
import PropertyModal from '@/components/property-modal'

export interface FeaturedProperty {
  id: string | number
  name: string
  price: string
  image: string
  bedrooms: number
  bathrooms: number
  area: number
  location?: string | null
  description?: string | null
  galleryImages?: string[]
}

interface FeaturedPropertiesGridProps {
  properties: FeaturedProperty[]
}

export default function FeaturedPropertiesGrid({
  properties,
}: FeaturedPropertiesGridProps) {
  const [selectedProperty, setSelectedProperty] = useState<FeaturedProperty | null>(null)

  return (
    <>
      <PropertyModal property={selectedProperty as any} onClose={() => setSelectedProperty(null)} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property as any}
            onClick={() => setSelectedProperty(property)}
          />
        ))}
      </div>
    </>
  )
}


