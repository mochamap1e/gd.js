import { Elysia, t } from "elysia";
import { eq } from "drizzle-orm";

import { gd } from "@server/lib/middleware";

export const getGJUsers20 = new Elysia()
    .use(gd)
    .post("/getGJUsers20.php", async ({ body }) => {
        try {
            
        } catch(error) {
            console.error(error);
            return -1;
        }
    }, {
        secret: "Common",
        body: t.Object({
            
        })
    });