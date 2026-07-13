import fp from 'fastify-plugin';
import { FastifyRequest, FastifyReply } from 'fastify';

export default fp(async (fastify) => {
    fastify.decorate("authenticate", async function (request: FastifyRequest, reply: FastifyReply) {
        try {
            const token = request.cookies.auth_token;
            if (!token) {
                return reply.status(401).send({ message: "Não autorizado: Token não encontrado" });
            }

            const decoded = request.server.jwt.verify<{ id: string, role: string }>(token);
            request.user = decoded;
        } catch (err) {
            return reply.status(401).send({ message: "Não autorizado: Token inválido ou expirado" });
        }
    });

    fastify.decorate("requireRole", function (roles: string[]) {
        return async function (request: FastifyRequest, reply: FastifyReply) {
            await fastify.authenticate(request, reply);
            if (reply.sent) return;

            if (!request.user || !roles.includes(request.user.role)) {
                return reply.status(403).send({ message: "Acesso negado: Privilégios insuficientes" });
            }
        }
    });
});

declare module '@fastify/jwt' {
    interface FastifyJWT {
        user: { id: string, role: string };
    }
}

declare module 'fastify' {
    interface FastifyInstance {
        authenticate: any;
        requireRole: (roles: string[]) => any;
    }
}
