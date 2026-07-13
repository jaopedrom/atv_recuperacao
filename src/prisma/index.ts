import { PrismaClient } from '@prisma/client';
import { env } from 'process';
import { PrismaLibSql } from '@prisma/adapter-libsql';

const prismaClientSingleton = () => {
    const adapter = new PrismaLibSql({
        url: "file:./src/trabalho.db",
    });

    return new PrismaClient({ adapter });
};

type PrismaClientSingleton = ReturnType<typeof prismaClientSingleton>;

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClientSingleton | undefined;
};

const prisma = globalForPrisma.prisma ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
