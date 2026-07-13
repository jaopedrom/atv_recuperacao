import { CardProduto } from "@/src/components/card-produto";
import { Button } from "@/components/ui/button";

async function getDadosDaApi(searchParams: any) {
    try {
        const query = new URLSearchParams();
        if (searchParams.categoriaId) query.append('categoriaId', searchParams.categoriaId);
        if (searchParams.minPrice) query.append('precoMin', searchParams.minPrice);
        if (searchParams.maxPrice) query.append('precoMax', searchParams.maxPrice);
        if (searchParams.q) query.append('q', searchParams.q);

        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:3333';
        const [resProdutos, resCategorias] = await Promise.all([
            fetch(`${apiUrl}/produtos?${query.toString()}`, { cache: 'no-store' }),
            fetch(`${apiUrl}/categorias`, { cache: 'no-store' })
        ]);

        const produtos = resProdutos.ok ? await resProdutos.json() : [];
        const categorias = resCategorias.ok ? await resCategorias.json() : [];

        return { produtos, categorias };
    } catch (e) {
        return { produtos: [], categorias: [] };
    }
}

export default async function ProdutosPage({
    searchParams,
}: {
    searchParams: Promise<{ categoriaId?: string; minPrice?: string; maxPrice?: string; q?: string }>;
}) {
    const params = await searchParams;
    const { categoriaId, minPrice, maxPrice, q } = params;

    const { produtos, categorias } = await getDadosDaApi(params);

    return (
        <main className="p-4 md:p-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
            {/* sidebar de filtros */}
            <aside className="w-full md:w-64 flex-shrink-0">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-24">
                    <h2 className="text-xl font-bold text-gray-800 mb-6">Filtros</h2>

                    <form method="GET" action="/produtos" className="space-y-6">
                        {/* Filtro de Busca */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Busca</label>
                            <input
                                type="text"
                                name="q"
                                defaultValue={q || ''}
                                placeholder="Buscar produto..."
                                className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        {/* Filtro de Categoria */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Categoria</label>
                            <select
                                name="categoriaId"
                                defaultValue={categoriaId || ''}
                                className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-blue-500 focus:border-blue-500 bg-white"
                            >
                                <option value="">Todas as Categorias</option>
                                {categorias.map((cat: { id: string; nome: string }) => (
                                    <option key={cat.id} value={cat.id}>{cat.nome}</option>
                                ))}
                            </select>
                        </div>

                        {/* Filtro de Preço */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Preço (R$)</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    name="minPrice"
                                    defaultValue={minPrice || ''}
                                    placeholder="Min"
                                    min="0"
                                    step="0.01"
                                    className="w-1/2 border border-gray-300 rounded-md p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                                />
                                <span className="text-gray-500">-</span>
                                <input
                                    type="number"
                                    name="maxPrice"
                                    defaultValue={maxPrice || ''}
                                    placeholder="Max"
                                    min="0"
                                    step="0.01"
                                    className="w-1/2 border border-gray-300 rounded-md p-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium">
                            Aplicar Filtros
                        </Button>

                        {(categoriaId || minPrice || maxPrice || q) && (
                            <a href="/produtos" className="block text-center text-sm text-blue-600 hover:underline mt-2">
                                Limpar Filtros
                            </a>
                        )}
                    </form>
                </div>
            </aside>

            {/* Lista de Produtos */}
            <div className="flex-1">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">
                        {produtos.length} {produtos.length === 1 ? 'Produto Encontrado' : 'Produtos Encontrados'}
                    </h1>
                </div>

                {produtos.length === 0 ? (
                    <div className="text-center text-gray-500 py-16 bg-white rounded-xl border border-dashed shadow-sm">
                        Nenhum produto encontrado com os filtros selecionados.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {produtos.map((produto: {
                            id: string;
                            nome: string;
                            descricao: string;
                            preco: number;
                            estoque: number;
                            foto: string | null;
                            mediaAvaliacao: number;
                            categoria?: { nome: string };
                        }) => (
                            <CardProduto
                                key={produto.id}
                                data={produto}
                            />
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
