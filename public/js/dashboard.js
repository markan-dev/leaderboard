import { displayAlert } from "./utils/alert.js";
import { handleFormSubmit } from "./utils/request.js";

const addPlayerForm = document.getElementById("add-player-form");
const usernameInput = document.getElementById("username");

handleFormSubmit(addPlayerForm, (_) => {
    displayAlert("Added player.", "success");
    usernameInput.value = "";
});
