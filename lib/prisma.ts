import { PrismaClient } from '@prisma/client'

// Evita múltiplas instâncias em desenvolvimento (hot reload do Next)
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient
}

// Verifica se a DATABASE_URL está configurada
if (!process.env.DATABASE_URL) {
  console.error('❌ DATABASE_URL não está configurada no arquivo .env ou .env.local')
  console.error('Por favor, adicione: DATABASE_URL="mysql://usuario:senha@host:porta/banco"')
  console.error('Certifique-se de que o arquivo .env.local existe na raiz do projeto')
}

let prismaInstance: PrismaClient

if (process.env.NODE_ENV === 'production') {
  prismaInstance = new PrismaClient({
    log: ['error'],
  })
} else {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient({
      log: ['error', 'warn'],
    })
  }
  prismaInstance = globalForPrisma.prisma
}

export const prisma = prismaInstance







