import { FastifyRequest, FastifyReply } from "fastify";
import { CarrinhoService } from "../services/carrinho.service";
import { z } from "zod";
import { AdicionarItemSchema, AtualizarItemSchema } from "../schemas/carrinho.schema";

export class CarrinhoController {
    static async obter(request: FastifyRequest, reply: FastifyReply) {
        try {
            const usuarioId = request.user.id;
            const carrinho = await CarrinhoService.obterCarrinho(usuarioId);
            return reply.status(200).send(carrinho);
        } catch (error: any) {
            return reply.status(500).send({ message: "Erro ao obter carrinho" });
        }
    }

    static async adicionar(request: FastifyRequest<{ Body: z.infer<typeof AdicionarItemSchema> }>, reply: FastifyReply) {
        try {
            const usuarioId = request.user.id;
            const { produtoId, quantidade } = request.body;
            await CarrinhoService.adicionarItem(usuarioId, produtoId, quantidade);
            const carrinhoAtualizado = await CarrinhoService.obterCarrinho(usuarioId);
            return reply.status(200).send(carrinhoAtualizado);
        } catch (error: any) {
            return reply.status(400).send({ message: error.message || "Erro ao adicionar item ao carrinho" });
        }
    }

    static async atualizar(request: FastifyRequest<{ Params: { id: string }, Body: z.infer<typeof AtualizarItemSchema> }>, reply: FastifyReply) {
        try {
            const usuarioId = request.user.id;
            await CarrinhoService.atualizarQuantidade(usuarioId, request.params.id, request.body.quantidade);
            const carrinhoAtualizado = await CarrinhoService.obterCarrinho(usuarioId);
            return reply.status(200).send(carrinhoAtualizado);
        } catch (error: any) {
            return reply.status(400).send({ message: error.message || "Erro ao atualizar item do carrinho" });
        }
    }

    static async remover(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
        try {
            const usuarioId = request.user.id;
            await CarrinhoService.removerItem(usuarioId, request.params.id);
            const carrinhoAtualizado = await CarrinhoService.obterCarrinho(usuarioId);
            return reply.status(200).send(carrinhoAtualizado);
        } catch (error: any) {
            return reply.status(400).send({ message: error.message || "Erro ao remover item do carrinho" });
        }
    }
}
