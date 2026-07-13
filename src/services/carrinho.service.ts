import { AdicionarItem, AtualizarItem } from "../api/schemas/carrinho.schema";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333';

export async function obterCarrinho() {
    const response = await fetch(`${API_URL}/carrinho`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
    });

    if (!response.ok) throw new Error("Erro ao obter carrinho");
    return await response.json();
}

export async function adicionarAoCarrinho(dados: AdicionarItem) {
    const response = await fetch(`${API_URL}/carrinho/itens`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
        credentials: 'include'
    });

    if (!response.ok) throw new Error("Erro ao adicionar item");
    return await response.json();
}

export async function atualizarQuantidadeCarrinho(id: string, dados: AtualizarItem) {
    const response = await fetch(`${API_URL}/carrinho/itens/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
        credentials: 'include'
    });

    if (!response.ok) throw new Error("Erro ao atualizar item");
    return await response.json();
}

export async function removerDoCarrinho(id: string) {
    const response = await fetch(`${API_URL}/carrinho/itens/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
    });

    if (!response.ok) throw new Error("Erro ao remover item");
    return await response.json();
}
