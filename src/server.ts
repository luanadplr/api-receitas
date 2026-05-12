import express, { json, Request, Response } from "express";
import cors from "cors";
import "dotenv/config";
import { routes } from "./routes/routes";

const server = express();
server.use(json());
server.use(cors());
server.use("/api", routes);
const PORT = process.env.PORT;

server.listen(PORT, () => {
  console.log("SERVER IS RUNNING IN http://localhost:" + PORT);
});
