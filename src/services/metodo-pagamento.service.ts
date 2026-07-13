const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333';

export async function listarMetodosPagamento() {
    const response = await fetch(`${API_URL}/metodos-pagamento`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
        throw new Error("Erro ao buscar métodos de pagamento");
    }
    return await response.json();
}
