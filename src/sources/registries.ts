import {
  cratesSearch,
  npmSearch,
  type GitHubClient,
  type Repository,
  type Source,
  type SourceItem,
  type Thresholds,
} from "awesome-awesome";

import { GITHUB_THRESHOLDS } from "./github.ts";
import { getRepositoryUrl, toRepositoryItem } from "./repositories.ts";

const GITHUB_URL_RE = /^https:\/\/(?:www\.)?github\.com\/([\w.-]+)\/([\w.-]+)/i;

/** Monthly downloads. */
const NPM_DOWNLOADS = { enter: 500, exit: 250 };
/** Downloads in 90 days. */
const CRATES_DOWNLOADS = { enter: 1500, exit: 750 };

export function npmPackages(id: string, query: string): Source {
  return resolvePackages(
    npmSearch({ id, query, thresholds: getThresholds(NPM_DOWNLOADS) })
  );
}

export function crates(id: string, keyword: string): Source {
  return resolvePackages(
    cratesSearch({ id, keyword, thresholds: getThresholds(CRATES_DOWNLOADS) })
  );
}

/** Repositories have no downloads and standalone packages no stars, so each is held to its own limits. */
function getThresholds(downloads: Thresholds["downloads"]): Thresholds {
  return { ...GITHUB_THRESHOLDS, downloads };
}

/** Turns packages with a GitHub repository into that repository. */
export function resolvePackages(source: Source): Source {
  return {
    ...source,
    async discover(context) {
      const { items, ...result } = await source.discover(context);
      const lookups = await findLinkedRepositories(items, context.github);

      return {
        ...result,
        items: items.flatMap((item) => resolvePackage(item, lookups)),
      };
    },
  };
}

function resolvePackage(item: SourceItem, lookups: Lookups): SourceItem[] {
  const [link, ...otherLinks] = (item.links ?? []).map((url) => {
    const name = getRepositoryName(url);
    return name === undefined ? undefined : lookups.get(name);
  });
  const answers = [link, ...otherLinks];
  const repository =
    answers.map(getRepository).find((value) => value?.status.kind === "ok") ??
    getRepository(link);

  if (repository) {
    // A repository without a description can't enter the list.
    return repository.description
      ? [
          toRepositoryItem(repository),
          {
            id: item.id,
            links: [getRepositoryUrl(repository)],
            signals: { names: item.signals?.names ?? [] },
            status: item.status,
          },
        ]
      : [];
  }
  if (answers.some((answer) => answer?.kind === "unknown")) return [];

  return [
    {
      ...item,
      links: [],
      signals: { ...item.signals, pushedAt: undefined },
    },
  ];
}

async function findLinkedRepositories(
  items: SourceItem[],
  github: GitHubClient
): Promise<Lookups> {
  const names = new Set(
    items.flatMap(({ links = [] }) =>
      links.flatMap((link) => getRepositoryName(link) ?? [])
    )
  );

  return github.findRepositories(
    [...names].sort().map((fullName) => {
      const [owner = "", name = ""] = fullName.split("/");
      return { name, owner };
    })
  );
}

function getRepositoryName(url: string) {
  const [, owner, name] = GITHUB_URL_RE.exec(url) ?? [];
  return owner && name
    ? `${owner}/${name.replace(/\.git$/, "")}`.toLowerCase()
    : undefined;
}

function getRepository(
  answer: LookupAnswer | undefined
): Repository | undefined {
  return answer?.kind === "ok" ? answer.value : undefined;
}

type Lookups = Awaited<ReturnType<GitHubClient["findRepositories"]>>;
type LookupAnswer = Lookups extends Map<string, infer Answer> ? Answer : never;
