import { HTTP } from "../models/httpModel";
import { Recipe } from "../models/recipeModel";
import {
  editRecipe,
  findRecipeById,
  findRecipeByKeyword,
} from "../repositories/recipeRepository";
import { badrequest, ok } from "../utils/http-helper";

export const getOneRecipeById = async (id: number): Promise<HTTP> => {
  const hasRecipe = await findRecipeById(id);
  if (hasRecipe === false)
    return badrequest({ message: "Receita Não encontrada." });
  return ok(hasRecipe);
};

export const getOneRecipeByKeyword = async (
  keyword: string | undefined | any,
): Promise<HTTP> => {
  if (keyword === undefined)
    return badrequest({ message: "Receita Não encontrada." });

  const hasKeyword = await findRecipeByKeyword(keyword);
  if (hasKeyword === false)
    return badrequest({ message: "Receita Não encontrada." });
  return ok(hasKeyword);
};

/*

💡 Insights para fazer:

# Alterar todas as informações passadas no body e não só o nome

*/

export const editNameRecipeById = async (
  id: number,
  body: Recipe,
): Promise<HTTP> => {
  if (body === undefined) return badrequest({ message: "Ação inválida" });
  const recipe = await editRecipe(id, body);
  if (recipe === false)
    return badrequest({ message: "Receita Não encontrada." });

  return ok({ message: "Receita editada com sucesso!" });
};
