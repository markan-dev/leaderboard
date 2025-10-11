import fs from "fs";
import { writeFile } from "fs/promises";
import path from "path";

export function createStore(filePath) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    try {
        fs.statSync(filePath);
    } catch (err) {
        if (err.code === "ENOENT") {
            fs.writeFileSync(filePath, "");
        } else {
            throw err;
        }
    }
    const buffer = fs.readFileSync(filePath);
    const store = buffer.length ? JSON.parse(buffer) : {};
    return {
        store,
        sync: async () => {
            await writeFile(filePath, JSON.stringify(store, null, 4));
        },
    };
}
