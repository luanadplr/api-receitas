import { Router } from "express";
import { helloWorld } from "../controllers/hello-world";
import { getRecipesController } from "../controllers/recipesController";

export const routes = Router();

routes.get("/hello", helloWorld);
routes.get("/receitas", getRecipesController); // # Rota que retorna todas as receitas do banco
