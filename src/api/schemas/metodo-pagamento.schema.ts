import { z } from "zod";

export const MetodoPagamentoSchema = z.object({
    id: z.string().uuid(),
    nome: z.string(),
    disponivel: z.boolean()
});
