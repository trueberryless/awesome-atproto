import {
  createTangled,
  Handle,
  type RepoSummary,
  type TangledOptions,
} from "@tangled-org/sdk";
import type { HttpClient, Source, SourceItem } from "awesome-awesome";

const NON_WORD_RE = /[^a-z0-9]+/;
const TOPIC_RE = /\b(?:at[ -]?proto(?:col)?|bluesky|bsky|lexicons?)\b/i;

/** Finds AT Protocol repositories of accounts on Tangled, which has no topics to search for. */
export function tangled(id: string, accounts: string[]): Source {
  return {
    id,
    async discover({ http }) {
      const client = createTangled({ fetch: createFetch(http) });
      const items: SourceItem[] = [];

      for (const account of accounts) {
        const actor = await client.actor(Handle.assert(account)).ok();
        for await (const repository of actor.repos({ limit: 100 })) {
          if (isRelevant(repository)) items.push(toItem(account, repository));
        }
      }

      return { items };
    },
  };
}

function isRelevant({ description, name, visibility }: RepoSummary) {
  return (
    visibility === "public" &&
    description !== null &&
    TOPIC_RE.test(`${name} ${description}`)
  );
}

function toItem(
  account: string,
  { description, name }: RepoSummary
): SourceItem {
  return {
    description: description ?? undefined,
    signals: {
      keywords: `${name} ${description}`.toLowerCase().split(NON_WORD_RE),
      names: [name],
    },
    title: `${account}/${name}`,
    url: `https://tangled.org/${account}/${name}`,
  };
}

/** Sends the requests of the SDK through the client of the engine, which has a cache and can be replayed. */
function createFetch(http: HttpClient): NonNullable<TangledOptions["fetch"]> {
  return async (input, init) => {
    const request = new Request(input, init);
    const result = await http.request(request.url, {
      headers: Object.fromEntries(request.headers),
    });
    if (result.kind === "ok") {
      const { headers, status, text } = result;
      return new Response(text, { headers, status });
    }

    return Response.json(
      { error: result.kind === "gone" ? "NotFound" : "Unavailable" },
      { status: result.kind === "gone" ? 404 : 502 }
    );
  };
}
