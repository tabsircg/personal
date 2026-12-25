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

interface VisitorRequest extends Request {
  cf?: { clientAcceptEncoding?: string };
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

const BYTE_RANGE = /^bytes=(\d+)-(\d*)$/;

const partOf = async (file: Response, from: string, to: string) => {
  const bytes = await file.arrayBuffer();
  const size = bytes.byteLength;
  const start = Number(from);
  const end = to ? Math.min(Number(to), size - 1) : size - 1;
  const headers = new Headers(file.headers);
  headers.delete("Content-Length");
  if (start > end) {
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
};

const COMPRESSED_TYPE = /^text\/(html|css|javascript)/;

const acceptsBrotli = ({ cf, headers }: VisitorRequest) =>
  /\bbr\b/.test(
    cf?.clientAcceptEncoding ?? headers.get("Accept-Encoding") ?? "",
  );

const compressedCopyOf = async (file: Response, address: string, env: Env) => {
  const url = new URL(address);
  if (file.headers.get("Content-Type")?.startsWith("text/html")) {
    url.pathname =
      url.pathname === "/" ? "/index.html" : `${url.pathname}.html`;
  }
  url.pathname += ".br";
  const copy = await env.ASSETS.fetch(url);
  if (!copy.ok) return file;

  const headers = new Headers(file.headers);
  headers.delete("Content-Length");
  headers.set("Content-Encoding", "br");
  headers.set("Vary", "Accept-Encoding");
  const init: ResponseInit & { encodeBody: "manual" } = {
    headers,
    encodeBody: "manual",
  };
  return new Response(copy.body, init);
};

const serveFile = async (request: VisitorRequest, env: Env) => {
  const file = await env.ASSETS.fetch(request);
  if (file.status === 404) {
    const missing = new Response(file.body, file);
    missing.headers.set("Cache-Control", "no-store");
    return missing;
  }

  const range = BYTE_RANGE.exec(request.headers.get("Range") ?? "");
  const isPart =
    range && file.status === 200 && !request.headers.has("If-Range");
  if (isPart) return partOf(file, range[1], range[2]);

  const isCompressed =
    file.status === 200 &&
    COMPRESSED_TYPE.test(file.headers.get("Content-Type") ?? "") &&
    acceptsBrotli(request);
  return isCompressed ? compressedCopyOf(file, request.url, env) : file;
};

export default {
  fetch(request: VisitorRequest, env: Env, context: Context) {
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
    return serveFile(request, env);
  },
};
