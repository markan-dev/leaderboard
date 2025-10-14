import { connect } from "../../app.js";
import { filterObject, matchObject } from "../app/object.js";

const tableName = "players";
const fields = ["username", "score"];

export function getAllSorted(comparator) {
    return connect.select("*").from(tableName).orderBy(comparator).fetch_all();
}

export function findOne(filter) {
    return connect
        .select("*")
        .from(tableName)
        .where((r) => matchObject(r, filter))
        .fetch_one();
}

export async function updateById(id, values) {
    return await connect
        .update(tableName)
        .set(filterObject(values, fields))
        .where((r) => r.id === id);
}

export async function create(values) {
    return await connect
        .insertInto(tableName)
        .values(filterObject(values, fields));
}

export async function deleteById(id) {
    return await connect.deleteFrom(tableName).where((r) => r.id === id);
}
