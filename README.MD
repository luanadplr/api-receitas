# 🍽️ Acervo de Receitas

Uma API que lista receitas enviadas por usuários.

## 🚀 Funcionalidades

- Listar todas as receitas (GET)
- Cadastrar novas receitas (POST)
- Buscar uma receita por palavras chaves (GET)
- Editar uma receita pelo ID (PATCH)

Esperado pelo front-end: O usuário cadastra uma receita com o seu nome, então busca a receita pelo nomeAutor e edita a receita que aparecer.

## 📄 Resposta esperada das receitas

```json
{
  "id": 1,
  "nome": "Bolo de Chocolate",
  "nomeAutor": "Luana de Paula",
  "ingredientes": ["Farinha de Trigo", "Chocolate em pó", "..."],
  "preparo": ["Misture", "Bata", "Asse", "..."],
  "categoria": "Sobremesa",
  "palavrasChave": ["bolo", "chocolate", "sobremesa"]
}
```

## 🚩 Endpoints

- **GET** /receitas
- **POST** /receitas
- **GET** /receita/:id
- **PATCH** /receita/:id

## 💡 Insights

`recipesServices.ts`

- Verifique se o body corresponde exatamente ao modelo
- Adicionar o ID manualmente

`recipeService.ts`

- Alterar todas as informações passadas no body e não só o nome

`recipesRepository.ts`

- Não permitir criar uma receita se determinado id já existe no banco
