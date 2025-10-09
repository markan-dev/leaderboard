import express from "express";
import path from "path";
import https from "https";
import method_override from "method-override";
import { readFileSync } from "fs";
import config from "./src/config/index.js";
import { notFound, catchErrors } from "./src/middleware/app.js";
import { importDir } from "./src/utils.js";
import { readFile } from "fs/promises";

const app = express();

const pathTo = (relPath) => path.join(import.meta.dirname, relPath);

app.locals.api = config.api;
app.locals.public = config.publicFiles;

app.use(express.urlencoded({ extended: true }));
app.use(method_override("_method"));
app.use(express.static(pathTo(config.dirs.public)));

importDir(pathTo(config.dirs.routes)).then(async (routes) => {
    routes.forEach((r) => app.use(r.default));
    app.all("*_", notFound);
    app.use(catchErrors);

    const [key, cert] = await Promise.all(
        [config.ssl.keyPath, config.ssl.certPath].map((p) =>
            readFile(pathTo(p)),
        ),
    );

    https
        .createServer({ key, cert }, app)
        .listen(config.server.port, config.server.host, () => {
            console.log(`https://${config.server.host}:${config.server.port}`);
        });
});
