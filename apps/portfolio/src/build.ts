import { createHash } from "node:crypto";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, parse, relative } from "node:path";
import { promisify } from "node:util";
import { brotliCompress, type BrotliOptions, constants } from "node:zlib";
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
const PUBLIC = join(ROOT, "public");
const SITE = join(ROOT, "dist/site");
const MEDIA_FILE = /\.(webp|png|jpg|mp4|vtt)$/;
const MEDIA_ATTRIBUTE = /(?<=\b(?:src|poster)=")\/[^"]+/g;
const COMPRESSIBLE_FILE = /\.(html|css|js)$/;
const STRONGEST = {
  params: { [constants.BROTLI_PARAM_QUALITY]: constants.BROTLI_MAX_QUALITY },
};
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
    loader: { ".woff2": "file", ".woff": "empty", ".mp3": "file" },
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

const publishHashedMedia = async () => {
  const files = await readdir(PUBLIC, { recursive: true });
  const published = files
    .filter((file) => MEDIA_FILE.test(file))
    .map(async (file) => {
      const content = await readFile(join(PUBLIC, file));
      const hash = createHash("sha256").update(content).digest("hex");
      const { name, ext } = parse(file);
      const url = `/assets/${name}-${hash.slice(0, 10)}${ext}`;
      await writeSiteFile(url, content);
      return [`/${file}`, url] as const;
    });
  return new Map<string, string>(await Promise.all(published));
};

const writeSiteFile = async (path: string, content: string | Buffer) => {
  const file = join(SITE, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
};

const compress = promisify<Buffer, BrotliOptions, Buffer>(brotliCompress);

const compressSite = async () => {
  const files = await readdir(SITE, { recursive: true });
  const compressed = files
    .filter((file) => COMPRESSIBLE_FILE.test(file))
    .map(async (file) => {
      const content = await readFile(join(SITE, file));
      await writeSiteFile(`${file}.br`, await compress(content, STRONGEST));
    });
  await Promise.all(compressed);
};

await rm(SITE, { recursive: true, force: true });
await cp(PUBLIC, SITE, { recursive: true });

const [assets, media, posts] = await Promise.all([
  bundleAssets().then(describeAssets),
  publishHashedMedia(),
  readPosts(),
]);
const pages = [...STATIC_PAGES, ...blogPages(posts)];

await Promise.all([
  writeSiteFile("/sitemap.xml", sitemapOf(posts)),
  ...pages.map(async (page) => {
    const html = await renderPage(page, assets);
    await writeSiteFile(
      fileOf(page.path),
      html.replace(MEDIA_ATTRIBUTE, (path) => media.get(path) ?? path),
    );
  }),
]);
await compressSite();

console.info(`${pages.length} pages in ${SITE}`);
