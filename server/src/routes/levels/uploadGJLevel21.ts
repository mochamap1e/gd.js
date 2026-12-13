import { Elysia, t } from "elysia";
import { eq, and } from "drizzle-orm";

import { DESCRIPTION_MAX_LENGTH } from "@server/constants";
import { gd } from "@server/lib/middleware";

import { db } from "@server/db/client";
import { levels } from "@server/db/schema";

export const uploadGJLevel21 = new Elysia()
    .use(gd)
    .post("/uploadGJLevel21.php", async ({ body, account }) => {
        try {
            // this needs 2 be fixed later. Not every field can be changed when updating (ex. level name)
            const data: typeof levels.$inferInsert = {
                game_version: body.gameVersion,
                author: account.id,
                name: body.levelName,
                description: body.levelDesc,
                version: body.levelVersion,
                length: body.levelLength,
                audio_track: body.audioTrack,
                auto: Boolean(body.auto),
                original: body.original !== 0 ? body.original : null,
                two_player: Boolean(body.twoPlayer),
                song_id: body.songID,
                objects:  body.objects,
                coins: body.coins,
                requested_stars: body.requestedStars,
                unlisted: body.unlisted ?? 0,
                ldm: Boolean(body.ldm),
                level_string: body.levelString,
                editor_time: body.wt,
                editor_time_prev: body.wt2,
                capacity_string: body.extraString,
                binary_version: body.binaryVersion,
                steps: body.ts,
                replay_string: body.lrs,
                timestamp: body.ct,
                build_stats_string: body.bs,
                song_ids: body.songIDs,
                sfx_ids: body.sfxIDs
            };

            const [level] = body.levelID === 0
                ? await db
                    .insert(levels)
                    .values(data)
                    .returning({ id: levels.id })
                : await db
                    .update(levels)
                    .set(data)
                    .where(and(
                        eq(levels.id, body.levelID),
                        eq(levels.author, account.id)
                    ))
                    .returning({ id: levels.id });

            return level?.id ?? -1;
        } catch(error) {
            console.error(error);
            return -1;
        }
    }, {
        secret: "Common",
        requiresAccount: true,
        body: t.Object({
            gameVersion: t.Numeric(),
            levelID: t.Numeric(),
            levelName: t.String(),
            levelDesc: t.String({ maxLength: DESCRIPTION_MAX_LENGTH }),
            levelVersion: t.Numeric(),
            levelLength: t.Numeric(),
            audioTrack: t.Numeric(),
            auto: t.Numeric(),
            original: t.Numeric(),
            twoPlayer: t.Numeric(),
            songID: t.Numeric(),
            objects: t.Numeric(),
            coins: t.Numeric(),
            requestedStars: t.Numeric(),
            unlisted: t.Optional(t.Numeric()),
            ldm: t.Numeric(),
            levelString: t.String(),
            wt: t.Optional(t.Numeric()),
            wt2: t.Optional(t.Numeric()),
            extraString: t.Optional(t.String()),
            binaryVersion: t.Optional(t.Numeric()),
            ts: t.Optional(t.Numeric()),
            lrs: t.Optional(t.String()),
            notify: t.Optional(t.Numeric()),
            ct: t.Optional(t.Numeric()),
            bs: t.Optional(t.String()),
            songIDs: t.Optional(t.String()),
            sfxIDs: t.Optional(t.String())
        })
    });