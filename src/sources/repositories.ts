import type { Repository, SourceItem } from "awesome-awesome";

/** Marks repositories with a website, which can be apps. */
export const HOMEPAGE_SECTION = "homepage";

export function getRepositoryUrl({
  name,
  owner,
}: Pick<Repository, "name" | "owner">): string {
  return `https://github.com/${owner}/${name}`;
}

/** Every source describes a repository the same way, so it doesn't matter which one finds it. */
export function toRepositoryItem(repository: Repository): SourceItem {
  const { description, homepage, id, name, nodeId, owner } = repository;

  return {
    description,
    id: `gh:${id}`,
    nodeId,
    section: homepage ? HOMEPAGE_SECTION : undefined,
    title: `${owner}/${name}`,
    url: getRepositoryUrl(repository),
  };
}
