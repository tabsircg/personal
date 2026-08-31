import {
  NextResponse,
  type NextFetchEvent,
  type NextRequest,
} from "next/server";
import { ignoreStaticPaths, trackCrawler } from "@tabsircg/analytics/middleware";
import { ANALYTICS_WEBSITE_ID, SITE_DOMAIN } from "@/lib/identity";

const INGEST_TOKEN = process.env.INGEST_TOKEN;
const INGEST_URL = process.env.NEXT_PUBLIC_ANALYTICS_INGEST_URL;

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  trackCrawler(request, event, {
    websiteId: ANALYTICS_WEBSITE_ID,
    domain: SITE_DOMAIN,
    shouldTrack: ignoreStaticPaths,
    ...(INGEST_TOKEN ? { ingestToken: INGEST_TOKEN } : {}),
    ...(INGEST_URL ? { apiUrl: INGEST_URL } : {}),
  });

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
