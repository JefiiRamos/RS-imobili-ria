import { prisma } from '@/lib/prisma'
import { getImageUrl } from '@/lib/image-utils'
import PropertiesList, { Property } from './_components/properties-list'

// Desabilitar cache - sempre buscar dados frescos do banco
export const dynamic = 'force-dynamic'
export const revalidate = 0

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

export default async function PropertiesPage() {
  let imoveis: Awaited<ReturnType<typeof prisma.imoveis.findMany>> = []
  let fotosMap = new Map<number, string[]>()
  let tiposMap = new Map<number, string>()
  
  try {
    // Buscar tipos de imóvel
    const tipos = await prisma.tipo_imovel.findMany()
    tipos.forEach((tipo) => {
      tiposMap.set(tipo.idTipo, tipo.tipo)
    })

    // Buscar apenas imóveis com status "Ativo" (excluir vendido, pausado, alugado, inativo)
    // Usar OR para capturar variações de case: "Ativo", "ativo", "ATIVO"
    imoveis = await prisma.imoveis.findMany({
      where: {
        OR: [
          { status: 'Ativo' },
          { status: 'ativo' },
          { status: 'ATIVO' },
        ],
      },
      orderBy: {
        data_cad: 'desc',
      },
    })

    // Buscar todas as fotos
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
    console.error('Erro ao buscar imóveis:', error)
    imoveis = []
  }

  const properties: Property[] = imoveis.map((imovel) => {
    const fotos = fotosMap.get(imovel.idImovel) || []
    
    // Foto em destaque: imagemBanner tem prioridade, depois primeira foto da galeria
    const bannerUrl = imovel.imagemBanner ? getImageUrl(imovel.imagemBanner) : null
    const featuredImage = bannerUrl || fotos[0]
    const galleryImages = bannerUrl ? [bannerUrl, ...fotos] : fotos

    // Se não tiver fotos, usar placeholder
    if (galleryImages.length === 0) {
      galleryImages.push('/placeholder.jpg')
    }

    // Montar localização
    const locationParts = []
    if (imovel.bairro) locationParts.push(imovel.bairro)
    if (imovel.rua) locationParts.push(imovel.rua)
    if (imovel.numero) locationParts.push(imovel.numero)
    const location = locationParts.length > 0 ? locationParts.join(', ') : null

    // Área: usar a_terreno (que é onde o formulário salva o campo sqft)
    // Fallback para a_construida ou m_terreno se existirem
    const area = imovel.a_terreno 
      ? parseFloat(imovel.a_terreno.replace(/[^\d,]/g, '').replace(',', '.')) || 0
      : imovel.a_construida
      ? parseFloat(imovel.a_construida.replace(/[^\d,]/g, '').replace(',', '.')) || 0
      : imovel.m_terreno
      ? parseFloat(imovel.m_terreno.replace(/[^\d,]/g, '').replace(',', '.')) || 0
      : 0

    // Tipo do imóvel
    const tipo = tiposMap.get(imovel.idTipo) || 'Imóvel'

    // Normalizar finalidade: capitalizar primeira letra (venda -> Venda, aluguel -> Aluguel)
    const finalidadeRaw = imovel.finalidade || 'venda'
    const finalidade = finalidadeRaw.charAt(0).toUpperCase() + finalidadeRaw.slice(1).toLowerCase()

    return {
      id: imovel.idImovel.toString(),
      name: imovel.titulo,
      price: formatPrice(imovel.valor),
      image: featuredImage || galleryImages[0],
      bedrooms: imovel.quartos ?? 0,
      bathrooms: imovel.banheiros ?? 0,
      area: Math.round(area),
      type: tipo,
      location: location,
      description: imovel.descricao,
      galleryImages,
      finalidade: finalidade, // Venda ou Aluguel (normalizado)
      garagem: imovel.garagem ?? 0,
      suites: imovel.suites ?? 0,
      caracteristicas: imovel.caracteristicas,
      proximidades: imovel.proximidades,
      infoFinanciamento: imovel.infoFinanciamento ?? null,
      textoConvidativo: imovel.textoConvidativo ?? null,
      lancamentoInfo: imovel.lancamentoInfo ?? null,
      imagemBanner: imovel.imagemBanner ?? null,
    }
  })

  // Obter tipos únicos para os filtros
  const tiposUnicos = Array.from(new Set(properties.map((p) => p.type).filter(Boolean))) as string[]

  return (
    <main className="min-h-screen bg-[#001a2e]">
      {/* Page Header */}
      <section className="bg-linear-to-b from-[#0a2d4d] to-[#001a2e] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-white mb-4">Nossos Imóveis</h1>
          <p className="text-gray-300 text-lg">
            Encontre o imóvel perfeito entre nossa seleção exclusiva
          </p>
        </div>
      </section>

      {/* Filters and Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PropertiesList properties={properties} tipos={tiposUnicos} />
        </div>
      </section>
    </main>
  )
}
