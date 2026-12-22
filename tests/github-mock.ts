import { readFileSync } from "node:fs";

const API_HOST = "api.github.com";
const { fetch: originalFetch } = globalThis;

const repositories: ApiRepository[] = JSON.parse(
  readFileSync(
    new URL("cassettes/github/repositories.json", import.meta.url),
    "utf8"
  )
);

/** Answers requests to GitHub from synthetic repositories in the shape of its REST API. */
globalThis.fetch = async (input, init) => {
  const request = new Request(input, init);
  const url = new URL(request.url);
  if (url.host !== API_HOST) return originalFetch(input, init);

  if (url.pathname === "/search/repositories") {
    return Response.json(search(url.searchParams));
  }
  if (url.pathname === "/graphql") {
    return Response.json(answerQuery(await request.json()));
  }
  return Response.json({ message: "Not mocked" }, { status: 500 });
};

function search(parameters: URLSearchParams) {
  const topic = /topic:(\S+)/.exec(parameters.get("q") ?? "")?.[1] ?? "";
  const page = Number(parameters.get("page"));
  const size = Number(parameters.get("per_page"));
  const items = repositories
    .filter(({ archived, topics }) => !archived && topics.includes(topic))
    .sort((a, b) => b.stargazers_count - a.stargazers_count);

  return {
    incomplete_results: false,
    items: items.slice((page - 1) * size, page * size),
    total_count: items.length,
  };
}

function answerQuery({ query, variables }: GraphqlRequest) {
  if (variables?.ids) {
    const nodes = variables.ids.map((id) =>
      toNode(repositories.find(({ node_id }) => node_id === id))
    );
    return { data: { nodes } };
  }

  const questions = query.matchAll(
    /(q\d+): repository\(owner: "([^"]+)", name: "([^"]+)"\)/g
  );
  // Names without an answer count as unknown, so real packages never look like their repository is gone.
  return {
    data: Object.fromEntries(
      [...questions].map(([, field, owner, name]) => [
        field,
        toNode(
          repositories.find(
            ({ full_name }) => full_name.toLowerCase() === `${owner}/${name}`
          )
        ),
      ])
    ),
  };
}

function toNode(repository: ApiRepository | undefined) {
  if (!repository) return null;

  return {
    databaseId: repository.id,
    description: repository.description,
    homepageUrl: repository.homepage,
    id: repository.node_id,
    isArchived: repository.archived,
    isDisabled: repository.disabled,
    isPrivate: repository.private,
    isTemplate: repository.is_template,
    name: repository.name,
    owner: { login: repository.owner.login },
    primaryLanguage: repository.language && { name: repository.language },
    pushedAt: repository.pushed_at,
    repositoryTopics: {
      nodes: repository.topics.map((name) => ({ topic: { name } })),
    },
    stargazerCount: repository.stargazers_count,
  };
}

interface ApiRepository {
  archived: boolean;
  description: string | null;
  disabled: boolean;
  full_name: string;
  homepage: string | null;
  html_url: string;
  id: number;
  is_template: boolean;
  language: string | null;
  name: string;
  node_id: string;
  owner: { login: string };
  private: boolean;
  pushed_at: string;
  stargazers_count: number;
  topics: string[];
}

interface GraphqlRequest {
  query: string;
  variables?: { ids?: string[] };
}
