import { z } from 'zod';
import { UsuarioSchema, UsuarioCreateSchema, UsuarioUpdateSchema, LoginSchema as UsuarioLoginSchema } from './usuario.schema';
import { LoginSchema as AutenticacaoLoginSchema } from './autenticacao.schema';
import { ErroSchema } from './erro.schema';
import { CategoriaSchema, CategoriaCreateSchema, CategoriaUpdateSchema } from './categoria.schema';
import { ProdutoSchema, ProdutoCreateSchema, ProdutoUpdateSchema, ProdutoBuscaQuerySchema } from './produto.schema';
import { AdicionarItemSchema, AtualizarItemSchema } from './carrinho.schema';
import { CheckoutSchema, ValidarCupomSchema, AvaliarPedidoSchema, AtualizarStatusPedidoSchema } from './pedido.schema';

// registra schemas de usuario
z.globalRegistry.add(UsuarioSchema, { id: 'Usuario' });
z.globalRegistry.add(UsuarioCreateSchema, { id: 'UsuarioCreate' });
z.globalRegistry.add(UsuarioUpdateSchema, { id: 'UsuarioUpdate' });
z.globalRegistry.add(UsuarioLoginSchema, { id: 'UsuarioLogin' });

// registra schemas de categoria
z.globalRegistry.add(CategoriaSchema, { id: 'Categoria' });
z.globalRegistry.add(CategoriaCreateSchema, { id: 'CategoriaCreate' });
z.globalRegistry.add(CategoriaUpdateSchema, { id: 'CategoriaUpdate' });

// registra schemas de produto
z.globalRegistry.add(ProdutoSchema, { id: 'Produto' });
z.globalRegistry.add(ProdutoCreateSchema, { id: 'ProdutoCreate' });
z.globalRegistry.add(ProdutoUpdateSchema, { id: 'ProdutoUpdate' });
z.globalRegistry.add(ProdutoBuscaQuerySchema, { id: 'ProdutoBuscaQuery' });

// registra schemas de carrinho
z.globalRegistry.add(AdicionarItemSchema, { id: 'AdicionarItem' });
z.globalRegistry.add(AtualizarItemSchema, { id: 'AtualizarItem' });

// registra schemas de pedido
z.globalRegistry.add(CheckoutSchema, { id: 'Checkout' });
z.globalRegistry.add(ValidarCupomSchema, { id: 'ValidarCupom' });
z.globalRegistry.add(AvaliarPedidoSchema, { id: 'AvaliarPedido' });
z.globalRegistry.add(AtualizarStatusPedidoSchema, { id: 'AtualizarStatusPedido' });

// registra schema de autenticacao
z.globalRegistry.add(AutenticacaoLoginSchema, { id: 'AutenticacaoLogin' });

// registra schema de erro
z.globalRegistry.add(ErroSchema, { id: 'Erro' });

export {
    UsuarioSchema,
    UsuarioCreateSchema,
    UsuarioUpdateSchema,
    UsuarioLoginSchema,
    AutenticacaoLoginSchema,
    ErroSchema,
    CategoriaSchema,
    CategoriaCreateSchema,
    CategoriaUpdateSchema,
    ProdutoSchema,
    ProdutoCreateSchema,
    ProdutoUpdateSchema,
    ProdutoBuscaQuerySchema,
    AdicionarItemSchema,
    AtualizarItemSchema,
    CheckoutSchema,
    ValidarCupomSchema,
    AvaliarPedidoSchema,
    AtualizarStatusPedidoSchema
};