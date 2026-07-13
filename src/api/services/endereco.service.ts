import prisma from "@/src/prisma";
import { z } from "zod";
import { EnderecoCreateSchema, EnderecoUpdateSchema } from "../schemas/endereco.schema";

export class EnderecoService {
    static async buscarPorUsuarioId(usuarioId: string) {
        const endereco = await prisma.endereco.findUnique({
            where: { usuarioId }
        });
        return endereco;
    }

    static async criarOuAtualizar(usuarioId: string, data: z.infer<typeof EnderecoCreateSchema> | z.infer<typeof EnderecoUpdateSchema>) {
        const existente = await this.buscarPorUsuarioId(usuarioId);
        if (existente) {
            return await prisma.endereco.update({
                where: { usuarioId },
                data
            });
        }
        return await prisma.endereco.create({
            data: {
                ...data as z.infer<typeof EnderecoCreateSchema>,
                usuarioId
            }
        });
    }

    static async deletar(usuarioId: string) {
        const existente = await this.buscarPorUsuarioId(usuarioId);
        if (!existente) throw new Error("Endereço não encontrado");
        await prisma.endereco.delete({ where: { usuarioId } });
    }
}
