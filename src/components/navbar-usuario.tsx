"use client"

import * as React from 'react';
import { NavigationMenu } from '@base-ui/react/navigation-menu';
import Link from "next/link";
import { useAuth } from "@/src/contexts/AuthContext";

export function MenubarDemo() {
    // uso do Contexto, extrai os dados do usuário e a função de logout do nosso contexto global.
    const { usuarioLogado, logout } = useAuth();

    // Como a Navbar depende do localStorage (que só existe no navegador)
    // comeca com o componente "desmontado" no servidor.
    const [montado, setMontado] = React.useState(false);

    // assim que a tela carrega no navegador, o useEffect dispara e muda o estado
    React.useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMontado(true);
    }, []);

    // se o React não terminou de montar a tela, mostra uma mensagem para aguardar a renderizacao
    if (!montado) {
        return <div className="p-4 text-sm text-gray-400">Preparando menu...</div>;
    }

    // caso der erro e o objeto 'usuarioLogado' for nulo, evita que o codigo quebre
    if (!usuarioLogado) {
        return <div className="p-4 text-sm text-gray-400">Carregando menu...</div>;
    }

    // baseUrl: cria a raiz da URL dinamica (ex: "/usuario/123")
    const baseUrl = `/usuario/${usuarioLogado.id}`;

    // itemClass: todo o Tailwind dos botoes
    const itemClass = "box-border flex w-full items-center justify-between px-3 py-2 outline-none border-none rounded-md bg-transparent text-gray-700 text-sm font-medium select-none no-underline hover:bg-gray-100 focus-visible:bg-gray-100 cursor-pointer transition-colors";

    return (
        // container principal da navegacao
        <NavigationMenu.Root orientation="vertical" className="flex flex-col w-full relative">
            <NavigationMenu.List className="flex flex-col w-full m-0 p-0 list-none space-y-1">

                {/* Link: Perfil */}
                <NavigationMenu.Item>
                    <Link href={baseUrl} className={itemClass}>
                        Perfil
                    </Link>
                </NavigationMenu.Item>

                {/* Link: Meus Pedidos */}
                <NavigationMenu.Item>
                    <Link href="/usuario/pedidos" className={itemClass}>
                        Meus Pedidos
                    </Link>
                </NavigationMenu.Item>

                {/* Link: Meu Endereço */}
                <NavigationMenu.Item>
                    <Link href="/usuario/endereco" className={itemClass}>
                        Meu Endereço
                    </Link>
                </NavigationMenu.Item>

                {usuarioLogado.role === 'ADMIN' && (
                    <>
                        <div className="h-px bg-gray-200 my-2 mx-1" />
                        <div className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                            Administração
                        </div>
                        <NavigationMenu.Item>
                            <Link href="/admin" className={`${itemClass} font-bold text-blue-600`}>
                                Dashboard Admin
                            </Link>
                        </NavigationMenu.Item>
                        <NavigationMenu.Item>
                            <Link href="/admin/pedidos" className={itemClass}>
                                Gestão de Pedidos
                            </Link>
                        </NavigationMenu.Item>
                    </>
                )}

                {/* linha divisoria */}
                <div className="h-px bg-gray-200 my-2 mx-1" />

                {/* botao de acao: Logout */}
                <NavigationMenu.Item>
                    <button
                        onClick={logout}
                        className="box-border flex w-full items-center px-3 py-2 outline-none border-none rounded-md bg-transparent text-red-600 text-sm font-medium select-none cursor-pointer hover:bg-red-50 hover:text-red-700 focus-visible:bg-red-50 transition-colors"
                    >
                        Sair
                    </button>
                </NavigationMenu.Item>

            </NavigationMenu.List>

            <NavigationMenu.Portal>
                {/* O side="right" e align="start" o menu abrre ao lado (esquerda para direita) */}
                <NavigationMenu.Positioner side="right" align="start" sideOffset={8}>
                    <NavigationMenu.Popup className="z-50 outline-none">
                        <NavigationMenu.Viewport className="bg-white border border-gray-200 rounded-lg shadow-lg p-2 min-w-50" />
                    </NavigationMenu.Popup>
                </NavigationMenu.Positioner>
            </NavigationMenu.Portal>

        </NavigationMenu.Root>
    )
}