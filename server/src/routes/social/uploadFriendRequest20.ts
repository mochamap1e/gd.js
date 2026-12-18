import { Elysia, t } from "elysia";

import { gd } from "@server/lib/middleware";

export const uploadFriendRequest20 = new Elysia()
    .use(gd)
    .post("/uploadFriendRequest20.php", async ({ body }) => {
        try {
            
        } catch(error) {
            console.error(error);
            return -1;
        }
    }, {
        secret: "Common",
        requiresAccount: true,
        body: t.Object({
            toAccountID: t.Numeric(),
            comment: t.String()
        })
    });