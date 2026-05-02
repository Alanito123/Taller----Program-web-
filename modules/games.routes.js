import { Router } from "express";

import gamesController from "./games.controller.js";

const gamesRouter = Router();

gamesRouter.get("/", gamesController.getGames);
gamesRouter.get("/:id", gamesController.getGame); 
gamesRouter.post("/", gamesController.addGame); 
gamesRouter.delete("/:id", gamesController.deleteGame); 
gamesRouter.put("/:id", gamesController.updateGame); 

export default gamesRouter;