import config from "../config/index.js";
import { compare } from "bcrypt";
import HttpError from "../app/http-error.js";
import api from "../config/api.js";

export function requireAuth(req, res, next) {
    if (req.session.locals.isAuthenticated) {
        next();
    } else if (req.method === "GET") {
        res.render("app/login");
    } else {
        next(new HttpError(403, "Acces denied."));
    }
}

export function requireNoAuth(req, res, next) {
    if (!req.session.locals.isAuthenticated) {
        next();
    } else if (req.method === "GET") {
        res.redirect(api.get.dashboard);
    } else {
        next(new HttpError(403, "Acces denied."));
    }
}

export function unauthorize(req, _res, next) {
    req.session.destroy(next);
}

export async function authorize(req, _res, next) {
    const { password } = req.body;
    if (await compare(password, config.auth.hashedPassword)) {
        req.session.locals.isAuthenticated = true;
        next();
    } else {
        next(new HttpError(401, "Incorrect password."));
    }
}
