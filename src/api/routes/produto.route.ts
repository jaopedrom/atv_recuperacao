import { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { ProdutoController } from "../controllers/produto.controller";
import { ProdutoSchema, ProdutoCreateSchema, ProdutoUpdateSchema, ProdutoBuscaQuerySchema, ProdutoParamsSchema } from "../schemas/produto.schema";
import { MensagemErroSchema } from "../schemas/erro.schema";

const produtoRoutes: FastifyPluginAsyncZod = async (fastify) => {
    fastify.post("/", {
        schema: {
            tags: ["Produto"],
            summary: "Cria um novo produto (Admin)",
            body: ProdutoCreateSchema,
            response: { 201: ProdutoSchema, 400: MensagemErroSchema }
        },
        preHandler: [fastify.requireRole(["ADMIN"])]
    }, ProdutoController.criar);

    fastify.get("/", {
        schema: {
            tags: ["Produto"],
            summary: "Lista todos os produtos",
            querystring: ProdutoBuscaQuerySchema,
        }
    }, ProdutoController.listar);

    fastify.get("/:id", {
        schema: {
            tags: ["Produto"],
            summary: "Busca um produto pelo ID",
            params: ProdutoParamsSchema,
            response: { 200: ProdutoSchema, 404: MensagemErroSchema }
        }
    }, ProdutoController.obterPorId);

    fastify.put("/:id", {
        schema: {
            tags: ["Produto"],
            summary: "Atualiza um produto (Admin)",
            params: ProdutoParamsSchema,
            body: ProdutoUpdateSchema,
            response: { 200: ProdutoSchema, 404: MensagemErroSchema }
        },
        preHandler: [fastify.requireRole(["ADMIN"])]
    }, ProdutoController.atualizar);

    fastify.delete("/:id", {
        schema: {
            tags: ["Produto"],
            summary: "Deleta um produto (Admin)",
            params: ProdutoParamsSchema,
            response: { 500: MensagemErroSchema }
        },
        preHandler: [fastify.requireRole(["ADMIN"])]
    }, ProdutoController.deletar);
}

export default produtoRoutes;
