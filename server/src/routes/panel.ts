import Elysia from "elysia";
import cors from "@elysia/cors";

import { config } from "@server/lib/config";
import { auth } from "@server/routes/panel/auth";

const path = "/panel";
const origins = [config.get("gdps_url"), "http://localhost:5173"];

export const panel = new Elysia({ prefix: path })
    .use(cors({
        origin: (request) => {
            const { pathname } = new URL(request.url);
            const origin = request.headers.get("origin") ?? "";

            return pathname.startsWith(path) && origins.includes(origin);
        },
        credentials: true
    }))
    .use(auth);