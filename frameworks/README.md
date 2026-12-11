# Framework Downloads

This directory ships each Bundu Education framework as both **Markdown**
(editable source) and **PDF** (print-ready). Vercel serves the files
with `Content-Disposition: attachment` so any link with the matching
URL downloads instead of rendering inline.

## Available files

| Slug                          | Markdown | PDF |
| ----------------------------- | :------: | :-: |
| k12-digital-campus-framework  |    ✅    | ✅  |
| k12-support-process-framework |    ✅    | ✅  |
| digital-literacy-framework    |    ✅    | ✅  |

## Regenerating PDFs

PDFs are generated from the Markdown files by a Node script using
`marked` + headless Chromium (Puppeteer). Run it whenever you edit a
framework:

```bash
npm --workspace=@bundu/www run frameworks:pdf
```

The script:

- Reads every `*.md` in this directory (skips `README.md`).
- Renders it through `marked` and our brand stylesheet (Noto Serif
  display, Noto Sans body, JetBrains Mono code).
- Prints to A4 with page numbers in the footer.
- Writes a `*.pdf` next to the source.

Commit both the `.md` and the regenerated `.pdf` so the live site
serves them together.

## Adding a new framework

1. Drop `your-new-framework.md` into this directory.
2. Run `npm --workspace=@bundu/www run frameworks:pdf` to mint
   `your-new-framework.pdf`.
3. Add the download buttons on the matching `apps/bundu/src/pages/education/*.astro`
   page (see `k12-digital-campus.astro` for the pattern).
4. Add an entry to the table above.
5. Commit `.md`, `.pdf`, and the page changes together.

## Suggested structure for the source `.md`

- `# Framework name` (single H1; the script uses this as the PDF title)
- One-paragraph summary
- `## Sections` for each part of the framework
- Tables, lists, and fenced code blocks render fine in PDF.

## Licence

Every framework is licensed under the
[Creative Commons Attribution 4.0 International licence (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).
Anyone may use, copy, adapt and share it, commercially or not, as long as they
give credit, link to the licence and say what they changed.

Each framework carries the same licence block. Put it in any new one:

```
### Licence

© Bundu Foundation. Licensed under Creative Commons Attribution 4.0
International (CC BY 4.0): https://creativecommons.org/licenses/by/4.0/

How to cite. Bundu Foundation, <Framework name>, version <x.y>,
Bundu Education. Licensed under CC BY 4.0. <framework page URL>
```
