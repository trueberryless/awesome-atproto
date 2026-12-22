import { describe, expect, test } from "vitest";

import { accountInspection } from "../../src/account-markers.ts";
import { createContext } from "./utils.ts";

const RELAY_URL =
  "https://relay1.us-east.bsky.network/xrpc/com.atproto.sync.listReposByCollection?collection=pub.leaflet.document&limit=2000";

describe("accountInspection", () => {
  const project = { id: "atstore:leaflet", url: "https://leaflet.pub" };

  test.each([
    [99, []],
    [100, ["accounts-100"]],
    [1500, ["accounts-1k"]],
  ])("marks an app with %i accounts with %j", async (count, flags) => {
    const { http } = createContext({
      responses: { [RELAY_URL]: { repos: Array(count).fill({ did: "" }) } },
    });

    expect(await accountInspection.inspect(project, { http })).toEqual({
      flags,
      kind: "ok",
    });
  });

  test("stops at the largest marker", async () => {
    const page = { cursor: "next", repos: Array(5000).fill({ did: "" }) };
    const { http } = createContext({
      responses: { [RELAY_URL]: page, [`${RELAY_URL}&cursor=next`]: page },
    });

    expect(await accountInspection.inspect(project, { http })).toMatchObject({
      flags: ["accounts-10k"],
    });
  });

  test("ignores apps without a collection", async () => {
    const { http } = createContext();

    expect(
      await accountInspection.inspect(
        { id: "url:example.com", url: "https://example.com" },
        { http }
      )
    ).toEqual({ flags: [], kind: "ok" });
  });
});
