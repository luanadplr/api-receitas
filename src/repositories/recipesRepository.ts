import { Recipe } from "../models/recipeModel";

export const recipes: Recipe[] = [
  {
    id: 1,
    nome: "Bolo de Chocolate",
    nomeAutor: "Luana de Paula",
    ingredientes: ["Farinha de Trigo", "Chocolate em pó", "..."],
    preparo: ["Misture", "Bata", "Asse", "..."],
    categoria: "Sobremesa",
    palavrasChave: ["bolo", "chocolate", "sobremesa", "doce"],
  },
  {
    id: 2,
    nome: "Bolo de Cenoura",
    nomeAutor: "Luana de Paula",
    ingredientes: ["Farinha de Trigo", "Chocolate em pó", "..."],
    preparo: ["Misture", "Bata", "Asse", "..."],
    categoria: "Sobremesa",
    palavrasChave: ["bolo", "chocolate", "sobremesa"],
  },
];

export const findRecipes = () => {
  const data = recipes;
  return data;
};

export const insertRecipe = (recipe: Recipe) => {
  const data = recipes;
  return data.push({ ...recipe, id: data.length + 1 });
};
