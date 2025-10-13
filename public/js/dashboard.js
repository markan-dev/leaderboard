import { displayAlert, displayHttpError } from "./utils/alert.js";
import { handleFormSubmit } from "./utils/form.js";

const addPlayerForm = document.getElementById("add-player-form");

handleFormSubmit(addPlayerForm, (res) => {
    if (res.ok) {
        displayAlert("Added Player", "success");
    } else {
        displayHttpError(res);
    }
});
