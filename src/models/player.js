import { connect } from "../../app.js";
import { filterObject } from "../app/object.js";

const fields = ["username", "score"];

export function getAll() {
    return connect.select("*").from("players").fetch_all();
}

export async function updateById(id, values) {
    return await connect
        .update("players")
        .set(filterObject(values, fields))
        .where((r) => r.id === id);
}

export async function create(values) {
    return await connect
        .insertInto("players")
        .values(filterObject(values, fields));
}

export async function deleteById(id) {
    return await connect.deleteFrom("players").where((r) => r.id === id);
}
