import { Request, Response } from "express";
import {
  getOneRecipeById,
  getOneRecipeByKeyword,
} from "../services/recipeService";

export const getRecipeByIdController = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const response = await getOneRecipeById(id);
  res.status(response.statusCode).json(response.body);
};

export const getRecipeByKeywordsController = async (
  req: Request,
  res: Response,
) => {
  const { keywords } = req.query;
  const response = await getOneRecipeByKeyword(keywords);
  res.status(response.statusCode).json(response.body);
};
