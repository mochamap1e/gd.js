import Elysia from "elysia";

import { config } from "@server/lib/config";

export const getInfo = new Elysia()
    .post("/switcher/getInfo.php", () => {
        return {
            motd: config.get("gdps_motd"),
            icon: config.get("gdps_icon"),
            version: 1
        }
    });