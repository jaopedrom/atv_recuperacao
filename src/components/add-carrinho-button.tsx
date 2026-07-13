"use client"
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { adicionarAoCarrinho } from "@/src/services/carrinho.service";
import { useAuth } from "@/src/contexts/AuthContext";
import { useRouter } from "next/navigation";

export function AddCarrinhoButton({ produtoId, estoque }: { produtoId: string, estoque: number }) {
    const [loading, setLoading] = useState(false);
    const { estaAutenticado } = useAuth();
    const router = useRouter();

    const handleAdd = async () => {
        if (!estaAutenticado) {
            alert("Você precisa estar logado para adicionar itens ao carrinho.");
            return;
        }

        setLoading(true);
        try {
            await adicionarAoCarrinho({ produtoId, quantidade: 1 });
            router.push('/carrinho');
        } catch (error) {
            alert("Erro ao adicionar ao carrinho. Verifique se o produto já atingiu o limite de estoque.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Button
            className="w-full h-14 text-lg font-bold bg-blue-600 hover:bg-blue-700"
            disabled={estoque === 0 || loading}
            onClick={handleAdd}
        >
            {loading ? 'Adicionando...' : (estoque > 0 ? 'Adicionar ao Carrinho' : 'Indisponível')}
        </Button>
    )
}
