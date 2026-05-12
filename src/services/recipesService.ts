import { HTTP } from "../models/httpModel";
import { Recipe } from "../models/recipeModel";
import { findRecipes, insertRecipe } from "../repositories/recipesRepository";
import { badrequest, ok } from "../utils/http-helper";

export const getAllRecipes = async (): Promise<HTTP> => {
  const data = await findRecipes();
  if (data.length === 0) return ok({ message: "Sem Receitas" });
  return ok(data);
};

/*

💡 Insights para fazer:

# Verifique se o body corresponde exatamente ao modelo
# Adicionar o ID manualmente

*/

export const createRecipe = async (recipe: Recipe): Promise<HTTP> => {
  if (!recipe) return badrequest({ message: "Receita inválida" });
  insertRecipe(recipe);
  return ok({ message: "Receita CRIADA!" });
};
