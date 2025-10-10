import api from "../config/api.js";

export function homeGet(_req, res) {
    res.redirect(api.get.leaderboard);
}

export function leaderboardGet(_req, res) {
    res.render("leaderboard");
}
