import { io } from "https://cdn.socket.io/4.8.1/socket.io.esm.min.js";
import { displayAlert } from "./utils/alert.js";
import { makeRequest } from "./utils/request.js";
import Player from "./utils/player.js";

const players = createPlayers(document.getElementsByClassName("player"));
const playerList = document.getElementById("player-list");
const playerTemplate = document.getElementById("player-template");
const socket = io.connect();
const ordering = playerListConfig.ordering;

function createPlayers(nodes) {
    return new Map(
        Array.from(nodes)
            .map((node) => new Player(node))
            .map((player) => [player.id, player]),
    );
}

const deletePlayer = (player) => {
    const req = {
        action: `${playerListConfig.api.delete.player}/${player.id}`,
        method: "delete",
    };
    makeRequest(req, (_) => displayAlert("Player deleted."));
};

const modifyPlayerScore = (transform) => (player) => {
    const req = {
        action: `${playerListConfig.api.put.setPlayerScore}/${player.id}`,
        method: "put",
        body: { score: transform(player.score) },
    };
    makeRequest(req, (_) => displayAlert("Player score updated."));
};

function connectPlayerEvents(player) {
    player.connectDeleted(deletePlayer);
    player.connectScoreIncreased(modifyPlayerScore((s) => s + 1));
    player.connectScoreDecreased(modifyPlayerScore((s) => s - 1));
}

function updatePlayerPosition(player) {
    moveUp(player);
    moveDown(player);
}

function runAnimationStep(player, step) {
    if (ordering.animate) {
        player.animate(() => step(player));
    } else {
        step(player);
    }
}

function moveUp(player) {
    const prevNode = player.node.previousElementSibling;
    if (prevNode && ordering.cmp(player, new Player(prevNode)) < 0) {
        playerList.insertBefore(player.node, prevNode);
        runAnimationStep(player, moveUp);
    }
}

function moveDown(player) {
    const nextNode = player.node.nextElementSibling;
    if (nextNode && ordering.cmp(player, new Player(nextNode)) > 0) {
        playerList.insertBefore(player.node, nextNode.nextElementSibling);
        runAnimationStep(player, moveDown);
    }
}

socket.on("playerCreated", (fields) => {
    const player = Player.clone(playerTemplate, fields);
    playerList.appendChild(player.node);
    if (playerListConfig.editable) {
        connectPlayerEvents(player);
    }
    updatePlayerPosition(player);
    players.set(player.id, player);
});

socket.on("playerScoreSet", ({ id, score }) => {
    const player = players.get(id);
    player.score = score;
    updatePlayerPosition(player);
});

socket.on("playerDeleted", ({ id }) => {
    const player = players.get(id);
    player.dispose();
    players.delete(id);
});

if (playerListConfig.editable) {
    for (const player of players.values()) {
        connectPlayerEvents(player);
    }
    playerList.classList.add("editable");
}
