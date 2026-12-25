import { codeToHtml } from "shiki";

const INKS: Record<string, string> = {
  "008000": "--page-muted",
  A31515: "--pen-red",
  "098658": "--pen-red",
  EE0000: "--pen-red",
  "811F3F": "--pen-red",
  "0000FF": "--pen-blue",
  AF00DB: "--pen-blue",
  "795E26": "--pen-blue",
  "800000": "--pen-blue",
  "267F99": "--pen-green",
  "0451A5": "--pen-green",
  E50000: "--pen-green",
};

export const highlight = async (code: string, language: string) => {
  const html = await codeToHtml(code, {
    lang: language || "text",
    theme: "light-plus",
    structure: "inline",
  });
  return html
    .replace(
      /color:#(\w{6})/g,
      (_, colour: string) => `color:var(${INKS[colour] ?? "--page-ink"})`,
    )
    .replace(/<br>/g, "\n");
};
