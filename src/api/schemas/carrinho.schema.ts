import { z } from "zod";

export const AdicionarItemSchema = z.object({
    produtoId: z.string().min(1, "Produto ID é obrigatório"),
    quantidade: z.number().int().positive("Quantidade deve ser positiva")
});

export const AtualizarItemSchema = z.object({
    quantidade: z.number().int().positive("Quantidade deve ser positiva")
});

export type AdicionarItem = z.infer<typeof AdicionarItemSchema>;
export type AtualizarItem = z.infer<typeof AtualizarItemSchema>;

export const CarrinhoParamsSchema = z.object({
    id: z.string()
});
