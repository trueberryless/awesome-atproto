# Awesome AT Protocol [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> Resources, libraries, tools and applications for the Authenticated Transfer Protocol (AT Protocol / atproto), updated automatically every week.

**For Newcomers:** What is atproto? It's the federated, open-source protocol that powers [Bluesky](https://bsky.app). Unlike traditional centralized platforms, atproto separates your identity, your data, and the application interface. Unlike Web3, it doesn't use blockchains. Unlike ActivityPub (Mastodon), it relies on a global firehose, account portability, and highly composable schemas called "Lexicons." It is designed for massive scale, algorithmic choice, and genuine user ownership.

## Contents

- [Learn & Specifications](#learn--specifications) (7)
- [Blogs & Articles](#blogs--articles) (3)
- [Starter Kits & Templates](#starter-kits--templates) (8)
- [Lexicons & Codegen](#lexicons--codegen) (8)
- [Trust & Safety](#trust--safety) (9)
- [Infrastructure & Self-Hosting](#infrastructure--self-hosting) (10)
- [Firehose & Indexing](#firehose--indexing) (10)
- [Bots & Feed Generators](#bots--feed-generators) (9)
- [Identity & Auth](#identity--auth) (4)
- [Developer Tools & CLIs](#developer-tools--clis) (10)
- [SDKs & Libraries](#sdks--libraries) (50)
  - [TypeScript / JavaScript](#typescript--javascript) (14)
  - [Rust](#rust) (11)
  - [Python](#python) (11)
  - [Go](#go) (7)
  - [Ruby](#ruby) (7)
- [Apps & Clients](#apps--clients) (77)
  - [Games](#games) (10)
  - [Photo](#photo) (4)
  - [Audio & Video](#audio--video) (3)
  - [Publishing](#publishing) (10)
  - [Personal Page](#personal-page) (4)
  - [Developer](#developer) (11)
  - [News](#news) (3)
  - [Books & Reviews](#books--reviews) (4)
  - [Creative](#creative) (1)
  - [Community](#community) (3)
  - [Productivity](#productivity) (5)
  - [Social](#social) (7)
  - [Other](#other) (12)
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
- [indicaindependent/dispatch-line](https://github.com/indicaindependent/dispatch-line) - Autonomous prose-first one-post-a-day architecture for Bluesky — a daily self-contained conversation-starter that coins a named concept, built on measured…
- [pirmax/bluesky-oauth-nextjs](https://github.com/pirmax/bluesky-oauth-nextjs) - Full-stack boilerplate for Bluesky (AT Protocol) OAuth sign-in with Next.js, Prisma, PostgreSQL and iron-session. Clone, configure, sign in.
- [rdmurphy/atproto-starter-kit-deno](https://github.com/rdmurphy/atproto-starter-kit-deno) - A basic setup for interacting with Bluesky via ATProtocol written in TypeScript and Deno.
- [Spirallex/rust-pds-cloudflare](https://github.com/Spirallex/rust-pds-cloudflare) - GitHub template: deploy a Rust AT Protocol PDS (stelyph-core) to Cloudflare Workers.

## Lexicons & Codegen

Lexicons are the schema language of the AT Protocol (similar to OpenAPI for a federated graph). These tools help you compile, validate, and build with them.

- [danielroe/airspace](https://github.com/danielroe/airspace) - The database you already have.
- [david-engelmann/atproto](https://github.com/david-engelmann/atproto) - Typed OCaml client for the AT Protocol, the open protocol behind Bluesky. opam install atproto.
- [lexicon-community/lexicon](https://github.com/lexicon-community/lexicon) - An ATProtocol community Lexicon.
- [marukun712/stellar](https://github.com/marukun712/stellar) - "Stellarは、Blueskyの投稿に対して簡易的な絵文字リアクションを付けるための、シンプルなLexicon・仕様群です。".
- [MasterJ93/ATProtoKit](https://github.com/MasterJ93/ATProtoKit) - A straightforward solution for using the AT Protocol and Bluesky, written in Swift.
- [rdmurphy/atproto-openapi-types](https://github.com/rdmurphy/atproto-openapi-types) - OpenAPI types for the AT Protocol generated according to the AT Protocol Specification by converting/translating the lexicon specs into OpenAPI types.
- [sprksocial/server](https://github.com/sprksocial/server) - Spark Social AppView Server.
- [tylersayshi/prototypey](https://github.com/tylersayshi/prototypey) - Atproto lexicon typescript toolkit.

## Trust & Safety

The AT Protocol relies heavily on composable moderation. Instead of a single central authority, users and communities can subscribe to labelers and moderation services that fit their preferences.

- [blacksky-algorithms/rsky](https://github.com/blacksky-algorithms/rsky) - An AT Protocol implementation prioritizing community safety and self-governance, written in Rust.
- [bluesky-social/ozone](https://github.com/bluesky-social/ozone) - Official collaborative moderation tool and labeling service for the AT Protocol.
- [breakzplatform/orkut](https://github.com/breakzplatform/orkut) - Bluesky labeler that hands out Orkut-style profile badges (trustworthy, cool, sexy) to whoever likes its post.
- [bsky-watch/labeler](https://github.com/bsky-watch/labeler) - Basic ATproto labeler and a toolkit to make your own.
- [eddieoz/atproto-scam-detector](https://github.com/eddieoz/atproto-scam-detector) - Crypto-Labeler is an advanced, AI-powered labeling and moderation tool dedicated to protecting the BlueSky community. By identifying and addressing crypto…
- [haileyok/phoebe](https://github.com/haileyok/phoebe) - A trust and safety agent that interacts with Osprey for investigation, real-time analysis, and prevention implementations.
- [julietshen/troposphere](https://github.com/julietshen/troposphere) - A self-hostable alternative to Ozone designed to work with Coop.
- [skywatch-bsky/skywatch-automod](https://github.com/skywatch-bsky/skywatch-automod) - Skywatch Automod is the public release of automoderation software used by skywatch.blue on the Bluesky Network.
- [zoedsoupe/proto_rune](https://github.com/zoedsoupe/proto_rune) - ATProtocol and Bluesky framework for Elixir, make bots, labelers, app views and more.

## Infrastructure & Self-Hosting

Resources and implementations for running your own Personal Data Server (PDS), Relays, and AppViews.

- [alnkesq/AppViewLite](https://github.com/alnkesq/AppViewLite) - A Bluesky appview focused on low resource consumption.
- [ascorbic/cirrus](https://github.com/ascorbic/cirrus) - A single-user ATProto PDS that runs on a Cloudflare Worker.
- [atproto-relay-node](https://pkg.go.dev/github.com/bluesky-social/indigo/cmd/relay) - Documentation on how to run a full network relay (BGS).
- [bluesky-social/pds](https://github.com/bluesky-social/pds) - Official PDS (Personal Data Server) container image, compose file, and documentation.
- [DavidBuchanan314/millipds](https://github.com/DavidBuchanan314/millipds) - A from-scratch atproto PDS implementation in Python.
- [DavidBuchanan314/picopds](https://github.com/DavidBuchanan314/picopds) - A minimum viable atproto PDS for protocol experimentation purposes.
- [dollspace-gay/Aurora-Prism](https://github.com/dollspace-gay/Aurora-Prism) - A third party Appview for ATproto.
- [flo-bit/blento](https://github.com/flo-bit/blento) - Your bento style website with data hosted on your bluesky PDS, svelte/tailwind.
- [haileyok/cocoon](https://github.com/haileyok/cocoon) - An ATProtocol PDS (Personal Data Server) written in Go with a SQLite block and blob store.
- [jazware/vlpds](https://github.com/jazware/vlpds) - Very Large PDS, a world-scale, incredibly efficient, incredibly resilient, atproto personal data server.

## Firehose & Indexing

Tools for tapping into the global stream of AT Protocol events and building custom data indexes.

- [bigmoves/quickslice](https://github.com/bigmoves/quickslice) - Auto-indexing service and GraphQL API for AT Protocol Records.
- [bluesky-social/jetstream](https://github.com/bluesky-social/jetstream) - The official, lightweight JSON firehose proxy. Essential for most app developers.
- [cometsh/comet](https://github.com/cometsh/comet) - Music streaming on ATProto!
- [cometsh/drinkup](https://github.com/cometsh/drinkup) - Elixir ATProtocol firehose & subscription listener.
- [hugeblank/grayhaze.live](https://github.com/hugeblank/grayhaze.live) - Live stream over ATProto.
- [IdreesInc/PokeSky](https://github.com/IdreesInc/PokeSky) - Catch Pokémon directly from the live Bluesky firehose!
- [ImLunaHey/lunafications](https://github.com/ImLunaHey/lunafications) - Bluesky bot that DMs you when you're blocked, added to lists, or when specific accounts post.
- [mackuba/skyfall](https://github.com/mackuba/skyfall) - A Ruby gem for streaming data from the Bluesky/ATProto firehose. Mirror of: https\://tangled.org/mackuba.eu/skyfall.
- [natepmay/hose-race](https://github.com/natepmay/hose-race) - Racing on the Bluesky firehose.
- [uabluerail/indexer](https://github.com/uabluerail/indexer) - ATproto PDS indexer.

## Bots & Feed Generators

Automated agents, custom algorithm builders, and services to curate content and enhance the user experience.

- [developerdavi/screenshot-this-bsky](https://github.com/developerdavi/screenshot-this-bsky) - A simple bot that generates a cool screenshot image for posts on Bluesky.
- [furrylist/bsky-furry-feed](https://github.com/furrylist/bsky-furry-feed) - A BlueSky custom feed generator for furry content !
- [lwojcik/github-action-feed-to-social-media](https://github.com/lwojcik/github-action-feed-to-social-media) - Post latest RSS feed item to social media (Mastodon, Twitter, Discord, Slack, Bluesky...)
- [mackuba/blue_factory](https://github.com/mackuba/blue_factory) - A simple Ruby server using Sinatra that serves Bluesky custom feeds. Mirror of: https\://tangled.org/mackuba.eu/blue_factory.
- [MarshalX/bluesky-feed-generator](https://github.com/MarshalX/bluesky-feed-generator) - 🦋 Bluesky custom feed algorithms server in Python 🐍.
- [mary-ext/bluesky-embed](https://github.com/mary-ext/bluesky-embed) - Custom element for embedding Bluesky posts and profile feeds.
- [skiniks/mta-alerts-bot](https://github.com/skiniks/mta-alerts-bot) - A Bluesky bot that monitors NYC's MTA subway service alerts and shares updates to @mtaalerts.bsky.social.
- [SkyFeed](https://skyfeed.app) - A powerful UI for visually building your own custom feeds without coding.
- [snarfed/granary](https://github.com/snarfed/granary) - 💬 The social web translator.

## Identity & Auth

Documentation and tools for managing Decentralized Identifiers (DIDs), handles, and OAuth integrations.

- [atproto OAuth Spec](https://atproto.com/specs/oauth) - How to implement 3rd-party logins without handling user passwords.
- [did:web Setup Guide](https://atproto.com/guides/identity) - How to use your own domain directly as your network identity.
- [Plc-Operations-Builder](https://github.com/did-method-plc/did-method-plc) - Cryptographic tooling for rotating PDS hosting keys in your PLC document.
- [plc.directory](https://web.plc.directory) - The official registry and resolution server for did:plc identities, used to map DIDs to their current handles, public keys, and PDS endpoints.

## Developer Tools & CLIs

Command-line interfaces, debuggers, and utilities to streamline your development workflow and interact with the network.

- [cosmik-network/semble](https://github.com/cosmik-network/semble) - A social knowledge tool for research trails, built on ATProto.
- [ewanc26/malachite](https://github.com/ewanc26/malachite) - Malachite is a tool to import your Last.fm and Spotify listening history to the AT Protocol network using the fm.teal.alpha.feed.play lexicon.
- [itaru2622/bluesky-selfhost-env](https://github.com/itaru2622/bluesky-selfhost-env) - Bluesky self-hosting tool for easy deploy in anywhere.
- [jazware/atproto.tools](https://github.com/jazware/atproto.tools) - A looking glass for the AT Proto Firehose.
- [mary-ext/boat](https://github.com/mary-ext/boat) - Handy online tools for AT Protocol.
- [mattn/bsky](https://github.com/mattn/bsky) - A cli application for bluesky social.
- [notjuliet/cleanfollow-bsky](https://github.com/notjuliet/cleanfollow-bsky) - Hidden accounts unfollow tool for Bluesky.
- [sprksocial/client](https://github.com/sprksocial/client) - Open Source TikTok alternative built on AT Protocol.
- [usounds/Skyblur](https://github.com/usounds/Skyblur) - Spoiler Protection tool for Bluesky build with AT Protocol.
- [verdverm/atmunge](https://github.com/verdverm/atmunge) - ATProtocol tool to backfill, mirror, explore, and analyze the network.

## SDKs & Libraries

Official and community-maintained client libraries for building applications across various programming languages.

### TypeScript / JavaScript

- [@atproto/api](https://github.com/bluesky-social/atproto/tree/main/packages/api) - Official TypeScript client for interacting with PDS and AppView instances.
- [atpota-to/aturi](https://github.com/atpota-to/aturi) - A free, open-source toolkit for navigating the Atmosphere. Switch clients, share universal links, discover lexicons, detect URIs, browse any PDS.
- [callmearta/kite](https://github.com/callmearta/kite) - A BlueSky web client.
- [cameronrye/atproto-mcp](https://github.com/cameronrye/atproto-mcp) - A MCP server that gives LLMs direct access to the AT Protocol ecosystem, enabling seamless interaction with Bluesky and other AT Protocol-based social networks.
- [harveyrandall/bsky-cli](https://github.com/harveyrandall/bsky-cli) - A command-line client for Bluesky.
- [lucid-softworks/akari](https://github.com/lucid-softworks/akari) - An atproto client for ios, android, and web — the next version of akari.blue.
- [nDimensional/atproto-oauth-client-cloudflare-workers](https://github.com/nDimensional/atproto-oauth-client-cloudflare-workers) - ATProto OAuth Client for Cloudflare Workers.
- [@atproto/oauth-client-browser](https://github.com/bluesky-social/atproto/tree/main/packages/oauth/oauth-client-browser) - Official library for implementing AT Protocol OAuth in the browser.
- [opencoredev/social-sdk](https://github.com/opencoredev/social-sdk) - Typed TypeScript SDK for direct and managed social platform integrations, with capability checks, explicit outcomes, and deterministic testing.
- [pirhoo/trotsky](https://github.com/pirhoo/trotsky) - 🔨 A type-safe Javascript library to build automation at the top of ATProto/Bluesky API.
- [seanvelasco/usky.app](https://github.com/seanvelasco/usky.app) - Web client for Bluesky using Solid.js.
- [socialdept/protobroker](https://github.com/socialdept/protobroker) - Run confidential AT Protocol OAuth clients on local domains without a tunnel.
- [sprksocial/atp](https://github.com/sprksocial/atp) - Suite of AT Protocol TypeScript libraries built on web standards.
- [trueberryless/awesome-atproto](https://github.com/trueberryless/awesome-atproto) - A curated, auto-updating list of awesome resources, apps, libraries, and developer tools for the AT Protocol (atproto).

### Rust

- [at-microcosm/microcosm-rs](https://github.com/at-microcosm/microcosm-rs) - Rust atproto crates and services for microcosm.
- [atrium-rs/atrium](https://github.com/atrium-rs/atrium) - Rust libraries for Bluesky's AT Protocol services.
- [FormerLab/pgsky](https://github.com/FormerLab/pgsky) - An AT Protocol / Bluesky client implemented as a PostgreSQL extension. The database is the application.
- [jcalabro/shrike](https://github.com/jcalabro/shrike) - AT Protocol Library for Rust.
- [jediwright/local-first-social-native](https://github.com/jediwright/local-first-social-native) - Native iOS/Android client for a local-first social network: Rust core on Automerge + Keyhive, UniFFI, SwiftUI/Compose, atproto identity.
- [mike10010100/skyauth](https://github.com/mike10010100/skyauth) - Pure safe Rust (#!\[forbid(unsafe_code)]) AT Protocol OAuth 2.1 client library with RFC 9449 DPoP, RFC 9126 PAR, RFC 7636 PKCE & formal mathematical…
- [nao1215/social-terminal-clients](https://github.com/nao1215/social-terminal-clients) - Bluesky, Misskey, Mastodon and Nostr clients for the terminal, with pictures and videos inline.
- [ngerakines/atproto-rs](https://github.com/ngerakines/atproto-rs) - A suite of libraries, tools, and daemons for atproto.
- [nickmorell/bifrost](https://github.com/nickmorell/bifrost) - A native desktop client for Bluesky and the AT Protocol, written in Rust with iced. Fast, private and free on Windows, macOS and Linux, with no telemetry and…
- [skydeval/farsight](https://github.com/skydeval/farsight) - A self-hosted index of public block records on the AT Protocol network, with an API.
- [Smalls1652/atprotolib-rs](https://github.com/Smalls1652/atprotolib-rs) - Rust library for ATProtocol types.

### Python

- [DavidBuchanan314/atmst](https://github.com/DavidBuchanan314/atmst) - A Python library for wrangling atproto-flavoured Merkle Search Trees.
- [l0ji/bluroma-py](https://github.com/l0ji/bluroma-py) - A Pleroma-like Bluesky client.
- [Lordporus/omnipost](https://github.com/Lordporus/omnipost) - Autonomous cross-platform publishing syndicate for AI agents (X, Bluesky, LinkedIn, Threads) with zero API costs, CDP browser automation, vector carousels, and…
- [MarshalX/atproto](https://github.com/MarshalX/atproto) - Comprehensive, community-led Python SDK (synchronous and asynchronous).
- [mnogu/chitose](https://github.com/mnogu/chitose) - Python client library for the AT Protocol (Bluesky).
- [ruggsea/bluesky-firehose-py](https://github.com/ruggsea/bluesky-firehose-py) - A Python library/CLI for collecting and archiving posts from the Bluesky social network using the Jetstream API.
- [sndcds/kulturbytes-social](https://github.com/sndcds/kulturbytes-social) - Open-source Python CLI for publishing generic JSON/API content to Facebook, Instagram, Mastodon and Bluesky.
- [tfederman/pysky](https://github.com/tfederman/pysky) - A Bluesky API library focused on quality of life application-level features.
- [TomCasavant/SocialSync](https://github.com/TomCasavant/SocialSync) - Uses mastodon API to attempt to follow your Bluesky follows (via bsky.brid.gy) and Threads follows.
- [truewire-dev/bluesky](https://github.com/truewire-dev/bluesky) - Typed, validated clients for Bluesky's public API and the Jetstream firehose, in Python, TypeScript and Rust. Generated by Truewire from recorded wire examples.
- [Zetaphor/pui](https://github.com/Zetaphor/pui) - A TUI client for picosky.

### Go

- [alyraffauf/tg](https://github.com/alyraffauf/tg) - A CLI client for Tangled, the AT Protocol git forge. Mirror.
- [anhgelus/goat-site](https://github.com/anhgelus/goat-site) - GoAT Site is a library that implements Standard.site in Go. (Mirror).
- [anhgelus/xrpc](https://github.com/anhgelus/xrpc) - Go library implementing a lightweight XRPC client for the AT Protocol. (Mirror).
- [aykhans/bsky-feedgen](https://github.com/aykhans/bsky-feedgen) - A Go-based feed generator for Bluesky, processing posts, generating a custom feed, and serving it via API.
- [bluesky-social/indigo](https://github.com/bluesky-social/indigo) - Official Go implementation of atproto (used for the core Relay/PDS).
- [charliewilco/Lexicodegen](https://github.com/charliewilco/Lexicodegen) - Generate Swift Codable models and XRPC client code from AT Protocol lexicons. 🦋.
- [davhofer/botsky](https://github.com/davhofer/botsky) - A Bluesky API client in Go with useful features for writing automated bots.

### Ruby

- [ATproto Ruby SDK](https://ruby.sdk.blue) - A set of Ruby gems for interacting with and building on the Bluesky APIs and the AT Protocol.
- [mackuba/didkit](https://github.com/mackuba/didkit) - A library for handling DID identifiers used in Bluesky AT Protocol. Mirror of: https\://tangled.org/mackuba.eu/didkit.
- [mackuba/minisky](https://github.com/mackuba/minisky) - A minimal Ruby client of Bluesky/ATProto API. Mirror of: https\://tangled.org/mackuba.eu/minisky.
- [mackuba/sdk.blue](https://github.com/mackuba/sdk.blue) - A curated list of libraries & SDKs for the Bluesky API and AT Protocol. Mirror of: https\://tangled.org/mackuba.eu/sdk.blue.
- [nhack/hemel](https://github.com/nhack/hemel) - Hemel: a terminal client for Bluesky, built around code snippets. Releases and issues; the source is not here.
- [ShreyanJain9/xrpc](https://github.com/ShreyanJain9/xrpc) - A small library for working with XRPC requests from Ruby, designed for use as part of Bskyrb.
- [snood1205/arroba](https://github.com/snood1205/arroba) - Unofficial client for ATProto.

## Apps & Clients

A diverse ecosystem of social clients, utilities, games, and platforms built on top of the AT Protocol.

### Games

- [AT Mot](https://atmot.herve.bzh) - Guess the 5-letter word in 6 tries!
- [at://2048](https://2048.blue) - 2048 on the AT Protocol. Your games, your data, your AT Protocol.
- [ATPcraft](https://atpcraft.at) - Project is a minecraft server with ATProto integration.
- [math.r](https://mathr.app) - Mathr is a brain building game to improve your math calculation skills. Practice arithmetic and level up!
- [Nagi](https://nagi.suibari.com) - A social media platform where you can freely share your thoughts without worrying about like counts or follower numbers.
- [Postgame](https://postgame.at) - Track the video games you play.
- [Puzzmo](https://puzzmo.com) - The new place for thoughtful puzzles.
- [rpg.actor](https://rpg.actor) - Build your character on rpg.actor and have fun playing in many worlds!
- [Skyrdle](https://skyrdle.com) - Daily word puzzle on AT Protocol.
- [TableCrew](https://tablecrew.app) - Track your board games and plays with your friends.

### Photo

- [Currents](https://currents.is/explore) - Save inspiration and curate personalized visual feeds.
- [Flashes](https://flashes.blue) - A Photo & Video App for Bluesky.
- [Grain](https://grain.social) - Photography focused photo sharing platform.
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
- [Sifa ID](https://sifa.id) - Professional identity on the AT Protocol.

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

- [Mu](https://mu.social) - Proper Cringe™.
- [Sill](https://sill.social) - Streamlines your Bluesky and Mastodon feeds to give you a clear picture of what's happening.
- [Skyreader](https://skyreader.app) - Read everything from everywhere. Make sense of it all.

### Books & Reviews

- [ATStore](https://atstore.fyi) - Find your next favorite app.
- [BookHive](https://bookhive.buzz) - The social platform for book lovers.
- [Cartes.app](https://cartes.app) - Open source map with AT place reviews.
- [Winesky](https://winesky.app) - Your personal AI sommelier and wine cellar manager.

### Creative

- [Lexidraw](https://lexidraw.app) - An Excalidraw fork where your drawings follow you.

### Community

- [ATlas](https://atls.city) - Bringing the ATmosphere together.
- [atmo.rsvp](https://atmo.rsvp) - Events for the open social web.
- [Blacksky](https://blacksky.community) - Decentralized social media built for community power, culture, and collective freedom.

### Productivity

- [Aturi](https://aturi.to) - Switch clients, share universal links, browse any PDS.
- [kipclip](https://kipclip.com) - Save and organize your bookmarks. Free, open, and your data stays yours.
- [PDS MOOver](https://pdsmoover.com) - ATProto tools for PDS migrations and backups.
- [Semble](https://semble.so) - Social knowledge network for your research trails.
- [Squire](https://squire.guide) - The task-sorting assistant for the modern adventuring knight.

### Social

- [Anisota](https://anisota.net) - A radical yet peaceful user interface for Bluesky, ATProto, and ATmosphere-based social media.
- [Ask Everything](https://askeverything.app) - Ask, answer, & explore questions about everything.
- [Colibri](https://colibri.social) - Call, chat, and hang out on a platform built for you!
- [Flushes](https://flushes.app) - The world's first decentralized social media app for sharing the most universal human experience.
- [Germ Network](https://germnetwork.com) - Share what you want to, when you need to, on Germ DM.
- [Witchsky](https://witchsky.app) - Bluesky app with some witchin' additions 💫.
- [You & Me](https://youandme.at) - Connect with people around you on the AT Protocol.

### Other

- [Aether OS](https://aetheros.computer) - A desktop environment for the AT Protocol. 42+ apps running in your browser, your data stays on your PDS.
- [Beacon Bits](https://beaconbits.app) - Put your posts on the map.
- [Boost Blue](https://onelink.to/boost-blue-atst) - Boost your Bluesky experience.
- [bskycheck](https://bskycheck.com) - Live Bluesky stats, trends and free account tools.
- [favs.blue](https://favs.blue) - See any Bluesky account's most popular posts.
- [Flux](https://fluxapp.blue) - A calm, beautiful Bluesky client app for iOS.
- [GainForest](https://gainforest.app) - Protecting and restoring Earth's forests with transparent conservation data.
- [Graze](https://graze.social) - Build custom social feeds. Grow your audience. Keep the revenue. No code required.
- [Kimbia](https://kimbia.app) - Your training journal. Yours, forever.
- [Open Market](https://openmkt.app) - Browse local listings on Open Market. Find great deals on items for sale in your area without fees or middlemen.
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
