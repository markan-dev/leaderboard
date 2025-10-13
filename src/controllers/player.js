import * as Player from "../models/player.js";
import { sendResponse } from "../app/utils.js";

export function leaderboardGet(_req, res) {
    res.render("player/leaderboard", {
        players: Player.getAll(),
    });
}

export function dashboardGet(_req, res) {
    res.render("player/dashboard", {
        players: Player.getAll(),
    });
}

export function createPlayerPost(_req, res) {
    sendResponse(res, 200);
}

export function playerPut(_req, res) {
    sendResponse(res, 200);
}

export function playerDelete(_req, res) {
    sendResponse(res, 200);
}
