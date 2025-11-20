'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[#001a2e] border-b border-[#0a2d4d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="w-full h-full">
                {/* Hexagon outline */}
                <path
                  d="M 60 10 L 100 35 L 100 85 L 60 110 L 20 85 L 20 35 Z"
                  fill="none"
                  stroke="#d4a574"
                  strokeWidth="3"
                />
                {/* House roof */}
                <path
                  d="M 40 65 L 60 45 L 80 65"
                  fill="none"
                  stroke="#d4a574"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* House body */}
                <rect x="40" y="65" width="40" height="35" fill="none" stroke="#d4a574" strokeWidth="3" />
                {/* Door */}
                <rect x="55" y="80" width="10" height="20" fill="none" stroke="#d4a574" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-[#d4a574]">RS</span>
              <span className="text-xs text-[#d4a574] font-semibold tracking-wide">IMOBILIÁRIA</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-white hover:text-[#d4a574] transition-colors font-medium">
              Início
            </Link>
            <Link href="/imoveis" className="text-white hover:text-[#d4a574] transition-colors font-medium">
              Imóveis
            </Link>
            <Link href="/sobre" className="text-white hover:text-[#d4a574] transition-colors font-medium">
              Sobre
            </Link>
            <Link href="/contato" className="text-white hover:text-[#d4a574] transition-colors font-medium">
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
