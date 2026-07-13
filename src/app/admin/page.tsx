import prisma from "@/src/prisma";

export default async function AdminDashboard() {
    // busca métricas basicas
    const totalProdutos = await prisma.produto.count();
    const totalCategorias = await prisma.categoria.count();
    const totalUsuarios = await prisma.usuario.count();

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-medium text-gray-500 mb-2">Total de Produtos</h3>
                    <p className="text-4xl font-bold text-blue-600">{totalProdutos}</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-medium text-gray-500 mb-2">Total de Categorias</h3>
                    <p className="text-4xl font-bold text-green-600">{totalCategorias}</p>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <h3 className="text-lg font-medium text-gray-500 mb-2">Total de Usuários</h3>
                    <p className="text-4xl font-bold text-purple-600">{totalUsuarios}</p>
                </div>
            </div>

            <div className="mt-12 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Bem-vindo ao Painel de Administração</h2>
                <p className="text-gray-600">
                    Utilize o menu lateral para gerenciar o catálogo de produtos, gerenciar as categorias e acompanhar os pedidos da loja.
                </p>
            </div>
        </div>
    );
}
