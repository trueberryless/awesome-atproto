import type {
  GitHubClient,
  HttpResult,
  Repository,
  SourceContext,
} from "awesome-awesome";

export function createRepository(
  overrides: Partial<Repository> = {}
): Repository {
  return {
    description: "An example.",
    id: 1,
    isTemplate: false,
    name: "example",
    nodeId: "R_1",
    owner: "octocat",
    stars: 30,
    status: { kind: "ok" },
    topics: [],
    ...overrides,
  };
}

/** Answers requests by URL and repositories by name or node id. Everything else is unknown. */
export function createContext({
  repositories = [],
  responses = {},
}: ContextOptions = {}): SourceContext {
  const unknown = { kind: "unknown", reason: "not mocked" } as const;
  const github: GitHubClient = {
    findPaths: async () => new Map(),
    findRepositories: async (references) =>
      new Map(
        references.map((reference) => {
          const key =
            "nodeId" in reference
              ? reference.nodeId
              : "name" in reference
                ? `${reference.owner}/${reference.name}`
                : String(reference.id);
          const value = repositories.find(
            ({ name, nodeId, owner }) =>
              nodeId === key || `${owner}/${name}` === key
          );
          return [key, value ? { kind: "ok", value } : unknown];
        })
      ),
    searchRepositories: async () => ({
      repositories: repositories.map(({ id, name, nodeId }) => ({
        id,
        name,
        nodeId,
        url: "https://github.com/octocat/example",
      })),
    }),
  };

  return {
    git: { readFiles: async () => new Map() },
    github,
    http: {
      request: async (url) => {
        const response = responses[url];
        if (response === undefined) return unknown;
        return "kind" in Object(response)
          ? (response as HttpResult)
          : {
              headers: { "content-type": "application/json" },
              kind: "ok",
              status: 200,
              text: JSON.stringify(response),
            };
      },
    },
    now: new Date("2026-12-22"),
  };
}

interface ContextOptions {
  repositories?: Repository[];
  responses?: Record<string, unknown>;
}
