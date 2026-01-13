/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: process.env.IMAGES_BASE_URL
      ? [
          {
            protocol: new URL(process.env.IMAGES_BASE_URL).protocol.slice(0, -1),
            hostname: new URL(process.env.IMAGES_BASE_URL).hostname,
          },
        ]
      : [
          // Permitir imagens de qualquer origem quando não houver URL base configurada
          {
            protocol: 'http',
            hostname: '**',
          },
          {
            protocol: 'https',
            hostname: '**',
          },
        ],
  },
  async rewrites() {
    // Se tiver uma URL base de imagens configurada, faz rewrite
    if (process.env.IMAGES_BASE_URL) {
      return [
        {
          source: '/capa-imovel-:path*',
          destination: `${process.env.IMAGES_BASE_URL}/capa-imovel-:path*`,
        },
        {
          source: '/imovel-:path*',
          destination: `${process.env.IMAGES_BASE_URL}/imovel-:path*`,
        },
      ]
    }
    return []
  },
}

export default nextConfig
