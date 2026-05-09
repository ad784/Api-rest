# 🛍️ API Catálogo de Produtos

API REST para gerenciamento de um catálogo de produtos com **atributos dinâmicos**, construída com Node.js, Express e MongoDB. O modelo de documentos NoSQL é aproveitado para permitir que cada produto tenha atributos customizados (ex: voltagem, cor, tamanho) sem alterar o schema.

---

## 🚀 Tecnologias

| Camada | Tecnologia |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Banco de dados | MongoDB + Mongoose |
| Autenticação | JSON Web Token (JWT) |
| Criptografia | bcryptjs |
| Segurança | Helmet, express-mongo-sanitize, express-rate-limit |
| Validação | Mongoose validators + validator.js |

---

## 📁 Estrutura do Projeto (MVC)

```
api-catalogo-produtos/
├── src/
│   ├── config/
│   │   └── database.js        # Conexão com o MongoDB
│   ├── controllers/
│   │   ├── authController.js  # Registro, Login, Perfil
│   │   └── productController.js # CRUD de Produtos
│   ├── middlewares/
│   │   ├── auth.js            # Proteção de rotas (JWT)
│   │   └── errorHandler.js    # Handler global de erros
│   ├── models/
│   │   ├── User.js            # Schema de usuários
│   │   └── Product.js         # Schema de produtos (atributos dinâmicos)
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   ├── app.js                 # Configuração do Express
│   └── server.js              # Ponto de entrada
├── .env.example               # Variáveis de ambiente (modelo)
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Como Rodar o Projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) >= 18
- [MongoDB](https://www.mongodb.com/) local **ou** conta no [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/api-catalogo-produtos.git
cd api-catalogo-produtos
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:

```env
PORT=3000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/catalogo_db
JWT_SECRET=sua_chave_secreta_aqui
JWT_EXPIRES_IN=7d
```

### 4. Inicie o servidor

```bash
# Produção
npm start

# Desenvolvimento (com hot-reload)
npm run dev
```

O servidor estará disponível em `http://localhost:3000`.

---

## 🔐 Autenticação

A API usa **JWT (Bearer Token)**. Após o registro ou login, inclua o token no header de todas as requisições protegidas:

```
Authorization: Bearer <seu_token_jwt>
```

---

## 📋 Endpoints

### Auth

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| `POST` | `/api/v1/auth/register` | Público | Registra um novo usuário |
| `POST` | `/api/v1/auth/login` | Público | Autentica e retorna o JWT |
| `GET` | `/api/v1/auth/me` | 🔒 Autenticado | Retorna os dados do usuário logado |

### Produtos

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| `GET` | `/api/v1/products` | Público | Lista todos os produtos (com filtros) |
| `GET` | `/api/v1/products/:id` | Público | Retorna um produto pelo ID |
| `POST` | `/api/v1/products` | 🔒 Autenticado | Cria um novo produto |
| `PUT` | `/api/v1/products/:id` | 🔒 Autenticado | Atualiza um produto |
| `DELETE` | `/api/v1/products/:id` | 🔒 Admin | Remove um produto (soft delete) |

### Filtros disponíveis no `GET /api/v1/products`

| Parâmetro | Tipo | Exemplo | Descrição |
|---|---|---|---|
| `category` | string | `?category=eletronicos` | Filtra por categoria |
| `minPrice` | number | `?minPrice=100` | Preço mínimo |
| `maxPrice` | number | `?maxPrice=500` | Preço máximo |
| `search` | string | `?search=notebook` | Busca textual |
| `page` | number | `?page=2` | Paginação |
| `limit` | number | `?limit=20` | Itens por página |

---

## 📦 Exemplos de Requisição

### Registrar usuário

```bash
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "Maria Silva",
  "email": "maria@email.com",
  "password": "senha123"
}
```

### Criar produto com atributos dinâmicos

```bash
POST /api/v1/products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Notebook Gamer Pro",
  "description": "Notebook de alta performance para jogos e criação de conteúdo.",
  "price": 4599.90,
  "category": "eletronicos",
  "stock": 15,
  "tags": ["notebook", "gamer", "intel"],
  "attributes": {
    "processador": "Intel Core i7",
    "ram": "16GB",
    "armazenamento": "512GB SSD",
    "tela": "15.6 polegadas"
  }
}
```

---

## 🛡️ Segurança Implementada

| Medida | Biblioteca | Descrição |
|---|---|---|
| Hash de senhas | bcryptjs (cost 12) | Senhas nunca são armazenadas em texto puro |
| Headers HTTP seguros | Helmet | Protege contra ataques comuns via headers |
| NoSQL Injection | express-mongo-sanitize | Remove operadores `$` e `.` dos inputs |
| Rate Limiting | express-rate-limit | Máximo de 100 req/15min por IP |
| JWT protegido | jsonwebtoken | Tokens com expiração e verificação de assinatura |
| Payload limitado | Express | Body limitado a 10kb |

---

## 🌿 GitFlow — Organização de Branches

```
main          ← versão estável e em produção
│
└── develop   ← integração de funcionalidades
      │
      ├── feature/setup-inicial
      ├── feature/user-auth
      ├── feature/product-crud
      └── feature/security-middlewares
```

### Padrão de commits semânticos

```
feat:     nova funcionalidade
fix:      correção de bug
docs:     mudança na documentação
refactor: refatoração sem mudança de comportamento
chore:    tarefas de configuração
```

---

## 📄 Licença

MIT
