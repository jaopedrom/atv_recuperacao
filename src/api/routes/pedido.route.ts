import { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { PedidoController } from "../controllers/pedido.controller";
import { CheckoutSchema, ValidarCupomSchema, AvaliarPedidoSchema, AtualizarStatusPedidoSchema, PedidoParamsSchema } from "../schemas/pedido.schema";

const pedidoRoutes: FastifyPluginAsyncZod = async (fastify) => {
    fastify.addHook("preHandler", fastify.authenticate);

    fastify.post("/validar-cupom", {
        schema: {
            tags: ["Pedido"],
            summary: "Valida um cupom de desconto",
            body: ValidarCupomSchema
        }
    }, PedidoController.validarCupom);

    fastify.post("/checkout", {
        schema: {
            tags: ["Pedido"],
            summary: "Realiza o checkout do carrinho",
            body: CheckoutSchema
        }
    }, PedidoController.checkout);

    fastify.get("/me", {
        schema: { 
            tags: ["Pedido"],
            summary: "Lista os pedidos do usuário logado"
        }
    }, PedidoController.listarMeusPedidos);

    fastify.get("/", {
        schema: { 
            tags: ["Pedido", "Admin"],
            summary: "Lista todos os pedidos (Admin)"
        },
        preHandler: [fastify.requireRole(['ADMIN'])]
    }, PedidoController.listarTodosPedidos);

    fastify.patch("/:id/status", {
        schema: {
            tags: ["Pedido", "Admin"],
            summary: "Atualiza o status de um pedido (Admin)",
            params: PedidoParamsSchema,
            body: AtualizarStatusPedidoSchema
        },
        preHandler: [fastify.requireRole(['ADMIN'])]
    }, PedidoController.atualizarStatus);

    fastify.post("/:id/avaliar", {
        schema: {
            tags: ["Pedido"],
            summary: "Avalia um pedido finalizado",
            params: PedidoParamsSchema,
            body: AvaliarPedidoSchema
        }
    }, PedidoController.avaliarPedido);
}

export default pedidoRoutes;
