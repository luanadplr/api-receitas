import { Recipe } from "../models/recipeModel";
import { recipes } from "./recipesRepository";

export const findRecipeById = (id: number) => {
  const data = recipes;
  const recipeById = data.find((recipe) => recipe.id === id);

  // # Verificar se existe
  if (recipeById === undefined) return false;

  return recipeById;
};

export const findRecipeByKeyword = (keyword: string) => {
  const data = recipes;
  const recipeByKeyword = data.filter(
    (recipe) => recipe.palavrasChave.includes(keyword) === true,
  );

  // # Verificar se existe
  if (recipeByKeyword.length === 0) return false;

  return recipeByKeyword;
};

export const editRecipe = (id: number, body: Recipe) => {
  const data = recipes;
  const hasId = data.findIndex((recipe) => recipe.id === id);

  if (hasId === -1) return false;

  data[hasId] = { ...body, id };

  return true;
};
