"use client"
import { useAuth } from "@/src/contexts/AuthContext";
import { useEffect, useState } from "react";
import { obterCarrinho, atualizarQuantidadeCarrinho, removerDoCarrinho } from "@/src/services/carrinho.service";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Trash } from "@phosphor-icons/react";

export default function CarrinhoPage() {
    const { estaAutenticado, carregando } = useAuth();
    const [carrinho, setCarrinho] = useState<any>(null);
    const [loadingCart, setLoadingCart] = useState(true);

    useEffect(() => {
        if (estaAutenticado) {
            obterCarrinho()
                .then(setCarrinho)
                .catch(console.error)
                .finally(() => setLoadingCart(false));
        } else {
            setLoadingCart(false);
        }
    }, [estaAutenticado]);

    const handleAtualizarQuantidade = async (id: string, quantidade: number) => {
        if (quantidade < 1) return handleRemover(id);
        try {
            const atualizado = await atualizarQuantidadeCarrinho(id, { quantidade });
            setCarrinho(atualizado);
        } catch (error) {
            alert("Não foi possível atualizar a quantidade. Verifique o estoque.");
        }
    }

    const handleRemover = async (id: string) => {
        try {
            const atualizado = await removerDoCarrinho(id);
            setCarrinho(atualizado);
        } catch (error) {
            alert("Erro ao remover item");
        }
    }

    if (carregando || loadingCart) return <div className="p-8 text-center text-gray-500">Carregando...</div>;

    if (!estaAutenticado) {
        return (
            <div className="p-8 max-w-4xl mx-auto text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">Seu Carrinho</h1>
                <div className="bg-white p-10 rounded-xl border border-gray-200 shadow-sm">
                    <p className="text-gray-600 mb-6 text-lg">Você precisa estar logado para acessar seu carrinho.</p>
                </div>
            </div>
        );
    }

    const total = carrinho?.itens?.reduce((acc: number, item: any) => acc + (item.quantidade * item.produto.preco), 0) || 0;

    return (
        <main className="p-4 md:p-8 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Seu Carrinho</h1>

            {!carrinho?.itens || carrinho.itens.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-gray-200 shadow-sm">
                    <p className="text-gray-500 mb-4 text-lg">Seu carrinho está vazio.</p>
                    <Link href="/produtos">
                        <Button className="bg-blue-600 hover:bg-blue-700">Continuar Comprando</Button>
                    </Link>
                </div>
            ) : (
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Lista de Itens */}
                    <div className="flex-1 space-y-4">
                        {carrinho.itens.map((item: any) => (
                            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex items-center gap-6">
                                <div className="w-20 h-20 bg-gray-100 rounded-md overflow-hidden flex-shrink-0 flex items-center justify-center">
                                    {item.produto.foto ? (
                                        <img src={item.produto.foto} alt={item.produto.nome} className="w-full h-full object-cover p-2" />
                                    ) : (
                                        <span className="text-xs text-gray-400">Sem Foto</span>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-900 line-clamp-1">{item.produto.nome}</h3>
                                    <p className="text-blue-600 font-semibold text-lg">R$ {item.produto.preco.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button 
                                        onClick={() => handleAtualizarQuantidade(item.id, item.quantidade - 1)}
                                        className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-md hover:bg-gray-200 text-gray-700 font-bold"
                                    >-</button>
                                    <span className="font-semibold w-6 text-center">{item.quantidade}</span>
                                    <button 
                                        onClick={() => handleAtualizarQuantidade(item.id, item.quantidade + 1)}
                                        className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-md hover:bg-gray-200 text-gray-700 font-bold"
                                    >+</button>
                                </div>
                                <button 
                                    onClick={() => handleRemover(item.id)}
                                    className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                                    title="Remover Item"
                                >
                                    <Trash size={24} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Resumo */}
                    <div className="w-full lg:w-80 flex-shrink-0">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-24">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Resumo do Pedido</h2>
                            <div className="space-y-3 mb-6 pb-6 border-b border-gray-100">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>R$ {total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Frete</span>
                                    <span className="text-green-600 font-medium">Grátis</span>
                                </div>
                            </div>
                            <div className="flex justify-between text-xl font-bold text-gray-900 mb-8">
                                <span>Total</span>
                                <span className="text-blue-600">R$ {total.toFixed(2)}</span>
                            </div>
                            <Link href="/checkout">
                                <Button className="w-full h-14 text-lg font-bold bg-green-600 hover:bg-green-700 text-white">
                                    Finalizar Compra
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
