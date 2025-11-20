import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Header from '@/components/header'
import Footer from '@/components/footer'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'RS Imobiliária - Encontre o Imóvel dos Seus Sonhos',
  description: 'Soluções Imobiliárias com credibilidade e excelência. Conheça nossos imóveis em destaque.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/logoimobiliaria.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/logoimobiliaria.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/logoimobiliaria.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/logoimobiliaria.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans antialiased`}>
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
