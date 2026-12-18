import Elysia from "elysia";

import { getGJUserInfo20 } from "@server/routes/users/getGJUserInfo20";
import { getGJUsers20 } from "@server/routes/users/getGJUsers20";

export const users = new Elysia()
    .use(getGJUserInfo20)
    .use(getGJUsers20);