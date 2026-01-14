'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'

export default function ContactFormWrapper() {
  const searchParams = useSearchParams()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  useEffect(() => {
    const messageFromUrl = searchParams.get('message')
    if (messageFromUrl) {
      setFormData((prev) => ({ ...prev, message: decodeURIComponent(messageFromUrl), subject: 'informacoes' }))
    }
  }, [searchParams])
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    })
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <main className="min-h-screen bg-[#001a2e]">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#0a2d4d] to-[#001a2e] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6 animate-fade-in-up">Entre em Contato</h1>
          <p className="text-xl text-gray-300 animate-fade-in-up animation-delay-200">
            Estamos aqui para responder suas dúvidas e ajudar você a encontrar o imóvel perfeito
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-lg hover:-translate-y-2 transition-transform duration-300">
              <Phone className="w-8 h-8 text-[#d4a574] mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Telefone</h3>
              <p className="text-gray-300 mb-2">+55 (35) 3851-3886</p>
              <p className="text-gray-400 text-sm">Seg. - Sex. 8h30 às 17h</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-lg hover:-translate-y-2 transition-transform duration-300">
              <Mail className="w-8 h-8 text-[#d4a574] mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-gray-300 mb-2">rsimobiliarias@hotmail.com</p>
              <p className="text-gray-400 text-sm">Responderemos em até 24h</p>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 rounded-lg hover:-translate-y-2 transition-transform duration-300">
              <MapPin className="w-8 h-8 text-[#d4a574] mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Endereço</h3>
              <p className="text-gray-300 mb-2">R. Pres. Getúlio Vargas, 945</p>
              <p className="text-gray-300 mb-1">Boa Esperança - MG</p>
              <p className="text-gray-400 text-sm">CEP: 37170-000, Brasil</p>
            </div>
          </div>

          {/* Contact Form and Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Envie uma Mensagem</h2>
              
              {submitted && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <p className="text-green-200">
                    ✓ Mensagem enviada com sucesso! Entraremos em contato em breve.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-white font-medium mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors"
                    placeholder="Seu nome"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-white font-medium mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors"
                    placeholder="seu@email.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-white font-medium mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors"
                    placeholder="(11) 9999-9999"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-white font-medium mb-2">
                    Assunto
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors appearance-none"
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="informacoes">Informações sobre propriedades</option>
                    <option value="agendar">Agendar visitação</option>
                    <option value="consultoria">Consultoria imobiliária</option>
                    <option value="outro">Outro assunto</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-white font-medium mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors resize-none"
                    placeholder="Sua mensagem aqui..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center w-full gap-3 px-8 py-4 border border-[#d4a574] text-[#d4a574] rounded-lg font-bold hover:bg-[#d4a574]/10 backdrop-blur-sm transition-all duration-300"
                >
                  Enviar Mensagem
                  <Send size={20} />
                </button>
              </form>
            </div>

            {/* Info Section */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">Horário de Funcionamento</h2>
                
                <div className="bg-white/5 border border-white/10 rounded-lg p-8 space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#d4a574] mt-1 shrink-0" />
                    <div>
                      <p className="text-white font-semibold">Segunda a Sexta</p>
                      <p className="text-gray-300">8h30 - 17h00</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#d4a574] mt-1 shrink-0" />
                    <div>
                      <p className="text-white font-semibold">Sábado</p>
                      <p className="text-gray-300">Fechado</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#d4a574] mt-1 shrink-0" />
                    <div>
                      <p className="text-white font-semibold">Domingo</p>
                      <p className="text-gray-300">Fechado</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-white/5 border border-white/10 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-white mb-4">Agende uma Visitação</h3>
                <p className="text-gray-300 mb-6">
                  Gostaria de ver um imóvel específico? Agende uma visitação com nossos consultores.
                </p>
                <button className="group inline-flex items-center justify-center w-full gap-3 px-6 py-3 border border-[#d4a574] text-[#d4a574] rounded-lg font-bold hover:bg-[#d4a574]/10 backdrop-blur-sm transition-all duration-300">
                  Agendar Visitação
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gradient-to-b from-[#001a2e] to-[#001a2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Nossa Localização</h2>
          <div className="rounded-lg overflow-hidden h-96 bg-[#001a2e] border border-[#1a4d6d]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.0540071471265!2d-46.6552!3d-23.5615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0edf8f%3A0x343d4c6aee941e0!2sAvenida%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  )
}