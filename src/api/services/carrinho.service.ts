import prisma from "@/src/prisma";

export class CarrinhoService {
    static async obterCarrinho(usuarioId: string) {
        let carrinho = await prisma.carrinho.findUnique({
            where: { usuarioId },
            include: {
                itens: {
                    include: { produto: true }
                }
            }
        });

        // se o usuário não tiver um carrinho, cria um
        if (!carrinho) {
            carrinho = await prisma.carrinho.create({
                data: { usuarioId },
                include: { itens: { include: { produto: true } } }
            });
        }

        return carrinho;
    }

    static async adicionarItem(usuarioId: string, produtoId: string, quantidade: number) {
        const carrinho = await this.obterCarrinho(usuarioId);
        const produto = await prisma.produto.findUnique({ where: { id: produtoId } });

        if (!produto) throw new Error("Produto não encontrado");
        if (produto.estoque < quantidade) throw new Error("Estoque insuficiente");

        // verifica se o item ja esta no carrinho
        const itemExistente = carrinho.itens.find(item => item.produtoId === produtoId);

        if (itemExistente) {
            const novaQuantidade = itemExistente.quantidade + quantidade;
            if (produto.estoque < novaQuantidade) throw new Error("Estoque insuficiente para a quantidade total");

            return await prisma.itemCarrinho.update({
                where: { id: itemExistente.id },
                data: { quantidade: novaQuantidade }
            });
        }

        return await prisma.itemCarrinho.create({
            data: {
                carrinhoId: carrinho.id,
                produtoId,
                quantidade
            }
        });
    }

    static async removerItem(usuarioId: string, itemId: string) {
        const carrinho = await this.obterCarrinho(usuarioId);

        const item = await prisma.itemCarrinho.findFirst({
            where: { id: itemId, carrinhoId: carrinho.id }
        });

        if (!item) throw new Error("Item não encontrado no carrinho");

        await prisma.itemCarrinho.delete({ where: { id: itemId } });
    }

    static async atualizarQuantidade(usuarioId: string, itemId: string, quantidade: number) {
        const carrinho = await this.obterCarrinho(usuarioId);

        const item = await prisma.itemCarrinho.findFirst({
            where: { id: itemId, carrinhoId: carrinho.id },
            include: { produto: true }
        });

        if (!item) throw new Error("Item não encontrado no carrinho");
        if (item.produto.estoque < quantidade) throw new Error("Estoque insuficiente");

        return await prisma.itemCarrinho.update({
            where: { id: itemId },
            data: { quantidade }
        });
    }

    static async limparCarrinho(usuarioId: string) {
        const carrinho = await this.obterCarrinho(usuarioId);
        await prisma.itemCarrinho.deleteMany({
            where: { carrinhoId: carrinho.id }
        });
    }
}
