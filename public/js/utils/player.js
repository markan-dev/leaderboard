export default class Player {
    #node;
    #username;
    #score;

    constructor(node, { username, score }) {
        this.node = node;
        this.username = username;
        this.score = score;
    }

    static from(node) {
        const username = node.getAttribute("data-username");
        const score = parseInt(node.getAttribute("data-score"), 10);
        return new Player(node, { username, score });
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

    get username() {
        return this.#username;
    }

    set username(username) {
        this.#node.querySelector(".username").textContent = username;
        this.#username = username;
    }

    get score() {
        return this.#score;
    }

    set score(score) {
        this.#node.setAttribute("data-score", score);
        this.#node.querySelector(".score").textContent = score;
        this.#score = score;
    }

    #connectBtnClicked(cls, handler) {
        const btn = this.#node.querySelector(cls);
        btn.addEventListener("click", (_) => handler(this));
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
}
