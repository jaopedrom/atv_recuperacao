import { z } from "zod";

export const CheckoutSchema = z.object({
    cupomCodigo: z.string().optional()
});

export const ValidarCupomSchema = z.object({
    codigo: z.string()
});

export const AvaliarPedidoSchema = z.object({
    nota: z.number().int().min(1).max(5),
    comentario: z.string().optional()
});

export const AtualizarStatusPedidoSchema = z.object({
    status: z.enum(['PENDENTE', 'PROCESSANDO', 'ENVIADO', 'ENTREGUE'])
});

export type Checkout = z.infer<typeof CheckoutSchema>;
export type ValidarCupom = z.infer<typeof ValidarCupomSchema>;
export type AvaliarPedido = z.infer<typeof AvaliarPedidoSchema>;
export type AtualizarStatusPedido = z.infer<typeof AtualizarStatusPedidoSchema>;

export const PedidoParamsSchema = z.object({
    id: z.string()
});
