---
name: kwr
description: Ahrefs Free SEO Tools Suite CLI. Use to extract keyword difficulty (0-100), Google SERP top 10 rankings, website Domain Rating (DR), backlink profiles, domain rank positions, keyword ideas, and AI brand citations.
---

# `kwr` — Ahrefs Free SEO Suite CLI Guide

`kwr` is a high-performance CLI driving Ahrefs' free tools via headless/headful browser automation and direct API response interception. Results output compact decision tables to `stdout` and complete JSONs to `temp/`.

## Commands Reference

### 1. Keyword Ideas (`generator`)
Pulls ~100 raw keyword suggestions with volume tiers (`>10K`, `>1K`) and difficulty.
```bash
kwr generator "workflow automation" [--country us] [--limit 10]
```

### 2. Keyword Difficulty (`kd`)
Returns exact 0–100 numerical KD score and estimated referring domains needed to rank in Top 10.
```bash
kwr kd "hire next.js developer" [--country us]
```

### 3. Top Search Results (`serp`)
Extracts Top 10 Google results with Domain Rating (DR), URL Rating (UR), Backlinks, Referring Domains, and estimated Search Traffic per URL.
```bash
kwr serp "mvp development service" [--country us] [--limit 10]
```

### 4. Website Authority (`dr`)
Returns Domain Rating (`0–100`), total linking websites, and total backlinks for a domain.
```bash
kwr dr tabsircg.com
```

### 5. Backlinks Profile (`backlinks`)
Returns DR, total backlinks, dofollow %, referring domains, and the Top 20 referring pages and anchor texts.
```bash
kwr backlinks ahrefs.com [--limit 20]
```

### 6. Keyword Rank Checker (`rank`)
Checks target domain's rank position (`#1`–`#100`), specific ranking URL, and search volume for a keyword.
```bash
kwr rank ahrefs.com "seo" [--country us]
```

### 7. Website Traffic Checker (`traffic`)
Extracts estimated monthly organic search traffic, traffic value (USD), 6-month historical traffic trend, top traffic countries, top organic keywords, and top performing pages.
```bash
kwr traffic ahrefs.com [--limit 10]
```

### 8. AI Brand Visibility (`ai`)
Extracts total AI citations, citation breakdown across 8 LLM models (ChatGPT, Gemini, Perplexity, Copilot, Grok), top topics, and top citing domains.
```bash
kwr ai stripe [--limit 10]
# Sub-variants: kwr ai-mode <brand>, kwr ai-overviews <brand>
```

### 9. Batch Runner (`batch`)
Executes an arbitrary JSON list of operations in a single browser session.
```bash
kwr batch plan.json
```
*`plan.json` schema:* `[{"tool": "traffic", "target": "ahrefs.com"}]`

---

## Global Options & Flags

| Flag | Type | Description | Default |
| :--- | :--- | :--- | :--- |
| `--country <code>` | string | 2-letter country code (`us`, `uk`, `de`, `ca`, `au`, `in`, `jp`, etc.) | `us` |
| `--limit <N>` | number | Maximum number of rows returned in tables / JSON | `10` |
| `--out <path>` | string | Destination path for complete raw JSON payload | `temp/<cmd>-<target>.json` |
| `--md <path>` | string | Destination path for full Markdown export report | `temp/<cmd>-<target>.md` |
| `--plan` | flag | Dry-run mode: prints execution stages and estimated time without launching browser | `false` |
| `--no-cache` / `--force` | flag | Bypass local disk cache and force live query | `false` |
| `--headless` | flag | Run browser headless in background | `true` |
| `--headful` | flag | Force visible browser window (also `CLOAKB_HEADLESS=0`) | `false` |
| `--port <N>` | number | Custom CDP port for browser isolation | `9337` |

---

## Agent Usage & Best Practices

1. **Stdout is compact ($\le 60$ lines)**: The CLI prints concise summary tables to `stdout` designed for instant agent decisions without bloating the conversation context.
2. **Full Data in JSON**: If deep inspection of URLs or backlinks is needed, read the generated JSON file from `temp/` or specify `--out`.
3. **Caching**: Results cache to `temp/.cache/` for **1 hour**. Re-running identical queries responds in `0.02s` without opening a browser. Use `--no-cache` when fresh data is strictly required.
4. **Use `--plan` First**: When planning complex research runs, run with `--plan` to verify cache hits and runtime estimates.
