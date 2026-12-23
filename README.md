# Flagship component index

576 real UI components from 12 libraries, with 2,387 demos, all running inside one searchable page. Compare two side by side, collect picks into a project, and copy a build brief for Claude Code.

**Live:** https://playgroundpage.github.io/flagship-components/

## How it works

- `index.html`, `app.js`: search, viewer, compare, project and brief. No build step.
- `data.js`: every component, its install command and its demo names (generated)
- `families.js`: patterns, search synonyms and quality bars
- `live/<library>/`: each library's own open-source code and demos, bundled separately so their styles never mix. Open one with `live/salt/index.html#button/0/dark`.
- `live/thumbs/`: screenshots of the running demos, light and dark
- `tools/`: scripts that generate the bundles. They clone nothing and use fixed paths, so treat them as a record of the build and adapt the paths before rerunning.

Projects are saved in your browser only.

## Not included

AG Grid Enterprise features, Highcharts (used by Salt's chart), Untitled UI PRO, Tailwind Plus and AlignUI. Their licences don't allow showing them publicly here.

## Licences

Each library keeps its own licence: see `THIRD-PARTY-LICENSES.txt`. Some demos were lightly adapted: import paths, sample images and brand logos. Snapshot from 23 December 2026.
