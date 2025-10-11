import api from "../config/api.js";

export function homeGet(_req, res) {
    res.redirect(api.player.get.leaderboard);
}
