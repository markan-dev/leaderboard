import * as Player from "../models/player.js";

export function leaderboardGet(_req, res) {
    res.render("player/leaderboard", {
        players: Player.getAll(),
    });
}
