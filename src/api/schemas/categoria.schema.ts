import { z } from "zod";

export const CategoriaSchema = z.object({
    id: z.string(),
    nome: z.string().min(1, "Nome é obrigatório")
});

export const CategoriaCreateSchema = z.object({
    nome: z.string().min(1, "Nome é obrigatório")
});

export const CategoriaUpdateSchema = z.object({
    nome: z.string().min(1, "Nome é obrigatório").optional()
});

export type CategoriaPublico = z.infer<typeof CategoriaSchema>;
export type CategoriaCreate = z.infer<typeof CategoriaCreateSchema>;
export type CategoriaUpdate = z.infer<typeof CategoriaUpdateSchema>;

export const CategoriaParamsSchema = z.object({
    id: z.string()
});
