import prisma from "@/src/prisma";
import { notFound } from "next/navigation";
import { AddCarrinhoButton } from "@/src/components/add-carrinho-button";
import { Star } from "@phosphor-icons/react/dist/ssr";

export default async function ProdutoDetalhesPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params;
    const produto = await prisma.produto.findUnique({
        where: { id },
        include: { categoria: true, avaliacoes: { include: { usuario: true } } }
    });

    if (!produto) return notFound();

    return (
        <main className="p-4 md:p-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col md:flex-row">
                {/* Imagem */}
                <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-gray-200">
                    {produto.foto ? (
                        <img src={produto.foto} alt={produto.nome} className="max-w-full h-auto object-contain max-h-[500px]" />
                    ) : (
                        <div className="text-gray-400 font-medium">Sem imagem</div>
                    )}
                </div>

                {/* Info */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
                    <span className="text-sm font-semibold text-gray-500 tracking-wider uppercase mb-2">
                        {produto.categoria?.nome || 'Diversos'}
                    </span>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{produto.nome}</h1>
                    
                    <div className="flex items-center gap-4 mb-6">
                        {produto.mediaAvaliacao > 0 && (
                            <div className="flex items-center text-yellow-500 font-bold">
                                <Star weight="fill" className="mr-1 w-5 h-5" />
                                {produto.mediaAvaliacao.toFixed(1)}
                            </div>
                        )}
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${produto.estoque > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {produto.estoque > 0 ? 'EM ESTOQUE' : 'ESGOTADO'}
                        </span>
                    </div>

                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                        {produto.descricao}
                    </p>

                    <div className="mt-auto">
                        <div className="text-4xl font-extrabold text-blue-600 mb-6">
                            R$ {produto.preco.toFixed(2).replace('.', ',')}
                        </div>

                        <AddCarrinhoButton produtoId={produto.id} estoque={produto.estoque} />
                    </div>
                </div>
            </div>

            {/* Avaliações */}
            <div className="mt-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Avaliações dos Clientes</h2>
                {produto.avaliacoes.length === 0 ? (
                    <div className="bg-gray-50 p-8 rounded-xl text-center text-gray-500 border border-gray-200">
                        Nenhuma avaliação para este produto ainda.
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {produto.avaliacoes.map(av => (
                            <div key={av.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="font-semibold text-gray-800">{av.usuario.nome}</span>
                                    <div className="flex text-yellow-500">
                                        {Array.from({length: 5}).map((_, i) => (
                                            <Star key={i} weight={i < av.nota ? "fill" : "regular"} />
                                        ))}
                                    </div>
                                </div>
                                <p className="text-gray-600">{av.comentario}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
