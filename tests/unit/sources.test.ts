import type { SourceItem } from "awesome-awesome";
import { describe, expect, test } from "vitest";

import { atstore, getScore } from "../../src/sources/atstore.ts";
import { githubTopic } from "../../src/sources/github.ts";
import { resolvePackages } from "../../src/sources/registries.ts";
import { createContext, createRepository } from "./utils.ts";

const ATSTORE_URL = "https://atstore.fyi/xrpc/fyi.atstore.directory";
const GITHUB_URL = "https://github.com/octocat/example";

describe("githubTopic", () => {
  test("only returns repositories with a description", async () => {
    const repositories = [
      createRepository(),
      createRepository({ description: undefined, id: 2, nodeId: "R_2" }),
    ];
    const { items } = await githubTopic("atproto").discover(
      createContext({ repositories })
    );

    expect(items.map(({ id, title }) => [id, title])).toEqual([
      ["gh:1", "octocat/example"],
    ]);
  });
});

describe("resolvePackages", () => {
  const item: SourceItem = {
    id: "npm:example",
    links: [GITHUB_URL],
    signals: {
      downloads: 900,
      keywords: ["cli"],
      names: ["example"],
      pushedAt: "2026-12-01",
    },
    title: "example",
  };

  async function resolve(
    item: SourceItem,
    context = createContext({ repositories: [createRepository()] })
  ) {
    const source = resolvePackages({
      discover: async () => ({ items: [item] }),
      id: "npm",
    });
    return (await source.discover(context)).items;
  }

  test("turns a package into its repository without its downloads", async () => {
    const items = await resolve(item);

    expect(items.map(({ id }) => id)).toEqual(["gh:1", "npm:example"]);
    expect(items[1]).toMatchObject({
      links: [GITHUB_URL],
      signals: { names: ["example"] },
    });
  });

  test("keeps packages without a GitHub repository", async () => {
    const [standalone] = await resolve({
      ...item,
      links: ["https://tangled.org/octocat/example"],
    });

    expect(standalone).toMatchObject({ id: "npm:example", links: [] });
    expect(standalone?.signals?.downloads).toBe(900);
  });

  test("treats a package as standalone when only its homepage is archived", async () => {
    const repositories = [
      createRepository({ status: { kind: "gone", reason: "archived" } }),
    ];
    const links = ["https://tangled.org/octocat/example", GITHUB_URL];
    const [moved] = await resolve(
      { ...item, links },
      createContext({ repositories })
    );
    const [archived] = await resolve(item, createContext({ repositories }));

    expect(moved?.id).toBe("npm:example");
    expect(archived?.id).toBe("gh:1");
  });

  test("skips packages while their repository is unknown", async () => {
    expect(await resolve(item, createContext())).toEqual([]);
  });
});

describe("atstore", () => {
  const listing = {
    appTags: ["social"],
    name: "Example",
    productAccountHandle: "example.com",
    rating: "4.5",
    reviewCount: 2,
    tagline: "An example.",
    uri: "at://did:plc:example/listing/1",
  };
  const detailsUrl = `${ATSTORE_URL}.getListing?${new URLSearchParams({ uri: listing.uri })}`;

  test.each([
    ["4.5", 2, 2],
    ["3.5", 2, 2],
    ["5", 1, 1],
    ["3.0", 1, 1],
    ["2.9", 9, 0],
    [null, 0, 0],
  ])("scores %s with %i reviews as %i", (rating, reviewCount, expected) => {
    expect(getScore({ rating, reviewCount })).toBe(expected);
  });

  test.each([
    ["https://example.app/", "https://example.app/"],
    [null, "https://bsky.app/profile/example.com"],
  ])("links the website %s to %s", async (externalUrl, expected) => {
    const { items } = await atstore("atstore").discover(
      createContext({
        responses: {
          [`${ATSTORE_URL}.searchListings?limit=100`]: { listings: [listing] },
          [detailsUrl]: { externalUrl },
        },
      })
    );

    expect(items).toMatchObject([
      { id: `atstore:${listing.uri}`, section: "social", url: expected },
    ]);
  });

  test("leaves repositories without reviews to GitHub", async () => {
    const { items } = await atstore("atstore").discover(
      createContext({
        responses: {
          [`${ATSTORE_URL}.searchListings?limit=100`]: {
            listings: [{ ...listing, rating: null, reviewCount: 0 }],
          },
          [detailsUrl]: { externalUrl: GITHUB_URL },
        },
      })
    );

    expect(items).toEqual([]);
  });

  test("follows the cursor", async () => {
    const { items } = await atstore("atstore").discover(
      createContext({
        responses: {
          [`${ATSTORE_URL}.searchListings?limit=100`]: {
            cursor: "next",
            listings: [{ ...listing, uri: "at://unreadable" }],
          },
          [`${ATSTORE_URL}.searchListings?limit=100&cursor=next`]: {
            listings: [listing],
          },
          [detailsUrl]: {},
        },
      })
    );

    expect(items).toHaveLength(1);
  });

  test("fails when a page is missing", async () => {
    await expect(atstore("atstore").discover(createContext())).rejects.toThrow(
      "not mocked"
    );
  });
});
