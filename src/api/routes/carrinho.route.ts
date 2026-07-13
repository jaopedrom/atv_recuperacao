import { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { CarrinhoController } from "../controllers/carrinho.controller";
import { AdicionarItemSchema, AtualizarItemSchema, CarrinhoParamsSchema } from "../schemas/carrinho.schema";

const carrinhoRoutes: FastifyPluginAsyncZod = async (fastify) => {
    // rotas do carrinho precisam de autenticacao
    fastify.addHook("preHandler", fastify.authenticate);

    fastify.get("/", {
        schema: {
            tags: ["Carrinho"],
            summary: "Obtém o carrinho do usuário atual"
        }
    }, CarrinhoController.obter);

    fastify.post("/itens", {
        schema: {
            tags: ["Carrinho"],
            summary: "Adiciona um item ao carrinho",
            body: AdicionarItemSchema
        }
    }, CarrinhoController.adicionar);

    fastify.put("/itens/:id", {
        schema: {
            tags: ["Carrinho"],
            summary: "Atualiza um item do carrinho",
            params: CarrinhoParamsSchema,
            body: AtualizarItemSchema
        }
    }, CarrinhoController.atualizar);

    fastify.delete("/itens/:id", {
        schema: {
            tags: ["Carrinho"],
            summary: "Remove um item do carrinho",
            params: CarrinhoParamsSchema
        }
    }, CarrinhoController.remover);
}

export default carrinhoRoutes;
