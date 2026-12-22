import type { Source, Thresholds } from "awesome-awesome";

import { toRepositoryItem } from "./repositories.ts";

export const GITHUB_THRESHOLDS: Thresholds = {
  pushedDays: { enter: 365, exit: 540 },
  stars: { enter: 25, exit: 15 },
};

/** Finds every repository with a topic and a description. */
export function githubTopic(topic: string): Source {
  return {
    id: `github:${topic}`,
    thresholds: GITHUB_THRESHOLDS,
    async discover({ github, now }) {
      const search = await github.searchRepositories(
        `topic:${topic} fork:false archived:false`,
        now
      );
      const lookups = await github.findRepositories(
        search.repositories.map(({ nodeId }) => ({ nodeId }))
      );
      const answers = [...lookups.values()];
      const unknown = answers.filter(({ kind }) => kind === "unknown").length;
      const degraded =
        search.degraded ??
        (unknown > 0 ? `${unknown} repositories weren't readable` : undefined);

      return {
        ...(degraded !== undefined && { degraded }),
        items: answers.flatMap((answer) =>
          answer.kind === "ok" && answer.value.description
            ? [toRepositoryItem(answer.value)]
            : []
        ),
      };
    },
  };
}
