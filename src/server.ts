import express, { json, Request, Response } from "express";
import "dotenv/config";

const server = express();
server.use(json());
const PORT = process.env.PORT;

server.get("/test", (req: Request, res: Response) => {
  res.status(200).json({ hello: "world" });
});

server.listen(PORT, () => {
  console.log("SERVER IS RUNNING IN http://localhost:" + PORT);
});
