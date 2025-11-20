import { Award, Users, Heart, Zap } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#001a2e]">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#0a2d4d] to-[#001a2e] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-white mb-6">Sobre Nós</h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Soluções imobiliárias com credibilidade e excelência há mais de 15 anos no mercado
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Nossa História</h2>
              <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                Fundada em 2010, a RS Imobiliária nasceu da visão de oferecer soluções imobiliárias de alta qualidade com total credibilidade e transparência. Começamos como uma pequena equipe apaixonada por proporcionar aos clientes as melhores oportunidades no mercado imobiliário.
              </p>
              <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                Ao longo dos anos, expandimos nosso portfólio de propriedades e consolidamos uma reputação sólida no mercado, sempre priorizando a satisfação do cliente e a excelência em cada transação.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Hoje, somos referência em consultoria imobiliária, com uma equipe de profissionais experientes e dedicados a encontrar o imóvel perfeito para cada cliente.
              </p>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?key=5s9k1"
                alt="Escritório RS Imobiliária"
                className="rounded-lg w-full h-auto shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-b from-[#001a2e] to-[#0a2d4d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Nossos Valores</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Value 1 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-lg text-center hover:-translate-y-2 transition-transform duration-300">
              <Award className="w-12 h-12 text-[#d4a574] mb-4 mx-auto" />
              <h3 className="text-xl font-bold text-white mb-3">Excelência</h3>
              <p className="text-gray-300">
                Comprometidos com o mais alto padrão de qualidade em cada serviço prestado
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-lg text-center hover:-translate-y-2 transition-transform duration-300">
              <Heart className="w-12 h-12 text-[#d4a574] mb-4 mx-auto" />
              <h3 className="text-xl font-bold text-white mb-3">Dedicação</h3>
              <p className="text-gray-300">
                Cada cliente é especial e merece atendimento personalizado e dedicado
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-lg text-center hover:-translate-y-2 transition-transform duration-300">
              <Users className="w-12 h-12 text-[#d4a574] mb-4 mx-auto" />
              <h3 className="text-xl font-bold text-white mb-3">Confiança</h3>
              <p className="text-gray-300">
                Relacionamento baseado na transparência e honestidade em todas as operações
              </p>
            </div>

            {/* Value 4 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-lg text-center hover:-translate-y-2 transition-transform duration-300">
              <Zap className="w-12 h-12 text-[#d4a574] mb-4 mx-auto" />
              <h3 className="text-xl font-bold text-white mb-3">Inovação</h3>
              <p className="text-gray-300">
                Utilizando tecnologia moderna para oferecer a melhor experiência
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-b from-[#0a2d4d] to-[#001a2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Nosso Time</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <img
                src="/placeholder.svg?key=t1a2b"
                alt="Marina Silva"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">Marina Silva</h3>
                <p className="text-[#d4a574] font-semibold mb-3">Diretora Executiva</p>
                <p className="text-gray-300">
                  Com 15 anos de experiência no mercado imobiliário de luxo
                </p>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <img
                src="/placeholder.svg?key=c3d4e"
                alt="Roberto Santos"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">Roberto Santos</h3>
                <p className="text-[#d4a574] font-semibold mb-3">Gerente de Vendas</p>
                <p className="text-gray-300">
                  Especialista em consultoria e negociação imobiliária
                </p>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300">
              <img
                src="/placeholder.svg?key=f5g6h"
                alt="Juliana Costa"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">Juliana Costa</h3>
                <p className="text-[#d4a574] font-semibold mb-3">Assessora Jurídica</p>
                <p className="text-gray-300">
                  Garante segurança legal em todas as transações imobiliárias
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-[#001a2e] to-[#001a2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-5xl font-bold text-[#d4a574] mb-2">15+</p>
              <p className="text-gray-300 text-lg">Anos de Experiência</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-[#d4a574] mb-2">500+</p>
              <p className="text-gray-300 text-lg">Imóveis Transacionados</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-[#d4a574] mb-2">1000+</p>
              <p className="text-gray-300 text-lg">Clientes Satisfeitos</p>
            </div>
            <div>
              <p className="text-5xl font-bold text-[#d4a574] mb-2">98%</p>
              <p className="text-gray-300 text-lg">Taxa de Satisfação</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
