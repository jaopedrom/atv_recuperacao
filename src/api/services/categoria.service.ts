import prisma from "@/src/prisma";
import { z } from "zod";
import { CategoriaCreateSchema, CategoriaUpdateSchema } from "../schemas/categoria.schema";

export class CategoriaService {
    static async criar(dados: z.infer<typeof CategoriaCreateSchema>) {
        const existente = await prisma.categoria.findUnique({
            where: { nome: dados.nome }
        });
        if (existente) throw new Error("Categoria já existe");

        return await prisma.categoria.create({ data: dados });
    }

    static async listar() {
        return await prisma.categoria.findMany();
    }

    static async buscarPorId(id: string) {
        const categoria = await prisma.categoria.findUnique({ where: { id } });
        if (!categoria) throw new Error("Categoria não encontrada");
        return categoria;
    }

    static async atualizar(id: string, dados: z.infer<typeof CategoriaUpdateSchema>) {
        return await prisma.categoria.update({
            where: { id },
            data: dados
        });
    }

    static async deletar(id: string) {
        await prisma.categoria.delete({ where: { id } });
    }
}
