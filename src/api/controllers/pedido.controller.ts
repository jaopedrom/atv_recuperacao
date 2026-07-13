import { FastifyRequest, FastifyReply } from "fastify";
import { PedidoService } from "../services/pedido.service";
import { z } from "zod";
import { CheckoutSchema, ValidarCupomSchema, AvaliarPedidoSchema, AtualizarStatusPedidoSchema } from "../schemas/pedido.schema";

export class PedidoController {
    static async validarCupom(request: FastifyRequest<{ Body: z.infer<typeof ValidarCupomSchema> }>, reply: FastifyReply) {
        try {
            const cupom = await PedidoService.validarCupom(request.body.codigo);
            return reply.status(200).send(cupom);
        } catch (error: any) {
            return reply.status(400).send({ message: error.message || "Erro ao validar cupom" });
        }
    }

    static async checkout(request: FastifyRequest<{ Body: z.infer<typeof CheckoutSchema> }>, reply: FastifyReply) {
        try {
            const usuarioId = request.user.id;
            const pedido = await PedidoService.realizarCheckout(usuarioId, request.body.cupomCodigo);
            return reply.status(201).send(pedido);
        } catch (error: any) {
            return reply.status(400).send({ message: error.message || "Erro ao realizar checkout" });
        }
    }

    static async listarMeusPedidos(request: FastifyRequest, reply: FastifyReply) {
        try {
            const usuarioId = request.user.id;
            const pedidos = await PedidoService.listarPedidosUsuario(usuarioId);
            return reply.status(200).send(pedidos);
        } catch (error: any) {
            return reply.status(500).send({ message: "Erro ao listar pedidos" });
        }
    }

    static async listarTodosPedidos(request: FastifyRequest, reply: FastifyReply) {
        try {
            const pedidos = await PedidoService.listarTodosPedidos();
            return reply.status(200).send(pedidos);
        } catch (error: any) {
            return reply.status(500).send({ message: "Erro ao listar todos os pedidos" });
        }
    }

    static async atualizarStatus(request: FastifyRequest<{ Params: { id: string }, Body: z.infer<typeof AtualizarStatusPedidoSchema> }>, reply: FastifyReply) {
        try {
            const pedido = await PedidoService.atualizarStatus(request.params.id, request.body.status);
            return reply.status(200).send(pedido);
        } catch (error: any) {
            return reply.status(400).send({ message: error.message || "Erro ao atualizar status" });
        }
    }

    static async avaliarPedido(request: FastifyRequest<{ Params: { id: string }, Body: z.infer<typeof AvaliarPedidoSchema> }>, reply: FastifyReply) {
        try {
            const usuarioId = request.user.id;
            const { nota, comentario } = request.body;
            const avaliacao = await PedidoService.avaliarProduto(usuarioId, request.params.id, nota, comentario);
            return reply.status(201).send(avaliacao);
        } catch (error: any) {
            return reply.status(400).send({ message: error.message || "Erro ao avaliar pedido" });
        }
    }
}
