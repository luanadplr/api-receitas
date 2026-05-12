import { Request, Response } from "express";
import { getOneRecipeById } from "../services/recipeService";

export const getRecipeByIdController = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const response = await getOneRecipeById(id);
  res.status(response.statusCode).json(response.body);
};
