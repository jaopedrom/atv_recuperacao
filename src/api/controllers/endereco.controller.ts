import { FastifyRequest, FastifyReply } from "fastify";
import { EnderecoService } from "../services/endereco.service";
import { z } from "zod";
import { EnderecoCreateSchema, EnderecoUpdateSchema } from "../schemas/endereco.schema";

export class EnderecoController {
    static async obterMeuEndereco(request: FastifyRequest, reply: FastifyReply) {
        try {
            const usuarioId = request.user.id;
            const endereco = await EnderecoService.buscarPorUsuarioId(usuarioId);
            if (!endereco) {
                return reply.status(404).send({ message: "Endereço não encontrado" });
            }
            return reply.status(200).send(endereco);
        } catch (error: any) {
            return reply.status(500).send({ message: "Erro ao buscar endereço" });
        }
    }

    static async atualizarMeuEndereco(request: FastifyRequest<{ Body: z.infer<typeof EnderecoCreateSchema> }>, reply: FastifyReply) {
        try {
            const usuarioId = request.user.id;
            const endereco = await EnderecoService.criarOuAtualizar(usuarioId, request.body);
            return reply.status(200).send(endereco);
        } catch (error: any) {
            return reply.status(500).send({ message: "Erro ao atualizar endereço" });
        }
    }

    static async deletarMeuEndereco(request: FastifyRequest, reply: FastifyReply) {
        try {
            const usuarioId = request.user.id;
            await EnderecoService.deletar(usuarioId);
            return reply.status(204).send();
        } catch (error: any) {
            if (error.message === "Endereço não encontrado") {
                return reply.status(404).send({ message: error.message });
            }
            return reply.status(500).send({ message: "Erro ao deletar endereço" });
        }
    }
}
