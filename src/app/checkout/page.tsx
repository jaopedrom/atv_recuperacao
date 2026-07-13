"use client"
import { useAuth } from "@/src/contexts/AuthContext";
import { useEffect, useState } from "react";
import { obterCarrinho } from "@/src/services/carrinho.service";
import { validarCupom, realizarCheckout } from "@/src/services/pedido.service";
import { obterMeuEndereco } from "@/src/services/endereco.service";
import { listarMetodosPagamento } from "@/src/services/metodo-pagamento.service";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CheckoutPage() {
    const { estaAutenticado, carregando } = useAuth();
    const [carrinho, setCarrinho] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const [endereco, setEndereco] = useState<any>(null);
    const [metodosPagamento, setMetodosPagamento] = useState<any[]>([]);
    const [pagamentoSelecionado, setPagamentoSelecionado] = useState<string>("");

    const [cupomCodigo, setCupomCodigo] = useState("");
    const [cupomAtivo, setCupomAtivo] = useState<any>(null);
    const [erroCupom, setErroCupom] = useState("");

    const [processando, setProcessando] = useState(false);
    const router = useRouter();

    useEffect(() => {
        if (estaAutenticado) {
            Promise.all([
                obterCarrinho(),
                obterMeuEndereco(),
                listarMetodosPagamento()
            ]).then(([carrinhoData, enderecoData, metodosData]) => {
                setCarrinho(carrinhoData);
                setEndereco(enderecoData);
                setMetodosPagamento(metodosData);
                const disponiveis = metodosData.filter((m: any) => m.disponivel);
                if (disponiveis.length > 0) {
                    setPagamentoSelecionado(disponiveis[0].id);
                }
            })
            .catch(console.error)
            .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, [estaAutenticado]);

    const handleAplicarCupom = async () => {
        if (!cupomCodigo) return;
        setErroCupom("");
        try {
            const cupom = await validarCupom(cupomCodigo);
            setCupomAtivo(cupom);
        } catch (error) {
            setErroCupom("Cupom inválido ou expirado");
            setCupomAtivo(null);
        }
    }

    const handleFinalizarCompra = async () => {
        setProcessando(true);
        try {
            await realizarCheckout(cupomAtivo?.codigo);
            router.push('/checkout/sucesso');
        } catch (error: any) {
            alert(error.message || "Ocorreu um erro ao processar o seu pedido.");
            setProcessando(false);
        }
    }

    if (carregando || loading) return <div className="p-8 text-center">Carregando...</div>;

    if (!estaAutenticado || !carrinho || carrinho.itens.length === 0) {
        return (
            <div className="p-8 text-center">
                <h1 className="text-2xl font-bold mb-4">Checkout Indisponível</h1>
                <p>Seu carrinho está vazio ou você não está logado.</p>
                <Link href="/produtos">
                    <Button className="mt-4">Voltar para a loja</Button>
                </Link>
            </div>
        );
    }

    const subtotal = carrinho.itens.reduce((acc: number, item: any) => acc + (item.quantidade * item.produto.preco), 0);
    const desconto = cupomAtivo ? (subtotal * (cupomAtivo.desconto / 100)) : 0;
    const total = subtotal - desconto;

    return (
        <main className="p-4 md:p-8 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Finalizar Compra</h1>

            <div className="flex flex-col md:flex-row gap-8">
                {/* dados do cliente e mock */}
                <div className="flex-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <h2 className="text-xl font-bold mb-4">Endereço de Entrega</h2>
                        {endereco ? (
                            <div className="text-gray-600">
                                <p>{endereco.rua}, {endereco.numero} {endereco.complemento ? `- ${endereco.complemento}` : ''}</p>
                                <p>{endereco.bairro} - {endereco.cidade}/{endereco.estado}</p>
                                <p>CEP: {endereco.cep}</p>
                            </div>
                        ) : (
                            <div className="text-gray-500 italic">
                                Nenhum endereço cadastrado. Cadastre no seu perfil.
                            </div>
                        )}
                    </div>

                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <h2 className="text-xl font-bold mb-4">Método de Pagamento</h2>
                        <div className="space-y-3">
                            {metodosPagamento.length > 0 ? metodosPagamento.map(metodo => (
                                <label 
                                    key={metodo.id} 
                                    className={`flex items-center gap-3 p-3 border rounded-md cursor-pointer transition-colors ${
                                        !metodo.disponivel ? 'opacity-50 cursor-not-allowed border-gray-200 bg-gray-50' : 
                                        pagamentoSelecionado === metodo.id ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50 border-gray-200'
                                    }`}
                                >
                                    <input 
                                        type="radio" 
                                        name="pagamento" 
                                        value={metodo.id}
                                        checked={pagamentoSelecionado === metodo.id} 
                                        onChange={() => metodo.disponivel && setPagamentoSelecionado(metodo.id)}
                                        disabled={!metodo.disponivel}
                                        className="w-4 h-4 text-blue-600" 
                                    />
                                    <span className="font-medium text-gray-900">{metodo.nome} {!metodo.disponivel && '(Indisponível)'}</span>
                                </label>
                            )) : (
                                <div className="text-gray-500">Nenhum método de pagamento disponível.</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Resumo */}
                <div className="w-full md:w-96 flex-shrink-0">
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-24">
                        <h2 className="text-xl font-bold mb-6">Resumo da Compra</h2>

                        <div className="space-y-4 mb-6">
                            {carrinho.itens.map((item: any) => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span className="text-gray-600 line-clamp-1 flex-1 pr-4">{item.quantidade}x {item.produto.nome}</span>
                                    <span className="font-medium">R$ {(item.quantidade * item.produto.preco).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-gray-200 pt-4 mb-6">
                            <div className="flex gap-2 mb-2">
                                <input
                                    type="text"
                                    placeholder="Cupom de desconto"
                                    className="flex-1 border border-gray-300 rounded-md px-3 text-sm"
                                    value={cupomCodigo}
                                    onChange={(e) => setCupomCodigo(e.target.value.toUpperCase())}
                                />
                                <Button variant="outline" onClick={handleAplicarCupom}>Aplicar</Button>
                            </div>
                            {erroCupom && <p className="text-red-500 text-xs">{erroCupom}</p>}
                            {cupomAtivo && <p className="text-green-600 text-xs font-medium">Cupom {cupomAtivo.codigo} aplicado! ({cupomAtivo.desconto}% off)</p>}
                        </div>

                        <div className="space-y-2 mb-6 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>R$ {subtotal.toFixed(2)}</span>
                            </div>
                            {cupomAtivo && (
                                <div className="flex justify-between text-green-600">
                                    <span>Desconto</span>
                                    <span>- R$ {desconto.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="flex justify-between text-gray-600">
                                <span>Frete</span>
                                <span className="text-green-600 font-medium">Grátis</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center text-xl font-bold border-t border-gray-200 pt-4 mb-8">
                            <span>Total</span>
                            <span className="text-blue-600">R$ {total.toFixed(2)}</span>
                        </div>

                        <Button
                            className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-bold text-lg"
                            onClick={handleFinalizarCompra}
                            disabled={processando}
                        >
                            {processando ? 'Processando...' : 'Confirmar Pedido'}
                        </Button>
                    </div>
                </div>
            </div>
        </main>
    )
}
