import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { getImageUrl } from '@/lib/image-utils'
import { unstable_noStore as noStore } from 'next/cache'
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

export default async function FeaturedPropertiesSection() {
  // Desabilitar cache - sempre buscar dados frescos do banco
  noStore()
  
  let imoveis: Awaited<ReturnType<typeof prisma.imoveis.findMany>> = []
  let fotosMap = new Map<number, string[]>()
  
  try {
    // Buscar imóveis em destaque com status ativo
    imoveis = await prisma.imoveis.findMany({
      where: {
        destaque: '1', // Imóveis em destaque
        OR: [
          { status: 'Ativo' },
          { status: 'ativo' },
          { status: 'ATIVO' },
        ],
      },
      orderBy: {
        data_cad: 'desc',
      },
      take: 4,
    })

    // Buscar todas as fotos dos imóveis encontrados
    if (imoveis.length > 0) {
      const imovelIds = imoveis.map((i) => i.idImovel)
      const fotos = await prisma.fotos_imovel.findMany({
        where: {
          idImovel: {
            in: imovelIds,
          },
        },
        orderBy: {
          idFotos: 'asc',
        },
      })

      // Agrupar fotos por imóvel - priorizar capa se existir
      fotos.forEach((foto) => {
        if (foto.idImovel) {
          const existing = fotosMap.get(foto.idImovel) || []
          if (foto.img) {
            const imageUrl = getImageUrl(foto.img)
            // Log temporário para debug (remover em produção)
            if (process.env.NODE_ENV === 'development') {
              console.log(`Imóvel ${foto.idImovel}: ${foto.img} -> ${imageUrl} (capa: ${foto.capa})`)
            }
            
            // Se for capa (capa === '1' ou capa === 'S'), adicionar no início
            const isCapa = foto.capa === '1' || foto.capa === 'S' || foto.capa === 's'
            if (isCapa) {
              existing.unshift(imageUrl) // Adiciona no início
            } else {
              existing.push(imageUrl) // Adiciona no final
            }
          }
          fotosMap.set(foto.idImovel, existing)
        }
      })
    }
  } catch (error) {
    // Tratar erros de forma mais amigável
    if (error instanceof Error) {
      console.error('Erro ao buscar imóveis:', error.message)
      // Se for erro de conexão com banco, log mais detalhado
      if (error.message.includes('DATABASE_URL') || error.message.includes('Environment variable')) {
        console.error('⚠️ Verifique se DATABASE_URL está configurada no arquivo .env.local')
      }
    } else {
      console.error('Erro ao buscar imóveis:', error)
    }
    imoveis = []
  }

  const properties: FeaturedProperty[] = imoveis.map((imovel) => {
    const fotos = fotosMap.get(imovel.idImovel) || []
    
    // Se não tiver fotos, usar placeholder
    if (fotos.length === 0) {
      fotos.push('/placeholder.jpg')
    }

    // Montar localização
    const locationParts = []
    if (imovel.bairro) locationParts.push(imovel.bairro)
    if (imovel.rua) locationParts.push(imovel.rua)
    if (imovel.numero) locationParts.push(imovel.numero)
    const location = locationParts.length > 0 ? locationParts.join(', ') : null

    // Área: usar a_terreno (onde o formulário salva), com fallback para outros campos
    const area = imovel.a_terreno 
      ? parseFloat(imovel.a_terreno.replace(/[^\d,]/g, '').replace(',', '.')) || 0
      : imovel.a_construida
      ? parseFloat(imovel.a_construida.replace(/[^\d,]/g, '').replace(',', '.')) || 0
      : imovel.m_terreno
      ? parseFloat(imovel.m_terreno.replace(/[^\d,]/g, '').replace(',', '.')) || 0
      : 0

    return {
      id: imovel.idImovel.toString(),
      name: imovel.titulo,
      price: formatPrice(imovel.valor),
      image: fotos[0],
      bedrooms: imovel.quartos ?? 0,
      bathrooms: imovel.banheiros ?? 0,
      area: Math.round(area),
      location: location,
      description: imovel.descricao,
      galleryImages: fotos,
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


