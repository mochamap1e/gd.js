import Elysia from "elysia";

import { getCustomContentURL } from "@server/routes/misc/getCustomContentURL";
import { getInfo } from "@server/routes/misc/getInfo";

export const misc = new Elysia()
    .use(getCustomContentURL)
    .use(getInfo);