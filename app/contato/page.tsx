'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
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
      <section className="bg-gradient-to-r from-[#0a2d4d] to-[#001a2e] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-white mb-6">Entre em Contato</h1>
          <p className="text-xl text-gray-300">
            Estamos aqui para responder suas dúvidas e ajudar você a encontrar o imóvel perfeito
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            <div className="bg-[#0a2d4d] rounded-lg p-8 border border-[#1a4d6d]">
              <Phone className="w-8 h-8 text-[#d4a574] mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Telefone</h3>
              <p className="text-gray-300 mb-2">(11) 9999-9999</p>
              <p className="text-gray-400 text-sm">Seg. - Sex. 9h às 18h</p>
            </div>

            <div className="bg-[#0a2d4d] rounded-lg p-8 border border-[#1a4d6d]">
              <Mail className="w-8 h-8 text-[#d4a574] mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-gray-300 mb-2">contato@rsimobiliaria.com.br</p>
              <p className="text-gray-400 text-sm">Responderemos em até 24h</p>
            </div>

            <div className="bg-[#0a2d4d] rounded-lg p-8 border border-[#1a4d6d]">
              <MapPin className="w-8 h-8 text-[#d4a574] mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Endereço</h3>
              <p className="text-gray-300 mb-2">Avenida Paulista, 1000</p>
              <p className="text-gray-300 mb-1">São Paulo, SP</p>
              <p className="text-gray-400 text-sm">CEP: 01311-100</p>
            </div>
          </div>

          {/* Contact Form and Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Envie uma Mensagem</h2>
              
              {submitted && (
                <div className="mb-6 p-4 bg-green-900 border border-green-700 rounded-lg">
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
                    className="w-full px-4 py-3 bg-[#0a2d4d] border border-[#1a4d6d] text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors"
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
                    className="w-full px-4 py-3 bg-[#0a2d4d] border border-[#1a4d6d] text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors"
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
                    className="w-full px-4 py-3 bg-[#0a2d4d] border border-[#1a4d6d] text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors"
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
                    className="w-full px-4 py-3 bg-[#0a2d4d] border border-[#1a4d6d] text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors"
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
                    className="w-full px-4 py-3 bg-[#0a2d4d] border border-[#1a4d6d] text-white rounded-lg focus:outline-none focus:border-[#d4a574] transition-colors resize-none"
                    placeholder="Sua mensagem aqui..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[#d4a574] text-[#001a2e] rounded-lg font-bold hover:bg-[#b8935f] transition-colors"
                >
                  Enviar Mensagem
                </button>
              </form>
            </div>

            {/* Info Section */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">Horário de Funcionamento</h2>
                
                <div className="bg-[#0a2d4d] rounded-lg p-8 border border-[#1a4d6d] space-y-4">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#d4a574] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-semibold">Segunda a Sexta</p>
                      <p className="text-gray-300">9:00 - 18:00</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#d4a574] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-semibold">Sábado</p>
                      <p className="text-gray-300">9:00 - 13:00</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#d4a574] mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-white font-semibold">Domingo</p>
                      <p className="text-gray-300">Fechado</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-r from-[#0a2d4d] to-[#1a4d6d] rounded-lg p-8 border border-[#d4a574]">
                <h3 className="text-2xl font-bold text-white mb-4">Agende uma Visitação</h3>
                <p className="text-gray-300 mb-6">
                  Gostaria de ver um imóvel específico? Agende uma visitação com nossos consultores.
                </p>
                <button className="w-full px-6 py-3 bg-[#d4a574] text-[#001a2e] rounded-lg font-bold hover:bg-[#b8935f] transition-colors">
                  Agendar Visitação
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-[#0a2d4d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8">Localização</h2>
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
