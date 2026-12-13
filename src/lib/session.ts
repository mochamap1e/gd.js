import { REGISTER_SESSION_CHARS, REGISTER_SESSION_LENGTH } from "@server/constants";

import { redis } from "@server/lib/redis";
import { generateHex } from "@server/lib/text";

const key = (token: string) => { return `session:${token}`; }

export async function createSession() {
    const token = generateHex(REGISTER_SESSION_CHARS);
    
    await redis.set(key(token), "1", {
        expiration: {
            type: "EX",
            value: REGISTER_SESSION_LENGTH
        }
    });

    return token;
}

export async function deleteSession(token: string) {
    return redis.del(key(token));
}

export async function isValidSession(token: string) {
    return (await redis.exists(key(token))) === 1;
}