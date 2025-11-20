'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Send } from 'lucide-react'
import PropertyCard from '@/components/property-card'
import PropertyModal from '@/components/property-modal'

const featuredProperties = [
  {
    id: 1,
    name: 'Residência Alameda',
    price: 'R$ 1.200.000',
    image: '/modern-house-with-pool-alameda.jpg',
    bedrooms: 4,
    bathrooms: 3,
    area: 350,
  },
  {
    id: 2,
    name: 'Apartamento Central',
    price: 'R$ 850.000',
    image: '/luxury-apartment-downtown.jpg',
    bedrooms: 3,
    bathrooms: 2,
    area: 200,
  },
  {
    id: 3,
    name: 'Cobertura VistaMar',
    price: 'R$ 2.500.000',
    image: '/luxury-penthouse-ocean-view.jpg',
    bedrooms: 5,
    bathrooms: 4,
    area: 450,
  },
  {
    id: 4,
    name: 'Casa Moderna',
    price: 'R$ 1.500.000',
    image: '/contemporary-house-architecture.jpg',
    bedrooms: 4,
    bathrooms: 3,
    area: 380,
  },
]

export default function Home() {
  const [selectedProperty, setSelectedProperty] = useState(null)

  return (
    <main className="min-h-screen">
      <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />

      {/* Hero Section */}
      <section
  className="relative bg-cover bg-center text-white h-screen flex items-center"
  style={{ backgroundImage: 'url("/house.jpg")' }}
>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="lg:w-1/2">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight text-balance">
                Encontre o imóvel dos seus sonhos.
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed max-w-md">
                Soluções Imobiliárias com credibilidade e excelência.
              </p>
              <Link
                href="/imoveis"
                className="group inline-flex items-center gap-3 px-8 py-3 border border-[#d4a574] text-[#d4a574] rounded-lg font-bold hover:bg-[#d4a574]/10 backdrop-blur-sm transition-all duration-300"
              >
                Ver imóveis disponíveis
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20 bg-gradient-to-b from-black to-[#001a2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-4 animate-fade-in-up">Imóveis em Destaque</h2>
            <p className="text-gray-300 text-lg">
              Confira nossa seleção de propriedades premium
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} onClick={() => setSelectedProperty(property as any)} />
            ))}
          </div>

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

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-[#001a2e] to-[#0a2d4d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-4 animate-fade-in-up">O que nossos clientes dizem</h2>
            <p className="text-gray-300 text-lg">
              A satisfação de quem confia em nosso trabalho.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial Card 1 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-lg text-center hover:-translate-y-2 transition-transform duration-300">
              <p className="text-gray-300 italic mb-6">"A equipe foi incrível do início ao fim. Encontraram a casa dos meus sonhos em tempo recorde. Profissionalismo e dedicação definem o serviço."</p>
              <p className="font-bold text-white">Ana Clara Souza</p>
              <p className="text-sm text-[#d4a574]">Cliente Satisfeita</p>
            </div>
            {/* Testimonial Card 2 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-lg text-center hover:-translate-y-2 transition-transform duration-300">
              <p className="text-gray-300 italic mb-6">"Processo de compra transparente e sem complicações. A assessoria jurídica fez toda a diferença para a minha segurança. Recomendo fortemente!"</p>
              <p className="font-bold text-white">Marcos Andrade</p>
              <p className="text-sm text-[#d4a574]">Cliente Satisfeito</p>
            </div>
            {/* Testimonial Card 3 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-lg text-center hover:-translate-y-2 transition-transform duration-300">
              <p className="text-gray-300 italic mb-6">"Vender meu apartamento foi muito mais rápido do que eu esperava. A avaliação foi justa e a equipe cuidou de toda a burocracia. Excelente!"</p>
              <p className="font-bold text-white">Juliana Lima</p>
              <p className="text-sm text-[#d4a574]">Cliente Satisfeita</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a2d4d] to-[#001a2e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Fale Conosco</h2>
          <p className="text-gray-300 text-lg mb-10">
            Tem alguma dúvida ou quer iniciar sua busca pelo imóvel ideal? Envie-nos uma mensagem.
          </p>
          <form className="space-y-6 max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-6">
              <input
                type="text"
                placeholder="Seu nome"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors"
              />
              <input
                type="email"
                placeholder="Seu melhor email"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors"
              />
            </div>
            <textarea
              placeholder="Sua mensagem..."
              rows={5}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors resize-none"
            />
            <button
              type="submit"
              className="group inline-flex items-center justify-center w-full sm:w-auto gap-3 px-8 py-3 border border-[#d4a574] text-[#d4a574] rounded-lg font-bold hover:bg-[#d4a574]/10 backdrop-blur-sm transition-all duration-300"
            >
              Enviar Mensagem
              <Send size={20} />
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
