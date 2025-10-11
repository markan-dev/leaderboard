import api from "./api.js";
import db from "./db.js";
import dirs from "./dirs.js";
import publicFiles from "./public-files.js";
import server from "./server.js";
import ssl from "./ssl.js";

const requiredEnvVariables = [
    "SERVER_HOST",
    "SERVER_PORT",
    "SSL_CERT_PATH",
    "SSL_KEY_PATH",
];

requiredEnvVariables.forEach((key) => {
    if (process.env[key] == null) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
});

const config = {
    api,
    db,
    dirs,
    publicFiles,
    server,
    ssl,
};

export default config;
