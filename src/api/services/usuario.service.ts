import prisma from "@/src/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { UsuarioCreateSchema, UsuarioUpdateSchema } from "../schemas/usuario.schema";

export class UsuarioService {
    static async criar(dados: z.infer<typeof UsuarioCreateSchema>) {
        const usuarioExistente = await prisma.usuario.findFirst({
            where: {
                OR: [
                    { email: dados.email },
                    { cpf: dados.cpf }
                ]
            }
        });

        if (usuarioExistente) {
            throw new Error("E-mail ou CPF já cadastrados.");
        }

        const hashSenha = await bcrypt.hash(dados.senha, 10);

        const novoUsuario = await prisma.usuario.create({
            data: {
                ...dados,
                senha: hashSenha,
            },
        });

        const { senha, ...dadosPublicos } = novoUsuario;
        return dadosPublicos;
    }

    static async buscarPorId(id: string) {
        const usuario = await prisma.usuario.findUnique({ where: { id } });

        if (!usuario) {
            throw new Error("Usuário não encontrado");
        }

        const { senha, ...dadosPublicos } = usuario;
        return dadosPublicos;
    }

    static async atualizar(id: string, dados: z.infer<typeof UsuarioUpdateSchema>) {
        const dadosParaAtualizar = { ...dados };
        if (dadosParaAtualizar.senha) {
            dadosParaAtualizar.senha = await bcrypt.hash(dadosParaAtualizar.senha, 10);
        }

        const usuarioAtualizado = await prisma.usuario.update({
            where: { id },
            data: dadosParaAtualizar,
        });

        const { senha, ...dadosPublicos } = usuarioAtualizado;
        return dadosPublicos;
    }

    static async deletar(id: string) {
        await prisma.$transaction([
            prisma.itemCarrinho.deleteMany({ where: { carrinho: { usuarioId: id } } }),
            prisma.carrinho.deleteMany({ where: { usuarioId: id } }),
            prisma.itemPedido.deleteMany({ where: { pedido: { usuarioId: id } } }),
            prisma.pedido.deleteMany({ where: { usuarioId: id } }),
            prisma.avaliacao.deleteMany({ where: { usuarioId: id } }),
            prisma.usuario.delete({ where: { id } })
        ]);
    }
}
