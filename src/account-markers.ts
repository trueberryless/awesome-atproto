import type { HttpClient, Inspection } from "awesome-awesome";

const PAGE_SIZE = 2000;
const RELAY_URL = "https://relay1.us-east.bsky.network";

const BUCKETS = [
  { flag: "accounts-10k", marker: "🌳", minimum: 10_000 },
  { flag: "accounts-1k", marker: "🌿", minimum: 1_000 },
  { flag: "accounts-100", marker: "🌱", minimum: 100 },
];
const [{ minimum: MAX_COUNT } = { minimum: 0 }] = BUCKETS;

/** Record collections that show how many accounts use an app, by its URL in the list. */
const COLLECTIONS = new Map([
  ["https://bookhive.buzz", "buzz.bookhive.book"],
  ["https://grain.social", "social.grain.gallery"],
  ["https://leaflet.pub", "pub.leaflet.document"],
  ["https://plyr.fm", "fm.plyr.track"],
  ["https://tangled.org", "sh.tangled.actor.profile"],
]);

export const accountMarkers: Record<string, string> = Object.fromEntries(
  BUCKETS.map(({ flag, marker }) => [flag, marker])
);

export const accountInspection: Inspection = {
  flags: BUCKETS.map(({ flag }) => flag),
  async inspect({ url }, { http }) {
    const collection = COLLECTIONS.get(url);
    if (!collection) return { flags: [], kind: "ok" };

    const count = await countAccounts(http, collection);
    const bucket = BUCKETS.find(({ minimum }) => count >= minimum);
    return { flags: bucket ? [bucket.flag] : [], kind: "ok" };
  },
};

/** Stops counting at the largest bucket. */
async function countAccounts(http: HttpClient, collection: string) {
  let count = 0;
  let cursor: string | undefined;

  do {
    const parameters = new URLSearchParams({
      collection,
      limit: String(PAGE_SIZE),
      ...(cursor && { cursor }),
    });
    const result = await http.request(
      `${RELAY_URL}/xrpc/com.atproto.sync.listReposByCollection?${parameters}`
    );
    if (result.kind !== "ok") throw new Error(result.reason);

    const page = JSON.parse(result.text) as AccountPage;
    count += page.repos.length;
    cursor = page.repos.length > 0 ? page.cursor : undefined;
  } while (cursor && count < MAX_COUNT);

  return count;
}

interface AccountPage {
  cursor?: string;
  repos: { did: string }[];
}
