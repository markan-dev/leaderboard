# Leaderboard

<!--toc:start-->
- [Leaderboard](#leaderboard)
  - [Overview](#overview)
  - [Subpages](#subpages)
  - [Prerequisites](#prerequisites)
  - [Using Nix](#using-nix)
  - [Setup](#setup)
  - [Running](#running)
  - [License](#license)
<!--toc:end-->

## Overview

![showcase](examples/showcase.gif)

**leaderboard** is a leaderboard app written in `Node.js`.
It uses WebSockets to update in real time on all connected clients.
Only logged users can add new players and modify their scores.
It uses a custom [wrapper](src/json/db.js) to a query `.json` file like an `SQL`
database:

```JavaScript
function matchObject(obj, filter) {
    return Object.entries(filter).every(
        ([fieldName, value]) => obj[fieldName] === value,
    );
}

export function findOne(filter) {
    return connect
        .select("*")
        .from("players")
        .where((r) => matchObject(r, filter))
        .fetch_one();
}
```

## Subpages

- [http://localhost:3000/leaderboard](http://localhost:3000/leaderboard)
  (default)
- [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
  (admin panel)

## Prerequisites

- [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)

## Using Nix

If you use Nix run:

```bash
nix develop
```

This automatically installs all dependencies.

## Setup

To build this project, create a `.env` file based on
[.env.example](.env.example)

## Running

**For production**:

```bash
docker compose up
```

**For development**:

```bash
npm i
npm run dev
```

## License

This project is licensed under the `MIT` License. See the [LICENSE](LICENSE)
file for details.
