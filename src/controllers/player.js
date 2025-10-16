import * as Player from "../models/player.js";
import { sendResponse } from "../app/utils.js";
import HttpError from "../app/http-error.js";
import { io } from "../../app.js";

export function leaderboardGet(_req, res) {
    const cmp = (a, b) => b.score - a.score;
    res.render("leaderboard", {
        players: Player.getAllSorted(cmp),
        ordering: { cmp, animate: true },
    });
}

export function dashboardGet(_req, res) {
    const cmp = (a, b) => a.username.localeCompare(b.username);
    res.render("dashboard", {
        players: Player.getAllSorted(cmp),
        ordering: { cmp, animate: false },
    });
}

export async function createPlayerPost(req, res, next) {
    const { username } = req.body;
    const playerExists = Player.findOne({ username });

    if (playerExists) {
        next(new HttpError(409, "Player already exists."));
    } else {
        const player = { username, score: 0 };
        const { insertId } = await Player.create(player);
        io.emit("playerCreated", { ...player, id: insertId });
        sendResponse(res, 201);
    }
}

export async function setPlayerScorePut(req, res, next) {
    const { id } = req.params;
    const { score } = req.body;
    const { affectedRows } = await Player.updateById(id, { score });

    if (affectedRows) {
        sendResponse(res, 204);
        io.emit("playerScoreSet", { id, score });
    } else {
        next(new HttpError(404, "Player not found."));
    }
}

export async function playerDelete(req, res, next) {
    const { id } = req.params;
    const { affectedRows } = await Player.deleteById(id);

    if (affectedRows) {
        sendResponse(res, 204);
        io.emit("playerDeleted", { id });
    } else {
        next(new HttpError(404, "Player not found."));
    }
}
