import { displayAlert } from "./utils/alert.js";
import { handleFormSubmit } from "./utils/request.js";

const loginForm = document.getElementById("login-form");

handleFormSubmit(loginForm, (_) => {
    displayAlert("Logged In.");
    window.location.reload();
});
