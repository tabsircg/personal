import {
  ignoreStaticPaths,
  trackCrawler,
} from "@tabsircg/analytics/middleware";
import { ANALYTICS_WEBSITE_ID, SITE_DOMAIN } from "@/lib/identity";

interface Fetcher {
  fetch(request: Request | URL): Promise<Response>;
}

interface Env {
  ASSETS: Fetcher;
  HEARTS: { getByName(name: string): Fetcher };
  INGEST_TOKEN?: string;
  ANALYTICS_INGEST_URL?: string;
}

interface Context {
  waitUntil(promise: Promise<unknown>): void;
}

export { Hearts } from "./hearts";

const HEARTS_PATH = /^\/api\/hearts\/([\w-]+)$/;

const countHearts = async (request: Request, env: Env, slug: string) => {
  const post = await env.ASSETS.fetch(new URL(`/blog/${slug}`, request.url));
  return post.ok ? env.HEARTS.getByName(slug).fetch(request) : post;
};

export default {
  fetch(request: Request, env: Env, context: Context) {
    const url = new URL(request.url);
    if (url.hostname === `www.${SITE_DOMAIN}`) {
      url.hostname = SITE_DOMAIN;
      return Response.redirect(url.href, 301);
    }

    const slug = HEARTS_PATH.exec(url.pathname)?.[1];
    if (slug) return countHearts(request, env, slug);

    trackCrawler(request, context, {
      websiteId: ANALYTICS_WEBSITE_ID,
      domain: SITE_DOMAIN,
      shouldTrack: ignoreStaticPaths,
      ...(env.INGEST_TOKEN ? { ingestToken: env.INGEST_TOKEN } : {}),
      ...(env.ANALYTICS_INGEST_URL ? { apiUrl: env.ANALYTICS_INGEST_URL } : {}),
    });
    return env.ASSETS.fetch(request);
  },
};
