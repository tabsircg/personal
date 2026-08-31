export const PAGE_LAST_MODIFIED: Record<string, string> = {
  "/": "2026-08-29",
  "/services": "2026-08-29",
  "/services/saas-mvp-development": "2026-08-29",
  "/services/figma-to-react": "2026-08-29",
  "/services/ai-workflow-automation": "2026-08-29",
  "/services/code-audit-rescue": "2026-08-29",
  "/projects/postchart": "2026-08-29",
  "/privacy": "2026-08-29",
  "/terms": "2026-08-29",
  "/refund-policy": "2026-08-29",
};

export function lastModifiedFor(path: string): { lastModified: Date } | object {
  const stamp = PAGE_LAST_MODIFIED[path];
  return stamp ? { lastModified: new Date(stamp) } : {};
}
