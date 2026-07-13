"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { createProduto, updateProduto } from "../../actions/produto.actions";

interface Produto {
    id: string;
    nome: string;
    descricao: string;
    preco: number;
    estoque: number;
    foto?: string | null;
    categoriaId: string;
}

interface Categoria {
    id: string;
    nome: string;
}

interface ProdutoDialogProps {
    produto?: Produto;
    categorias: Categoria[];
    trigger?: React.ReactElement;
}

export function ProdutoDialog({ produto, categorias, trigger }: ProdutoDialogProps) {
    const [open, setOpen] = useState(false);
    
    // Form state
    const [nome, setNome] = useState(produto?.nome || "");
    const [descricao, setDescricao] = useState(produto?.descricao || "");
    const [preco, setPreco] = useState(produto?.preco?.toString() || "");
    const [estoque, setEstoque] = useState(produto?.estoque?.toString() || "");
    const [foto, setFoto] = useState(produto?.foto || "");
    const [categoriaId, setCategoriaId] = useState(produto?.categoriaId || (categorias.length > 0 ? categorias[0].id : ""));

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const isEdit = !!produto;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        
        if (!nome || !descricao || !preco || !estoque || !categoriaId) {
            setError("Preencha todos os campos obrigatórios.");
            return;
        }

        setLoading(true);

        const data = {
            nome,
            descricao,
            preco: parseFloat(preco),
            estoque: parseInt(estoque, 10),
            foto,
            categoriaId
        };

        try {
            let res;
            if (isEdit && produto) {
                res = await updateProduto(produto.id, data);
            } else {
                res = await createProduto(data);
            }

            if (res.error) {
                setError(res.error);
            } else {
                setOpen(false);
                if (!isEdit) {
                    setNome("");
                    setDescricao("");
                    setPreco("");
                    setEstoque("");
                    setFoto("");
                    setCategoriaId(categorias.length > 0 ? categorias[0].id : "");
                }
            }
        } catch (err) {
            setError("Ocorreu um erro inesperado.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={trigger ? trigger : <Button className="bg-blue-600 hover:bg-blue-700">Novo Produto</Button>} />
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>{isEdit ? "Editar Produto" : "Novo Produto"}</DialogTitle>
                    <DialogDescription>
                        {isEdit ? "Altere os detalhes do produto abaixo." : "Preencha os dados do novo produto."}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="nome" className="text-right">Nome</Label>
                        <Input
                            id="nome"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className="col-span-3"
                            disabled={loading}
                        />
                    </div>
                    
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="descricao" className="text-right">Descrição</Label>
                        <Input
                            id="descricao"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            className="col-span-3"
                            disabled={loading}
                        />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="preco" className="text-right">Preço (R$)</Label>
                        <Input
                            id="preco"
                            type="number"
                            step="0.01"
                            value={preco}
                            onChange={(e) => setPreco(e.target.value)}
                            className="col-span-3"
                            disabled={loading}
                        />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="estoque" className="text-right">Estoque</Label>
                        <Input
                            id="estoque"
                            type="number"
                            value={estoque}
                            onChange={(e) => setEstoque(e.target.value)}
                            className="col-span-3"
                            disabled={loading}
                        />
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="categoria" className="text-right">Categoria</Label>
                        <select
                            id="categoria"
                            value={categoriaId}
                            onChange={(e) => setCategoriaId(e.target.value)}
                            className="col-span-3 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            disabled={loading}
                        >
                            <option value="" disabled>Selecione uma categoria</option>
                            {categorias.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.nome}</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="foto" className="text-right">URL da Foto</Label>
                        <Input
                            id="foto"
                            value={foto}
                            onChange={(e) => setFoto(e.target.value)}
                            className="col-span-3"
                            placeholder="https://..."
                            disabled={loading}
                        />
                    </div>

                    {error && <p className="text-sm text-red-500 font-medium text-center">{error}</p>}
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={loading}>Cancelar</Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? "Salvando..." : "Salvar"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
