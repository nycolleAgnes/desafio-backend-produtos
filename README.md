# API REST de Produtos

API desenvolvida com **Node.js**, **TypeScript**, **Express** e **Prisma ORM**, conectada a um banco **PostgreSQL**.

O projeto permite realizar um **CRUD completo (Create, Read, Update, Delete)** de produtos, com rotas documentadas via **Swagger**.

---

# Funcionalidades

- Criar produtos  
- Listar todos os produtos  
- Buscar produto por ID  
- Atualizar produto  
- Deletar produto  
- Documentação automática (Swagger)

---

# Tecnologias utilizadas

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Swagger (Documentação)

---

# Como rodar o projeto localmente

# Pré-requisitos
Antes de começar, instale:
- [Node.js](https://nodejs.org/en/)
- [PostgreSQL](https://www.postgresql.org/)
- [Git](https://git-scm.com/)

---

# Passo a passo

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/nycolleAgnes/desafio-backend-produtos.git

2. **Acesse a pasta do projeto:**

cd desafio-backend-produtos/desafio-backend-produtos

3. **Instale as dependências**

npm install

4. **Configure o banco de dados:**

- Crie um arquivo .env na raiz do projeto.
- Adicione sua URL do banco, por exemplo:
  DATABASE_URL="postgresql://usuario:senha@localhost:5432/nome_do_banco?schema=public"

5. **Execute as migrações do Prisma:**

npx prisma migrate dev --name init

6. **Inicie o servidor:**

npm run dev

7. **Acesse no navegador:**

- API rodando → http://localhost:3000

- Documentação Swagger → http://localhost:3000/api-docs

8. **Estruturas de Pastas**

src/
 ┣ config/         # Configuração do banco de dados (Prisma)
 ┣ controllers/    # Lógica das rotas
 ┣ dtos/           # Interfaces de tipos (DTOs)
 ┣ models/         # (opcional)
 ┣ routes/         # Rotas da aplicação
 ┣ services/       # Regras de negócio
 ┗ index.ts        # Ponto de entrada da aplicação

9. **Autor**

Nycolle Franco: GitHub: https://github.com/nycolleAgnes
