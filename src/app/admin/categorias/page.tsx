import prisma from "@/src/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function AdminCategoriasPage() {
    const categorias = await prisma.categoria.findMany({
        include: { _count: { select: { produtos: true } } },
        orderBy: { nome: 'asc' }
    });

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Gerenciar Categorias</h1>
                <Button className="bg-blue-600 hover:bg-blue-700">Nova Categoria</Button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase text-sm font-semibold tracking-wider">
                            <th className="p-4">Nome da Categoria</th>
                            <th className="p-4 text-center">Quantidade de Produtos</th>
                            <th className="p-4 text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {categorias.length === 0 ? (
                            <tr>
                                <td colSpan={3} className="p-8 text-center text-gray-500">
                                    Nenhuma categoria cadastrada.
                                </td>
                            </tr>
                        ) : (
                            categorias.map((cat) => (
                                <tr key={cat.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 font-medium text-gray-900">{cat.nome}</td>
                                    <td className="p-4 text-center text-gray-600">{cat._count.produtos}</td>
                                    <td className="p-4 text-right">
                                        <Button variant="outline" size="sm" className="mr-2">Editar</Button>
                                        <Button variant="destructive" size="sm">Excluir</Button>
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
