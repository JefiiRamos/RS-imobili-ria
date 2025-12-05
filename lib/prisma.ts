import { PrismaClient } from '@prisma/client'

// Evita múltiplas instâncias em desenvolvimento (hot reload do Next)
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient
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







