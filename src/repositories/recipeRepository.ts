import { recipes } from "./recipesRepository";

export const findRecipeById = (id: number) => {
  const data = recipes;
  const recipeById = data.find((recipe) => recipe.id === id);

  // # Verificar se existe
  if (recipeById === undefined) return false;

  return recipeById;
};
