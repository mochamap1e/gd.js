import { createClient } from "redis";

import { config } from "@server/lib/config";

export const redis = createClient({ url: config.get("redis_url") });

await redis.connect();