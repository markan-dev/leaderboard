import { io } from "https://cdn.socket.io/4.8.1/socket.io.esm.min.js";
import { displayAlert } from "./utils/alert.js";
import { makeRequest } from "./utils/request.js";
import Player from "./utils/player.js";

const players = createPlayers(document.getElementsByClassName("player"));
const playerList = document.getElementById("player-list");
const playerTemplate = document.getElementById("player-template");
const socket = io.connect();

function createPlayers(nodes) {
    return new Map(
        Array.from(nodes).map((node) => [
            parseInt(node.getAttribute("data-id"), 10),
            Player.from(node),
        ]),
    );
}

const deletePlayer = (id) => (_) => {
    const req = {
        action: `${playerListConfig.api.delete.player}/${id}`,
        method: "delete",
    };
    makeRequest(req, (_) => displayAlert("Deleted player.", "success"));
};

const modifyPlayerScore = (id, transform) => (player) => {
    const req = {
        action: `${playerListConfig.api.put.setPlayerScore}/${id}`,
        method: "put",
        body: { score: transform(player.score) },
    };
    makeRequest(req, (_) => displayAlert("Player score updated.", "success"));
};

function connectPlayerEvents(id, player) {
    player.connectDeleted(deletePlayer(id));
    player.connectScoreIncreased(modifyPlayerScore(id, (s) => s + 1));
    player.connectScoreDecreased(modifyPlayerScore(id, (s) => s - 1));
}

function updatePlayerPosition(id, player) {
    let max = -Infinity;
    let max_id = null;
    for (const [other_id, other] of players.entries()) {
        if (other_id === id) {
            continue;
        }
        const cmpResult = playerListConfig.cmp(player, other);
        if (cmpResult < 0 && cmpResult > max) {
            max = cmpResult;
            max_id = other_id;
        }
    }
    playerList.insertBefore(player.node, players.get(max_id)?.node);
}

socket.on("playerCreated", ({ id, ...fields }) => {
    const clone = playerTemplate.content.cloneNode(true);
    const node = clone.querySelector(".player");
    const player = new Player(node, fields);
    if (playerListConfig.editable) {
        connectPlayerEvents(id, player);
    }
    updatePlayerPosition(id, player);
    players.set(id, player);
});

socket.on("playerScoreSet", ({ id, score }) => {
    const player = players.get(id);
    player.score = score;
    updatePlayerPosition(id, player);
});

socket.on("playerDeleted", ({ id }) => {
    const player = players.get(id);
    player.dispose();
    players.delete(id);
});

if (playerListConfig.editable) {
    for (const [id, player] of players.entries()) {
        connectPlayerEvents(id, player);
    }
}
