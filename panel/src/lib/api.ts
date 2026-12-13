import { treaty } from "@elysia/eden";

import type { Server } from "@server/index";

export const api = treaty<Server>("localhost:3000", {
    fetch: {
        credentials: "include"
    }
});