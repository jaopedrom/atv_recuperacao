import prisma from "@/src/prisma";

export class MetodoPagamentoService {
    static async listarDisponiveis() {
        return await prisma.metodoPagamento.findMany({
            where: { disponivel: true }
        });
    }
}
