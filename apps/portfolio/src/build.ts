import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { build, type Metafile } from "esbuild";
import {
  fileOf,
  renderPage,
  type SiteAssets,
  type SiteBundle,
} from "@/document";
import { readPosts } from "@/lib/posts";
import { STATIC_PAGES } from "@/pages";
import { blogPages } from "@/pages/blog-pages";
import { sitemapOf } from "@/pages/sitemap";

const ROOT = join(import.meta.dirname, "..");
const SITE = join(ROOT, "dist/site");
const BROWSERS = ["chrome111", "edge111", "firefox114", "safari16.4"];

const bundleAssets = async () => {
  const { metafile } = await build({
    absWorkingDir: ROOT,
    entryPoints: [
      "src/client/notebook.ts",
      ...["notebook", "services", "phase", "legal"].map(
        (name) => `src/styles/${name}.css`,
      ),
    ],
    entryNames: "[name]-[hash]",
    assetNames: "[name]-[hash]",
    outdir: join(SITE, "assets"),
    publicPath: "/assets",
    loader: { ".woff2": "file", ".woff": "empty" },
    bundle: true,
    minify: true,
    metafile: true,
    target: BROWSERS,
  });
  return metafile;
};

const describeAssets = ({ outputs }: Metafile): SiteAssets => {
  const published = Object.entries(outputs).map(([file, output]) => ({
    url: `/${relative("dist/site", file)}`,
    source: output.entryPoint ?? Object.keys(output.inputs)[0] ?? "",
  }));
  const urlOf = (source: string) => {
    const found = published.find((asset) => asset.source.endsWith(source));
    if (!found) throw new Error(`The bundle is missing ${source}`);
    return found.url;
  };
  const styled = (name: SiteBundle, fonts: string[]) => ({
    styles: urlOf(`src/styles/${name}.css`),
    fonts: fonts.map((font) => urlOf(`${font}-latin-wght-normal.woff2`)),
  });

  return {
    notebook: {
      ...styled("notebook", ["/nunito", "/nunito-sans"]),
      script: urlOf("src/client/notebook.ts"),
    },
    services: styled("services", []),
    phase: styled("phase", []),
    legal: styled("legal", []),
  };
};

const writeSiteFile = async (path: string, content: string) => {
  const file = join(SITE, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
};

await rm(SITE, { recursive: true, force: true });
await cp(join(ROOT, "public"), SITE, { recursive: true });

const [assets, posts] = await Promise.all([
  bundleAssets().then(describeAssets),
  readPosts(),
]);
const pages = [...STATIC_PAGES, ...blogPages(posts)];

await Promise.all([
  writeSiteFile("/sitemap.xml", sitemapOf(posts)),
  ...pages.map(async (page) =>
    writeSiteFile(fileOf(page.path), await renderPage(page, assets)),
  ),
]);

console.info(`${pages.length} pages in ${SITE}`);
