export const routes = {
  studio: "/studio",
  analytics: "/studio/analytics",
  analyticsWebsite: (websiteId: string) => `/studio/analytics/${websiteId}`,
  posts: "/studio/posts",
  postDrafts: "/studio/posts/drafts",
  postEditor: (blogId: string) => `/studio/posts/${blogId}/edit`,
  blogSettings: "/studio/blog-settings",
  portfolio: "/studio/portfolio",
  portfolioSection: (section: string) => `/studio/portfolio/${section}`,
} as const;

export const isPathInSection = (pathname: string, section: string) =>
  pathname === section || pathname.startsWith(`${section}/`);

export const matchDeepestSection = <T extends { section: string }>(
  pathname: string,
  entries: readonly T[],
): T | undefined =>
  entries
    .filter((entry) => isPathInSection(pathname, entry.section))
    .sort((a, b) => b.section.length - a.section.length)[0];
