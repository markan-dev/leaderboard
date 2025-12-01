# leaderboard

## Overview

**leaderboard** is a leaderboard app written in `Node.js`.
It uses websockets to update in real time on all connected clients.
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

![showcase](examples/showcase.gif)

## Prerequisites

- [npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)

## Running

1. Install required packages via `npm i`.

1. Create the `.env` file (see the [.env.example](.env.example)).

1. Start a server.

**For production**:

```bash
docker compose up
```

**For development**:

```bash
npm run dev
```

## Subpages

- [http://localhost:3000/leaderboard](http://localhost:3000/leaderboard)
  (default)
- [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
  (admin panel)

## License

This project is licensed under the `MIT` License. See the [LICENSE](LICENSE)
file for details.
