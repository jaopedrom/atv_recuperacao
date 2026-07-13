import prisma from "@/src/prisma";

export class PedidoService {
    static async validarCupom(codigo: string) {
        const cupom = await prisma.cupom.findUnique({ where: { codigo } });
        if (!cupom) throw new Error("Cupom inválido");
        if (cupom.dataValidade < new Date()) throw new Error("Cupom expirado");
        return cupom;
    }

    static async realizarCheckout(usuarioId: string, cupomCodigo?: string) {
        const carrinho = await prisma.carrinho.findUnique({
            where: { usuarioId },
            include: { itens: { include: { produto: true } } }
        });

        if (!carrinho || carrinho.itens.length === 0) {
            throw new Error("Carrinho vazio");
        }

        // validar estoque
        for (const item of carrinho.itens) {
            if (item.produto.estoque < item.quantidade) {
                throw new Error(`Estoque insuficiente para o produto ${item.produto.nome}`);
            }
        }

        let valorTotal = carrinho.itens.reduce((acc, item) => acc + (item.produto.preco * item.quantidade), 0);
        let cupomId = null;

        if (cupomCodigo) {
            const cupom = await this.validarCupom(cupomCodigo);
            valorTotal = valorTotal - (valorTotal * (cupom.desconto / 100)); // desconto em porcentagem 
            cupomId = cupom.id;
        }

        // executa a transacao
        const pedido = await prisma.$transaction(async (tx) => {
            // cria o pedido
            const novoPedido = await tx.pedido.create({
                data: {
                    usuarioId,
                    valorTotal,
                    status: "PENDENTE",
                    cupomId,
                    itens: {
                        create: carrinho.itens.map(item => ({
                            produtoId: item.produtoId,
                            quantidade: item.quantidade,
                            preco: item.produto.preco
                        }))
                    }
                }
            });

            // baixa o estoque
            for (const item of carrinho.itens) {
                await tx.produto.update({
                    where: { id: item.produtoId },
                    data: { estoque: { decrement: item.quantidade } }
                });
            }

            // limpa o carrinho
            await tx.itemCarrinho.deleteMany({
                where: { carrinhoId: carrinho.id }
            });

            return novoPedido;
        });

        return pedido;
    }

    static async listarPedidosUsuario(usuarioId: string) {
        return await prisma.pedido.findMany({
            where: { usuarioId },
            include: {
                itens: { include: { produto: true } },
                avaliacao: true
            },
            orderBy: { dataCriacao: 'desc' }
        });
    }

    static async listarTodosPedidos() {
        return await prisma.pedido.findMany({
            include: {
                usuario: { select: { id: true, nome: true, email: true } },
                itens: { include: { produto: { select: { nome: true } } } },
                avaliacao: true
            },
            orderBy: { dataCriacao: 'desc' }
        });
    }

    static async atualizarStatus(pedidoId: string, status: string) {
        return await prisma.pedido.update({
            where: { id: pedidoId },
            data: { status }
        });
    }

    static async avaliarProduto(usuarioId: string, pedidoId: string, nota: number, comentario?: string) {
        const pedido = await prisma.pedido.findUnique({
            where: { id: pedidoId },
            include: { itens: true }
        });

        if (!pedido) throw new Error("Pedido não encontrado");
        if (pedido.usuarioId !== usuarioId) throw new Error("Acesso negado");
        if (pedido.status !== "ENTREGUE" && pedido.status !== "CONCLUIDO") throw new Error("Só é possível avaliar pedidos entregues ou concluídos");

        const avaliacaoExistente = await prisma.avaliacao.findUnique({
            where: { pedidoId }
        });

        if (avaliacaoExistente) throw new Error("Este pedido já foi avaliado");

        const produtoId = pedido.itens[0].produtoId; // associa ao primeiro produto do carrinho

        const avaliacao = await prisma.avaliacao.create({
            data: {
                nota,
                comentario,
                usuarioId,
                produtoId,
                pedidoId
            }
        });

        // atualiza a media de avaliacao do produto
        const avaliacoesDoProduto = await prisma.avaliacao.findMany({ where: { produtoId } });
        const media = avaliacoesDoProduto.reduce((acc, curr) => acc + curr.nota, 0) / avaliacoesDoProduto.length;

        await prisma.produto.update({
            where: { id: produtoId },
            data: { mediaAvaliacao: media }
        });

        return avaliacao;
    }
}
