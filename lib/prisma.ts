import { PrismaClient } from '@prisma/client'

// Evita múltiplas instâncias em desenvolvimento (hot reload do Next)
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient
}

// Função para criar instância do Prisma
function createPrismaClient(): PrismaClient {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'production' ? ['error'] : ['error', 'warn'],
    datasources: {
      db: {
        url: process.env.DATABASE_URL,
      },
    },
  })
}

// Reutilizar instância em desenvolvimento
let prismaInstance: PrismaClient

if (process.env.NODE_ENV === 'production') {
  prismaInstance = createPrismaClient()
} else {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient()
  }
  prismaInstance = globalForPrisma.prisma
}

export const prisma = prismaInstance







