import { HTTP } from "../models/httpModel";
import { findRecipeById } from "../repositories/recipeRepository";
import { badrequest, ok } from "../utils/http-helper";

export const getOneRecipeById = async (id: number): Promise<HTTP> => {
  const hasRecipe = await findRecipeById(id);
  if (hasRecipe === false)
    return badrequest({ message: "Receita Não encontrada." });
  return ok(hasRecipe);
};
