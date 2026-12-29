# Bundu Education frameworks

Open frameworks for schools and communities, published by the Bundu
Foundation and written for African and emerging-market contexts first.

| Framework                   | Source                                                  | On bundu.org                                         |
| --------------------------- | ------------------------------------------------------- | ---------------------------------------------------- |
| K-12 Digital Campus         | [Markdown](frameworks/k12-digital-campus-framework.md)  | <https://www.bundu.org/education/k12-digital-campus> |
| Digital Literacy for Africa | [Markdown](frameworks/digital-literacy-framework.md)    | <https://www.bundu.org/education/digital-literacy>   |
| K-12 Support Process        | [Markdown](frameworks/k12-support-process-framework.md) | <https://www.bundu.org/education/support-process>    |

The evidence behind the next versions is in the
[research base](research/ai-and-digital-literacy.md), with the evidence on
[AI, work and learning](research/ai-and-work.md) beside it.

## How a change reaches bundu.org

This repository is the only place to edit a framework.

1. Open a pull request that changes a file in `frameworks/`.
2. Merge it into `main`.
3. bundu.org shows the new text within about ten minutes. The publish
   workflow rebuilds the PDF downloads and bundu.org picks them up the same way.

Nothing needs to change in the website's repository. bundu.org reads these files
over the public GitHub address, so this works only while the repository is
public.

Keep the file names. A new framework also needs a page on bundu.org.

## Build the PDFs locally

```bash
npm install
npm run pdf
```

## Licence

Every framework is licensed under
[Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/).
You may use, copy, adapt and share it, commercially or not, if you give credit,
link to the licence and say what you changed.

Each framework carries this block. Put it in any new one:

```text
### Licence

© Bundu Foundation. Licensed under Creative Commons Attribution 4.0
International (CC BY 4.0): https://creativecommons.org/licenses/by/4.0/

How to cite. Bundu Foundation, <Framework name>, version <x.y>,
Bundu Education. Licensed under CC BY 4.0. <framework page URL>
```

The files were moved here from `bundu-labs/marketing` with their history
(bundu-labs/marketing#322).
