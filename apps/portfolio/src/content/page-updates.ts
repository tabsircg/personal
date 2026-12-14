export const PAGE_LAST_MODIFIED: Record<string, string> = {
  "/": "2026-08-31",
  "/services": "2026-08-31",
  "/services/saas-mvp-development": "2026-08-31",
  "/services/figma-to-react": "2026-08-31",
  "/services/ai-workflow-automation": "2026-08-31",
  "/services/code-audit-rescue": "2026-08-31",
  "/projects/postchart": "2026-08-31",
  "/engineering/phase": "2026-12-14",
  "/privacy": "2026-08-31",
  "/terms": "2026-08-31",
  "/refund-policy": "2026-08-31",
};

export function lastModifiedFor(path: string): { lastModified: Date } | object {
  const stamp = PAGE_LAST_MODIFIED[path];
  return stamp ? { lastModified: new Date(stamp) } : {};
}
