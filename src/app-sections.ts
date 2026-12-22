/** Subsections of apps with their atstore tags. An app with several tags goes to the first match. */
export const APP_SECTIONS = [
  {
    id: "games",
    tags: ["games", "gaming", "puzzles", "roleplaying", "video games"],
    title: "Games",
  },
  { id: "photo", tags: ["gifs", "photo"], title: "Photo" },
  {
    id: "audio-video",
    tags: ["audio", "livestreaming", "media", "music", "video"],
    title: "Audio & Video",
  },
  {
    id: "publishing",
    tags: ["articles", "blogging", "publishing", "writing"],
    title: "Publishing",
  },
  { id: "personal-page", tags: ["personal page"], title: "Personal Page" },
  {
    id: "developer",
    tags: [
      "data-explorer",
      "developer",
      "domains",
      "infrastructure",
      "pds hosting",
      "tools",
    ],
    title: "Developer",
  },
  { id: "news", tags: ["news", "politics", "rss"], title: "News" },
  {
    id: "books-reviews",
    tags: ["books", "reading", "reviews"],
    title: "Books & Reviews",
  },
  { id: "creative", tags: ["art", "comics", "creative"], title: "Creative" },
  {
    id: "community",
    tags: ["community", "events", "forums"],
    title: "Community",
  },
  {
    id: "productivity",
    tags: ["annotation", "bookmarks", "productivity", "work"],
    title: "Productivity",
  },
  {
    id: "social",
    tags: ["bluesky client", "clients", "messaging", "social"],
    title: "Social",
  },
];

export function getAppSection(tags: string[]): string | undefined {
  return APP_SECTIONS.find((section) =>
    section.tags.some((tag) => tags.includes(tag))
  )?.id;
}
