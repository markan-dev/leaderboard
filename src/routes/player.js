import { Router } from "express";
import api from "../config/api.js";
import * as controller from "../controllers/player.js";

const router = Router();

router.get(api.player.get.leaderboard, controller.leaderboardGet);

export default router;
