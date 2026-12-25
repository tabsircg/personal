import type { Child } from "hono/jsx";
import {
  ANALYTICS_SCRIPT_URL,
  ANALYTICS_WEBSITE_ID,
  BRAND_NAME,
  PERSON_NAME,
  SITE_DOMAIN,
  SITE_URL,
} from "@/lib/identity";

export type SiteBundle = "notebook" | "services" | "phase" | "legal";

export type SiteAssets = Record<
  SiteBundle,
  { styles: string; script?: string; fonts: string[] }
>;

export interface Page {
  path: string;
  bundle: SiteBundle;
  title: string;
  description: string;
  shareTitle?: string;
  keywords?: string[];
  image?: string;
  article?: { published: string; tags?: string[] };
  isHidden?: boolean;
  body: Child;
}

const urlOf = (path: string) =>
  path === "/" ? SITE_URL : new URL(path, SITE_URL).href;

function Analytics() {
  const ingestUrl = process.env.ANALYTICS_INGEST_URL;
  return (
    <script
      async
      src={ANALYTICS_SCRIPT_URL}
      data-website-id={ANALYTICS_WEBSITE_ID}
      data-domain={SITE_DOMAIN}
      data-api-url={ingestUrl}
      data-allow-localhost={ingestUrl ? "true" : undefined}
    />
  );
}

function Head({ page, assets }: { page: Page; assets: SiteAssets }) {
  const { title, description, article, shareTitle = title } = page;
  const { styles, script, fonts } = assets[page.bundle];
  const url = urlOf(page.path);
  const image = urlOf(page.image ?? "/og.jpg");

  return (
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title}</title>
      <meta name="description" content={description} />
      {page.keywords ? (
        <meta name="keywords" content={page.keywords.join(",")} />
      ) : null}
      <meta name="author" content={PERSON_NAME} />
      <meta name="creator" content={PERSON_NAME} />
      <meta name="publisher" content={BRAND_NAME} />
      <meta
        name="robots"
        content={page.isHidden ? "noindex" : "index, follow"}
      />
      {page.isHidden ? null : <link rel="canonical" href={url} />}
      <meta property="og:title" content={shareTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={BRAND_NAME} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={shareTitle} />
      <meta property="og:type" content={article ? "article" : "website"} />
      {article ? (
        <>
          <meta property="article:published_time" content={article.published} />
          <meta property="article:author" content={PERSON_NAME} />
          {article.tags?.map((tag) => (
            <meta property="article:tag" content={tag} />
          ))}
        </>
      ) : null}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={shareTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <link rel="icon" href="https://media.tabsircg.com/logo.png" />
      {fonts.map((font) => (
        <link
          rel="preload"
          href={font}
          as="font"
          type="font/woff2"
          crossorigin="anonymous"
        />
      ))}
      <link rel="stylesheet" href={styles} />
      {script ? <script type="module" src={script} /> : null}
      <Analytics />
    </head>
  );
}

export function JsonLd({ graph }: { graph: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export const renderPage = async (page: Page, assets: SiteAssets) => {
  const html = await (
    <html lang="en">
      <Head page={page} assets={assets} />
      <body>
        <main>{page.body}</main>
      </body>
    </html>
  ).toString();
  return `<!doctype html>${html}`;
};

export const fileOf = (path: string) =>
  path === "/" ? "/index.html" : `${path}.html`;
