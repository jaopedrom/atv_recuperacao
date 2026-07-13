"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { createCategoria, updateCategoria } from "../../actions/categoria.actions";

interface CategoriaDialogProps {
    categoria?: { id: string; nome: string };
    trigger?: React.ReactElement;
}

export function CategoriaDialog({ categoria, trigger }: CategoriaDialogProps) {
    const [open, setOpen] = useState(false);
    const [nome, setNome] = useState(categoria?.nome || "");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const isEdit = !!categoria;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        
        if (!nome.trim()) {
            setError("Nome é obrigatório");
            return;
        }

        setLoading(true);

        try {
            let res;
            if (isEdit && categoria) {
                res = await updateCategoria(categoria.id, { nome });
            } else {
                res = await createCategoria({ nome });
            }

            if (res.error) {
                setError(res.error);
            } else {
                setOpen(false);
                if (!isEdit) setNome("");
            }
        } catch (err) {
            setError("Ocorreu um erro inesperado.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={trigger ? trigger : <Button className="bg-blue-600 hover:bg-blue-700">Nova Categoria</Button>} />
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{isEdit ? "Editar Categoria" : "Nova Categoria"}</DialogTitle>
                    <DialogDescription>
                        {isEdit ? "Altere os detalhes da categoria abaixo." : "Preencha os dados da nova categoria."}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="nome" className="text-right">
                            Nome
                        </Label>
                        <Input
                            id="nome"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            className="col-span-3"
                            placeholder="Ex: Eletrônicos"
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
