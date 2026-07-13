import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// ==========================================================
// HELPERS DE ALEATORIEDADE
// ==========================================================
function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min: number, max: number, decimals = 2): number {
    const value = Math.random() * (max - min) + min;
    return parseFloat(value.toFixed(decimals));
}

function randomItem<T>(arr: T[]): T {
    return arr[randomInt(0, arr.length - 1)];
}

function randomItems<T>(arr: T[], qtd: number): T[] {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(qtd, arr.length));
}

function randomDigits(n: number): string {
    let s = '';
    for (let i = 0; i < n; i++) s += randomInt(0, 9).toString();
    return s;
}

function randomDateWithinMonths(months: number): Date {
    const now = new Date();
    const past = new Date();
    past.setMonth(past.getMonth() - months);
    const ts = randomInt(past.getTime(), now.getTime());
    return new Date(ts);
}

function randomBool(chance = 0.5): boolean {
    return Math.random() < chance;
}

// ==========================================================
// DADOS BASE PARA GERAÇÃO DE PESSOAS
// ==========================================================
const nomesMasculinos = [
    'João', 'Pedro', 'Lucas', 'Gabriel', 'Matheus', 'Rafael', 'Bruno', 'Felipe',
    'Guilherme', 'Rodrigo', 'Vinícius', 'Diego', 'Thiago', 'André', 'Marcelo',
    'Eduardo', 'Ricardo', 'Fernando', 'Gustavo', 'Leonardo'
];

const nomesFemininos = [
    'Maria', 'Ana', 'Juliana', 'Camila', 'Beatriz', 'Fernanda', 'Larissa', 'Amanda',
    'Patrícia', 'Carolina', 'Letícia', 'Bruna', 'Isabela', 'Mariana', 'Rafaela',
    'Vitória', 'Gabriela', 'Aline', 'Débora', 'Priscila'
];

const sobrenomes = [
    'Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Alves',
    'Pereira', 'Lima', 'Gomes', 'Costa', 'Ribeiro', 'Martins', 'Carvalho',
    'Almeida', 'Lopes', 'Soares', 'Fernandes', 'Vieira', 'Barbosa'
];

function gerarNomeCompleto(): string {
    const nome = randomBool()
        ? randomItem(nomesMasculinos)
        : randomItem(nomesFemininos);
    const sobrenome1 = randomItem(sobrenomes);
    const sobrenome2 = randomItem(sobrenomes);
    return `${nome} ${sobrenome1} ${sobrenome2}`;
}

function gerarEmail(nomeCompleto: string, index: number): string {
    const base = nomeCompleto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .split(' ')
        .join('.');
    return `${base}${index}@email.com`;
}

// Gera uma URL de imagem estável (mesma foto sempre pro mesmo produto),
// usando o Picsum Photos como placeholder — evita usar fotos reais de
// produtos/marcas com direitos autorais.
function gerarFotoUrl(nomeProduto: string): string {
    const slug = nomeProduto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-');
    return `https://picsum.photos/seed/${slug}/500/500`;
}

// ==========================================================
// POOL DE PRODUTOS REALISTAS POR CATEGORIA
// ==========================================================
const produtosPorCategoria: Record<string, { nome: string; descricao: string; preco: number }[]> = {
    'Smartphones': [
        { nome: 'iPhone 15 Pro Max', descricao: 'Smartphone Apple com chip A17 Pro e titânio.', preco: 9599.00 },
        { nome: 'Samsung Galaxy S24 Ultra', descricao: 'Smartphone Samsung com Galaxy AI e S Pen.', preco: 8299.00 },
        { nome: 'Xiaomi 14 Pro', descricao: 'Smartphone com câmera Leica e carregamento rápido de 120W.', preco: 5499.00 },
        { nome: 'Motorola Edge 50 Ultra', descricao: 'Smartphone com tela curva AMOLED de 144Hz.', preco: 4299.00 },
        { nome: 'Google Pixel 8 Pro', descricao: 'Smartphone com câmera computacional e Android puro.', preco: 6899.00 },
        { nome: 'Asus ROG Phone 8', descricao: 'Smartphone gamer com refrigeração ativa e 165Hz.', preco: 7299.00 },
        { nome: 'Samsung Galaxy A55', descricao: 'Smartphone intermediário com boa câmera e bateria.', preco: 2199.00 },
    ],
    'Notebooks': [
        { nome: 'MacBook Air M3', descricao: 'Notebook Apple incrivelmente fino e leve.', preco: 10999.00 },
        { nome: 'MacBook Pro 14" M3 Pro', descricao: 'Notebook profissional com tela Liquid Retina XDR.', preco: 18999.00 },
        { nome: 'Dell XPS 13', descricao: 'Ultrabook premium com tela InfinityEdge.', preco: 8999.00 },
        { nome: 'Lenovo ThinkPad X1 Carbon', descricao: 'Notebook corporativo leve e resistente.', preco: 9499.00 },
        { nome: 'Asus ROG Strix G16', descricao: 'Notebook gamer com RTX 4060 e tela 165Hz.', preco: 8799.00 },
        { nome: 'Acer Swift Go 14', descricao: 'Notebook ultrafino para produtividade no dia a dia.', preco: 4299.00 },
        { nome: 'HP Pavilion 15', descricao: 'Notebook versátil para estudo e trabalho.', preco: 3799.00 },
    ],
    'Acessórios': [
        { nome: 'Capa Protetora iPhone 15', descricao: 'Capa de silicone com proteção contra quedas.', preco: 149.00 },
        { nome: 'Carregador Turbo 65W USB-C', descricao: 'Carregador rápido compatível com notebooks e celulares.', preco: 199.00 },
        { nome: 'Suporte Articulado para Notebook', descricao: 'Suporte ergonômico ajustável em alumínio.', preco: 179.00 },
        { nome: 'Mochila para Notebook 15.6"', descricao: 'Mochila resistente à água com compartimento acolchoado.', preco: 249.00 },
        { nome: 'Power Bank 20000mAh', descricao: 'Bateria portátil com carregamento rápido bidirecional.', preco: 289.00 },
        { nome: 'Cabo USB-C para Lightning', descricao: 'Cabo trançado de 2 metros de alta durabilidade.', preco: 89.00 },
    ],
    'Tablets': [
        { nome: 'iPad Air M2', descricao: 'Tablet Apple com chip M2 e suporte a Apple Pencil Pro.', preco: 6499.00 },
        { nome: 'Samsung Galaxy Tab S9', descricao: 'Tablet Android com tela AMOLED e S Pen incluída.', preco: 5299.00 },
        { nome: 'iPad 10ª geração', descricao: 'Tablet Apple com design renovado e USB-C.', preco: 3999.00 },
        { nome: 'Xiaomi Pad 6', descricao: 'Tablet com tela de 144Hz e som Dolby Atmos.', preco: 2699.00 },
        { nome: 'Lenovo Tab P11 Pro', descricao: 'Tablet com tela OLED e quatro alto-falantes JBL.', preco: 2999.00 },
    ],
    'Smartwatches': [
        { nome: 'Apple Watch Series 9', descricao: 'Smartwatch com tela sempre ativa e sensor de oxigênio.', preco: 4199.00 },
        { nome: 'Samsung Galaxy Watch 6', descricao: 'Smartwatch com monitoramento avançado de saúde.', preco: 2199.00 },
        { nome: 'Garmin Forerunner 265', descricao: 'Relógio esportivo com GPS e métricas avançadas de corrida.', preco: 3299.00 },
        { nome: 'Xiaomi Watch S3', descricao: 'Smartwatch com bateria de longa duração e aros intercambiáveis.', preco: 999.00 },
        { nome: 'Amazfit GTR 4', descricao: 'Smartwatch com GPS dual-band e mais de 150 modos esportivos.', preco: 1199.00 },
    ],
    'Monitores': [
        { nome: 'LG UltraGear 27" 165Hz', descricao: 'Monitor gamer QHD com tempo de resposta de 1ms.', preco: 1899.00 },
        { nome: 'Samsung Odyssey G7 32"', descricao: 'Monitor curvo 240Hz para jogos competitivos.', preco: 3299.00 },
        { nome: 'Dell UltraSharp 27" 4K', descricao: 'Monitor profissional com cobertura de cor precisa.', preco: 2799.00 },
        { nome: 'AOC 24" Full HD 100Hz', descricao: 'Monitor custo-benefício para uso geral e jogos leves.', preco: 799.00 },
        { nome: 'LG UltraWide 34"', descricao: 'Monitor ultrawide ideal para produtividade e multitarefa.', preco: 2499.00 },
    ],
    'Periféricos': [
        { nome: 'Teclado Mecânico Logitech G Pro X', descricao: 'Teclado gamer com switches hot-swappable.', preco: 799.00 },
        { nome: 'Mouse Logitech MX Master 3S', descricao: 'Mouse ergonômico de alta precisão para produtividade.', preco: 649.00 },
        { nome: 'Webcam Logitech C920', descricao: 'Webcam Full HD com foco automático.', preco: 449.00 },
        { nome: 'Headset Gamer HyperX Cloud II', descricao: 'Headset com som surround 7.1 e microfone destacável.', preco: 599.00 },
        { nome: 'Mousepad Gamer XL', descricao: 'Mousepad de alta precisão com base antiderrapante.', preco: 99.00 },
        { nome: 'Controle Xbox Wireless', descricao: 'Controle sem fio compatível com PC e consoles.', preco: 449.00 },
    ],
    'Áudio': [
        { nome: 'Fone de Ouvido Sony WH-1000XM5', descricao: 'Headphone com cancelamento de ruído líder da indústria.', preco: 2299.00 },
        { nome: 'AirPods Pro 2ª geração', descricao: 'Fone intra-auricular com cancelamento de ruído ativo.', preco: 2199.00 },
        { nome: 'JBL Charge 5', descricao: 'Caixa de som portátil à prova d\'água com bateria de 20h.', preco: 899.00 },
        { nome: 'Bose QuietComfort Earbuds II', descricao: 'Fones sem fio com cancelamento de ruído personalizado.', preco: 1999.00 },
        { nome: 'Sonos One SL', descricao: 'Caixa de som inteligente para casa conectada.', preco: 1599.00 },
    ],
};

// ==========================================================
// MAIN
// ==========================================================
async function main() {
    console.log('Iniciando seed do banco de dados...');

    // Limpando banco (respeitando ordem de dependências)
    await prisma.avaliacao.deleteMany({});
    await prisma.itemPedido.deleteMany({});
    await prisma.pedido.deleteMany({});
    await prisma.itemCarrinho.deleteMany({});
    await prisma.carrinho.deleteMany({});
    await prisma.endereco.deleteMany({});
    await prisma.produto.deleteMany({});
    await prisma.categoria.deleteMany({});
    await prisma.usuario.deleteMany({});
    await prisma.cupom.deleteMany({});
    await prisma.metodoPagamento.deleteMany({});

    // ---------------------------------------------------
    // CATEGORIAS
    // ---------------------------------------------------
    const nomesCategorias = Object.keys(produtosPorCategoria);
    const categorias: Record<string, { id: string }> = {};
    for (const nomeCategoria of nomesCategorias) {
        const categoria = await prisma.categoria.create({ data: { nome: nomeCategoria } });
        categorias[nomeCategoria] = categoria;
    }
    console.log(`${nomesCategorias.length} categorias criadas.`);

    // ---------------------------------------------------
    // PRODUTOS
    // ---------------------------------------------------
    const produtosCriados: { id: string; preco: number }[] = [];
    for (const nomeCategoria of nomesCategorias) {
        const lista = produtosPorCategoria[nomeCategoria];
        for (const item of lista) {
            const produto = await prisma.produto.create({
                data: {
                    nome: item.nome,
                    descricao: item.descricao,
                    preco: item.preco,
                    estoque: randomInt(0, 80),
                    mediaAvaliacao: 0,
                    foto: gerarFotoUrl(item.nome),
                    categoriaId: categorias[nomeCategoria].id,
                },
            });
            produtosCriados.push({ id: produto.id, preco: produto.preco });
        }
    }
    console.log(`${produtosCriados.length} produtos criados.`);

    // ---------------------------------------------------
    // USUÁRIOS
    // ---------------------------------------------------
    // Admin
    const hashSenhaAdmin = await bcrypt.hash('admin123', 10);
    const admin = await prisma.usuario.create({
        data: {
            nome: 'Administrador',
            email: 'admin@ecommerce.com',
            cpf: '00000000000',
            telefone: '00000000000',
            senha: hashSenhaAdmin,
            role: 'ADMIN',
        },
    });

    // Usuários de teste fixos (facilita login manual em dev)
    const hashSenhaTeste = await bcrypt.hash('123456', 10);
    const usuarioTeste1 = await prisma.usuario.create({
        data: {
            nome: 'Usuário Teste',
            email: 'usuario@teste.com',
            cpf: '11111111111',
            telefone: '11999999999',
            senha: hashSenhaTeste,
            role: 'CLIENTE',
        },
    });
    const usuarioTeste2 = await prisma.usuario.create({
        data: {
            nome: 'Cliente Teste',
            email: 'cliente@teste.com',
            cpf: '22222222222',
            telefone: '11988888888',
            senha: hashSenhaTeste,
            role: 'CLIENTE',
        },
    });

    // Usuários aleatórios
    const usuariosClientes: { id: string }[] = [usuarioTeste1, usuarioTeste2];
    const QTD_USUARIOS_RANDOM = 20;
    for (let i = 0; i < QTD_USUARIOS_RANDOM; i++) {
        const nomeCompleto = gerarNomeCompleto();
        const senhaHash = await bcrypt.hash('senha123', 10);
        const usuario = await prisma.usuario.create({
            data: {
                nome: nomeCompleto,
                email: gerarEmail(nomeCompleto, i),
                cpf: randomDigits(11),
                telefone: randomBool(0.9) ? `11${randomDigits(9)}` : null,
                senha: senhaHash,
                role: 'CLIENTE',
            },
        });
        usuariosClientes.push(usuario);
    }
    console.log(`${usuariosClientes.length + 1} usuários criados (incluindo admin).`);

    // ---------------------------------------------------
    // ENDEREÇOS
    // ---------------------------------------------------
    const ruas = ['Rua das Flores', 'Av. Paulista', 'Rua Augusta', 'Av. Brasil', 'Rua XV de Novembro', 'Rua Direita', 'Av. Afonso Pena'];
    const bairros = ['Centro', 'Jardins', 'Pinheiros', 'Vila Madalena', 'Copacabana', 'Ipanema', 'Savassi'];
    const cidades = ['São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Curitiba', 'Porto Alegre', 'Salvador', 'Recife'];
    const estados = ['SP', 'RJ', 'MG', 'PR', 'RS', 'BA', 'PE'];

    for (const usuario of usuariosClientes) {
        // Apenas 80% dos usuários terão endereço cadastrado
        if (randomBool(0.8)) {
            await prisma.endereco.create({
                data: {
                    rua: randomItem(ruas),
                    numero: randomInt(1, 9999).toString(),
                    bairro: randomItem(bairros),
                    cidade: randomItem(cidades),
                    estado: randomItem(estados),
                    cep: randomDigits(8),
                    complemento: randomBool(0.3) ? `Apto ${randomInt(1, 100)}` : null,
                    usuarioId: usuario.id,
                }
            });
        }
    }
    console.log(`Endereços criados para os usuários.`);

    // ---------------------------------------------------
    // MÉTODOS DE PAGAMENTO
    // ---------------------------------------------------
    const metodosPagamento = ['Cartão de Crédito', 'Cartão de Débito', 'PIX', 'Boleto Bancário'];
    for (const metodo of metodosPagamento) {
        await prisma.metodoPagamento.create({
            data: { nome: metodo, disponivel: true }
        });
    }
    console.log(`${metodosPagamento.length} métodos de pagamento criados.`);

    // ---------------------------------------------------
    // CUPONS
    // ---------------------------------------------------
    const QTD_CUPONS = 10;
    const cuponsCriados: { id: string; desconto: number; dataValidade: Date }[] = [];
    for (let i = 0; i < QTD_CUPONS; i++) {
        const expirado = randomBool(0.3);
        const dataValidade = expirado
            ? new Date(new Date().setDate(new Date().getDate() - randomInt(5, 200)))
            : new Date(new Date().setDate(new Date().getDate() + randomInt(30, 365)));

        const cupom = await prisma.cupom.create({
            data: {
                codigo: `PROMO${randomDigits(4)}`,
                desconto: randomFloat(5, 50, 0),
                dataValidade,
            },
        });
        cuponsCriados.push(cupom);
    }
    console.log(`${cuponsCriados.length} cupons criados.`);

    // ---------------------------------------------------
    // CARRINHOS + ITENS DE CARRINHO
    // ---------------------------------------------------
    const usuariosComCarrinho = randomItems(usuariosClientes, Math.ceil(usuariosClientes.length * 0.4));
    let totalItensCarrinho = 0;
    for (const usuario of usuariosComCarrinho) {
        const carrinho = await prisma.carrinho.create({
            data: { usuarioId: usuario.id },
        });
        const produtosDoCarrinho = randomItems(produtosCriados, randomInt(1, 4));
        for (const produto of produtosDoCarrinho) {
            await prisma.itemCarrinho.create({
                data: {
                    carrinhoId: carrinho.id,
                    produtoId: produto.id,
                    quantidade: randomInt(1, 3),
                },
            });
            totalItensCarrinho++;
        }
    }
    console.log(`${usuariosComCarrinho.length} carrinhos criados com ${totalItensCarrinho} itens.`);

    // ---------------------------------------------------
    // PEDIDOS + ITENS DE PEDIDO
    // ---------------------------------------------------
    const statusPedidoPool = ['PENDENTE', 'PROCESSADO', 'ENVIADO', 'ENTREGUE', 'ENTREGUE', 'ENTREGUE', 'CANCELADO'];
    // (ENTREGUE repetido para aumentar a chance de pedidos avaliáveis)

    let totalPedidos = 0;
    let totalItensPedido = 0;
    const pedidosEntregues: { id: string; usuarioId: string; produtoId: string }[] = [];

    for (const usuario of usuariosClientes) {
        const qtdPedidos = randomInt(0, 5);
        for (let i = 0; i < qtdPedidos; i++) {
            const itensDoPedido = randomItems(produtosCriados, randomInt(1, 5));
            let valorTotal = 0;
            const itensParaCriar = itensDoPedido.map((produto) => {
                const quantidade = randomInt(1, 3);
                valorTotal += produto.preco * quantidade;
                return { produtoId: produto.id, quantidade, preco: produto.preco };
            });

            const aplicarCupom = randomBool(0.3);
            let cupomId: string | null = null;
            if (aplicarCupom) {
                const cupomValido = cuponsCriados.filter((c) => c.dataValidade > new Date());
                if (cupomValido.length > 0) {
                    const cupom = randomItem(cupomValido);
                    cupomId = cupom.id;
                    valorTotal = valorTotal * (1 - cupom.desconto / 100);
                }
            }

            const status = randomItem(statusPedidoPool);

            const pedido = await prisma.pedido.create({
                data: {
                    usuarioId: usuario.id,
                    valorTotal: parseFloat(valorTotal.toFixed(2)),
                    status,
                    dataCriacao: randomDateWithinMonths(12),
                    cupomId,
                    itens: {
                        create: itensParaCriar,
                    },
                },
                include: { itens: true },
            });

            totalPedidos++;
            totalItensPedido += itensParaCriar.length;

            if (status === 'ENTREGUE') {
                pedidosEntregues.push({
                    id: pedido.id,
                    usuarioId: usuario.id,
                    produtoId: pedido.itens[0].produtoId,
                });
            }
        }
    }
    console.log(`${totalPedidos} pedidos criados com ${totalItensPedido} itens.`);

    // ---------------------------------------------------
    // AVALIAÇÕES (apenas para pedidos ENTREGUES)
    // ---------------------------------------------------
    const comentarios = [
        'Excelente produto, superou minhas expectativas!',
        'Entrega rápida e produto de qualidade.',
        'Bom custo-benefício, recomendo.',
        'Produto ok, mas esperava mais pelo preço.',
        'Chegou com pequenos arranhões, mas funciona bem.',
        null,
        null,
        'Atendeu perfeitamente minhas necessidades.',
        'Não gostei muito, esperava algo diferente.',
        'Muito satisfeito com a compra!',
    ];

    let totalAvaliacoes = 0;
    for (const pedido of pedidosEntregues) {
        // Nem todo pedido entregue é avaliado (reflete uso real)
        if (!randomBool(0.75)) continue;

        await prisma.avaliacao.create({
            data: {
                nota: randomInt(1, 5),
                comentario: randomItem(comentarios),
                usuarioId: pedido.usuarioId,
                produtoId: pedido.produtoId,
                pedidoId: pedido.id,
            },
        });
        totalAvaliacoes++;
    }
    console.log(`${totalAvaliacoes} avaliações criadas.`);

    // ---------------------------------------------------
    // RECALCULAR mediaAvaliacao DOS PRODUTOS
    // ---------------------------------------------------
    const avaliacoesPorProduto = await prisma.avaliacao.groupBy({
        by: ['produtoId'],
        _avg: { nota: true },
    });

    for (const grupo of avaliacoesPorProduto) {
        await prisma.produto.update({
            where: { id: grupo.produtoId },
            data: { mediaAvaliacao: parseFloat((grupo._avg.nota ?? 0).toFixed(1)) },
        });
    }
    console.log(`mediaAvaliacao recalculada para ${avaliacoesPorProduto.length} produtos.`);

    console.log('Seed executado com sucesso!');
    console.log('---');
    console.log('Login admin: admin@ecommerce.com / admin123');
    console.log('Login teste: usuario@teste.com / 123456');
    console.log('Login teste: cliente@teste.com / 123456');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });