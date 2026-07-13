"use client"
import { useEffect, useState } from "react";
import { useAuth } from "@/src/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { EnderecoForm, EnderecoFormInputs } from "@/src/components/endereco-form";
import { obterMeuEndereco, salvarMeuEndereco, deletarMeuEndereco } from "@/src/services/endereco.service";

export default function EnderecoUsuarioPage() {
    const { estaAutenticado } = useAuth();
    const router = useRouter();

    const [endereco, setEndereco] = useState<EnderecoFormInputs | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [estaEditando, setEstaEditando] = useState(false);

    useEffect(() => {
        if (!estaAutenticado) {
            router.push("/");
        }
    }, [estaAutenticado, router]);

    useEffect(() => {
        async function buscarEndereco() {
            try {
                const dados = await obterMeuEndereco();
                if (dados) {
                    setEndereco(dados);
                } else {
                    setEstaEditando(true); // Se não tiver endereco, ja abre modo edicao
                }
            } catch (erro) {
                console.error("Erro ao buscar endereço:", erro);
            } finally {
                setCarregando(false);
            }
        }

        buscarEndereco();
    }, []);

    if (carregando) {
        return (
            <div className="flex justify-center items-center h-full w-full mt-20">
                <p className="text-gray-500">Carregando...</p>
            </div>
        );
    }

    const processarAtualizacao = async (data: EnderecoFormInputs) => {
        try {
            const atualizado = await salvarMeuEndereco(data);
            setEndereco(atualizado);
            setEstaEditando(false);
            alert("Endereço salvo com sucesso!");
        } catch (erro) {
            console.error("Erro ao atualizar endereço:", erro);
            alert("Erro ao salvar endereço.");
        }
    };

    const processarDelecao = async () => {
        try {
            await deletarMeuEndereco();
            setEndereco(null);
            setEstaEditando(true);
            alert("Endereço removido com sucesso!");
        } catch (erro) {
            console.error("Erro ao deletar endereço:", erro);
            alert("Erro ao deletar endereço.");
        }
    };

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm border border-gray-100 p-6 mt-8">
            <div className="flex justify-between items-center mb-6 pb-4 border-b">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Meu Endereço</h1>
                    <p className="text-gray-600 mt-1">Gerencie seu endereço para entregas</p>
                </div>
            </div>

            <div className="space-y-4 flex justify-center">
                <EnderecoForm
                    aoEnviar={processarAtualizacao}
                    estaEditando={estaEditando}
                    endereco={endereco}
                    aoEditar={() => setEstaEditando(true)}
                    aoCancelar={() => {
                        // Se não tem endereco e cancelou, mantém no modo edição pq a UI deve permitir inserção
                        if (endereco) {
                            setEstaEditando(false)
                        } else {
                            router.push(`/usuario/pedidos`) // Redireciona de volta
                        }
                    }}
                    aoDeletar={processarDelecao}
                />
            </div>
        </div>
    );
}
