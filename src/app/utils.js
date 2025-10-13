import path from "path";

export function sendResponse(res, statusCode, json) {
    res.status(statusCode);
    if (json) {
        res.json(json);
    } else {
        res.end();
    }
}

export const asyncHandler =
    (fn) =>
    (...args) => {
        const result = fn(...args);
        const next = args[args.length - 1];
        return Promise.resolve(result).catch(next);
    };

export const isJsFile = (filename) => /\.c|m?js$/.test(filename);
