const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333';

export async function validarCupom(codigo: string) {
    const response = await fetch(`${API_URL}/pedidos/validar-cupom`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ codigo }),
        credentials: 'include'
    });

    if (!response.ok) throw new Error("Cupom inválido ou expirado");
    return await response.json();
}

export async function realizarCheckout(cupomCodigo?: string) {
    const body = cupomCodigo ? { cupomCodigo } : {};
    
    const response = await fetch(`${API_URL}/pedidos/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        credentials: 'include'
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Erro ao processar pedido");
    }
    return await response.json();
}

export async function listarMeusPedidos() {
    const response = await fetch(`${API_URL}/pedidos/me`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
    });

    if (!response.ok) throw new Error("Erro ao listar pedidos");
    return await response.json();
}

export async function avaliarPedido(pedidoId: string, dados: { nota: number, comentario?: string }) {
    const response = await fetch(`${API_URL}/pedidos/${pedidoId}/avaliar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
        credentials: 'include'
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Erro ao avaliar pedido");
    }
    return await response.json();
}

export async function listarTodosPedidos() {
    const response = await fetch(`${API_URL}/pedidos`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
    });

    if (!response.ok) throw new Error("Erro ao listar todos os pedidos");
    return await response.json();
}

export async function atualizarStatusPedido(pedidoId: string, status: string) {
    const response = await fetch(`${API_URL}/pedidos/${pedidoId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
        credentials: 'include'
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Erro ao atualizar status");
    }
    return await response.json();
}
