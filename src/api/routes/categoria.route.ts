import { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { CategoriaController } from "../controllers/categoria.controller";
import { CategoriaSchema, CategoriaCreateSchema, CategoriaUpdateSchema, CategoriaParamsSchema } from "../schemas/categoria.schema";
import { MensagemErroSchema } from "../schemas/erro.schema";

const categoriaRoutes: FastifyPluginAsyncZod = async (fastify) => {
    fastify.post("/", {
        schema: {
            tags: ["Categoria"],
            summary: "Cria uma nova categoria (Admin)",
            body: CategoriaCreateSchema,
            response: { 201: CategoriaSchema, 400: MensagemErroSchema }
        },
        preHandler: [fastify.requireRole(["ADMIN"])]
    }, CategoriaController.criar);

    fastify.get("/", {
        schema: {
            tags: ["Categoria"],
            summary: "Lista todas as categorias"
        }
    }, CategoriaController.listar);

    fastify.get("/:id", {
        schema: {
            tags: ["Categoria"],
            summary: "Busca uma categoria pelo ID",
            params: CategoriaParamsSchema,
            response: { 200: CategoriaSchema, 404: MensagemErroSchema }
        }
    }, CategoriaController.obterPorId);

    fastify.put("/:id", {
        schema: {
            tags: ["Categoria"],
            summary: "Atualiza uma categoria (Admin)",
            params: CategoriaParamsSchema,
            body: CategoriaUpdateSchema,
            response: { 200: CategoriaSchema, 404: MensagemErroSchema }
        },
        preHandler: [fastify.requireRole(["ADMIN"])]
    }, CategoriaController.atualizar);

    fastify.delete("/:id", {
        schema: {
            tags: ["Categoria"],
            summary: "Deleta uma categoria (Admin)",
            params: CategoriaParamsSchema,
            response: { 500: MensagemErroSchema }
        },
        preHandler: [fastify.requireRole(["ADMIN"])]
    }, CategoriaController.deletar);
}

export default categoriaRoutes;
