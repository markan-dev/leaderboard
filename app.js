import config from "./src/config/index.js";
import express, { Router } from "express";
import expressLayouts from "express-ejs-layouts";
import https from "https";
import method_override from "method-override";
import path from "path";
import { notFound, catchErrors } from "./src/middleware/app.js";
import { readdir, readFile } from "fs/promises";
import JsonDB from "./src/json/db.js";

const app = express();

const pathTo = (relPath) => path.join(import.meta.dirname, relPath);

export const connect = new JsonDB(pathTo(config.db.path));

main();

async function main() {
    app.locals.api = config.api;
    app.locals.public = config.publicFiles;

    app.set("view engine", "ejs");
    app.set("views", pathTo(config.dirs.views));

    app.use(
        express.urlencoded({ extended: true }),
        method_override("_method"),
        express.static(pathTo(config.dirs.public)),
        expressLayouts,
    );

    const routesDir = pathTo(config.dirs.routes);
    const files = await readdir(routesDir);
    const routes = await Promise.all(
        files
            .filter((f) => /\.c|m?js$/.test(f))
            .map(async (f) => await import(path.join(routesDir, f))),
    );

    routes
        .map((r) => r.default)
        .filter((r) => r instanceof Router)
        .forEach((r) => app.use(r));

    app.all("*_", notFound);
    app.use(catchErrors);

    const sslCfgPaths = [config.ssl.keyPath, config.ssl.certPath];
    const [key, cert] = await Promise.all(
        sslCfgPaths.map((p) => readFile(pathTo(p))),
    );

    https
        .createServer({ key, cert }, app)
        .listen(config.server.port, config.server.host, () => {
            console.log(`https://${config.server.host}:${config.server.port}`);
        });
}
