# Sheshuraaj D — portfolio

Plain HTML, CSS and JavaScript. No build step, no framework, no npm.

## How to open it

Double-click `index.html`. It opens in your browser from the folder, with no server and no install. The two fonts (Instrument Serif and Manrope) come from Google Fonts, so the internet must be on for them to appear.

To run with a local server: `npm run dev` serves the folder at http://localhost:3000.

Double-clicking `index.html` also works — it opens in your browser from the folder.

## Files

| File | What it is for |
| --- | --- |
| `index.html` | The page: all the text, the sections and the icons. |
| `styles.css` | All the look: colours, type, spacing, layout, the phone menu panel, the reveal animation and the light/dark ("Ink") colour sets. |
| `nojs.css` | A small fallback that only loads when JavaScript is off. It keeps the text and the section links visible. |
| `theme.js` | The "Ink" button in the header. Switches between the paper and ink colour sets. |
| `menu.js` | The phone menu button and its drop-down panel. Opens, closes on a link, on Escape and on a tap outside. |
| `reveal.js` | The thin reading-progress line at the top, the header that hides when you scroll down, and the fade-in of blocks as they come into view. |
| `projects.js` | The project accordions. One opens at a time. |
| `year.js` | Puts the current year in the footer. |
| `data.json` | All the text of the page: name, hero words, nav links, projects, study areas, what comes next, the six contact links and the footer lines. |
| `content.js` | Reads `data.json` and puts its text into the page. |
| `package.json` | Project metadata and npm scripts. |
| `server.js` | Tiny Node server that serves the folder at http://localhost:3000. |

Each script is loaded at the end of the page with `defer`, so the page draws first and the script runs after the page is ready. The order in `index.html` is theme, menu, reveal, projects, year, content.

`backup-before-reset/` holds the earlier build. It is not used by the site.

## Changing the text

The page text lives in `data.json`. Edit it in any text editor and save the file. Keep the quotes, the commas and the brackets, because a broken file cannot be read.

- `site` is the name, the browser tab title and the description.
- `hero` is the top block: the status line, the big headline, the intro and the four small facts on the right.
- `projects` is the three project rows and the words inside each one, in the same order as `index.html`.
- `learning.groups` is the four study areas and their rows. `level` must be `Learning`, `Foundation` or `Exploring`.
- `direction.items` is the four "learning next" rows.
- `contact.links` is the six icons: label, link, icon name and whether it opens a new tab.
- `footer` is the small line and the back-to-top link.

A line may hold simple tags such as `<em>` or `<strong>` or `<br>`, as the headline does. If you add or remove a whole block, also copy or remove its markup in `index.html`, because the page keeps that markup for the case when `data.json` cannot load.

When you open `index.html` by double-clicking it, the browser may block `data.json`. The page then shows the text it already has inside `index.html` and writes one quiet line in the console. A local server shows the text from `data.json`.

## Files this page uses

- Google Fonts CSS and font files (the only requests that leave the folder).
- Nothing else: no images, no icons from the internet. The six contact icons are drawn inside `index.html`.