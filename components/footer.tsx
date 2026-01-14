import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#001a2e] border-t border-[#0a2d4d] pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* About */}
          <div>
            <Link href="/" className="block mb-4">
               <img src="/logoimobiliaria.png" alt="Logo" className="h-32 w-auto" />
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Soluções imobiliárias com credibilidade e excelência. Ajudamos você a encontrar o imóvel dos seus sonhos.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#d4a574] font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-gray-300 hover:text-[#d4a574] transition-colors">Início</Link></li>
              <li><Link href="/imoveis" className="text-gray-300 hover:text-[#d4a574] transition-colors">Imóveis</Link></li>
              <li><Link href="/sobre" className="text-gray-300 hover:text-[#d4a574] transition-colors">Sobre</Link></li>
              <li><Link href="/contato" className="text-gray-300 hover:text-[#d4a574] transition-colors">Contato</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[#d4a574] font-bold mb-4">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-gray-300">
                <Phone size={16} className="text-[#d4a574]" />
                <span>+55 (35) 3851-3886</span>
              </li>
              <li className="flex items-center gap-2 text-gray-300">
                <Mail size={16} className="text-[#d4a574]" />
                <span>rsimobiliarias@hotmail.com</span>
              </li>
              <li className="flex items-start gap-2 text-gray-300">
                <MapPin size={16} className="text-[#d4a574] mt-0.5" />
                <span>R. Pres. Getúlio Vargas, 945<br />Boa Esperança - MG, 37170-000</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#0a2d4d] pt-8">
          <p className="text-center text-gray-400 text-sm">
            © 2025 RS Imobiliária. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
