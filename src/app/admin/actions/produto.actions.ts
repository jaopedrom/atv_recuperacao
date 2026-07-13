"use server";

import prisma from "@/src/prisma";
import { revalidatePath } from "next/cache";

interface ProdutoData {
    nome: string;
    descricao: string;
    preco: number;
    estoque: number;
    foto?: string;
    categoriaId: string;
}

export async function createProduto(data: ProdutoData) {
    if (!data.nome || !data.descricao || data.preco === undefined || data.estoque === undefined || !data.categoriaId) {
        throw new Error("Todos os campos obrigatórios devem ser preenchidos");
    }

    try {
        await prisma.produto.create({
            data: {
                nome: data.nome,
                descricao: data.descricao,
                preco: Number(data.preco),
                estoque: Number(data.estoque),
                foto: data.foto || null,
                categoriaId: data.categoriaId
            }
        });
        
        revalidatePath('/admin/produtos');
        return { success: true };
    } catch (error) {
        console.error("Erro ao criar produto:", error);
        return { success: false, error: "Falha ao criar produto." };
    }
}

export async function updateProduto(id: string, data: ProdutoData) {
    if (!data.nome || !data.descricao || data.preco === undefined || data.estoque === undefined || !data.categoriaId) {
        throw new Error("Todos os campos obrigatórios devem ser preenchidos");
    }

    try {
        await prisma.produto.update({
            where: { id },
            data: {
                nome: data.nome,
                descricao: data.descricao,
                preco: Number(data.preco),
                estoque: Number(data.estoque),
                foto: data.foto || null,
                categoriaId: data.categoriaId
            }
        });
        
        revalidatePath('/admin/produtos');
        return { success: true };
    } catch (error) {
        console.error("Erro ao atualizar produto:", error);
        return { success: false, error: "Falha ao atualizar produto." };
    }
}

export async function deleteProduto(id: string) {
    try {
        await prisma.produto.delete({
            where: { id }
        });
        
        revalidatePath('/admin/produtos');
        return { success: true };
    } catch (error) {
        console.error("Erro ao excluir produto:", error);
        return { success: false, error: "Falha ao excluir produto. Ele pode estar vinculado a pedidos ou itens do carrinho." };
    }
}
