import { Router } from "express";
import api from "../config/api.js";
import * as controller from "../controllers/index.js";

const router = Router();

router.get(api.get.home, controller.homeGet);
router.get(api.get.leaderboard, controller.leaderboardGet);

export default router;
