import { Request, Response } from "express";
import { createRecipe, getAllRecipes } from "../services/recipesService";

export const getRecipesController = async (req: Request, res: Response) => {
  const response = await getAllRecipes();
  return res.status(response.statusCode).json(response.body);
};

export const postRecipesControler = async (req: Request, res: Response) => {
  const response = await createRecipe(req.body);
  return res.status(response.statusCode).json(response.body);
};
