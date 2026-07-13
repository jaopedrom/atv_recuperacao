"use client"

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { EnderecoCreateSchema } from "@/src/api/schemas/endereco.schema";

export type EnderecoFormInputs = z.infer<typeof EnderecoCreateSchema>;

interface EnderecoFormProps {
    aoEnviar: (data: EnderecoFormInputs) => void;
    estaEditando: boolean;
    endereco: EnderecoFormInputs | null;
    aoEditar: () => void;
    aoCancelar: () => void;
    aoDeletar?: () => void;
}

export function EnderecoForm({ aoEnviar, estaEditando, endereco, aoEditar, aoCancelar, aoDeletar }: EnderecoFormProps) {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<EnderecoFormInputs>({
        resolver: zodResolver(EnderecoCreateSchema),
        defaultValues: endereco || {
            rua: "",
            numero: "",
            bairro: "",
            cidade: "",
            estado: "",
            cep: "",
            complemento: ""
        }
    });

    const cancelarEdicao = () => {
        reset();
        aoCancelar();
    };

    return (
        <form className="w-full" onSubmit={handleSubmit(aoEnviar)}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-6">
                <div className="flex flex-col gap-1">
                    <label className="text-sm leading-5 font-bold text-gray-900">Rua</label>
                    <input
                        disabled={!estaEditando}
                        className="box-border pl-3.5 m-0 border border-gray-200 w-full h-10 rounded-md text-base font-normal bg-transparent text-gray-900 focus:outline-2 focus:outline-blue-500 disabled:opacity-50"
                        {...register("rua")}
                        placeholder="Nome da rua"
                    />
                    {errors.rua && <p className="text-red-500 text-xs">{errors.rua.message}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm leading-5 font-bold text-gray-900">Número</label>
                    <input
                        disabled={!estaEditando}
                        className="box-border pl-3.5 m-0 border border-gray-200 w-full h-10 rounded-md text-base font-normal bg-transparent text-gray-900 focus:outline-2 focus:outline-blue-500 disabled:opacity-50"
                        {...register("numero")}
                        placeholder="Ex: 123"
                    />
                    {errors.numero && <p className="text-red-500 text-xs">{errors.numero.message}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm leading-5 font-bold text-gray-900">Complemento</label>
                    <input
                        disabled={!estaEditando}
                        className="box-border pl-3.5 m-0 border border-gray-200 w-full h-10 rounded-md text-base font-normal bg-transparent text-gray-900 focus:outline-2 focus:outline-blue-500 disabled:opacity-50"
                        {...register("complemento")}
                        placeholder="Apto, Bloco, etc (Opcional)"
                    />
                    {errors.complemento && <p className="text-red-500 text-xs">{errors.complemento.message}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm leading-5 font-bold text-gray-900">Bairro</label>
                    <input
                        disabled={!estaEditando}
                        className="box-border pl-3.5 m-0 border border-gray-200 w-full h-10 rounded-md text-base font-normal bg-transparent text-gray-900 focus:outline-2 focus:outline-blue-500 disabled:opacity-50"
                        {...register("bairro")}
                        placeholder="Nome do bairro"
                    />
                    {errors.bairro && <p className="text-red-500 text-xs">{errors.bairro.message}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm leading-5 font-bold text-gray-900">Cidade</label>
                    <input
                        disabled={!estaEditando}
                        className="box-border pl-3.5 m-0 border border-gray-200 w-full h-10 rounded-md text-base font-normal bg-transparent text-gray-900 focus:outline-2 focus:outline-blue-500 disabled:opacity-50"
                        {...register("cidade")}
                        placeholder="Ex: São Paulo"
                    />
                    {errors.cidade && <p className="text-red-500 text-xs">{errors.cidade.message}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm leading-5 font-bold text-gray-900">Estado</label>
                    <input
                        disabled={!estaEditando}
                        className="box-border pl-3.5 m-0 border border-gray-200 w-full h-10 rounded-md text-base font-normal bg-transparent text-gray-900 focus:outline-2 focus:outline-blue-500 disabled:opacity-50"
                        {...register("estado")}
                        placeholder="Ex: SP"
                    />
                    {errors.estado && <p className="text-red-500 text-xs">{errors.estado.message}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm leading-5 font-bold text-gray-900">CEP</label>
                    <input
                        disabled={!estaEditando}
                        className="box-border pl-3.5 m-0 border border-gray-200 w-full h-10 rounded-md text-base font-normal bg-transparent text-gray-900 focus:outline-2 focus:outline-blue-500 disabled:opacity-50"
                        {...register("cep")}
                        placeholder="00000-000"
                    />
                    {errors.cep && <p className="text-red-500 text-xs">{errors.cep.message}</p>}
                </div>
            </div>

            <div className="flex gap-4">
                {!estaEditando && (
                    <button
                        type="button"
                        onClick={aoEditar}
                        className="text-blue-600 border border-blue-600 hover:bg-blue-600 hover:text-white transition-colors rounded-lg px-4 py-2">
                        {endereco ? "Editar Endereço" : "Cadastrar Endereço"}
                    </button>
                )}

                {estaEditando && (
                    <>
                        <button
                            type="submit"
                            className="text-green-600 border border-green-600 hover:bg-green-600 hover:text-white transition-colors rounded-lg px-4 py-2">
                            Salvar Alterações
                        </button>

                        <button
                            type="button"
                            onClick={cancelarEdicao}
                            className="text-red-600 border border-red-600 hover:bg-red-600 hover:text-white transition-colors rounded-lg px-4 py-2">
                            Cancelar
                        </button>
                    </>
                )}

                {!estaEditando && endereco && aoDeletar && (
                    <button
                        type="button"
                        onClick={() => {
                            if (window.confirm("Tem certeza que deseja deletar o seu endereço?")) {
                                aoDeletar();
                            }
                        }}
                        className="text-red-600 border border-red-600 hover:bg-red-600 hover:text-white transition-colors rounded-lg px-4 py-2 ml-auto">
                        Deletar Endereço
                    </button>
                )}
            </div>
        </form>
    );
}
