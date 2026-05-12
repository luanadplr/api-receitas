import { Router } from "express";
import { helloWorld } from "../controllers/hello-world";

export const routes = Router();

routes.get("/hello", helloWorld);
