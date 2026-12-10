# Reading System for Flowershow

The Reading System (Magazine) as a Flowershow site style, taken from rufuspollock.com, where it went live on 2026-12-11. Unlike `../reading.css`, it needs no wrapper: `custom.css` restyles Flowershow's own markup (`.rendered-mdx`, `.page-header`, navbar, footer, backlinks, contents, tag pages, changelog).

- `custom.css`: copy to the site root. Fonts load from Google Fonts at the top. Dark values are set under `:root[data-theme="dark"]`, used only if the site turns on Flowershow's mode switch.
- `reading.js`: essay mode, a Flowershow page script. Add `scripts: /js/reading.js` to a page's frontmatter (Premium). Sidenotes, drop caps after each `h2`, progress line; cleans up on `flowershow:page-leave`.
- `reading-chapters.js`: option script, listed before `reading.js`, for "Chapter N" labels. Flowershow drops query strings from script paths, so options are separate files.

Learned on the way: Flowershow's contents panel is the grid column `.layout-inner-right`; in essay mode it moves to the left as a rail at 1280px and up, and hides below that so notes get the right margin. Tag pages (`.tags-page`) and the changelog (`.changelog`) have their own markup and are styled separately.
