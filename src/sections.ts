import type { AwesomeUserConfig } from "awesome-awesome";

import { APP_SECTIONS } from "./app-sections.ts";
import { HOMEPAGE_SECTION } from "./sources/repositories.ts";

type Rule = NonNullable<AwesomeUserConfig["rules"]>[number];
type Section = NonNullable<AwesomeUserConfig["sections"]>[number];

export const SOURCE_IDS = {
  atstore: "atstore",
  crates: ["crates:atproto", "crates:bluesky"],
  lexicons: "npm:lexicon",
  npm: ["npm:atproto", "npm:bluesky"],
};

const LANGUAGES = [
  { id: "python", languages: ["Python"], title: "Python" },
  { id: "go", languages: ["Go"], title: "Go" },
  { id: "ruby", languages: ["Ruby"], title: "Ruby" },
  { id: "dart", languages: ["Dart"], title: "Dart" },
  { id: "swift", languages: ["Swift"], title: "Swift" },
  { id: "jvm", languages: ["Kotlin", "Java"], title: "Kotlin / Java" },
  { id: "elixir", languages: ["Elixir"], title: "Elixir" },
];

export const sections: Section[] = [
  {
    id: "learn",
    intro:
      "Conceptual guides and the technical documents that define how the protocol operates under the hood.",
    title: "Learn & Specifications",
  },
  { id: "articles", title: "Blogs & Articles" },
  {
    id: "starters",
    intro:
      "Ready-to-use boilerplates and reference implementations to kickstart your next AT Protocol project.",
    title: "Starter Kits & Templates",
  },
  {
    id: "lexicons",
    intro:
      "Lexicons are the schema language of the AT Protocol (similar to OpenAPI for a federated graph). These tools help you compile, validate, and build with them.",
    title: "Lexicons & Codegen",
  },
  {
    id: "trust-safety",
    intro:
      "The AT Protocol relies heavily on composable moderation. Instead of a single central authority, users and communities can subscribe to labelers and moderation services that fit their preferences.",
    title: "Trust & Safety",
  },
  {
    id: "infrastructure",
    intro:
      "Resources and implementations for running your own Personal Data Server (PDS), Relays, and AppViews.",
    title: "Infrastructure & Self-Hosting",
  },
  {
    id: "firehose",
    intro:
      "Tools for tapping into the global stream of AT Protocol events and building custom data indexes.",
    title: "Firehose & Indexing",
  },
  {
    id: "bots-feeds",
    intro:
      "Automated agents, custom algorithm builders, and services to curate content and enhance the user experience.",
    title: "Bots & Feed Generators",
  },
  {
    id: "identity",
    intro:
      "Documentation and tools for managing Decentralized Identifiers (DIDs), handles, and OAuth integrations.",
    title: "Identity & Auth",
  },
  {
    id: "tools",
    intro:
      "Command-line interfaces, debuggers, and utilities to streamline your development workflow and interact with the network.",
    title: "Developer Tools & CLIs",
  },
  {
    id: "sdks",
    intro:
      "Official and community-maintained client libraries for building applications across various programming languages.",
    subsections: [
      { id: "typescript", title: "TypeScript / JavaScript" },
      { id: "rust", title: "Rust" },
      ...LANGUAGES.map(({ id, title }) => ({ id, title })),
    ],
    title: "SDKs & Libraries",
  },
  {
    id: "apps",
    intro:
      "A diverse ecosystem of social clients, utilities, games, and platforms built on top of the AT Protocol.",
    subsections: [
      ...APP_SECTIONS.map(({ id, title }) => ({ id, title })),
      { id: "other", title: "Other" },
    ],
    title: "Apps & Clients",
  },
  {
    id: "community",
    intro:
      "Forums, discussion boards, and social accounts where developers and enthusiasts gather to shape the future of the protocol.",
    title: "Community",
  },
];

export const rules: Rule[] = [
  { isTemplate: true, section: "starters" },
  ...matchTerms("starters", ["template", "starter", "boilerplate"]),
  { section: "lexicons", source: SOURCE_IDS.lexicons },
  ...matchTerms("lexicons", ["lexicon", "lexicons", "codegen"]),
  ...matchTerms("trust-safety", ["labeler", "ozone", "moderation"]),
  ...matchTerms("infrastructure", [
    "pds",
    "relay",
    "appview",
    "plc",
    "self-hosted",
  ]),
  ...matchTerms("firehose", ["firehose", "jetstream", "indexer"]),
  ...matchTerms("bots-feeds", ["bot", "feed-generator", "feedgen"]),
  ...matchTerms("identity", ["oauth", "did", "handle"]),
  ...matchTerms("tools", ["cli", "tool"]),
  { bin: true, section: "tools" },
  { section: "sdks/typescript", source: SOURCE_IDS.npm },
  { section: "sdks/rust", source: SOURCE_IDS.crates },
  // The language of an app's repository doesn't make it an SDK.
  ...APP_SECTIONS.map(({ id }) => ({
    section: `apps/${id}`,
    source: SOURCE_IDS.atstore,
    sourceSection: id,
  })),
  { section: "apps/other", source: SOURCE_IDS.atstore },
  ...LANGUAGES.map(({ id, languages }) => ({
    language: languages,
    section: `sdks/${id}`,
  })),
  {
    section: "apps/other",
    sourceSection: HOMEPAGE_SECTION,
    topics: ["client", "app"],
  },
];

/** Repositories have topics, standalone packages have keywords. */
function matchTerms(section: string, terms: string[]): Rule[] {
  return [
    { section, topics: terms },
    { keywords: terms, section },
  ];
}
