import { z } from "zod";
import { EnderecoCreateSchema } from "@/src/api/schemas/endereco.schema";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333';

export async function obterMeuEndereco() {
    const response = await fetch(`${API_URL}/endereco/me`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
    });

    if (!response.ok) {
        if (response.status === 404) return null;
        throw new Error("Erro ao buscar endereço");
    }
    return await response.json();
}

export async function salvarMeuEndereco(dados: z.infer<typeof EnderecoCreateSchema>) {
    const response = await fetch(`${API_URL}/endereco/me`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(dados)
    });

    if (!response.ok) {
        throw new Error("Erro ao salvar endereço");
    }
    return await response.json();
}

export async function deletarMeuEndereco() {
    const response = await fetch(`${API_URL}/endereco/me`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
    });

    if (!response.ok) {
        throw new Error("Erro ao deletar endereço");
    }
}
