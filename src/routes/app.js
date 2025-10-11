import { Router } from "express";
import api from "../config/api.js";
import * as controller from "../controllers/app.js";

const router = Router();

router.get(api.app.get.home, controller.homeGet);

export default router;
