import express, { json, Request, Response } from "express";
import cors from "cors";
import "dotenv/config";

const server = express();
server.use(json());
server.use(cors());
const PORT = process.env.PORT;

server.get("/test", (req: Request, res: Response) => {
  res.status(200).json({ hello: "world" });
});

server.listen(PORT, () => {
  console.log("SERVER IS RUNNING IN http://localhost:" + PORT);
});
