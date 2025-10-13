import { Router } from "express";
import api from "../config/api.js";
import * as controller from "../controllers/player.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get(api.get.leaderboard, controller.leaderboardGet);

router.get(api.get.dashboard, requireAuth, controller.dashboardGet);

router.post(api.post.createPlayer, requireAuth, controller.createPlayerPost);

router.put(api.put.player, requireAuth, controller.playerPut);

router.delete(api.delete.player, requireAuth, controller.playerDelete);

export default router;
