import { FastifyRequest, FastifyReply } from "fastify";
import { ProdutoService } from "../services/produto.service";
import { z } from "zod";
import { ProdutoCreateSchema, ProdutoUpdateSchema, ProdutoBuscaQuerySchema } from "../schemas/produto.schema";

export class ProdutoController {
    static async criar(request: FastifyRequest<{ Body: z.infer<typeof ProdutoCreateSchema> }>, reply: FastifyReply) {
        try {
            const novo = await ProdutoService.criar(request.body);
            return reply.status(201).send(novo);
        } catch (error: any) {
            return reply.status(400).send({ message: error.message || "Erro ao criar produto" });
        }
    }

    static async listar(request: FastifyRequest<{ Querystring: z.infer<typeof ProdutoBuscaQuerySchema> }>, reply: FastifyReply) {
        try {
            const produtos = await ProdutoService.listar(request.query);
            return reply.status(200).send(produtos);
        } catch (error: any) {
            return reply.status(500).send({ message: "Erro ao listar produtos" });
        }
    }

    static async obterPorId(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
        try {
            const produto = await ProdutoService.buscarPorId(request.params.id);
            return reply.status(200).send(produto);
        } catch (error: any) {
            return reply.status(404).send({ message: error.message || "Produto não encontrado" });
        }
    }

    static async atualizar(request: FastifyRequest<{ Params: { id: string }, Body: z.infer<typeof ProdutoUpdateSchema> }>, reply: FastifyReply) {
        try {
            const produto = await ProdutoService.atualizar(request.params.id, request.body);
            return reply.status(200).send(produto);
        } catch (error: any) {
            return reply.status(404).send({ message: error.message || "Produto não encontrado" });
        }
    }

    static async deletar(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
        try {
            await ProdutoService.deletar(request.params.id);
            return reply.status(204).send();
        } catch (error: any) {
            return reply.status(500).send({ message: "Erro ao deletar produto" });
        }
    }
}
