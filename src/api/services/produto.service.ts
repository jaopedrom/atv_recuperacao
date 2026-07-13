import prisma from "@/src/prisma";
import { z } from "zod";
import { ProdutoCreateSchema, ProdutoUpdateSchema, ProdutoBuscaQuerySchema } from "../schemas/produto.schema";

export class ProdutoService {
    static async criar(dados: z.infer<typeof ProdutoCreateSchema>) {
        return await prisma.produto.create({ data: dados });
    }

    static async listar(query: z.infer<typeof ProdutoBuscaQuerySchema>) {
        const where: any = {};
        if (query.q) where.nome = { contains: query.q };
        if (query.categoriaId) where.categoriaId = query.categoriaId;
        if (query.precoMin !== undefined) where.preco = { ...where.preco, gte: query.precoMin };
        if (query.precoMax !== undefined) where.preco = { ...where.preco, lte: query.precoMax };

        return await prisma.produto.findMany({
            where,
            include: { categoria: true },
            take: query.limit,
            orderBy: query.limit ? { mediaAvaliacao: 'desc' } : { nome: 'asc' }
        });
    }

    static async buscarPorId(id: string) {
        const produto = await prisma.produto.findUnique({
            where: { id },
            include: { categoria: true, avaliacoes: true }
        });
        if (!produto) throw new Error("Produto não encontrado");
        return produto;
    }

    static async atualizar(id: string, dados: z.infer<typeof ProdutoUpdateSchema>) {
        return await prisma.produto.update({
            where: { id },
            data: dados
        });
    }

    static async deletar(id: string) {
        await prisma.produto.delete({ where: { id } });
    }
}
