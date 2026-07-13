import { FastifyInstance } from "fastify";
import usuariosRoutes from "./usuario.route";
import autenticacaoRoutes from "./autenticacao.route";
import categoriaRoutes from "./categoria.route";
import produtoRoutes from "./produto.route";
import carrinhoRoutes from "./carrinho.route";
import pedidoRoutes from "./pedido.route";
import enderecoRoutes from "./endereco.route";
import metodoPagamentoRoutes from "./metodo-pagamento.route";

export const registerRoutes = (fastify: FastifyInstance) => {
    fastify.register(usuariosRoutes, { prefix: "/usuarios" });
    fastify.register(autenticacaoRoutes, { prefix: "/autenticacao" });
    fastify.register(categoriaRoutes, { prefix: "/categorias" });
    fastify.register(produtoRoutes, { prefix: "/produtos" });
    fastify.register(carrinhoRoutes, { prefix: "/carrinho" });
    fastify.register(pedidoRoutes, { prefix: "/pedidos" });
    fastify.register(enderecoRoutes, { prefix: "/endereco" });
    fastify.register(metodoPagamentoRoutes, { prefix: "/metodos-pagamento" });
};
