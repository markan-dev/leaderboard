import { sendResponse } from "../app/utils.js";
import api from "../config/api.js";

export function homeGet(_req, res) {
    res.redirect(api.get.leaderboard);
}

export async function logInPost(_req, res) {
    sendResponse(res, 200);
}

export async function logInGet(_req, res) {
    res.render("app/login");
}

export async function logOutGet(_req, res) {
    res.redirect(api.get.logIn);
}
