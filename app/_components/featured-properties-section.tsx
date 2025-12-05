import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import FeaturedPropertiesGrid, {
  FeaturedProperty,
} from './featured-properties-grid'

function formatPrice(value: any): string {
  if (value == null) return 'Sob consulta'

  const number =
    typeof value === 'number'
      ? value
      : typeof value === 'string'
      ? parseFloat(value)
      : Number(value)

  if (Number.isNaN(number)) return 'Sob consulta'

  return number.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  })
}

function extractImageUrls(p: any): string[] {
  const urls: string[] = []

  if (p.mainImage) urls.push(p.mainImage as string)
  if (p.img && p.img !== p.mainImage) urls.push(p.img as string)
  if (p.img2 && p.img2 !== p.mainImage && p.img2 !== p.img)
    urls.push(p.img2 as string)

  if (p.images) {
    try {
      const parsed = Array.isArray(p.images) ? p.images : JSON.parse(p.images as any)
      for (const item of parsed) {
        if (!item) continue
        if (typeof item === 'string') {
          urls.push(item)
        } else if (typeof item === 'object' && item.url) {
          urls.push(item.url as string)
        }
      }
    } catch {
      // JSON inválido, ignora
    }
  }

  if (urls.length === 0) {
    urls.push('/placeholder.jpg')
  }

  return Array.from(new Set(urls))
}

export default async function FeaturedPropertiesSection() {
  let products = []
  
  try {
    products = await prisma.product.findMany({
      where: {
        status: 'ACTIVE',
        isPublic: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 4,
    })
  } catch (error) {
    console.error('Erro ao buscar imóveis:', error)
    // Em caso de erro, retorna array vazio para não quebrar o build
    products = []
  }

  const properties: FeaturedProperty[] = products.map((p) => {
    const images = extractImageUrls(p)

    return {
      id: p.id,
      name: p.name,
      price: formatPrice(p.price),
      image: images[0],
      bedrooms: p.beds ?? 0,
      bathrooms: p.baths ?? 0,
      area: p.sqft ?? 0,
      location: p.location,
      description: p.description,
      galleryImages: images,
    }
  })

  return (
    <section className="py-20" style={{ backgroundColor: '#1f206b' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4 animate-fade-in-up">
            Imóveis em Destaque
          </h2>
          <p className="text-gray-300 text-lg">
            Confira nossa seleção de propriedades premium
          </p>
        </div>

        {properties.length > 0 ? (
          <FeaturedPropertiesGrid properties={properties} />
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400">Nenhum imóvel em destaque no momento.</p>
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/imoveis"
            className="group inline-flex items-center gap-3 px-8 py-3 border border-[#d4a574] text-[#d4a574] rounded-lg font-bold hover:bg-[#d4a574]/10 backdrop-blur-sm transition-all duration-300"
          >
            Ver todos os imóveis
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  )
}


