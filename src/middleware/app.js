import { sendResponse } from "../app/utils.js";
import HttpError from "../app/http-error.js";

export function initializeSession(req, res, next) {
    req.session ??= {};
    req.session.locals ??= {};
    res.locals.session = req.session.locals;
    next();
}

export function addCurrentPathInfo(req, res, next) {
    res.locals.currentPath = req.originalUrl;
    next();
}

export function notFound(_req, _res, next) {
    next(new HttpError(404, "Page not found."));
}

export function mapInternalError(err, _req, _res, next) {
    if (!(err instanceof HttpError)) {
        console.error(err.stack);
        next(new HttpError(500, "Internal Server Error."));
    } else {
        next(err);
    }
}

export function sendHttpError(err, req, res, next) {
    if (!(err instanceof HttpError)) {
        next(err);
    } else if (req.method === "GET") {
        res.status(err.code).render("app/error", err.json());
    } else {
        sendResponse(res, err.code, { message: err.message });
    }
}
