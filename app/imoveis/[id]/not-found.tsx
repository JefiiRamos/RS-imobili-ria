import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#001a2e] flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-[#d4a574] mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-white mb-4">Imóvel não encontrado</h2>
        <p className="text-gray-400 mb-8">
          O imóvel que você está procurando não existe ou foi removido.
        </p>
        <Link
          href="/imoveis"
          className="inline-block px-6 py-3 bg-[#d4a574] hover:bg-[#c49464] text-[#001a2e] font-semibold rounded-lg transition-colors"
        >
          Ver todos os imóveis
        </Link>
      </div>
    </main>
  )
}
