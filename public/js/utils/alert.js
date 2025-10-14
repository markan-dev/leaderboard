const alertContainer = document.getElementById("alert-container");

export function displayAlert(text, ...classes) {
    const alertNode = document.createElement("div");
    alertNode.classList.add("alert", ...classes);
    alertNode.textContent = text;
    alertContainer.insertAdjacentElement("afterbegin", alertNode);
}

export function displayError(message, code) {
    displayAlert(`Error${code ? ` ${code}` : ""}: "${message}"`, "danger");
}

export function displayHttpError(res) {
    res.json()
        .then(({ message }) => displayError(message, res.status))
        .catch(({ message }) => displayError(message));
}
