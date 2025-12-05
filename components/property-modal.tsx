'use client'

import Link from 'next/link'
import { X, Bed, Bath, Square, MapPin, ArrowRight } from 'lucide-react'
import { useEffect, useState, useMemo } from 'react'

interface Property {
  id: string | number
  name: string
  price: string
  image: string
  bedrooms: number
  bathrooms: number
  area: number
  type?: string
  location?: string
  description?: string | null
  galleryImages?: string[]
}

interface PropertyModalProps {
  property: Property | null
  onClose: () => void
}

export default function PropertyModal({ property, onClose }: PropertyModalProps) {
  const contactMessage = useMemo(() => {
    if (!property) return ''
    const message = `Olá, tudo bem? Gostaria de saber mais sobre o imóvel "${property.name}".`
    return encodeURIComponent(message)
  }, [property])

  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const images = useMemo(() => {
    if (!property) return [] as string[]

    const srcs: string[] = []

    if (property.image) srcs.push(property.image)
    if (property.galleryImages && property.galleryImages.length > 0) {
      for (const img of property.galleryImages) {
        if (img && !srcs.includes(img)) srcs.push(img)
      }
    }

    if (srcs.length === 0) {
      srcs.push('/placeholder.jpg')
    }

    return srcs
  }, [property])

  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length)
  }

  const handlePrevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length)
  }


  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
      if (event.key === 'ArrowRight') {
        handleNextImage()
      }
      if (event.key === 'ArrowLeft') {
        handlePrevImage()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose, images.length])

  // Reset image index when property changes
  useEffect(() => {
    setCurrentImageIndex(0)
  }, [property])

  if (!property) return null

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Modal Content */}
      <div className="relative bg-white/5 border border-white/10 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-fade-in-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
        >
          <X size={28} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Image Gallery */}
          <div className="p-4">
            <div className="relative h-80 rounded-lg overflow-hidden mb-4">
              <img key={currentImageIndex} src={images[currentImageIndex]} alt={property.name} className="w-full h-full object-cover animate-fade-in" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {images.map((img, index) => (
                <div
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-20 rounded-md overflow-hidden cursor-pointer border-2 transition-colors ${currentImageIndex === index ? 'border-[#d4a574]' : 'border-transparent hover:border-white/50'}`}
                >
                  <img src={img} alt={`${property.name} - ${index + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Property Details */}
          <div className="p-8">
            <h2 className="text-3xl font-bold text-white mb-2">{property.name}</h2>
            <p className="text-2xl font-semibold text-[#d4a574] mb-6">{property.price}</p>
            
            <div className="flex flex-wrap gap-6 text-gray-300 mb-6 border-y border-white/10 py-4">
              <div className="flex items-center gap-2"><Bed size={20} className="text-[#d4a574]" /><span>{property.bedrooms} Quartos</span></div>
              <div className="flex items-center gap-2"><Bath size={20} className="text-[#d4a574]" /><span>{property.bathrooms} Banheiros</span></div>
              <div className="flex items-center gap-2"><Square size={20} className="text-[#d4a574]" /><span>{property.area} m²</span></div>
              {property.location && <div className="flex items-center gap-2"><MapPin size={20} className="text-[#d4a574]" /><span>{property.location}</span></div>}
            </div>

            <p className="text-gray-300 leading-relaxed">
              {property.description && property.description.trim().length > 0
                ? property.description
                : 'Descrição detalhada do imóvel em breve.'}
            </p>

            <div className="mt-8">
              <Link
                href={`/contato?message=${contactMessage}`}
                className="group inline-flex items-center justify-center w-full gap-3 px-6 py-3 border border-[#d4a574] text-[#d4a574] rounded-lg font-bold hover:bg-[#d4a574]/10 backdrop-blur-sm transition-all duration-300"
              >
                Saber mais sobre este imóvel
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}