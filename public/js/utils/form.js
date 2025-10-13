import { displayError } from "./alert.js";

export function handleFormSubmit(form, callback) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const jsonData = Object.fromEntries(new FormData(form));
        const req = {
            method: form.method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(jsonData),
        };
        fetch(form.action, req)
            .then(callback)
            .catch(({ message }) => displayError(message));
    });
}
