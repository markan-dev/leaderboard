const animStepDuration = 300;

export default class Player {
    #node;
    #animationIntervalHandle;

    constructor(node) {
        this.node = node;
    }

    static clone(template, { id, username, score }) {
        const clone = template.content.cloneNode(true);
        const node = clone.querySelector(".player");
        const player = new Player(node);
        player.id = id;
        player.username = username;
        player.score = score;
        return player;
    }

    dispose() {
        this.#node.remove();
    }

    get node() {
        return this.#node;
    }

    set node(node) {
        this.#node = node;
    }

    get id() {
        return parseInt(this.#node.getAttribute("data-id"), 10);
    }

    set id(id) {
        this.#node.setAttribute("data-id", id);
    }

    get username() {
        return this.#node.getAttribute("data-username");
    }

    set username(username) {
        this.#node.setAttribute("data-username", username);
        this.#node.querySelector(".username").textContent = username;
    }

    get score() {
        return parseInt(this.#node.getAttribute("data-score"), 10);
    }

    set score(score) {
        this.#node.setAttribute("data-score", score);
        const scoreNode = this.#node.querySelector(".score");
        scoreNode.textContent = score;
        scoreNode.style.animationName = "none";
        scoreNode.offsetWidth;
        scoreNode.style.animationName = null;
    }

    animate(callback) {
        clearInterval(this.#animationIntervalHandle);
        this.#animationIntervalHandle = setInterval(callback, animStepDuration);
    }

    connectDeleted(handler) {
        this.#connectBtnClicked(".delete-btn", handler);
    }

    connectScoreIncreased(handler) {
        this.#connectBtnClicked(".increase-score-btn", handler);
    }

    connectScoreDecreased(handler) {
        this.#connectBtnClicked(".decrease-score-btn", handler);
    }

    #connectBtnClicked(cls, handler) {
        const btn = this.#node.querySelector(cls);
        btn.addEventListener("click", (_) => handler(this));
    }
}
