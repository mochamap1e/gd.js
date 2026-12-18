import Elysia from "elysia";

import { uploadFriendRequest20 } from "@server/routes/social/uploadFriendRequest20";

export const social = new Elysia()
    .use(uploadFriendRequest20);