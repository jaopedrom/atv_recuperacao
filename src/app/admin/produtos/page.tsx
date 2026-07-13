import prisma from "@/src/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ProdutoDialog } from "./components/ProdutoDialog";
import { DeleteProdutoDialog } from "./components/DeleteProdutoDialog";

export default async function AdminProdutosPage() {
    const produtos = await prisma.produto.findMany({
        include: { categoria: true },
        orderBy: { nome: 'asc' }
    });

    const categorias = await prisma.categoria.findMany({
        select: { id: true, nome: true },
        orderBy: { nome: 'asc' }
    });

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Gerenciar Produtos</h1>
                <ProdutoDialog categorias={categorias} />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase text-sm font-semibold tracking-wider">
                            <th className="p-4">Produto</th>
                            <th className="p-4">Categoria</th>
                            <th className="p-4 text-right">Preço</th>
                            <th className="p-4 text-center">Estoque</th>
                            <th className="p-4 text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {produtos.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-gray-500">
                                    Nenhum produto cadastrado.
                                </td>
                            </tr>
                        ) : (
                            produtos.map((prod) => (
                                <tr key={prod.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 font-medium text-gray-900 flex items-center gap-3">
                                        <div className="w-10 h-10 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                                            {prod.foto ? (
                                                <img src={prod.foto} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full bg-gray-200" />
                                            )}
                                        </div>
                                        <span className="truncate max-w-xs">{prod.nome}</span>
                                    </td>
                                    <td className="p-4 text-gray-600">{prod.categoria?.nome || '-'}</td>
                                    <td className="p-4 text-right font-semibold text-gray-800">R$ {prod.preco.toFixed(2)}</td>
                                    <td className="p-4 text-center">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${prod.estoque > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {prod.estoque}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right flex justify-end gap-2">
                                        <ProdutoDialog 
                                            produto={prod} 
                                            categorias={categorias}
                                            trigger={<Button variant="outline" size="sm">Editar</Button>} 
                                        />
                                        <DeleteProdutoDialog 
                                            produto={prod} 
                                        />
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
