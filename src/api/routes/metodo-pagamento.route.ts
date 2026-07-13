import { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { MetodoPagamentoController } from "../controllers/metodo-pagamento.controller";
import { MetodoPagamentoSchema } from "../schemas/metodo-pagamento.schema";
import { MensagemErroSchema } from "../schemas/erro.schema";
import { z } from "zod";

const metodoPagamentoRoutes: FastifyPluginAsyncZod = async (fastify) => {
    fastify.get("/", {
        schema: {
            tags: ["MetodoPagamento"],
            summary: "Lista os métodos de pagamento disponíveis",
            response: { 200: z.array(MetodoPagamentoSchema), 500: MensagemErroSchema }
        }
    }, MetodoPagamentoController.listar);
};

export default metodoPagamentoRoutes;
