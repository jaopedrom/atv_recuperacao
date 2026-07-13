"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { deleteProduto } from "../../actions/produto.actions";

interface DeleteProdutoDialogProps {
    produto: { id: string; nome: string };
    trigger?: React.ReactElement;
}

export function DeleteProdutoDialog({ produto, trigger }: DeleteProdutoDialogProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleDelete = async () => {
        setLoading(true);
        setError("");

        try {
            const res = await deleteProduto(produto.id);
            if (res.error) {
                setError(res.error);
            } else {
                setOpen(false);
            }
        } catch (err) {
            setError("Ocorreu um erro inesperado.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={trigger ? trigger : <Button variant="destructive" size="sm">Excluir</Button>} />
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Excluir Produto</DialogTitle>
                    <DialogDescription>
                        Tem certeza que deseja excluir o produto <strong>{produto.nome}</strong>? Esta ação não pode ser desfeita.
                    </DialogDescription>
                </DialogHeader>
                {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
                <DialogFooter className="mt-4">
                    <Button variant="outline" onClick={() => setOpen(false)} disabled={loading}>
                        Cancelar
                    </Button>
                    <Button variant="destructive" onClick={handleDelete} disabled={loading}>
                        {loading ? "Excluindo..." : "Sim, Excluir"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
