import { displayAlert } from "./utils/alert.js";
import { handleFormSubmit } from "./utils/request.js";

const addPlayerForm = document.getElementById("add-player-form");
const usernameInput = document.getElementById("username-input");
const addPlayerButton = document.getElementById("add-player-btn");

handleFormSubmit(addPlayerForm, (_) => {
    displayAlert("Player added.");
    usernameInput.value = "";
});

addPlayerButton.addEventListener("click", () => usernameInput.focus());
