import { z } from "zod";

export const LoginSchema = z.object({
    cpf: z.string().min(11),
    senha: z.string(),
});

export type LoginType = z.infer<typeof LoginSchema>;
