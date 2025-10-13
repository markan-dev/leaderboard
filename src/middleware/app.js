import { sendResponse } from "../app/utils.js";
import HttpError from "../app/http-error.js";

export function initializeSession(req, res, next) {
    req.session ??= {};
    req.session.locals ??= {};
    res.locals.session = req.session.locals;
    next();
}

export function notFound(_req, _res, next) {
    next(new HttpError(404, "Page not found."));
}

export function mapInternalError(err, _req, _res, next) {
    if (!(err instanceof HttpError)) {
        console.error(err.stack);
        next(new HttpError(500, "Internal Server Error."));
    }
    next(err);
}

export function sendHttpError(err, req, res, next) {
    if (!err) {
        next();
    }
    if (req.method === "GET") {
        const errInfo = {
            statusCode: err.statusCode,
            message: err.message,
        };
        res.status(err.statusCode).render("app/error", errInfo);
    } else {
        sendResponse(res, err.statusCode, { message: err.message });
    }
}
