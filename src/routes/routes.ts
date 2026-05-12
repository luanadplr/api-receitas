import { Router } from "express";
import { helloWorld } from "../controllers/hello-world";
import {
  getRecipesController,
  postRecipesControler,
} from "../controllers/recipesController";
import {
  getRecipeByIdController,
  getRecipeByKeywordsController,
  patchRecipeByIdController,
} from "../controllers/recipeController";

export const routes = Router();

routes.get("/hello", helloWorld);
routes.get("/receitas", getRecipesController); // # Rota que retorna todas as receitas do banco
routes.post("/receitas", postRecipesControler); // # Rota para cadastrar uma nova receita no banco
routes.get("/receita/:id", getRecipeByIdController); // # Rota que retornar UMA receita pelo id
routes.get("/receita", getRecipeByKeywordsController); // # Rota para retornar UMA receita por uma palavra chave
routes.patch("/receita/:id", patchRecipeByIdController); // # Rota para editar uma receita pelo id
