import api from "./api.js";
import auth from "./auth.js";
import session from "./session.js";
import db from "./db.js";
import dirs from "./dirs.js";
import publicFiles from "./public-files.js";
import server from "./server.js";

const requiredEnvVariables = ["SERVER_HOST", "SERVER_PORT"];

requiredEnvVariables.forEach((key) => {
    if (process.env[key] == null) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
});

const config = {
    api,
    auth,
    db,
    dirs,
    publicFiles,
    server,
    session,
};

export default config;
