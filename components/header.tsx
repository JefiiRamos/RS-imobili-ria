'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-linear-to-b from-black/60 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/">
            <img src="/logoimobiliaria.png" alt="Logo" className="h-28 w-auto mt-6" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="relative text-white font-medium after:absolute after:bg-[#d4a574] after:bottom- after:left-0 after:h-0.5 after:w-full after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300">
              Início
            </Link>
            <Link href="/imoveis" className="relative text-white font-medium after:absolute after:bg-[#d4a574] after:bottom after:left-0 after:h-0.5 after:w-full after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300">
              Imóveis
            </Link>
            <Link href="/sobre" className="relative text-white font-medium after:absolute after:bg-[#d4a574] after:bottom after:left-0 after:h-0.5 after:w-full after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300">
              Sobre
            </Link>
            <Link href="/contato" className="relative text-white font-medium after:absolute after:bg-[#d4a574] after:bottom after:left-0 after:h-0.5 after:w-full after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300">
              Contato
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#d4a574] hover:text-white transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block text-white hover:text-[#d4a574] transition-colors py-2">
              Início
            </Link>
            <Link href="/imoveis" className="block text-white hover:text-[#d4a574] transition-colors py-2">
              Imóveis
            </Link>
            <Link href="/sobre" className="block text-white hover:text-[#d4a574] transition-colors py-2">
              Sobre
            </Link>
            <Link href="/contato" className="block text-white hover:text-[#d4a574] transition-colors py-2">
              Contato
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
