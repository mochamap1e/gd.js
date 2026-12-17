import { Elysia, t } from "elysia";
import { eq, and, gt } from "drizzle-orm";

import { PANEL_SESSION_CHARS, PANEL_SESSION_LENGTH } from "@server/constants";

import { db } from "@server/db/client";
import { accounts, panelSessions } from "@server/db/schema";

import { generateHex, generateGJP2 } from "@server/lib/text";

export const auth = new Elysia()
    .post("/login", async ({ status, body, cookie: { token } }) => {
        if (!token) { return status(401); }

        try {
            const [account] = await db
                .select()
                .from(accounts)
                .where(
                    and(
                        eq(accounts.username, body.username),
                        eq(accounts.password, generateGJP2(body.password))
                    )
                );

            if (account) {
                const sessionToken = generateHex(PANEL_SESSION_CHARS);

                const expiresAt = new Date();
                expiresAt.setDate(expiresAt.getDate() + PANEL_SESSION_LENGTH);

                await db
                    .insert(panelSessions)
                    .values({
                        account: account.id,
                        token: sessionToken,
                        expires_at: expiresAt
                    });

                token.set({
                    value: sessionToken,
                    httpOnly: true,
                    secure: process.env.NODE_ENV === "production",
                    sameSite: "lax",
                    path: "/",
                    maxAge: 60 * 60 * 24 * PANEL_SESSION_LENGTH
                });

                return status(200);
            } else {
                return status(401);
            }
        } catch(error) {
            console.error(error);
            return status(500);
        }
    }, {
        body: t.Object({
            username: t.String(),
            password: t.String()
        })
    })
    .get("/me", async ({ status, cookie: { token } }) => {
        if (!token || !token.value) { return status(401); }

        const cookie = token.value as string;

        try {
            const [result] = await db
                .select({
                    session: panelSessions,
                    account: accounts,
                })
                .from(panelSessions)
                .innerJoin(
                    accounts,
                    eq(panelSessions.account, accounts.id)
                )
                .where(
                    and(
                        eq(panelSessions.token, cookie),
                        gt(panelSessions.expires_at, new Date())
                    )
                )
                .limit(1);

            if (result) {
                const account = result.account;

                return {
                    username: account.username
                };
            } else {
                token.remove();
                return status(401);
            }
        } catch(error) {
            console.error(error);
            return status(500);
        }
    });