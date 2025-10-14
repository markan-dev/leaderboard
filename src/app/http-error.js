export default class HttpError extends Error {
    constructor(code, message) {
        super(message ?? "Unknown Error");
        this.name = this.constructor.name;
        this.code = code ?? 500;
        Error.captureStackTrace(this, this.constructor);
    }

    json() {
        return {
            code: this.code,
            message: this.message,
        };
    }
}
