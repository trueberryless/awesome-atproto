import { describe, expect, test } from "vitest";

import { accountInspection } from "../../src/account-markers.ts";
import { tangled } from "../../src/sources/tangled.ts";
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

describe("tangled", () => {
  const did = "did:plc:lulmyldiq4sb2ikags5sfb25";

  test("only returns repositories about the protocol", async () => {
    const createManifest = (name: string, description: string) => ({
      cid: "bafyreifm7s2zwksa2ualv57ar5xqn4rhqxk3fawmupjfwiiq7kjf7ualv4",
      uri: "at://did:plc:rzd7giswgrypdzwazaltb2tj/org.tangled.repo.manifest/self",
      value: {
        $type: "org.tangled.repo.manifest",
        contributionPolicy: "anyone",
        createdAt: "2026-08-07T20:01:41.000000Z",
        declaration: { name, owner: did },
        description,
      },
    });
    const { items } = await tangled("tangled", ["example.com"]).discover(
      createContext({
        responses: {
          "https://api.tangled.org/xrpc/blue.microcosm.identity.resolveMiniDoc?identifier=example.com":
            {
              did,
              handle: "example.com",
              pds: "https://pds.example.com/",
              signing_key: "zQ3shWaYgCZmzizTq4fRCTYyCex6vJRtvu9m8uwTm5cQbU3Pj",
            },
          [`https://api.tangled.org/xrpc/org.tangled.repo.listRepos?subject=${encodeURIComponent(did)}&limit=100`]:
            {
              items: [
                createManifest("records", "A relay for atproto."),
                createManifest("dotfiles", "My setup."),
              ],
            },
        },
      })
    );

    expect(items).toMatchObject([
      {
        title: "example.com/records",
        url: "https://tangled.org/example.com/records",
      },
    ]);
    expect(items[0]?.signals?.keywords).toContain("relay");
  });
});
