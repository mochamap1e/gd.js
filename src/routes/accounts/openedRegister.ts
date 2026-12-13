import Elysia from "elysia";

import { gd } from "@server/lib/middleware";
import { createSession } from "@server/lib/session";

export const openedRegister = new Elysia()
    .use(gd)
    .post("/accounts/openedRegister.php", async ({ body }) => {
        return createSession();
    }, {
        secret: "Account"
    });