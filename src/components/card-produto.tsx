import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Star } from "@phosphor-icons/react/dist/ssr"

interface CardProdutoProps {
    data: {
        id: string;
        nome: string;
        descricao: string;
        preco: number;
        estoque: number;
        foto: string | null;
        mediaAvaliacao: number;
        categoria?: { nome: string };
    };
    admin?: boolean;
}

export function CardProduto({ data, admin }: CardProdutoProps) {
    return (
        <Card className="relative mx-auto w-full max-w-sm pt-0 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
            <div className="relative aspect-square w-full bg-white flex items-center justify-center overflow-hidden rounded-t-lg border-b">
                {data.foto ? (
                    <img
                        src={data.foto}
                        alt={`Foto de ${data.nome}`}
                        className="w-full h-full object-contain p-4"
                    />
                ) : (
                    <div className="text-gray-300 font-medium text-sm">Sem Foto</div>
                )}
            </div>
            <CardHeader className="flex-1">
                <CardAction className="flex justify-between w-full mb-2">
                    <Badge variant={data.estoque > 0 ? 'default' : 'destructive'} className={data.estoque > 0 ? 'bg-green-600 hover:bg-green-700' : ''}>
                        {data.estoque > 0 ? 'EM ESTOQUE' : 'ESGOTADO'}
                    </Badge>
                    {data.mediaAvaliacao > 0 && (
                        <span className="flex items-center text-yellow-500 font-bold text-sm">
                            <Star weight="fill" className="mr-1" />
                            {data.mediaAvaliacao.toFixed(1)}
                        </span>
                    )}
                </CardAction>
                <CardTitle className="line-clamp-2 text-lg" title={data.nome}>{data.nome}</CardTitle>
                <CardDescription className="mt-2">
                    <span className="block mb-2 text-xs text-gray-500 uppercase tracking-wider font-semibold"> 
                        {data.categoria?.nome || 'Diversos'} 
                    </span>
                    <span className="font-bold text-2xl text-blue-600">
                        R$ {data.preco.toFixed(2).replace('.', ',')}
                    </span>
                </CardDescription>
            </CardHeader>

            <CardFooter className="flex gap-2">
                <Link href={`/produtos/${data.id}`} className="flex-1">
                    <Button variant={admin ? "outline" : "default"} className="w-full font-medium">
                        Ver Detalhes
                    </Button>
                </Link>

                {admin && (
                    <Link href={`/admin/produtos/${data.id}/editar`} className="flex-1">
                        <Button className="w-full font-medium bg-blue-600 hover:bg-blue-700 text-white">
                            Editar
                        </Button>
                    </Link>
                )}
            </CardFooter>
        </Card>
    )
}
