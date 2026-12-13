import { Elysia, t } from "elysia";

import { gd } from "@server/lib/middleware";

export const syncGJAccountNew = new Elysia()
    .use(gd)
    .post("/database/accounts/syncGJAccountNew.php", async ({ body, account }) => {
        try {
            if (account.save_data) {
                return [
                    account.save_data,
                    account.save_data_game_version,
                    account.save_data_binary_version
                ].join(";") + ";;;"; // add the rated lelvels and map pack stuff later
            } else {
                return -1;
            }
        } catch(error) {
            console.error(error);
            return -1;
        }
    }, {
        secret: "Account",
        requiresAccount: true
    });