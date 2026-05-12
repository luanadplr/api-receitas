import { HTTP } from "../models/httpModel";
import { findRecipes } from "../repositories/recipesRepository";
import { ok } from "../utils/http-helper";

export const getAllRecipes = async (): Promise<HTTP> => {
  const data = await findRecipes();

  if (data.length === 0) return ok({ message: "Sem Receitas" });

  return ok(data);
};
