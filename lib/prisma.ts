import { PrismaClient } from '@prisma/client'


const prismaClientSingleton = () => {
  return new PrismaClient()
}

// Étendre proprement le type global
const globalForPrisma = globalThis as unknown as {
  prismaGlobal?: ReturnType<typeof prismaClientSingleton>
}

// Crée ou réutilise l'instance existante
const prisma = globalForPrisma.prismaGlobal ?? prismaClientSingleton()

// En dev, on stocke l’instance dans globalThis pour éviter les multiples connexions
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prismaGlobal = prisma
}

export default prisma
