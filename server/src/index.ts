import Elysia from "elysia";

import { config } from "@server/lib/config";
import { runMigration } from "@server/db/migrate";

import { accounts } from "@server/routes/accounts";
import { comments } from "@server/routes/comments";
import { levels } from "@server/routes/levels";
import { misc } from "@server/routes/misc";
import { panel } from "@server/routes/panel";
import { social } from "@server/routes/social";
import { songs } from "@server/routes/songs";
import { users } from "@server/routes/users";

if (Bun.isStandaloneExecutable) { await runMigration(); }

const server = new Elysia({
    serve: {
        hostname: config.get("host")
    }
})
    // lifecycle
    .onRequest(({ request }) => {
        const url = new URL(request.url);
        console.log("Requested:", request.method, url.pathname + url.search);
    })
    .onAfterHandle({ as: "global" }, ({ request, response }) => {
        const url = new URL(request.url);
        console.log("Responded:", request.method, url.pathname, "->", response);
    })

    // routes
    .use(accounts)
    .use(comments)
    .use(levels)
    .use(misc)
    .use(panel)
    .use(social)
    .use(songs)
    .use(users)

    // run
    .listen(
        config.get("port"),
        ({ hostname, port }) => console.log(`\u{2713} Server running at ${hostname}:${port}`)
    );

export type Server = typeof server;