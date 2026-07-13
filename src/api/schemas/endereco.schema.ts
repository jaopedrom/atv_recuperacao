import { z } from "zod";

export const EnderecoSchema = z.object({
    id: z.string().uuid(),
    rua: z.string(),
    numero: z.string(),
    bairro: z.string(),
    cidade: z.string(),
    estado: z.string(),
    cep: z.string(),
    complemento: z.string().nullable().optional()
});

export const EnderecoCreateSchema = EnderecoSchema.omit({ id: true });
export const EnderecoUpdateSchema = EnderecoSchema.omit({ id: true }).partial();
