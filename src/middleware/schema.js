import { validationResult } from "express-validator";
import { checkSchema } from "express-validator";
import HttpError from "../app/http-error.js";

export function useSchema(schema) {
    return async (req, _res, next) => {
        await checkSchema(schema).run(req);
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const message = errors.array({ onlyFirstError: true })[0].msg;
            next(new HttpError(400, message));
        } else {
            next();
        }
    };
}
