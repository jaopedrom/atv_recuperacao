"use client"
import { useAuth } from "@/src/contexts/AuthContext";
import { useEffect, useState } from "react";
import { listarMeusPedidos, avaliarPedido } from "@/src/services/pedido.service";
import { Button } from "@/components/ui/button";
import { Star } from "@phosphor-icons/react";
import dayjs from "dayjs";

export default function MeusPedidosPage() {
    const { estaAutenticado, carregando } = useAuth();
    const [pedidos, setPedidos] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // modal de avaliação
    const [pedidoAvaliar, setPedidoAvaliar] = useState<string | null>(null);
    const [nota, setNota] = useState(5);
    const [comentario, setComentario] = useState("");
    const [enviando, setEnviando] = useState(false);

    const fetchPedidos = () => {
        if (!estaAutenticado) return;
        listarMeusPedidos()
            .then(setPedidos)
            .catch(console.error)
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchPedidos();

        // polling a cada 5 minutos (300.000 ms)
        const intervalId = setInterval(fetchPedidos, 300000);

        return () => clearInterval(intervalId); // limpa ao desmontar o componente
    }, [estaAutenticado]);

    const handleAvaliar = async () => {
        if (!pedidoAvaliar) return;
        setEnviando(true);
        try {
            await avaliarPedido(pedidoAvaliar, { nota, comentario });
            alert("Avaliação enviada com sucesso!");
            setPedidoAvaliar(null);
            setNota(5);
            setComentario("");
            fetchPedidos(); // recarrega para mostrar que foi avaliado
        } catch (error: any) {
            alert(error.message || "Erro ao enviar avaliação.");
        } finally {
            setEnviando(false);
        }
    };

    if (carregando || loading) return <div className="p-8 text-center">Carregando seus pedidos...</div>;

    if (!estaAutenticado) {
        return <div className="p-8 text-center text-red-500">Você precisa estar logado para ver seus pedidos.</div>;
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'PENDENTE': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'PROCESSANDO': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'ENVIADO': return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'ENTREGUE': return 'bg-green-100 text-green-800 border-green-200';
            case 'CONCLUIDO': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <main className="p-4 md:p-8 max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Meus Pedidos</h1>
                <span className="text-sm text-gray-500 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    Atualização em tempo real (Polling 5 min)
                </span>
            </div>

            {pedidos.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-xl border border-gray-200 shadow-sm">
                    <p className="text-gray-500 text-lg">Você ainda não realizou nenhum pedido.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {pedidos.map((pedido) => (
                        <div key={pedido.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-wrap justify-between items-center gap-4">
                                <div>
                                    <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Pedido Realizado</p>
                                    <p className="font-semibold text-gray-900">{dayjs(pedido.dataCriacao).format('DD/MM/YYYY HH:mm')}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Total</p>
                                    <p className="font-semibold text-gray-900">R$ {pedido.valorTotal.toFixed(2)}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Pedido #</p>
                                    <p className="font-semibold text-gray-900 truncate w-32" title={pedido.id}>{pedido.id}</p>
                                </div>
                                <div>
                                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold border ${getStatusColor(pedido.status)}`}>
                                        {pedido.status}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="space-y-4">
                                    {pedido.itens.map((item: any) => (
                                        <div key={item.id} className="flex gap-4 items-center">
                                            <div className="w-16 h-16 bg-gray-100 rounded-md flex-shrink-0 flex items-center justify-center overflow-hidden">
                                                {item.produto.foto ? (
                                                    <img src={item.produto.foto} alt={item.produto.nome} className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="text-[10px] text-gray-400">Sem Foto</span>
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-bold text-gray-900 line-clamp-1">{item.produto.nome}</h3>
                                                <p className="text-gray-500 text-sm">Quantidade: {item.quantidade} | R$ {item.preco.toFixed(2)} unid.</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-6 pt-6 border-t border-gray-100 flex justify-end">
                                    {(pedido.status === 'ENTREGUE' || pedido.status === 'CONCLUIDO') && !pedido.avaliacao && (
                                        <Button onClick={() => setPedidoAvaliar(pedido.id)} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold">
                                            Avaliar Compra
                                        </Button>
                                    )}
                                    {pedido.avaliacao && (
                                        <div className="flex items-center gap-2 text-yellow-500 bg-yellow-50 px-4 py-2 rounded-full">
                                            <span className="text-sm text-yellow-800 font-bold">Você avaliou com:</span>
                                            <div className="flex">
                                                {Array.from({ length: 5 }).map((_, i) => (
                                                    <Star key={i} weight={i < pedido.avaliacao.nota ? "fill" : "regular"} className="w-4 h-4" />
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal de Avaliação */}
            {pedidoAvaliar && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 transform transition-all">
                        <h2 className="text-2xl font-bold mb-2 text-gray-900">Avaliar Pedido</h2>
                        <p className="text-gray-500 mb-8">Como foi sua experiência com este produto?</p>

                        <div className="flex gap-3 justify-center mb-8">
                            {[1, 2, 3, 4, 5].map((num) => (
                                <button key={num} onClick={() => setNota(num)} className="focus:outline-none transition-transform hover:scale-110">
                                    <Star weight={num <= nota ? "fill" : "regular"} className="w-12 h-12 text-yellow-500 drop-shadow-sm" />
                                </button>
                            ))}
                        </div>

                        <textarea
                            className="w-full border border-gray-300 rounded-xl p-4 mb-8 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none bg-gray-50 text-gray-800"
                            rows={4}
                            placeholder="Deixe um comentário (opcional)..."
                            value={comentario}
                            onChange={(e) => setComentario(e.target.value)}
                        />

                        <div className="flex justify-end gap-3">
                            <Button variant="outline" onClick={() => setPedidoAvaliar(null)} className="h-12 px-6 rounded-xl">Cancelar</Button>
                            <Button onClick={handleAvaliar} disabled={enviando} className="bg-blue-600 hover:bg-blue-700 h-12 px-8 rounded-xl font-bold">
                                {enviando ? "Enviando..." : "Enviar Avaliação"}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
