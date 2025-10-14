import { Router } from "express";
import api from "../config/api.js";
import * as controller from "../controllers/player.js";
import { requireAuth } from "../middleware/auth.js";
import { asyncHandler } from "../app/utils.js";
import { useSchema } from "../middleware/schema.js";
import {
    createPlayerSchema,
    playerIdSchema,
    setPlayerScoreSchema,
} from "../schemas/player.js";

const router = Router();

router.get(api.get.leaderboard, controller.leaderboardGet);

router.get(api.get.dashboard, requireAuth, controller.dashboardGet);

router.post(
    api.post.createPlayer,
    requireAuth,
    useSchema(createPlayerSchema),
    asyncHandler(controller.createPlayerPost),
);

router.put(
    `${api.put.setPlayerScore}/:id`,
    requireAuth,
    useSchema(setPlayerScoreSchema),
    asyncHandler(controller.setPlayerScorePut),
);

router.delete(
    `${api.delete.player}/:id`,
    requireAuth,
    useSchema(playerIdSchema),
    asyncHandler(controller.playerDelete),
);

export default router;
