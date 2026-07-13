import { FastifyRequest, FastifyReply } from "fastify";
import { CategoriaService } from "../services/categoria.service";
import { z } from "zod";
import { CategoriaCreateSchema, CategoriaUpdateSchema } from "../schemas/categoria.schema";

export class CategoriaController {
    static async criar(request: FastifyRequest<{ Body: z.infer<typeof CategoriaCreateSchema> }>, reply: FastifyReply) {
        try {
            const nova = await CategoriaService.criar(request.body);
            return reply.status(201).send(nova);
        } catch (error: any) {
            return reply.status(400).send({ message: error.message || "Erro ao criar categoria" });
        }
    }

    static async listar(request: FastifyRequest, reply: FastifyReply) {
        try {
            const categorias = await CategoriaService.listar();
            return reply.status(200).send(categorias);
        } catch (error: any) {
            return reply.status(500).send({ message: "Erro ao listar categorias" });
        }
    }

    static async obterPorId(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
        try {
            const categoria = await CategoriaService.buscarPorId(request.params.id);
            return reply.status(200).send(categoria);
        } catch (error: any) {
            return reply.status(404).send({ message: error.message || "Categoria não encontrada" });
        }
    }

    static async atualizar(request: FastifyRequest<{ Params: { id: string }, Body: z.infer<typeof CategoriaUpdateSchema> }>, reply: FastifyReply) {
        try {
            const categoria = await CategoriaService.atualizar(request.params.id, request.body);
            return reply.status(200).send(categoria);
        } catch (error: any) {
            return reply.status(404).send({ message: error.message || "Categoria não encontrada" });
        }
    }

    static async deletar(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
        try {
            await CategoriaService.deletar(request.params.id);
            return reply.status(204).send();
        } catch (error: any) {
            return reply.status(500).send({ message: "Erro ao deletar categoria" });
        }
    }
}
