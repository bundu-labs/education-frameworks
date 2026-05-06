#!/usr/bin/env node
/**
 * Convert framework Markdown files to print-ready PDFs.
 *
 * Reads every *.md (except README.md) from
 * apps/bundu/public/education/frameworks/ and writes a *.pdf next to it.
 * Run after editing a framework so the live site can serve both formats.
 *
 *   npm --workspace=@bundu/www run frameworks:pdf
 *
 * Heavy deps (puppeteer) live in devDependencies so prod builds stay
 * lean — the generated PDFs commit alongside the .md sources.
 */

import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { marked } from "marked";
import puppeteer from "puppeteer";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const FRAMEWORK_DIR = path.resolve(
  HERE,
  "..",
  "public",
  "education",
  "frameworks",
);

const PRINT_CSS = `
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body {
    font-family: "Noto Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    color: #1c1917;
    line-height: 1.55;
    font-size: 11pt;
    margin: 0;
    padding: 0;
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: "Noto Serif", Georgia, serif;
    color: #0c0a09;
    line-height: 1.25;
    page-break-after: avoid;
  }
  h1 { font-size: 28pt; margin-top: 0; border-bottom: 2px solid #44403c; padding-bottom: 0.3em; }
  h2 { font-size: 18pt; margin-top: 1.6em; border-bottom: 1px solid #d6d3d1; padding-bottom: 0.2em; }
  h3 { font-size: 14pt; margin-top: 1.4em; }
  h4 { font-size: 12pt; margin-top: 1.2em; }
  p, ul, ol, table { margin: 0.6em 0; }
  ul, ol { padding-left: 1.4em; }
  li { margin: 0.2em 0; }
  a { color: #1d4ed8; text-decoration: underline; word-wrap: break-word; }
  code { font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 0.9em; background: #f5f5f4; padding: 0.1em 0.35em; border-radius: 3px; }
  pre { background: #1c1917; color: #f5f5f4; padding: 1em; border-radius: 6px; overflow-x: auto; page-break-inside: avoid; }
  pre code { background: transparent; padding: 0; color: inherit; }
  blockquote { border-left: 3px solid #57534e; margin: 0.8em 0; padding: 0.2em 0 0.2em 1em; color: #44403c; font-style: italic; }
  table { border-collapse: collapse; width: 100%; font-size: 10pt; page-break-inside: avoid; }
  th, td { border: 1px solid #d6d3d1; padding: 0.5em 0.7em; text-align: left; vertical-align: top; }
  th { background: #f5f5f4; font-weight: 600; }
  hr { border: 0; border-top: 1px solid #d6d3d1; margin: 1.5em 0; }
  img { max-width: 100%; height: auto; }
  .footer-meta { color: #78716c; font-size: 9pt; margin-bottom: 1.5em; }
  @page { margin: 18mm 16mm; }
`;

function htmlShell({ title, body }) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${title}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Noto+Serif:wght@400;600;700&family=Noto+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap"
      rel="stylesheet"
    />
    <style>${PRINT_CSS}</style>
  </head>
  <body>
    <p class="footer-meta">Bundu Foundation · Education · ${title}</p>
    ${body}
  </body>
</html>`;
}

function deriveTitle(markdown, fallback) {
  const m = markdown.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : fallback;
}

async function generate() {
  const entries = await readdir(FRAMEWORK_DIR);
  const targets = entries.filter(
    (name) => name.endsWith(".md") && name.toLowerCase() !== "readme.md",
  );

  if (!targets.length) {
    console.log("No framework .md files found in", FRAMEWORK_DIR);
    return;
  }

  const browser = await puppeteer.launch({
    headless: "new",
    // Allow running in restricted environments (CI containers, devcontainers
    // running as root). Safe here because we only render local trusted HTML.
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  try {
    for (const filename of targets) {
      const mdPath = path.join(FRAMEWORK_DIR, filename);
      const pdfPath = path.join(
        FRAMEWORK_DIR,
        filename.replace(/\.md$/, ".pdf"),
      );
      const markdown = await readFile(mdPath, "utf8");
      const title = deriveTitle(markdown, filename.replace(/\.md$/, ""));
      const body = marked.parse(markdown);
      const html = htmlShell({ title, body });

      const page = await browser.newPage();
      await page.setContent(html, { waitUntil: "networkidle0" });
      const pdf = await page.pdf({
        format: "A4",
        printBackground: true,
        preferCSSPageSize: true,
        margin: { top: "18mm", right: "16mm", bottom: "18mm", left: "16mm" },
        displayHeaderFooter: true,
        headerTemplate: "<div></div>",
        footerTemplate:
          '<div style="font-size:8pt;color:#78716c;width:100%;text-align:center;padding:4mm 0;">' +
          'bundu.org/education · Page <span class="pageNumber"></span> of <span class="totalPages"></span>' +
          "</div>",
      });
      await page.close();
      await writeFile(pdfPath, pdf);
      console.log(
        `  ${filename}  →  ${path.basename(pdfPath)}  (${(pdf.length / 1024).toFixed(0)} KB)`,
      );
    }
  } finally {
    await browser.close();
  }
}

generate().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
