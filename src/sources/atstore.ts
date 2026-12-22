import type { HttpClient, Source, SourceItem } from "awesome-awesome";

import { getAppSection } from "../app-sections.ts";

const API_URL = "https://atstore.fyi/xrpc";
const GITHUB_URL_RE = /^https?:\/\/(?:www\.)?github\.com\//i;
const INVALID_HANDLE = "handle.invalid";
const PAGE_SIZE = 100;

/** Finds the apps of https://atstore.fyi. */
export function atstore(id: string): Source {
  return {
    id,
    // The engine has no rating threshold, so `getScore()` stands in as downloads.
    thresholds: { downloads: { enter: 2, exit: 1 } },
    async discover({ http }) {
      const listings: Listing[] = [];
      let cursor: string | undefined;

      do {
        const page: ListingPage = await query(http, "searchListings", {
          limit: String(PAGE_SIZE),
          ...(cursor && { cursor }),
        });
        if (!Array.isArray(page.listings)) {
          throw new Error("unexpected response from atstore");
        }

        listings.push(...page.listings);
        cursor = page.listings.length > 0 ? page.cursor : undefined;
      } while (cursor);

      const items = await Promise.all(
        listings.map((listing) => toItem(http, listing))
      );
      return { items: items.flatMap((item) => item ?? []) };
    },
  };
}

/** Returns 2 for apps that can enter the list, 1 for apps that can stay and 0 for the rest. */
export function getScore({
  rating,
  reviewCount = 0,
}: Pick<Listing, "rating" | "reviewCount">): number {
  const stars = Number(rating ?? 0);

  if (stars >= 3.5 && reviewCount >= 2) return 2;
  return stars >= 3 && reviewCount >= 1 ? 1 : 0;
}

/** The website is only part of the details, which can be missing without affecting other apps. */
async function toItem(
  http: HttpClient,
  listing: Listing
): Promise<SourceItem | undefined> {
  const { appTags, description, name, tagline, uri } = listing;

  let details: ListingDetails;
  try {
    details = await query(http, "getListing", { uri });
  } catch {
    return undefined;
  }

  const score = getScore(listing);
  const url = getUrl(listing, details);
  // A repository is held to the limits for GitHub, however few reviews its listing has.
  if (!url || (score === 0 && GITHUB_URL_RE.test(url))) return undefined;

  return {
    description: tagline || description,
    id: `atstore:${uri}`,
    section: getAppSection(appTags ?? []),
    signals: { downloads: score },
    title: name,
    url,
  };
}

function getUrl(
  { productAccountHandle: handle }: Listing,
  { externalUrl }: ListingDetails
) {
  if (externalUrl && /^https?:\/\//.test(externalUrl)) return externalUrl;
  return handle && handle !== INVALID_HANDLE
    ? `https://bsky.app/profile/${handle}`
    : undefined;
}

async function query<T>(
  http: HttpClient,
  method: string,
  parameters: Record<string, string>
): Promise<T> {
  const result = await http.request(
    `${API_URL}/fyi.atstore.directory.${method}?${new URLSearchParams(parameters)}`
  );
  if (result.kind !== "ok") throw new Error(result.reason);

  return JSON.parse(result.text) as T;
}

interface Listing {
  appTags?: string[] | null;
  description?: string;
  name: string;
  productAccountHandle?: string | null;
  rating?: string | null;
  reviewCount?: number;
  tagline?: string;
  uri: string;
}

interface ListingDetails {
  externalUrl?: string | null;
}

interface ListingPage {
  cursor?: string;
  listings: Listing[];
}
