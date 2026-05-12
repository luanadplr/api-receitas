import { Request, Response } from "express";
import { getAllRecipes } from "../services/recipesService";

export const getRecipesController = async (req: Request, res: Response) => {
  const response = await getAllRecipes();
  return res.status(response.statusCode).json(response.body);
};
