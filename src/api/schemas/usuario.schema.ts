import { z } from "zod";

export const UsuarioSchema = z.object({
    id: z.string(),
    nome: z.string(),
    email: z.string(),
    telefone: z.string().nullable().optional(),
    role: z.string()
});

export const UsuarioUpdateSchema = z.object({
    nome: z.string().min(1, "Nome é obrigatório").optional(),
    email: z.string().email("E-mail inválido.").optional(),
    telefone: z.string().optional(),
    senha: z.string().min(8, "Senha deve conter no mínimo 8 caracteres").optional(),
});

export const UsuarioCreateSchema = z.object({
    nome: z.string().min(1, "Nome é obrigatório"),
    email: z.string().email("E-mail inválido."),
    telefone: z.string().optional(),
    cpf: z.string().min(11, "CPF inválido (mínimo de 11 dígitos)."),
    senha: z.string().min(8, "Senha deve conter no mínimo 8 caracteres"),
    role: z.enum(["CLIENTE", "ADMIN", "LOGISTICA"]).default("CLIENTE").optional(),
});

export const LoginSchema = z.object({
    cpf: z.string().min(11, "CPF inválido (mínimo de 11 dígitos)."),
    senha: z.string().min(8, "Senha deve conter no mínimo 8 caracteres"),
});

export type UsuarioPublico = z.infer<typeof UsuarioSchema>;
export type UsuarioUpdate = z.infer<typeof UsuarioUpdateSchema>;
export type UsuarioCreate = z.infer<typeof UsuarioCreateSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;

export const UsuarioParamsSchema = z.object({
    id: z.string()
});