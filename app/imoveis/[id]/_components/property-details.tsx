'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Bed, Bath, Square, Car, MapPin, Share2, Copy, Check } from 'lucide-react'

interface Property {
  id: string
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
  finalidade?: string
  garagem?: number
  suites?: number
  caracteristicas?: string | null
  proximidades?: string | null
  infoFinanciamento?: string | null
  textoConvidativo?: string | null
  lancamentoInfo?: string | null
  imagemBanner?: string | null
}

interface PropertyDetailsProps {
  property: Property
}

export default function PropertyDetails({ property }: PropertyDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [copied, setCopied] = useState(false)
  const [imageError, setImageError] = useState<Set<number>>(new Set())
  const [currentUrl, setCurrentUrl] = useState('')

  // Obter a URL atual apenas no cliente para evitar erro de hidratação
  useEffect(() => {
    setCurrentUrl(window.location.href)
  }, [])

  const images = property.galleryImages || [property.image]

  const handleImageError = (index: number) => {
    setImageError(prev => new Set(prev).add(index))
  }

  const getImageSrc = (index: number) => {
    if (imageError.has(index)) {
      return '/placeholder.jpg'
    }
    return images[index] || '/placeholder.jpg'
  }

  const handleShare = async () => {
    const url = window.location.href
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.name,
          text: `Confira este imóvel: ${property.name} - ${property.price}`,
          url: url,
        })
      } catch (err) {
        // Usuário cancelou ou erro
      }
    } else {
      handleCopyLink()
    }
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Erro ao copiar link:', err)
    }
  }

  // Parse características se for JSON
  let caracteristicasList: string[] = []
  if (property.caracteristicas) {
    try {
      const parsed = JSON.parse(property.caracteristicas)
      if (Array.isArray(parsed)) {
        caracteristicasList = parsed
      }
    } catch {
      // Se não for JSON, pode ser texto simples
      if (typeof property.caracteristicas === 'string') {
        caracteristicasList = property.caracteristicas.split(',').map(s => s.trim()).filter(Boolean)
      }
    }
  }

  return (
    <>
      {/* Header com botão voltar */}
      <section className="bg-linear-to-b from-[#0a2d4d] to-[#001a2e] pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            href="/imoveis" 
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            <span>Voltar para imóveis</span>
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-[#d4a574] text-[#001a2e] text-sm font-semibold rounded">
                  {property.finalidade}
                </span>
                <span className="px-3 py-1 bg-white/10 text-white text-sm rounded">
                  {property.type}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{property.name}</h1>
              {property.location && (
                <div className="flex items-center gap-2 text-gray-300">
                  <MapPin size={18} className="text-[#d4a574]" />
                  <span>{property.location}</span>
                </div>
              )}
            </div>
            
            <div className="flex flex-col items-start md:items-end gap-3">
              <p className="text-3xl md:text-4xl font-bold text-[#d4a574]">{property.price}</p>
              <div className="flex gap-2">
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                >
                  <Share2 size={18} />
                  <span>Compartilhar</span>
                </button>
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                >
                  {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                  <span>{copied ? 'Copiado!' : 'Copiar link'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria de Imagens */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Imagem Principal */}
            <div className="lg:col-span-2">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-gray-800">
                <img
                  src={getImageSrc(selectedImage)}
                  alt={property.name}
                  className="w-full h-full object-cover"
                  onError={() => handleImageError(selectedImage)}
                />
              </div>
              
              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === index 
                          ? 'border-[#d4a574]' 
                          : 'border-transparent hover:border-white/50'
                      }`}
                    >
                      <img
                        src={imageError.has(index) ? '/placeholder.jpg' : img}
                        alt={`${property.name} - Foto ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={() => handleImageError(index)}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Informações Laterais */}
            <div className="lg:col-span-1 space-y-6">
              {/* Características principais */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Características</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <Bed size={24} className="text-[#d4a574]" />
                    <div>
                      <p className="text-white font-semibold">{property.bedrooms}</p>
                      <p className="text-gray-400 text-sm">Quartos</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <Bath size={24} className="text-[#d4a574]" />
                    <div>
                      <p className="text-white font-semibold">{property.bathrooms}</p>
                      <p className="text-gray-400 text-sm">Banheiros</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                    <Square size={24} className="text-[#d4a574]" />
                    <div>
                      <p className="text-white font-semibold">{property.area} m²</p>
                      <p className="text-gray-400 text-sm">Área</p>
                    </div>
                  </div>
                  {property.garagem !== undefined && property.garagem > 0 && (
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                      <Car size={24} className="text-[#d4a574]" />
                      <div>
                        <p className="text-white font-semibold">{property.garagem}</p>
                        <p className="text-gray-400 text-sm">Vagas</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Botão de Contato */}
              <Link
                href="/contato"
                className="block w-full py-4 bg-[#d4a574] hover:bg-[#c49464] text-[#001a2e] font-semibold text-center rounded-xl transition-colors"
              >
                Tenho interesse neste imóvel
              </Link>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/5500000000000?text=${encodeURIComponent(
                  `Olá! Tenho interesse no imóvel: ${property.name} - ${property.price}${currentUrl ? `\n\nLink: ${currentUrl}` : ''}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 bg-green-600 hover:bg-green-700 text-white font-semibold text-center rounded-xl transition-colors"
              >
                Falar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Descrição e Detalhes */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Texto convidativo (destaque para o cliente) */}
              {property.textoConvidativo && (
                <div className="bg-[#d4a574]/10 border border-[#d4a574]/30 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-[#d4a574] mb-4">Destaque</h3>
                  <div className="text-gray-200 whitespace-pre-line leading-relaxed">
                    {property.textoConvidativo}
                  </div>
                </div>
              )}

              {/* Descrição */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Descrição</h3>
                <div className="text-gray-300 whitespace-pre-line leading-relaxed">
                  {property.description || 'Nenhuma descrição disponível.'}
                </div>
              </div>

              {/* Financiamento */}
              {property.infoFinanciamento && (
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Financiamento</h3>
                  <div className="text-gray-300 whitespace-pre-line leading-relaxed">
                    {property.infoFinanciamento}
                  </div>
                </div>
              )}

              {/* Lançamento */}
              {property.lancamentoInfo && (
                <div className="bg-emerald-900/20 border border-emerald-500/30 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-emerald-400 mb-4">Lançamento</h3>
                  <div className="text-gray-300 whitespace-pre-line leading-relaxed">
                    {property.lancamentoInfo}
                  </div>
                </div>
              )}

              {/* Proximidades */}
              {property.proximidades && (
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Proximidades</h3>
                  <p className="text-gray-300">{property.proximidades}</p>
                </div>
              )}
            </div>

            {/* Características adicionais */}
            {caracteristicasList.length > 0 && (
              <div className="lg:col-span-1">
                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-white mb-4">Comodidades</h3>
                  <ul className="space-y-2">
                    {caracteristicasList.map((item, index) => (
                      <li key={index} className="flex items-center gap-2 text-gray-300">
                        <span className="w-2 h-2 bg-[#d4a574] rounded-full"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
