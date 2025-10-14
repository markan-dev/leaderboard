import JsonDB from "./src/json/db.js";
import JsonSessionStore from "./src/json/session-store.js";
import config from "./src/config/index.js";
import express, { Router } from "express";
import expressLayouts from "express-ejs-layouts";
import expressSession from "express-session";
import https from "https";
import method_override from "method-override";
import path from "path";
import { Server } from "socket.io";
import { isJsFile } from "./src/app/utils.js";
import {
    initializeSession,
    notFound,
    mapInternalError,
    sendHttpError,
    addCurrentPathInfo,
} from "./src/middleware/app.js";
import { readdir, readFile } from "fs/promises";
import { readFileSync } from "fs";

const pathTo = (relPath) => path.join(import.meta.dirname, relPath);

const sslConfig = {
    key: readFileSync(pathTo(config.ssl.keyPath)),
    cert: readFileSync(pathTo(config.ssl.certPath)),
};

const app = express();
const server = https.createServer(sslConfig, app);

export const io = new Server(server);
export const connect = new JsonDB(pathTo(config.db.path));

main();

async function main() {
    app.locals.api = config.api;
    app.locals.public = config.publicFiles;

    app.set("view engine", "ejs");

    const viewsDir = pathTo(config.dirs.views);

    app.set("views", viewsDir);
    app.set("layout", path.join(viewsDir, "app/layout"));

    const session = expressSession({
        secret: config.session.secret,
        resave: false,
        saveUninitialized: true,
        store: new JsonSessionStore(pathTo(config.session.storePath)),
        cookie: { secure: true, expires: config.session.expirationTime },
    });

    app.use(
        express.json(),
        method_override("_method"),
        express.static(pathTo(config.dirs.public)),
        expressLayouts,
        session,
        initializeSession,
        addCurrentPathInfo,
    );

    const routesDir = pathTo(config.dirs.routes);
    const files = await readdir(routesDir);
    const routes = await Promise.all(
        files
            .filter(isJsFile)
            .map(async (f) => await import(path.join(routesDir, f))),
    );

    routes
        .map((r) => r.default)
        .filter((r) => r instanceof Router)
        .forEach((r) => app.use(r));

    app.use(notFound, mapInternalError, sendHttpError);

    server.listen(config.server.port, config.server.host, () => {
        console.log(`https://${config.server.host}:${config.server.port}`);
    });
}
