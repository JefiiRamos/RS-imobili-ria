import { prisma } from '@/lib/prisma'
import { getImageUrl } from '@/lib/image-utils'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import PropertyDetails from './_components/property-details'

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

interface PageProps {
  params: Promise<{ id: string }>
}

// Gerar metadata dinâmico para SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const idNumber = parseInt(id)
  
  if (isNaN(idNumber)) {
    return { title: 'Imóvel não encontrado' }
  }

  try {
    const imovel = await prisma.imoveis.findUnique({
      where: { idImovel: idNumber }
    })

    if (!imovel) {
      return { title: 'Imóvel não encontrado' }
    }

    return {
      title: `${imovel.titulo} | Nossos Imóveis`,
      description: imovel.descricao?.substring(0, 160) || `Confira este imóvel: ${imovel.titulo}`,
      openGraph: {
        title: imovel.titulo,
        description: imovel.descricao?.substring(0, 160) || '',
      },
    }
  } catch {
    return { title: 'Imóvel não encontrado' }
  }
}

export default async function PropertyPage({ params }: PageProps) {
  const { id } = await params
  const idNumber = parseInt(id)

  if (isNaN(idNumber)) {
    notFound()
  }

  let imovel = null
  let fotos: string[] = []
  let tipo = 'Imóvel'

  try {
    // Buscar o imóvel
    imovel = await prisma.imoveis.findUnique({
      where: { idImovel: idNumber }
    })

    if (!imovel) {
      notFound()
    }

    // Buscar tipo do imóvel
    if (imovel.idTipo) {
      const tipoImovel = await prisma.tipo_imovel.findUnique({
        where: { idTipo: imovel.idTipo }
      })
      if (tipoImovel) {
        tipo = tipoImovel.tipo
      }
    }

    // Buscar fotos do imóvel
    const fotosDb = await prisma.fotos_imovel.findMany({
      where: { idImovel: idNumber },
      orderBy: { idFotos: 'asc' }
    })

    // Processar fotos - priorizar capa
    fotosDb.forEach((foto) => {
      if (foto.img) {
        const imageUrl = getImageUrl(foto.img)
        const isCapa = foto.capa === '1' || foto.capa === 'S' || foto.capa === 's'
        if (isCapa) {
          fotos.unshift(imageUrl)
        } else {
          fotos.push(imageUrl)
        }
      }
    })

    // Foto em destaque: imagemBanner primeiro na galeria
    if (imovel.imagemBanner) {
      fotos.unshift(getImageUrl(imovel.imagemBanner))
    }

    if (fotos.length === 0) {
      fotos.push('/placeholder.jpg')
    }

  } catch (error) {
    console.error('Erro ao buscar imóvel:', error)
    notFound()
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

  // Normalizar finalidade
  const finalidadeRaw = imovel.finalidade || 'venda'
  const finalidade = finalidadeRaw.charAt(0).toUpperCase() + finalidadeRaw.slice(1).toLowerCase()

  const property = {
    id: imovel.idImovel.toString(),
    name: imovel.titulo,
    price: formatPrice(imovel.valor),
    image: fotos[0],
    bedrooms: imovel.quartos ?? 0,
    bathrooms: imovel.banheiros ?? 0,
    area: Math.round(area),
    type: tipo,
    location: location,
    description: imovel.descricao,
    galleryImages: fotos,
    finalidade: finalidade,
    garagem: imovel.garagem ?? 0,
    suites: imovel.suites ?? 0,
    caracteristicas: imovel.caracteristicas,
    proximidades: imovel.proximidades,
    infoFinanciamento: imovel.infoFinanciamento ?? null,
    textoConvidativo: imovel.textoConvidativo ?? null,
    lancamentoInfo: imovel.lancamentoInfo ?? null,
    imagemBanner: imovel.imagemBanner ?? null,
  }

  return (
    <main className="min-h-screen bg-[#001a2e]">
      <PropertyDetails property={property} />
    </main>
  )
}
