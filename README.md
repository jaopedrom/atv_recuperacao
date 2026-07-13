# E-commerce Fullstack

Uma plataforma web moderna de comércio eletrônico, desenvolvida com **Next.js 15**, **Fastify**, **Prisma** e **SQLite**. O sistema permite que usuários naveguem por produtos, adicionem ao carrinho, apliquem cupons de desconto, finalizem pedidos e avaliem os itens comprados. Existe também um painel administrativo para gerenciamento completo.

## Sobre o Projeto

Este projeto é uma aplicação Fullstack voltada para o mercado de e-commerce, possuindo um backend robusto com banco de dados relacional e um frontend altamente responsivo com Next.js (App Router). A segurança é garantida via JWT e HttpOnly Cookies.

## ⚙️ Funcionalidades e Requisitos Funcionais

### 🔐 Autenticação e Autorização
- Cadastro e login de usuários.
- Autenticação via **JWT (JSON Web Tokens)** e **HttpOnly Cookies**.
- Separação de papéis (Role-based access): `CLIENTE` e `ADMIN`.

### 🛒 Área do Cliente (E-commerce)
- Listagem dinâmica de produtos com filtros e categorias.
- Carrinho de compras com persistência e vínculo de usuário no banco de dados.
- Checkout (Fechamento do pedido) com validação de estoque e cupons de desconto.
- Área "Meus Pedidos" com acompanhamento em Tempo Real via Polling.
- Sistema de Avaliação (1 a 5 estrelas) com recálculo automático da média das estrelas do produto.

### 🛡️ Painel Administrativo
- CRUD Completo de Produtos (Cadastro, Edição, Exclusão, Gerenciamento de Estoque e Upload de Imagens).
- CRUD de Categorias.
- Gerenciamento de Cupons de desconto.
- Visão geral e estatísticas de vendas/produtos na Dashboard.

### 📜 Documentação da API
- Documentação interativa e automatizada com **Swagger/OpenAPI** embutida (`/docs`).
- Validação rigorosa de ponta-a-ponta (corpo e parâmetros da requisição) utilizando **Zod**.

---

## 🛠️ Tecnologias Utilizadas

### 💻 Frontend
- **[Next.js 15](https://nextjs.org/)** - Framework React com roteamento via App Router.
- **[React 19](https://react.dev/)**
- **[Tailwind CSS](https://tailwindcss.com/)** - Estilização utility-first focada em responsividade.
- **[shadcn/ui](https://ui.shadcn.com/)** & **[Base UI](https://base-ui.netlify.app/)** - Componentes acessíveis de interface base.
- **Phosphor Icons** - Ícones dinâmicos.
- **Day.js** - Formatação e manipulação leve de datas.

### ⚙️ Backend
- **[Fastify](https://fastify.dev/)** - Framework Node.js ultrarrápido com baixo overhead.
- **[Prisma ORM](https://www.prisma.io/)** - ORM e modelagem relacional de tabelas.
- **[SQLite](https://sqlite.org/)** - Banco de dados embutido em arquivo (sem necessidade de servidor externo).
- **[@fastify/jwt](https://github.com/fastify/fastify-jwt)** & **[@fastify/cookie](https://github.com/fastify/fastify-cookie)** - Segurança de sessões.
- **[Zod](https://zod.dev/)** - Validação rigorosa de dados tipados.
- **Swagger (@fastify/swagger)** - Documentação da API via JSON Schema Transform.

---

## 🚀 Como Executar Localmente

### 1. Pré-requisitos
- Node.js 18+ (ou superior) instalado
- Npm, Yarn ou Pnpm

### 2. Instalação

```bash
# Clone o repositório e entre na pasta do projeto
git clone <url-do-repositorio>
cd ecommerce

# Instale as dependências NPM
npm install
```

### 3. Configurando as Variáveis de Ambiente (.env)

Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`:

```bash
cp .env.example .env
```
Abra o `.env` gerado e insira suas chaves (em ambiente local, chaves fictícias podem ser usadas).

### 4. Configuração do Banco de Dados e Seed

Este projeto utiliza o Prisma com SQLite. O banco de dados fica salvo diretamente no repositório local. Execute os comandos abaixo para criar as tabelas e popular o banco com dados falsos da loja (produtos, cupons e usuários).

```bash
# Sincroniza o schema do Prisma com o banco de dados
npx prisma db push --schema=src/prisma/schema.prisma

# Popula o banco com categorias, produtos, cupons e usuários de teste
npx prisma db seed
```

> **🔑 Credenciais de Teste:** O script de Seed gera automaticamente diversos usuários para você testar as funcionalidades da aplicação.
> 
> **Usuário Administrador (Acesso ao Painel Admin):**
> - **Email:** `admin@ecommerce.com`
> - **Senha:** `admin123`
>
> **Usuários Clientes Frequentes (Teste Rápido):**
> - **Email:** `usuario@teste.com` / **Senha:** `123456`
> - **Email:** `cliente@teste.com` / **Senha:** `123456`
>
> 📊 **Planilha de Usuários Fictícios:** O sistema tem diversos usuários randômicos com compras e carrinhos já gerados! Existe uma planilha contendo a listagem completa de todos os usuários clientes gerados no banco de dados. Utilize ela para realizar login em outras contas.

### 5. Iniciando a Aplicação (Servidor e Frontend)

A aplicação é dividida logicamente (Backend em uma porta e Frontend em outra), então você precisará rodar dois comandos em terminais separados:

**Terminal 1: Rodando o Backend (Fastify)**
```bash
npx tsx src/server.ts
```
> O backend iniciará em `http://localhost:3333`. Acesse a documentação Swagger da API em `http://localhost:3333/docs`.

**Terminal 2: Rodando o Frontend (Next.js)**
```bash
npm run dev
```
> A interface do e-commerce estará acessível em `http://localhost:3000`.

### Explorando o Banco de Dados Visualmente
Para visualizar, inserir, deletar e editar registros diretamente na interface do seu navegador, utilize a interface oficial do Prisma (Prisma Studio):
```bash
npx prisma studio --schema=src/prisma/schema.prisma
```

---

## 🔒 Arquitetura de Segurança de Sessão
A aplicação adota o padrão de proteção avançado com Cookies HttpOnly:
1. O Front-end captura o CPF/E-mail e a Senha.
2. O Backend valida os dados com Hash via Bcrypt e retorna um Token JWT. Ao invés de mandar o JWT solto no corpo da requisição, o Fastify atrela ele dentro de um **Cookie de sessão criptografado**.
3. O Frontend não tem acesso direto via JavaScript a este Cookie, prevenindo o roubo de sessão via ataques XSS.
4. Requisições subsequentes ao backend repassam automaticamente o Cookie.

---

## Autor
**João Pedro**  
Estudante de Ciência da Computação - UTFPR Santa Helena