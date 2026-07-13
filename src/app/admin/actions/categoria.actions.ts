"use server";

import prisma from "@/src/prisma";
import { revalidatePath } from "next/cache";

export async function createCategoria(data: { nome: string }) {
    if (!data.nome) {
        throw new Error("O nome da categoria é obrigatório");
    }

    try {
        await prisma.categoria.create({
            data: {
                nome: data.nome,
            }
        });
        
        revalidatePath('/admin/categorias');
        return { success: true };
    } catch (error) {
        console.error("Erro ao criar categoria:", error);
        return { success: false, error: "Falha ao criar categoria." };
    }
}

export async function updateCategoria(id: string, data: { nome: string }) {
    if (!data.nome) {
        throw new Error("O nome da categoria é obrigatório");
    }

    try {
        await prisma.categoria.update({
            where: { id },
            data: {
                nome: data.nome,
            }
        });
        
        revalidatePath('/admin/categorias');
        return { success: true };
    } catch (error) {
        console.error("Erro ao atualizar categoria:", error);
        return { success: false, error: "Falha ao atualizar categoria." };
    }
}

export async function deleteCategoria(id: string) {
    try {
        await prisma.categoria.delete({
            where: { id }
        });
        
        revalidatePath('/admin/categorias');
        return { success: true };
    } catch (error) {
        console.error("Erro ao excluir categoria:", error);
        return { success: false, error: "Falha ao excluir categoria. Ela pode estar vinculada a produtos." };
    }
}
