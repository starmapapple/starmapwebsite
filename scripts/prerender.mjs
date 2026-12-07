import { mkdir, readFile, writeFile } from "node:fs/promises";
import { getLanguageUrl, languages, messages } from "../src/locales.js";
import { renderPage } from "../dist/ssr/prerender.js";

const output = new URL("../dist/client/", import.meta.url);
const template = await readFile(new URL("index.html", output), "utf8");

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function metadata(language) {
  const { title, description } = messages[language.code];
  const url = getLanguageUrl(language.path);
  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...languages.map(({ code, path }) =>
      `<link rel="alternate" hreflang="${code}" href="${getLanguageUrl(path)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${getLanguageUrl("/")}" />`,
  ].join("\n    ");
}

for (const language of languages) {
  const directory = new URL(language.path.slice(1), output);
  const html = template
    .replace('<html lang="en">', `<html lang="${language.code}">`)
    .replace("<title>StarMap</title>", () => metadata(language))
    .replace('<div id="root"></div>', () =>
      `<div id="root" data-language="${language.code}">${renderPage(language)}</div>`,
    );

  await mkdir(directory, { recursive: true });
  await writeFile(new URL("index.html", directory), html);
}
