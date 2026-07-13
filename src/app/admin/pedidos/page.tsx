"use client"
import { useEffect, useState } from "react";
import { listarTodosPedidos, atualizarStatusPedido } from "@/src/services/pedido.service";
import dayjs from "dayjs";
import { useAuth } from "@/src/contexts/AuthContext";

export default function AdminPedidosPage() {
    const { estaAutenticado, usuarioLogado } = useAuth();
    const [pedidos, setPedidos] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPedidos = () => {
        if (!estaAutenticado || usuarioLogado?.role !== 'ADMIN') return;
        listarTodosPedidos()
            .then(setPedidos)
            .catch(console.error)
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchPedidos();
    }, [estaAutenticado, usuarioLogado]);

    const handleStatusChange = async (pedidoId: string, novoStatus: string) => {
        try {
            await atualizarStatusPedido(pedidoId, novoStatus);
            fetchPedidos(); // recarrega para atualizar a interface
        } catch (error: any) {
            alert(error.message || "Erro ao atualizar status do pedido.");
        }
    };

    if (loading) return <div>Carregando pedidos...</div>;

    if (usuarioLogado?.role !== 'ADMIN') {
        return <div className="text-red-500">Acesso negado. Apenas administradores podem ver esta página.</div>;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Gerenciamento de Pedidos</h1>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID Pedido</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {pedidos.map((pedido) => (
                            <tr key={pedido.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 truncate max-w-[150px]" title={pedido.id}>
                                    {pedido.id}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    {dayjs(pedido.dataCriacao).format('DD/MM/YYYY HH:mm')}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{pedido.usuario.nome}</div>
                                    <div className="text-sm text-gray-500">{pedido.usuario.email}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                                    R$ {pedido.valorTotal.toFixed(2)}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <select
                                        className={`border rounded-md px-2 py-1 text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500
                                            ${pedido.status === 'PENDENTE' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' : ''}
                                            ${pedido.status === 'PROCESSANDO' ? 'bg-blue-100 text-blue-800 border-blue-200' : ''}
                                            ${pedido.status === 'ENVIADO' ? 'bg-purple-100 text-purple-800 border-purple-200' : ''}
                                            ${pedido.status === 'ENTREGUE' ? 'bg-green-100 text-green-800 border-green-200' : ''}
                                        `}
                                        value={pedido.status}
                                        onChange={(e) => handleStatusChange(pedido.id, e.target.value)}
                                    >
                                        <option value="PENDENTE">PENDENTE</option>
                                        <option value="PROCESSANDO">PROCESSANDO</option>
                                        <option value="ENVIADO">ENVIADO</option>
                                        <option value="ENTREGUE">ENTREGUE</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                        {pedidos.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-4 text-center text-gray-500">Nenhum pedido encontrado.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
