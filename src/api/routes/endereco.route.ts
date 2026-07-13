import { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { EnderecoController } from "../controllers/endereco.controller";
import { EnderecoSchema, EnderecoCreateSchema } from "../schemas/endereco.schema";
import { MensagemErroSchema } from "../schemas/erro.schema";
import { z } from "zod";

const enderecoRoutes: FastifyPluginAsyncZod = async (fastify) => {
    fastify.addHook("preHandler", fastify.authenticate);

    fastify.get("/me", {
        schema: {
            tags: ["Endereco"],
            summary: "Busca o endereço do usuário logado",
            response: { 200: EnderecoSchema, 404: MensagemErroSchema }
        }
    }, EnderecoController.obterMeuEndereco);

    fastify.put("/me", {
        schema: {
            tags: ["Endereco"],
            summary: "Atualiza ou cria o endereço do usuário logado",
            body: EnderecoCreateSchema,
            response: { 200: EnderecoSchema, 500: MensagemErroSchema }
        }
    }, EnderecoController.atualizarMeuEndereco);

    fastify.delete("/me", {
        schema: {
            tags: ["Endereco"],
            summary: "Deleta o endereço do usuário logado",
            response: { 204: z.undefined(), 404: MensagemErroSchema, 500: MensagemErroSchema }
        }
    }, EnderecoController.deletarMeuEndereco);
};

export default enderecoRoutes;
