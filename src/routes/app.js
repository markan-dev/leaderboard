import { Router } from "express";
import api from "../config/api.js";
import * as controller from "../controllers/app.js";
import {
    authorize,
    unauthorize,
    requireAuth,
    requireNoAuth,
} from "../middleware/auth.js";
import { asyncHandler } from "../app/utils.js";
import { useSchema } from "../middleware/schema.js";
import { logInSchema } from "../schemas/app.js";

const router = Router();

router.get(api.get.home, controller.homeGet);

router.post(
    api.post.logIn,
    requireNoAuth,
    useSchema(logInSchema),
    asyncHandler(authorize),
    controller.logInPost,
);

router.get(api.get.logOut, requireAuth, unauthorize, controller.logOutGet);
router.get(api.get.logIn, requireNoAuth, controller.logInGet);

export default router;
