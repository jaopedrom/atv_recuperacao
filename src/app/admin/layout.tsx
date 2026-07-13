import Link from "next/link";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
            {/* Sidebar Admin */}
            <aside className="w-full md:w-64 bg-slate-900 text-white min-h-screen flex-shrink-0">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-white mb-8">Painel Admin</h2>
                    <nav className="space-y-4">
                        <Link href="/admin" className="block px-4 py-2 rounded-md hover:bg-slate-800 transition-colors">
                            Dashboard
                        </Link>
                        <Link href="/admin/categorias" className="block px-4 py-2 rounded-md hover:bg-slate-800 transition-colors">
                            Categorias
                        </Link>
                        <Link href="/admin/produtos" className="block px-4 py-2 rounded-md hover:bg-slate-800 transition-colors">
                            Produtos
                        </Link>
                        <Link href="/admin/pedidos" className="block px-4 py-2 rounded-md hover:bg-slate-800 transition-colors">
                            Pedidos
                        </Link>
                    </nav>
                </div>
            </aside>

            {/* Conteúdo Principal */}
            <main className="flex-1 p-8">
                {children}
            </main>
        </div>
    );
}
