import { CardProduto } from "@/src/components/card-produto";
async function getProdutosDestaque() {
    try {
        const res = await fetch('http://127.0.0.1:3333/produtos?limit=12', { cache: 'no-store' });
        if (!res.ok) return [];
        return await res.json();
    } catch (error) {
        console.error("Erro ao buscar produtos da API:", error);
        return [];
    }
}

export default async function Home() {
    // busca os produtos via api
    const produtos = await getProdutosDestaque();

    return (
        <main className="p-4 md:p-8 max-w-7xl mx-auto">
            {/* Lista de Produtos */}
            <div className="relative z-10">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 tracking-tight">
                        Destaques
                    </h2>
                </div>

                {produtos.length === 0 && (
                    <div className="text-center text-gray-500 py-16 bg-gray-50 rounded-xl border-2 border-dashed">
                        Nenhum produto cadastrado no momento.
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
            </div>
        </main>
    );
}