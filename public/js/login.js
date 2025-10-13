import { displayAlert, displayHttpError } from "./utils/alert.js";
import { handleFormSubmit } from "./utils/form.js";

const loginForm = document.getElementById("login-form");

handleFormSubmit(loginForm, (res) => {
    if (res.ok) {
        displayAlert("Logged In", "success");
        window.location.reload();
    } else {
        displayHttpError(res);
    }
});
