import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SucessoPage() {
    return (
        <main className="min-h-[70vh] flex flex-col items-center justify-center p-4">
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-200 text-center max-w-lg w-full">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                    ✓
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Pedido Confirmado!</h1>
                <p className="text-gray-600 mb-8 leading-relaxed">
                    Sua compra foi processada com sucesso e o pagamento foi aprovado. 
                    Você já pode acompanhar o status da entrega no seu painel.
                </p>
                <div className="space-y-4">
                    <Link href="/produtos" className="block w-full">
                        <Button variant="outline" className="w-full h-12">Voltar à Loja</Button>
                    </Link>
                </div>
            </div>
        </main>
    );
}
