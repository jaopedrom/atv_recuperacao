import { z } from "zod";

export const ProdutoSchema = z.object({
    id: z.string(),
    nome: z.string(),
    descricao: z.string(),
    preco: z.number().positive(),
    estoque: z.number().int().nonnegative(),
    foto: z.string().nullable().optional(),
    mediaAvaliacao: z.number().default(0),
    categoriaId: z.string()
});

export const ProdutoCreateSchema = z.object({
    nome: z.string().min(1, "Nome é obrigatório"),
    descricao: z.string().min(1, "Descrição é obrigatória"),
    preco: z.number().positive("Preço deve ser positivo"),
    estoque: z.number().int().nonnegative().default(0),
    foto: z.string().optional(),
    categoriaId: z.string()
});

export const ProdutoUpdateSchema = ProdutoCreateSchema.partial();

export const ProdutoBuscaQuerySchema = z.object({
    q: z.string().optional(),
    categoriaId: z.string().optional(),
    precoMin: z.coerce.number().optional(),
    precoMax: z.coerce.number().optional(),
    limit: z.coerce.number().optional()
});

export const ProdutoParamsSchema = z.object({
    id: z.string()
});

export type ProdutoPublico = z.infer<typeof ProdutoSchema>;
export type ProdutoCreate = z.infer<typeof ProdutoCreateSchema>;
export type ProdutoUpdate = z.infer<typeof ProdutoUpdateSchema>;
export type ProdutoBuscaQuery = z.infer<typeof ProdutoBuscaQuerySchema>;
