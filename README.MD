# 🍽️ Acervo de Receitas

Uma API REST para gerenciamento de receitas desenvolvida com Node.js, Express e TypeScript seguindo os princípios de arquitetura em camadas.

### A API permite:

- Criar receitas
- Listar receitas
- Buscar receitas por palavra-chave
- Editar receitas
- Gerenciar dados através de requisições HTTP

### Ajustes e melhorias

O projeto ainda está em desenvolvimento e as próximas atualizações serão voltadas para as seguintes tarefas:

- [ ] Validar se o envio do body da requisição atendem com o modelo de receita esperado.

## 🚀 Tecnologias

- Node.js
- Express
- TypeScript
- tsx
- REST API
- Arquitetura em Camadas

## 📁 Estrutura do Projeto

```bash
src/
├── controllers/
├── services/
├── repositories/
├── routes/
├── models/
├── utils/
└── server.ts
```

## 📌 Funcionalidades

### Receitas

| Método | Rota                      | Descrição                        |
| ------ | ------------------------- | -------------------------------- |
| GET    | `/receitas`               | Lista todas as receitas          |
| GET    | `/receita/:id`            | Busca uma receita pelo id        |
| GET    | `/receita?keywords=valor` | Busca receitas por palavra-chave |
| POST   | `/receitas`               | Cria uma nova receita            |
| PUT    | `/receita/:id`            | Atualiza uma receita             |

## 🥗 Modelo de Receita

```ts
interface Recipe {
  id?: number;
  nome: string;
  nomeAutor: string;
  ingredientes: string[];
  preparo: string[];
  categoria: string;
  palavrasChave: string[];
}
```

## 📥 Exemplo de Requisição

### Criar Receita

#### POST `/recipes`

```json
{
  "nome": "Lasanha de Frango",
  "nomeAutor": "Luana",
  "ingredientes": ["Frango", "Queijo", "Molho"],
  "preparo": ["Cozinhe o frango", "Monte a lasanha", "Leve ao forno"],
  "categoria": "Massas",
  "palavrasChave": ["lasanha", "frango", "massa"]
}
```

## ▶️ Executando o Projeto

```bash
git clone <url-do-repositorio>
npm install # Instalar as dependências
npm run start:dev # Executar no modo de desenvolvimento
```

## 🧠 Conceitos Praticados

- Princípios REST
- Operações CRUD
- Arquitetura em camadas
- Tipagem com TypeScript
- Organização de rotas
- Geração de ID no backend
- Conceitos de validação de requisições
