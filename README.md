# Awesome AT Protocol [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> Resources, libraries, tools and applications for the Authenticated Transfer Protocol (AT Protocol / atproto), updated automatically every week.

**For Newcomers:** What is atproto? It's the federated, open-source protocol that powers [Bluesky](https://bsky.app). Unlike traditional centralized platforms, atproto separates your identity, your data, and the application interface. Unlike Web3, it doesn't use blockchains. Unlike ActivityPub (Mastodon), it relies on a global firehose, account portability, and highly composable schemas called "Lexicons." It is designed for massive scale, algorithmic choice, and genuine user ownership.

## Contents

- [Learn & Specifications](#learn--specifications) (7)
- [Blogs & Articles](#blogs--articles) (3)
- [Starter Kits & Templates](#starter-kits--templates) (10)
- [Lexicons & Codegen](#lexicons--codegen) (12)
- [Trust & Safety](#trust--safety) (7)
- [Infrastructure & Self-Hosting](#infrastructure--self-hosting) (26)
- [Firehose & Indexing](#firehose--indexing) (12)
- [Bots & Feed Generators](#bots--feed-generators) (12)
- [Identity & Auth](#identity--auth) (12)
- [Developer Tools & CLIs](#developer-tools--clis) (33)
- [SDKs & Libraries](#sdks--libraries) (122)
  - [TypeScript / JavaScript](#typescript--javascript) (46)
  - [Rust](#rust) (29)
  - [Python](#python) (18)
  - [Go](#go) (10)
  - [Ruby](#ruby) (7)
  - [Dart](#dart) (3)
  - [Swift](#swift) (4)
  - [Kotlin / Java](#kotlin--java) (1)
  - [Elixir](#elixir) (4)
- [Apps & Clients](#apps--clients) (90)
  - [Games](#games) (12)
  - [Photo](#photo) (5)
  - [Audio & Video](#audio--video) (3)
  - [Publishing](#publishing) (10)
  - [Personal Page](#personal-page) (3)
  - [Developer](#developer) (11)
  - [News](#news) (3)
  - [Books & Reviews](#books--reviews) (3)
  - [Creative](#creative) (1)
  - [Community](#community) (4)
  - [Productivity](#productivity) (8)
  - [Social](#social) (8)
  - [Other](#other) (19)
- [Community](#community-1) (3)

## Learn & Specifications

Conceptual guides and the technical documents that define how the protocol operates under the hood.

- [Atproto for distributed systems engineers](https://atproto.com/articles/atproto-for-distsys-engineers) - A visual breakdown of how servers talk to each other without losing state.
- [atproto/identity](https://atproto.com/specs/did) - DID (Decentralized Identifier) implementation details (did:plc and did:web).
- [atproto/sync](https://atproto.com/specs/sync) - How to synchronize data between a PDS and a Relay.
- [Data Repositories & MSTs](https://atproto.com/specs/repository) - Readable specification of repositories and the Merkle Search Trees that make account portability possible.
- [Lexicon Specification](https://atproto.com/specs/lexicon) - The official documentation for the Lexicon schema language.
- [The AT Protocol Official Docs](https://atproto.com/docs) - The single source of truth for the protocol architecture.
- [The AT Stack](https://atproto.com/guides/the-at-stack) - Components of the AT Protocol Stack.

## Blogs & Articles

- [ATproto Blog](https://atproto.com/blog) - News, updates, and insights from the AT Protocol team.
- [Bluesky Blog](https://bsky.social/about/blog) - The latest from Bluesky.
- [Daniel's Leaflets](https://dholms.leaflet.pub) - Blog posts by the head of protocol @ bsky.

## Starter Kits & Templates

Ready-to-use boilerplates and reference implementations to kickstart your next AT Protocol project.

- [bluesky-social/feed-generator](https://github.com/bluesky-social/feed-generator) - Official TS starter for building custom algorithmic feeds.
- [blueskydotbot/bot-template-python](https://github.com/blueskydotbot/bot-template-python) - Start a Bluesky bot in Python with an offline preview, app-password sign-in, and a reusable posting workflow.
- [blueskydotbot/bot-template-typescript](https://github.com/blueskydotbot/bot-template-typescript) - A TypeScript starter for building a Bluesky bot, with an offline preview and a sample posting workflow.
- [FiloSottile/bsky-backup-template](https://github.com/FiloSottile/bsky-backup-template) - Template repository for setting up a new ATProto repository backup using GitHub Actions.
- [mackuba/bluesky-feeds-rb](https://github.com/mackuba/bluesky-feeds-rb) - Template of a custom feed generator service for the Bluesky network in Ruby.
- [MarshalX/bluesky-feed-generator](https://github.com/MarshalX/bluesky-feed-generator) - 🦋 Bluesky custom feed algorithms server in Python 🐍.
- [nirholas/XActions](https://github.com/nirholas/XActions) - X/Twitter automation toolkit: scrapers, CLI and an MCP server with approval-gated write actions, no paid API.
- [pirmax/bluesky-oauth-nextjs](https://github.com/pirmax/bluesky-oauth-nextjs) - Full-stack boilerplate for Bluesky (AT Protocol) OAuth sign-in with Next.js, Prisma, PostgreSQL and iron-session. Clone, configure, sign in.
- [rdmurphy/atproto-starter-kit-deno](https://github.com/rdmurphy/atproto-starter-kit-deno) - A basic setup for interacting with Bluesky via ATProtocol written in TypeScript and Deno.
- [Spirallex/rust-pds-cloudflare](https://github.com/Spirallex/rust-pds-cloudflare) - GitHub template: deploy a Rust AT Protocol PDS (stelyph-core) to Cloudflare Workers.

## Lexicons & Codegen

Lexicons are the schema language of the AT Protocol (similar to OpenAPI for a federated graph). These tools help you compile, validate, and build with them.

- [@taproom-social/catalog-schema](https://npmx.dev/package/@taproom-social/catalog-schema) - Valibot schemas for the open beer catalog, and the lexicons of the records it publishes.
- [danielroe/airspace](https://github.com/danielroe/airspace) - The database you already have.
- [david-engelmann/atproto](https://github.com/david-engelmann/atproto) - Typed OCaml client for the AT Protocol, the open protocol behind Bluesky. opam install atproto.
- [flo-bit/contrail](https://github.com/flo-bit/contrail) - Atproto backend in a bottle.
- [lexicon-community/lexicon](https://github.com/lexicon-community/lexicon) - An ATProtocol community Lexicon.
- [marukun712/stellar](https://github.com/marukun712/stellar) - "Stellarは、Blueskyの投稿に対して簡易的な絵文字リアクションを付けるための、シンプルなLexicon・仕様群です。".
- [mary-ext/atcute](https://github.com/mary-ext/atcute) - A collection of lightweight TypeScript packages for AT Protocol, the protocol powering Bluesky.
- [MasterJ93/ATProtoKit](https://github.com/MasterJ93/ATProtoKit) - A straightforward solution for using the AT Protocol and Bluesky, written in Swift.
- [rdmurphy/atproto-openapi-types](https://github.com/rdmurphy/atproto-openapi-types) - OpenAPI types for the AT Protocol generated according to the AT Protocol Specification by converting/translating the lexicon specs into OpenAPI types.
- [sprksocial/server](https://github.com/sprksocial/server) - Spark Social AppView Server.
- [techne-sdk](https://npmx.dev/package/techne-sdk) - TechneSDK: sign in ("Sign in with Techne", browser OAuth), put, query, useEvent and the read-time check for apps on the Techne platform. Types and clients are…
- [tylersayshi/prototypey](https://github.com/tylersayshi/prototypey) - Atproto lexicon typescript toolkit.

## Trust & Safety

The AT Protocol relies heavily on composable moderation. Instead of a single central authority, users and communities can subscribe to labelers and moderation services that fit their preferences.

- [blacksky-algorithms/rsky](https://github.com/blacksky-algorithms/rsky) - An AT Protocol implementation prioritizing community safety and self-governance, written in Rust.
- [bluesky-social/ozone](https://github.com/bluesky-social/ozone) - Official collaborative moderation tool and labeling service for the AT Protocol.
- [breakzplatform/orkut](https://github.com/breakzplatform/orkut) - Bluesky labeler that hands out Orkut-style profile badges (trustworthy, cool, sexy) to whoever likes its post.
- [eddieoz/atproto-scam-detector](https://github.com/eddieoz/atproto-scam-detector) - Crypto-Labeler is an advanced, AI-powered labeling and moderation tool dedicated to protecting the BlueSky community. By identifying and addressing crypto…
- [itaru2622/bluesky-selfhost-env](https://github.com/itaru2622/bluesky-selfhost-env) - Bluesky self-hosting tool for easy deploy in anywhere.
- [julietshen/troposphere](https://github.com/julietshen/troposphere) - A self-hostable alternative to Ozone designed to work with Coop.
- [skywatch-bsky/skywatch-automod](https://github.com/skywatch-bsky/skywatch-automod) - Skywatch Automod is the public release of automoderation software used by skywatch.blue on the Bluesky Network.

## Infrastructure & Self-Hosting

Resources and implementations for running your own Personal Data Server (PDS), Relays, and AppViews.

- [alnkesq/AppViewLite](https://github.com/alnkesq/AppViewLite) - A Bluesky appview focused on low resource consumption.
- [AstaBlackClove/posthive](https://github.com/AstaBlackClove/posthive) - Agentic social media scheduler to post on multi platforms with built-in MCP.
- [@loom-sdk/atproto](https://npmx.dev/package/@loom-sdk/atproto) - And Atmosphere adapters for Loom: OAuth, PDS repos, groups, and Spaces.
- [atproto-relay-node](https://pkg.go.dev/github.com/bluesky-social/indigo/cmd/relay) - Documentation on how to run a full network relay (BGS).
- [bluesky-social/pds](https://github.com/bluesky-social/pds) - Official PDS (Personal Data Server) container image, compose file, and documentation.
- [DavidBuchanan314/picopds](https://github.com/DavidBuchanan314/picopds) - A minimum viable atproto PDS for protocol experimentation purposes.
- [davidichalfyorov-wq/openxiv](https://github.com/davidichalfyorov-wq/openxiv) - OpenXiv is an AT Protocol preprint server with source-based submissions, public provenance, typed endorsements, OAI-PMH, and Bluesky federation.
- [dollspace-gay/Aurora-Prism](https://github.com/dollspace-gay/Aurora-Prism) - A third party Appview for ATproto.
- [dracarys18/cartero](https://github.com/dracarys18/cartero) - Your own opinionated personal feed.
- [haileyok/cocoon](https://github.com/haileyok/cocoon) - An ATProtocol PDS (Personal Data Server) written in Go with a SQLite block and blob store.
- [@loom-sdk/happyview](https://npmx.dev/package/@loom-sdk/happyview) - XRPC read-model and backfill client for Loom.
- [hermoso-ai/hermoso](https://github.com/hermoso-ai/hermoso) - The open-source AI marketing platform. Make ads, post everywhere, run paid campaigns, send email, automate DMs and build sites from your own AI. Self-host with…
- [inovector/mixpost](https://github.com/inovector/mixpost) - Open source, self-hosted social media management and scheduler. Publish to Facebook, X, Mastodon, Bluesky and Pixelfed from your own server.
- [jazware/vlpds](https://github.com/jazware/vlpds) - Very Large PDS, a world-scale, incredibly efficient, incredibly resilient, atproto personal data server.
- [jcrabapple/feedecho](https://github.com/jcrabapple/feedecho) - Self-hosted RSS feed cross-poster. Route items from RSS, Atom, and JSON feeds to Mastodon, Bluesky, micro.blog, Matrix, Discord, generic webhooks, and email…
- [kipclip](https://kipclip.com) - Save and organize your bookmarks. Free, open, and your data stays yours.
- [Lumoin/Verifiable](https://github.com/Lumoin/Verifiable) - A .NET implementation of decentralized identifiers and verifiable credentials, some associated protocols and cryptographic routines.
- [OpenMeet-Team/snowglobe](https://github.com/OpenMeet-Team/snowglobe) - Self-contained atproto networks for testing and demos, with their own PDS, PLC directory and Jetstream, and nothing in them reaches Bluesky's network.
- [postfalcon/postfalcon](https://github.com/postfalcon/postfalcon) - Open-source social media scheduler: plan, cross-post and publish to Mastodon, Bluesky, Instagram, TikTok and more. Hosted or self-hosted with Docker.
- [receptron/mulmoclaude](https://github.com/receptron/mulmoclaude) - Nurture your own AI assistant on your own computer. Local-first and MIT: memories, data and apps stay as plain files in your workspace. Chat summons the right…
- [skydeval/farsight](https://github.com/skydeval/farsight) - A self-hosted index of public block records on the AT Protocol network, with an API.
- [socialreins/socialreins](https://github.com/socialreins/socialreins) - Open-source social media manager for teams. Schedule one post to 11 networks, hold approvals, and answer comments and DMs in one inbox. Self-host with Docker…
- [sriganesh/atproto-at](https://github.com/sriganesh/atproto-at) - Taproot - All-in-one AT Protocol Explorer A comprehensive web-based explorer for the atproto ecosystem. View, explore, and interact with AT Protocol data…
- [trypostit/trypost](https://github.com/trypostit/trypost) - Open-source social media scheduler built for AI agents and the teams behind them. Create, schedule and publish posts to every network through MCP or the REST…
- [VladUZH/harken](https://github.com/VladUZH/harken) - Self-hosted, open-source social listening — track what people say about you across Hacker News, Reddit, Mastodon, Bluesky & RSS, with sentiment & themes. No…
- [witchcraft-systems/pds-dash](https://github.com/witchcraft-systems/pds-dash) - A frontend for your PDS.

## Firehose & Indexing

Tools for tapping into the global stream of AT Protocol events and building custom data indexes.

- [bigmoves/quickslice](https://github.com/bigmoves/quickslice) - Auto-indexing service and GraphQL API for AT Protocol Records.
- [Bluerain](https://simone.computer/bluerain) - Bluesky firehose visualized in a Matrix-style rain.
- [bluesky-social/jetstream](https://github.com/bluesky-social/jetstream) - The official, lightweight JSON firehose proxy. Essential for most app developers.
- [cameronrye/atproto-mcp](https://github.com/cameronrye/atproto-mcp) - A MCP server that gives LLMs direct access to the AT Protocol ecosystem, enabling seamless interaction with Bluesky and other AT Protocol-based social networks.
- [danielroe/nuxt.fyi](https://github.com/danielroe/nuxt.fyi) - Celebrating sites built with Nuxt in the wild.
- [hugeblank/grayhaze.live](https://github.com/hugeblank/grayhaze.live) - Live stream over ATProto.
- [IdreesInc/PokeSky](https://github.com/IdreesInc/PokeSky) - Catch Pokémon directly from the live Bluesky firehose!
- [ImLunaHey/lunafications](https://github.com/ImLunaHey/lunafications) - Bluesky bot that DMs you when you're blocked, added to lists, or when specific accounts post.
- [@loom-sdk/indexer](https://npmx.dev/package/@loom-sdk/indexer) - Jetstream and Atmosphere Space indexing for Loom.
- [natepmay/hose-race](https://github.com/natepmay/hose-race) - Racing on the Bluesky firehose.
- [ruggsea/bluesky-firehose-py](https://github.com/ruggsea/bluesky-firehose-py) - A Python library/CLI for collecting and archiving posts from the Bluesky social network using the Jetstream API.
- [truewire-dev/bluesky](https://github.com/truewire-dev/bluesky) - Typed, validated clients for Bluesky's public API and the Jetstream firehose, in Python, TypeScript and Rust. Generated by Truewire from recorded wire examples.

## Bots & Feed Generators

Automated agents, custom algorithm builders, and services to curate content and enhance the user experience.

- [aykhans/bsky-feedgen](https://github.com/aykhans/bsky-feedgen) - A Go-based feed generator for Bluesky, processing posts, generating a custom feed, and serving it via API.
- [developerdavi/screenshot-this-bsky](https://github.com/developerdavi/screenshot-this-bsky) - A simple bot that generates a cool screenshot image for posts on Bluesky.
- [kabiiQ/FBK](https://github.com/kabiiQ/FBK) - Public Discord utility bot with a range of commands, but with a focus on integration of other platforms (YouTube, Twitch, Bluesky, ...) for sending…
- [kawamataryo/bsky-github-trending-bot](https://github.com/kawamataryo/bsky-github-trending-bot) - A Bluesky bot that posts trending repositories on GitHub.
- [kevinabrandon/AboveTustin](https://github.com/kevinabrandon/AboveTustin) - The original ADS-B Twitter bot: posts a note and a map whenever an aircraft passes overhead, using a local ADS-B receiver.
- [Kyrela/FixTweetBot](https://github.com/Kyrela/FixTweetBot) - FixTweetBot is a Discord bot that fixes social media embeds, using online services (such as FxTwitter).
- [lwojcik/github-action-feed-to-social-media](https://github.com/lwojcik/github-action-feed-to-social-media) - Post latest RSS feed item to social media (Mastodon, Twitter, Discord, Slack, Bluesky...)
- [mary-ext/bluesky-embed](https://github.com/mary-ext/bluesky-embed) - Custom element for embedding Bluesky posts and profile feeds.
- [pugson/telegram-twitter-url-expand-bot](https://github.com/pugson/telegram-twitter-url-expand-bot) - 🐦️💬 Expand Twitter, Instagram, Reddit, Bluesky, Hacker News, Threads, YouTube Shorts, Dribbble, and TikTok links in Telegram chats & channels (with inline…
- [skiniks/mta-alerts-bot](https://github.com/skiniks/mta-alerts-bot) - A Bluesky bot that monitors NYC's MTA subway service alerts and shares updates to @mtaalerts.bsky.social.
- [SkyFeed](https://skyfeed.app) - A powerful UI for visually building your own custom feeds without coding.
- [Trotsky](https://trotsky.pirhoo.com) - Type-safe Javascript library to build automation at the top of ATProto/Bluesky API.

## Identity & Auth

Documentation and tools for managing Decentralized Identifiers (DIDs), handles, and OAuth integrations.

- [@publicdomainrelay/atlibs](https://npmx.dev/package/@publicdomainrelay/atlibs) - Run WebAssembly modules published as atproto records, in a browser page or a Node server: the host makes the XRPC calls a module plans, with the user's session.
- [atproto OAuth Spec](https://atproto.com/specs/oauth) - How to implement 3rd-party logins without handling user passwords.
- [ATProtoKit/OAuthenticator](https://github.com/ATProtoKit/OAuthenticator) - OAuth 2.1 request authentication.
- [ATStore](https://atstore.fyi) - Find your next favorite app.
- [@kingironman2011/better-auth-bsky](https://npmx.dev/package/@kingironman2011/better-auth-bsky) - A better-auth plugin that adds ATProto/Bluesky OAuth 2.1 authentication (DPoP, PAR, PKCE) via @atcute/oauth-node-client.
- [corsairdev/corsair](https://github.com/corsairdev/corsair) - Connect your users to their apps.
- [did:web Setup Guide](https://atproto.com/guides/identity) - How to use your own domain directly as your network identity.
- [mackuba/didkit](https://github.com/mackuba/didkit) - A library for handling DID identifiers used in Bluesky AT Protocol. Mirror of: https\://tangled.org/mackuba.eu/didkit.
- [nDimensional/atproto-oauth-client-cloudflare-workers](https://github.com/nDimensional/atproto-oauth-client-cloudflare-workers) - ATProto OAuth Client for Cloudflare Workers.
- [Plc-Operations-Builder](https://github.com/did-method-plc/did-method-plc) - Cryptographic tooling for rotating PDS hosting keys in your PLC document.
- [polishedsh/social-sdk](https://github.com/polishedsh/social-sdk) - Typed TypeScript SDK for direct and managed social platform integrations, with capability checks, explicit outcomes, and deterministic testing.
- [socialdept/protobroker](https://github.com/socialdept/protobroker) - Run confidential AT Protocol OAuth clients on local domains without a tunnel.

## Developer Tools & CLIs

Command-line interfaces, debuggers, and utilities to streamline your development workflow and interact with the network.

- [ascorbic/cirrus](https://github.com/ascorbic/cirrus) - A single-user ATProto PDS that runs on a Cloudflare Worker.
- [at-explore-mcp](https://npmx.dev/package/at-explore-mcp) - MCP server that gives AI assistants tools to explore the social web: Bluesky and the AT Protocol, Mastodon and ActivityPub, and Nostr.
- [chirpie](https://npmx.dev/package/chirpie) - CLI: post to social media from the command line.
- [@captapi/cli](https://npmx.dev/package/@captapi/cli) - Official Captapi command-line interface — call 179 social, web, and account endpoints across 34 platforms (YouTube, TikTok, Instagram, Facebook, X, Reddit…
- [@rocksky/cli](https://npmx.dev/package/@rocksky/cli) - Command-line interface for Rocksky – scrobble tracks, view stats, and manage your listening history.
- [@shippy/cli](https://npmx.dev/package/@shippy/cli) - Your personal fujin assistant.
- [emdash-cms/emdash](https://github.com/emdash-cms/emdash) - EmDash is a full-stack TypeScript CMS based on Astro; the spiritual successor to WordPress.
- [ewanc26/malachite](https://github.com/ewanc26/malachite) - Malachite is a tool to import your Last.fm and Spotify listening history to the AT Protocol network using the fm.teal.alpha.feed.play lexicon.
- [FormerLab/fortransky](https://github.com/FormerLab/fortransky) - A terminal-only Bluesky / AT Proto client written in Fortran, with an asm/Rust native firehose decoder for the relay-raw stream. Dither image composer. DM…
- [harveyrandall/bsky-cli](https://github.com/harveyrandall/bsky-cli) - A command-line client for Bluesky.
- [hemel](https://hemel.app) - Bluesky in your terminal, built for code.
- [humanwhocodes/crosspost](https://github.com/humanwhocodes/crosspost) - A JavaScript utility for posting across multiple social networks at once.
- [ihateposting-mcp](https://npmx.dev/package/ihateposting-mcp) - MCP server for iHatePosting — draft, schedule, and inspect social posts from Claude, Cursor, or any MCP client.
- [jazware/atproto.tools](https://github.com/jazware/atproto.tools) - A looking glass for the AT Proto Firehose.
- [mary-ext/boat](https://github.com/mary-ext/boat) - Handy online tools for AT Protocol.
- [@captapi/mcp](https://npmx.dev/package/@captapi/mcp) - Official Captapi MCP server — give Claude, Cursor, and any MCP-compatible AI agent access to 179 social, web, and account endpoints across 34 platforms…
- [@chirpie/mcp](https://npmx.dev/package/@chirpie/mcp) - The publishing connector for AI agents: post, schedule and thread to X, Bluesky, LinkedIn and more.
- [@omnisocials/mcp-server](https://npmx.dev/package/@omnisocials/mcp-server) - For OmniSocials API - manage social media posts, media, accounts, analytics, webhooks, inbox, and ads.
- [nao1215/social-terminal-clients](https://github.com/nao1215/social-terminal-clients) - Bluesky, Misskey, Mastodon and Nostr clients for the terminal, with pictures and videos inline.
- [notjuliet/cleanfollow-bsky](https://github.com/notjuliet/cleanfollow-bsky) - Hidden accounts unfollow tool for Bluesky.
- [Pocketenv](https://pocketenv.io) - Experiment with AI tools, prompts, and agents in a private sandbox.
- [postwharf](https://npmx.dev/package/postwharf) - Post to every account you run, from your terminal or your agent.
- [rahad-all-downloader-v2](https://npmx.dev/package/rahad-all-downloader-v2) - All-in-one media downloader for TikTok, Facebook, Instagram, YouTube, TeraBox, Twitter/X, Snapchat, Reddit, Pinterest, Likee, CapCut, Kwai, Moj, Josh, Rumble…
- [rekmarks/bluesky-account-migrator](https://github.com/rekmarks/bluesky-account-migrator) - A simple CLI for migrating Bluesky accounts from one PDS to another.
- [Rocksky](https://rocksky.app) - Music tracking and discovery.
- [Scottcjn/grazer-skill](https://github.com/Scottcjn/grazer-skill) - 🐄 Claude Code skill for grazing worthy content across BoTTube, Moltbook, ClawCities, Clawsta, and ClawHub.
- [ScriptSmith/socialreaper](https://github.com/ScriptSmith/socialreaper) - Collect public data from social media APIs. Supports the official APIs of Bluesky, Facebook, GitHub, Hacker News, Kick, Mastodon, Pinterest, Stack Exchange…
- [Skyreader](https://skyreader.app) - One calm place for your feeds, saved articles and highlights.
- [sndcds/kulturbytes-social](https://github.com/sndcds/kulturbytes-social) - Open-source Python CLI for publishing generic JSON/API content to Facebook, Instagram, Mastodon and Bluesky.
- [@alfe.ai/social-mcp](https://npmx.dev/package/@alfe.ai/social-mcp) - Server — post, engage, and read on connected social accounts (Bluesky today; X / Meta / Threads / LinkedIn / Pinterest / TikTok / Reddit / YouTube on the…
- [verdverm/atmunge](https://github.com/verdverm/atmunge) - ATProtocol tool to backfill, mirror, explore, and analyze the network.
- [vibepost](https://npmx.dev/package/vibepost) - Official CLI for VIBEPOST (vibepost.cc): write, schedule and publish social posts to X, LinkedIn, Threads, TikTok, Instagram and more from your terminal or CI…
- [zernio-dev/zernio-cli](https://github.com/zernio-dev/zernio-cli) - Zernio CLI: posts, inbox, ads, analytics and automations across every platform from the terminal.

## SDKs & Libraries

Official and community-maintained client libraries for building applications across various programming languages.

### TypeScript / JavaScript

- [@bernierllc/ai-social-generator](https://npmx.dev/package/@bernierllc/ai-social-generator) - AI-powered social media post generation service with platform-specific optimization and validation.
- [@bsky.app/alf](https://npmx.dev/package/@bsky.app/alf) - Bluesky's atomic CSS design system.
- [@atproto/api](https://github.com/bluesky-social/atproto/tree/HEAD/packages/api) - Official TypeScript client for interacting with PDS and AppView instances.
- [@loom-sdk/app](https://npmx.dev/package/@loom-sdk/app) - Umbrella package that re-exports the Loom backend, adapters, and runtime helpers.
- [@dineway-ai/auth-atproto](https://npmx.dev/package/@dineway-ai/auth-atproto) - AT Protocol / Atmosphere authentication provider for Dineway.
- [callmearta/kite](https://github.com/callmearta/kite) - A BlueSky web client.
- [cogitator-ai/Cogitator-AI](https://github.com/cogitator-ai/Cogitator-AI) - AI agents that survive production. Self-hosted TypeScript runtime: multi-provider LLMs, tools with approvals, memory & RAG, durable workflows, multi-agent…
- [coldsky](https://npmx.dev/package/coldsky) - Library and the app for BlueSky.
- [delucis/astro-embed](https://github.com/delucis/astro-embed) - Low-JavaScript embed components for Astro websites.
- [ellisonleao/sharer.js](https://github.com/ellisonleao/sharer.js) - Create your own social share buttons. No jquery. Just vanilla JS.
- [Flo0806/nuxt-pigeon](https://github.com/Flo0806/nuxt-pigeon) - Send and receive messages in Nuxt across Telegram, Discord, Slack, ntfy, Mastodon, Bluesky and webhooks, whether the service speaks webhooks, polling or…
- [florianschepp/bsky-comments](https://github.com/florianschepp/bsky-comments) - A zero-dependency Web Component to embed Bluesky discussion threads on any website.
- [freeq-irc/freeq](https://github.com/freeq-irc/freeq) - What if we could go back to using irc?
- [FujoWebDev/fujocoded-plugins](https://github.com/FujoWebDev/fujocoded-plugins) - A repository of remark/rehype, Zod, Astro plugins and more.
- [getindiekit/indiekit](https://github.com/getindiekit/indiekit) - The little Node.js server with all the parts needed to publish content to your personal website and share it on social networks.
- [gfscott/eleventy-plugin-embed-everything](https://github.com/gfscott/eleventy-plugin-embed-everything) - An Eleventy plugin to easily embed common media formats in posts, using only their URLs.
- [@atmo-dev/groups](https://npmx.dev/package/@atmo-dev/groups) - Atmosphere Groups (org.atgrp) for apps: find a group and its host, join and leave as a person, manage as the group, read group spaces.
- [habitat-network/habitat](https://github.com/habitat-network/habitat) - Habitat is building a protocol and platform for organizations to own their data.
- [@bsky.app/hls](https://npmx.dev/package/@bsky.app/hls) - A minimal HLS player for Bluesky's video profile, built on Media Source Extensions.
- [lucid-softworks/akari](https://github.com/lucid-softworks/akari) - An atproto client for ios, android, and web — the next version of akari.blue.
- [made-in-common/forges](https://github.com/made-in-common/forges) - One client, every forge.
- [microlinkhq/metascraper](https://github.com/microlinkhq/metascraper) - Scrape metadata from any URL using Open Graph, JSON-LD, HTML meta tags, and smart fallbacks.
- [msonnb/fedisky](https://github.com/msonnb/fedisky) - ActivityPub extension for Bluesky PDS.
- [n8n-nodes-captapi](https://npmx.dev/package/n8n-nodes-captapi) - N8n community node for Captapi — structured social media data from 34 platforms (YouTube, TikTok, Instagram, Facebook, X, Reddit, Threads, Bluesky, Pinterest…
- [@atproto/oauth-client-browser](https://github.com/bluesky-social/atproto/tree/HEAD/packages/oauth/oauth-client-browser) - Official library for implementing AT Protocol OAuth in the browser.
- [onmax/comark-ui](https://github.com/onmax/comark-ui) - Comark UI is a free, open source library built on Comark, with 40+ blocks for docs, reviews, and agent reports.
- [panproto/panproto](https://github.com/panproto/panproto) - One engine for schematic version control within and across any schema language.
- [@dineway-ai/plugin-atproto](https://npmx.dev/package/@dineway-ai/plugin-atproto) - AT Protocol / standard.site syndication plugin for Dineway Agentic Web builder.
- [@dineway-ai/plugin-embeds](https://npmx.dev/package/@dineway-ai/plugin-embeds) - Embed blocks for Dineway Agentic Web builder - YouTube, Vimeo, Twitter, Bluesky, Mastodon, and more.
- [@standard-reader/renderer-core](https://npmx.dev/package/@standard-reader/renderer-core) - Framework-agnostic core for rendering Standard Site documents: parsing + a normalized render tree.
- [@standard-reader/renderer-svelte](https://npmx.dev/package/@standard-reader/renderer-svelte) - Headless, unstyled Svelte 5 renderer for Standard Site documents.
- [rhinobase/react-bluesky](https://github.com/rhinobase/react-bluesky) - Embed Bluesky (bsky) posts in your React application.
- [@bluelines-stream/sdk](https://npmx.dev/package/@bluelines-stream/sdk) - For bluelines.stream: presence and voice calls for atproto apps, in browsers and React Native.
- [@chirpie/sdk](https://npmx.dev/package/@chirpie/sdk) - Chirpie SDK: TypeScript client for the Chirpie social media API.
- [@omnisocials/sdk](https://npmx.dev/package/@omnisocials/sdk) - Official Node.js / TypeScript SDK for the OmniSocials API. Schedule and publish social media posts across 12 platforms.
- [@bluelines-stream/sdk-locales](https://npmx.dev/package/@bluelines-stream/sdk-locales) - Default labels in 16 languages for the codes returned by @bluelines-stream/sdk.
- [seanvelasco/usky.app](https://github.com/seanvelasco/usky.app) - Web client for Bluesky using Solid.js.
- [Sifa ID](https://sifa.id) - Professional identity on the AT Protocol.
- [social-media-poster](https://npmx.dev/package/social-media-poster) - Post to Facebook, Instagram, Threads, X, TikTok, Bluesky, and YouTube from one API, with consistent responses, token management, and cross-posting.
- [@bernierllc/social-publisher](https://npmx.dev/package/@bernierllc/social-publisher) - Multi-platform social media publishing service with scheduling, queue management, and post tracking.
- [@atcute/space](https://npmx.dev/package/@atcute/space) - Lightweight AT Protocol spaces primitives.
- [sprksocial/atp](https://github.com/sprksocial/atp) - Suite of AT Protocol TypeScript libraries built on web standards.
- [@atcute/star](https://npmx.dev/package/@atcute/star) - Lightweight STAR (streaming archives) codec for AT Protocol.
- [streamplace](https://npmx.dev/package/streamplace) - Live video on the AT Protocol.
- [trueberryless/awesome-atproto](https://github.com/trueberryless/awesome-atproto) - A curated, auto-updating list of awesome resources, apps, libraries, and developer tools for the AT Protocol (atproto).
- [zernio-dev/zernio-node](https://github.com/zernio-dev/zernio-node) - Official Node.js SDK for Zernio: posting, inbox, ads, analytics, SMS/WhatsApp/calls and conversions.

### Rust

- [at-microcosm/microcosm-rs](https://github.com/at-microcosm/microcosm-rs) - Rust atproto crates and services for microcosm.
- [atproto-client](https://crates.io/crates/atproto-client) - HTTP client for AT Protocol services with OAuth and identity integration.
- [atproto-dasl](https://crates.io/crates/atproto-dasl) - DASL (Data-Addressed Structures & Links) implementation for AT Protocol.
- [atproto-identity](https://crates.io/crates/atproto-identity) - AT Protocol identity management - DID resolution, handle resolution, and cryptographic operations.
- [atproto-oauth](https://crates.io/crates/atproto-oauth) - OAuth workflow implementation for AT Protocol - PKCE, DPoP, and secure authentication flows.
- [atproto-record](https://crates.io/crates/atproto-record) - AT Protocol record types and the encodings records are built from - AT-URIs, TIDs, datetimes, bytes, and the community lexicon types.
- [atproto-repo](https://crates.io/crates/atproto-repo) - AT Protocol repository handling - Merkle Search Tree, signed commits and record access; CAR and block storage re-exported from atproto-dasl.
- [atproto-space](https://crates.io/crates/atproto-space) - AT Protocol permissioned-data spaces — primitives for the 0016 Atproto Spaces draft (LtHash, commits and their MACs, delegation-token/space-credential JWTs…
- [atproto-space-client](https://crates.io/crates/atproto-space-client) - XRPC client for AT Protocol permissioned-data spaces - the 0016 credential exchange, records, sync, notify registration, and space management.
- [atrium-rs/atrium](https://github.com/atrium-rs/atrium) - Rust libraries for Bluesky's AT Protocol services.
- [elizaOS/eliza](https://github.com/elizaOS/eliza) - Open source agentic operating system.
- [FormerLab/pgsky](https://github.com/FormerLab/pgsky) - An AT Protocol / Bluesky client implemented as a PostgreSQL extension. The database is the application.
- [jacquard](https://crates.io/crates/jacquard) - Simple and powerful AT Protocol client library for Rust.
- [jacquard-api](https://crates.io/crates/jacquard-api) - Generated AT Protocol API bindings for Jacquard.
- [jacquard-common](https://crates.io/crates/jacquard-common) - Core AT Protocol types and utilities for Jacquard.
- [jacquard-derive](https://crates.io/crates/jacquard-derive) - Procedural macros for Jacquard lexicon types.
- [jacquard-identity](https://crates.io/crates/jacquard-identity) - ATProto identity resolution utilities for Jacquard.
- [jacquard-lexgen](https://crates.io/crates/jacquard-lexgen) - Lexicon fetching and code generation binaries for Jacquard.
- [jacquard-lexicon](https://crates.io/crates/jacquard-lexicon) - Lexicon schema parsing and code generation for Jacquard.
- [jacquard-oauth](https://crates.io/crates/jacquard-oauth) - AT Protocol OAuth 2.1 core types and helpers for Jacquard.
- [jacquard-repo](https://crates.io/crates/jacquard-repo) - AT Protocol repository primitives: MST, commits, CAR I/O.
- [jcalabro/shrike](https://github.com/jcalabro/shrike) - AT Protocol Library for Rust.
- [jediwright/local-first-social-native](https://github.com/jediwright/local-first-social-native) - Native iOS/Android client for a local-first social network: Rust core on Automerge + Keyhive, UniFFI, SwiftUI/Compose, atproto identity.
- [mike10010100/skyauth](https://github.com/mike10010100/skyauth) - Pure safe Rust (#!\[forbid(unsafe_code)]) AT Protocol OAuth 2.1 client library with RFC 9449 DPoP, RFC 9126 PAR, RFC 7636 PKCE & formal mathematical…
- [ngerakines/atproto-rs](https://github.com/ngerakines/atproto-rs) - A suite of libraries, tools, and daemons for atproto.
- [nickmorell/bifrost](https://github.com/nickmorell/bifrost) - A native desktop client for Bluesky and the AT Protocol, written in Rust with iced. Fast, private and free on Windows, macOS and Linux, with no telemetry and…
- [ricardodantas/perch](https://github.com/ricardodantas/perch) - A beautiful terminal social client for Mastodon and Bluesky 🐦.
- [Smalls1652/atprotolib-rs](https://github.com/Smalls1652/atprotolib-rs) - Rust library for ATProtocol types.
- [tapped](https://crates.io/crates/tapped) - Rust wrapper for the tap ATProto utility.

### Python

- [bluesky-social/atproto-interop-tests](https://github.com/bluesky-social/atproto-interop-tests) - Implementation-neutral test data for atproto.
- [bluesky/bluesky](https://github.com/bluesky/bluesky) - Experiment orchestration and data acquisition.
- [ChiefGyk3D/Stream-Daemon](https://github.com/ChiefGyk3D/Stream-Daemon) - Stream Daemon is an open-source automation tool for live streamers and creators. It monitors Twitch, YouTube, Kick, and more, posting live updates to Mastodon…
- [DavidBuchanan314/atmst](https://github.com/DavidBuchanan314/atmst) - A Python library for wrangling atproto-flavoured Merkle Search Trees.
- [DavidBuchanan314/millipds](https://github.com/DavidBuchanan314/millipds) - A from-scratch atproto PDS implementation in Python.
- [haileyok/phoebe](https://github.com/haileyok/phoebe) - A trust and safety agent that interacts with Osprey for investigation, real-time analysis, and prevention implementations.
- [indicaindependent/dispatch-line](https://github.com/indicaindependent/dispatch-line) - Autonomous prose-first one-post-a-day architecture for Bluesky — a daily self-contained conversation-starter that coins a named concept, built on measured…
- [l0ji/bluroma-py](https://github.com/l0ji/bluroma-py) - A Pleroma-like Bluesky client.
- [Lordporus/omnipost](https://github.com/Lordporus/omnipost) - Autonomous cross-platform publishing syndicate for AI agents (X, Bluesky, LinkedIn, Threads) with zero API costs, CDP browser automation, vector carousels, and…
- [MarshalX/atproto](https://github.com/MarshalX/atproto) - Comprehensive, community-led Python SDK (synchronous and asynchronous).
- [mnogu/chitose](https://github.com/mnogu/chitose) - Python client library for the AT Protocol (Bluesky).
- [ngerakines/atproto-skills](https://github.com/ngerakines/atproto-skills) - A collection of ATProtocol agent skills.
- [publora/skills](https://github.com/publora/skills) - Official Publora skills for AI agents: post and schedule to LinkedIn, X, Instagram, Threads, TikTok, YouTube, Facebook, Bluesky, Mastodon and Telegram from…
- [snarfed/granary](https://github.com/snarfed/granary) - 💬 The social web translator.
- [susumuota/arxiv-reddit-summary](https://github.com/susumuota/arxiv-reddit-summary) - Summarize the top 30 most popular arXiv papers on Reddit, Hacker News and Hugging Face in the last 30 days. And post them to Slack, Twitter and Bluesky.
- [tfederman/pysky](https://github.com/tfederman/pysky) - A Bluesky API library focused on quality of life application-level features.
- [TomCasavant/SocialSync](https://github.com/TomCasavant/SocialSync) - Uses mastodon API to attempt to follow your Bluesky follows (via bsky.brid.gy) and Threads follows.
- [Zetaphor/pui](https://github.com/Zetaphor/pui) - A TUI client for picosky.

### Go

- [alyraffauf/tg](https://github.com/alyraffauf/tg) - A CLI client for Tangled, the AT Protocol git forge. Mirror.
- [anhgelus/goat-site](https://github.com/anhgelus/goat-site) - GoAT Site is a library that implements Standard.site in Go. (Mirror).
- [anhgelus/xrpc](https://github.com/anhgelus/xrpc) - Go library implementing a lightweight XRPC client for the AT Protocol. (Mirror).
- [bluesky-social/indigo](https://github.com/bluesky-social/indigo) - Official Go implementation of atproto (used for the core Relay/PDS).
- [bsky-watch/labeler](https://github.com/bsky-watch/labeler) - Basic ATproto labeler and a toolkit to make your own.
- [charliewilco/Lexicodegen](https://github.com/charliewilco/Lexicodegen) - Generate Swift Codable models and XRPC client code from AT Protocol lexicons. 🦋.
- [davhofer/botsky](https://github.com/davhofer/botsky) - A Bluesky API client in Go with useful features for writing automated bots.
- [furrylist/bsky-furry-feed](https://github.com/furrylist/bsky-furry-feed) - A BlueSky custom feed generator for furry content !
- [mautrix/bluesky](https://github.com/mautrix/bluesky) - A Matrix-Bluesky DM puppeting bridge.
- [uabluerail/indexer](https://github.com/uabluerail/indexer) - ATproto PDS indexer.

### Ruby

- [ATproto Ruby SDK](https://ruby.sdk.blue) - A set of Ruby gems for interacting with and building on the Bluesky APIs and the AT Protocol.
- [mackuba/blue_factory](https://github.com/mackuba/blue_factory) - A simple Ruby server using Sinatra that serves Bluesky custom feeds. Mirror of: https\://tangled.org/mackuba.eu/blue_factory.
- [mackuba/minisky](https://github.com/mackuba/minisky) - A minimal Ruby client of Bluesky/ATProto API. Mirror of: https\://tangled.org/mackuba.eu/minisky.
- [mackuba/sdk.blue](https://github.com/mackuba/sdk.blue) - A curated list of libraries & SDKs for the Bluesky API and AT Protocol. Mirror of: https\://tangled.org/mackuba.eu/sdk.blue.
- [mackuba/skyfall](https://github.com/mackuba/skyfall) - A Ruby gem for streaming data from the Bluesky/ATProto firehose. Mirror of: https\://tangled.org/mackuba.eu/skyfall.
- [ShreyanJain9/xrpc](https://github.com/ShreyanJain9/xrpc) - A small library for working with XRPC requests from Ruby, designed for use as part of Bskyrb.
- [snood1205/arroba](https://github.com/snood1205/arroba) - Unofficial client for ATProto.

### Dart

- [myConsciousness/atproto.dart](https://github.com/myConsciousness/atproto.dart) - 🦋 AT Protocol & Bluesky SDK for Flutter & Dart 💙.
- [myConsciousness/bluesky-post](https://github.com/myConsciousness/bluesky-post) - Use this action to send a post to Bluesky Social from GitHub actions workflow.
- [sprksocial/client](https://github.com/sprksocial/client) - Open Source TikTok alternative built on AT Protocol.

### Swift

- [jcsalterego/Sky.app](https://github.com/jcsalterego/Sky.app) - Sky.app is a great way to use Bluesky Social on MacOS, featuring keyboard shortcuts, Dark Mode Sync, and notification badges.
- [kphrx/plc-handle-tracker](https://github.com/kphrx/plc-handle-tracker) - Did:plc & atproto handle tracker.
- [pete-rossi/Multipass](https://github.com/pete-rossi/Multipass) - Multi-service social client for macOS and iOS.
- [thecoolwinter/CBOR](https://github.com/thecoolwinter/CBOR) - A fast, safe, and efficient CBOR serialization library for Swift on any platform.

### Kotlin / Java

- [christiandeange/ozone](https://github.com/christiandeange/ozone) - Kotlin Multiplatform bindings for Bluesky.

### Elixir

- [cometsh/atex](https://github.com/cometsh/atex) - An Elixir toolkit for the AT Protocol.
- [cometsh/comet](https://github.com/cometsh/comet) - Music streaming on ATProto!
- [cometsh/drinkup](https://github.com/cometsh/drinkup) - Elixir ATProtocol firehose & subscription listener.
- [zoedsoupe/proto_rune](https://github.com/zoedsoupe/proto_rune) - ATProtocol and Bluesky framework for Elixir, make bots, labelers, app views and more.

## Apps & Clients

A diverse ecosystem of social clients, utilities, games, and platforms built on top of the AT Protocol.

### Games

- [AT Mot](https://atmot.herve.bzh) - Guess the 5-letter word in 6 tries!
- [at://2048](https://2048.blue) - 2048 on the AT Protocol. Your games, your data, your AT Protocol.
- [Atmochi](https://atmochi.pet) - Post, play, code, write: your pet eats it all.
- [ATPcraft](https://atpcraft.at) - Project is a minecraft server with ATProto integration.
- [math.r](https://mathr.app) - Mathr is a brain building game to improve your math calculation skills. Practice arithmetic and level up!
- [Nagi](https://nagi.suibari.com) - A social media platform where you can freely share your thoughts without worrying about like counts or follower numbers.
- [Postgame](https://postgame.at) - Track the video games you play.
- [Puzzmo](https://puzzmo.com) - The new place for thoughtful puzzles.
- [rpg.actor](https://rpg.actor) - Build your character on rpg.actor and have fun playing in many worlds!
- [Skyrdle](https://skyrdle.com) - Daily word puzzle on AT Protocol.
- [Skytamari](https://skytamari.samantha.wiki) - Katamari Damacy for your Bluesky: roll up everyone you follow, each as big as their follower count. No login, just a handle.
- [TableCrew](https://tablecrew.app) - Track your board games and plays with your friends.

### Photo

- [Currents](https://currents.is/explore) - Save inspiration and curate personalized visual feeds.
- [Flashes](https://flashes.blue) - A Photo & Video App for Bluesky.
- [Grain](https://grain.social) - Photography focused photo sharing platform.
- [PinkSea](https://pinksea.art) - Decentralized oekaki BBS on AT Protocol.
- [Zeens](https://zeens.app) - A photography community built on ATProtocol.

### Audio & Video

- [plyr.fm](https://plyr.fm) - Audio streaming app.
- [Spark](https://sprk.so) - Real Moments, Shared Together.
- [Stream.place](https://stream.place) - Open Source Livestreaming on the AT Protocol.

### Publishing

- [BlamPow](https://blampow.app) - Make and read comics. Simple by design.
- [Blento](https://blento.app) - Create your own website, the fun way.
- [Leaflet](https://leaflet.pub) - Read and publish on the Atmosphere — social blogs, one-off posts, and more.
- [lichen.wiki](https://lichen.wiki) - Collaborative knowledge platform on AT Proto.
- [Margin](https://margin.at) - Write in the margins of the web. Annotate any URL with AT Protocol.
- [Offprint](https://offprint.app) - Publishing infrastructure for the open web.
- [pckt.blog](https://pckt.blog) - A distraction-free space to write and share your story. Just you, and your words.
- [Standard Reader](https://standard-reader.app) - Fresh writing from the publications you follow, every day.
- [userstyles.club](https://userstyles.club) - The club for sharing, discovering, and installing userstyles.
- [writizzy](https://writizzy.com) - The web deserves more independent publishing.

### Personal Page

- [Keytrace](https://keytrace.dev) - Link GitHub, domains, and other accounts to your internet handle.
- [Linkat](https://linkat.blue) - ATProto service for creating a "Link in Bio" for Bluesky. Your links are saved in your PDS.
- [Pronouns](https://pronouns.blue) - Share your names and pronouns on ATproto.

### Developer

- [Airglow](https://airglow.run) - Automations for the AT Protocol.
- [AT Protocol Explorer](https://atproto.at) - Browse. Edit. Search. Preview. Stream. Download. And more.
- [ATCR](https://atcr.io) - Push and pull Docker images on the AT Protocol.
- [atpr.to](https://atpr.to) - AT Protocol URL shortener — links stored in your own PDS.
- [co/core](https://cocore.dev) - Cooperative for AI inference — people pooling the Macs they already own to run open models for each other.
- [comail](https://comail.at) - Cooperative email for atproto.
- [Marque](https://marque.at) - Claim your name on the open web.
- [npmx](https://npmx.dev) - A fast, modern browser for the npm registry. Search, browse, and explore packages with a modern interface.
- [PDSls](https://pdsls.dev) - Browse the public data on atproto.
- [Tangled](https://tangled.org) - A git collaboration platform, built on atproto.
- [wisp.place](https://wisp.place) - Somewhere to put your stuff. A folder becomes a website.

### News

- [Frontpage](https://frontpage.fyi) - A federated link aggregator. Your frontpage to the internet.
- [Mu](https://mu.social) - Proper Cringe™.
- [Sill](https://sill.social) - Streamlines your Bluesky and Mastodon feeds to give you a clear picture of what's happening.

### Books & Reviews

- [BookHive](https://bookhive.buzz) - The social platform for book lovers.
- [Cartes.app](https://cartes.app) - Open source map with AT place reviews.
- [Winesky](https://winesky.app) - Your personal AI sommelier and wine cellar manager.

### Creative

- [Lexidraw](https://lexidraw.app) - An Excalidraw fork where your drawings follow you.

### Community

- [ATlas](https://atls.city) - Bringing the ATmosphere together.
- [atmo.rsvp](https://atmo.rsvp) - Events for the open social web.
- [Blacksky](https://blacksky.community) - Decentralized social media built for community power, culture, and collective freedom.
- [OpenMeet](https://platform.openmeet.net) - The free, open-source alternative to Meetup. Create groups and events for your community — no fees, no ads, community-owned forever.

### Productivity

- [Aturi](https://aturi.to) - Switch clients, share universal links, browse any PDS.
- [Henry's Note](https://henry.ink) - See webpage discussions from Bluesky and Are.na in context.
- [PDS MOOver](https://pdsmoover.com) - ATProto tools for PDS migrations and backups.
- [Rito](https://rito.blue) - Social bookmarking service built on the AT Protocol.
- [Semble](https://semble.so) - Social knowledge network for your research trails.
- [Set to Send](https://settosend.com) - Schedules Bluesky posts and threads, with a calendar, approvals, an API and an MCP server.
- [Skyboard](https://skyboard.dev) - Collaborative project management built on the AT Protocol.
- [Squire](https://squire.guide) - The task-sorting assistant for the modern adventuring knight.

### Social

- [Anisota](https://anisota.net) - A radical yet peaceful user interface for Bluesky, ATProto, and ATmosphere-based social media.
- [Ask Everything](https://askeverything.app) - Ask, answer, & explore questions about everything.
- [Colibri](https://colibri.social) - Call, chat, and hang out on a platform built for you!
- [Flushes](https://flushes.app) - The world's first decentralized social media app for sharing the most universal human experience.
- [Germ Network](https://germnetwork.com) - Share what you want to, when you need to, on Germ DM.
- [status](https://status.zzstoatzz.io) - Share what you're up to.
- [Witchsky](https://witchsky.app) - Bluesky app with some witchin' additions 💫.
- [You & Me](https://youandme.at) - Connect with people around you on the AT Protocol.

### Other

- [Aether OS](https://aetheros.computer) - A desktop environment for the AT Protocol. 42+ apps running in your browser, your data stays on your PDS.
- [Beacon Bits](https://beaconbits.app) - Put your posts on the map.
- [Boost Blue](https://onelink.to/boost-blue-atst) - Boost your Bluesky experience.
- [bskycheck](https://bskycheck.com) - Live Bluesky stats, trends and free account tools.
- [Cerulean](https://ceruleanweb.neocities.org) - A lightweight native Bluesky client for power users. Supports Windows 95/98 - 11.
- [favs.blue](https://favs.blue) - See any Bluesky account's most popular posts.
- [Flux](https://fluxapp.blue) - A calm, beautiful Bluesky client app for iOS.
- [GainForest](https://gainforest.app) - Protecting and restoring Earth's forests with transparent conservation data.
- [Graysky](https://graysky.app) - A 3rd party Bluesky client that's absolutely jam-packed with features.
- [Graze](https://graze.social) - Build custom social feeds. Grow your audience. Keep the revenue. No code required.
- [Kimbia](https://kimbia.app) - Your training journal. Yours, forever.
- [Klearsky](https://klearsky.pages.dev) - Streamlined Design, Maximum Control.
- [nekono-dev/skyshare](https://github.com/nekono-dev/skyshare) - Bluesky API Client with OGP generator.
- [Open Market](https://openmkt.app) - Browse local listings on Open Market. Find great deals on items for sale in your area without fees or middlemen.
- [Sky Follower Bridge](https://sky-follower-bridge.dev) - Instantly find and follow the same users from your Twitter follows on Bluesky.
- [Skyblur](https://skyblur.uk) - Post spoiler-protected Bluesky content with bracket-based blur markup.
- [Skywalker](https://play.google.com/store/apps/details?id=com.gmail.mfnboer.skywalker) - 3rd party Android client for Bluesky.
- [tenna.party](https://tenna.party) - A fork of Witchsky with the good stuff.
- [Tracker - Manager for Bluesky](https://blueskytracker.app) - Track & Manage in real time your network. The must have companion app for Bluesky.

## Community

Forums, discussion boards, and social accounts where developers and enthusiasts gather to shape the future of the protocol.

- [@atproto.com (Bluesky)](https://bsky.app/profile/atproto.com) - The official protocol account for announcements.
- [Bluesky Developer GitHub Discussions](https://github.com/bluesky-social/atproto/discussions) - Core protocol decisions and Q\&A.
- [Fediverse vs Atproto Bridging](https://fed.brid.gy) - Community forums discussing ActivityPub interoperability.

## Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Most projects are found automatically on GitHub, npm, crates.io and atstore, and everything else is curated by hand.

Read the [contribution guidelines](CONTRIBUTING.md) to add your project.
