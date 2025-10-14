import { displayError, displayHttpError } from "./alert.js";

const onOk = (callback) => (res) => {
    if (res.ok) {
        callback(res);
    } else if (res.status === 403) {
        window.location.reload();
    } else {
        displayHttpError(res);
    }
};

export function makeRequest({ action, method, body }, callback) {
    const req = {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    };
    fetch(action, req)
        .then(onOk(callback))
        .catch(({ message }) => displayError(message));
}

export function handleFormSubmit(form, callback) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const req = {
            action: form.action,
            method: form.method,
            body: Object.fromEntries(new FormData(form)),
        };
        makeRequest(req, callback);
    });
}
