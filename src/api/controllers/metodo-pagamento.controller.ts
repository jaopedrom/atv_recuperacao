import { FastifyRequest, FastifyReply } from "fastify";
import { MetodoPagamentoService } from "../services/metodo-pagamento.service";

export class MetodoPagamentoController {
    static async listar(request: FastifyRequest, reply: FastifyReply) {
        try {
            const metodos = await MetodoPagamentoService.listarDisponiveis();
            return reply.status(200).send(metodos);
        } catch (error: any) {
            return reply.status(500).send({ message: "Erro ao buscar métodos de pagamento" });
        }
    }
}
