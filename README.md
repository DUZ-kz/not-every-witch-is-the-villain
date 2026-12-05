# Not Every Witch Is the Villain

A local, nine-page university project website. It uses plain HTML, CSS, vanilla JavaScript, and locally bundled Bootstrap 5.3.9. No installation, build tools, or external services are required.

## Open it

Double-click `index.html`, or use your browser’s File → Open command. No installation, build step, or server is required. Internet access is needed only when following external source links.

## Files

- `index.html`: introduction and project contents.
- `vasilisa.html`, `konotop.html`, `viy.html`: the three literary readings.
- `kazakhstan.html`: personal section based on the supplied childhood notes.
- `folklore.html`: expandable folklore comparisons.
- `popular-culture.html`: examples across tales, literature, and animation.
- `comparison.html`: the comparison table.
- `references.html`: reading references, research, and film records.
- `styles.css`: the small theme overrides on top of Bootstrap.
- `script.js`: Bootstrap menu setup, Escape handling, and expand/collapse shortcuts.
- `assets/`: locally bundled Bootstrap in `vendor/bootstrap/`, plus a place for permitted images. Four public-domain images are included in `assets/images/`, with source and credit details in `assets/images/CREDITS.md`.

## Edit the writing

Open the relevant HTML file in a plain-text or code editor. All writing is inside its `main` element. Edit paragraphs inside `<p>...</p>` and headings inside `<h2>...</h2>`. Refresh your browser after saving.

Source citations link to entries on `references.html`. Check the edition and page numbers when changing a reading or adding a quotation.

Keep files saved as UTF-8 so Cyrillic and Kazakh characters remain intact. Use `&amp;` for an ampersand and `&lt;` for a literal less-than sign in HTML text.

## Edit references

Each bibliography entry has an ID, such as `id="forrester"`. Links such as `references.html#forrester` point to that entry. Keep these IDs, or update every citation when changing one. Use exact editions and translations when adding page references.

The original course PDFs are not included in the website. Printed page numbers in reading citations were checked against the supplied PDFs; they differ from the page positions in the PDF viewer.

## Add an image

Put an image you have permission to use in `assets/`, then insert a figure in the relevant HTML page:

```html
<figure>
  <img src="assets/my-illustration.jpg"
       alt="A description of what the illustration shows."
       width="600" height="800">
  <figcaption>Artist, title, source, and permission or license.</figcaption>
</figure>
```

The filename is an example, not an included asset. Set width and height to the image’s real dimensions. The CSS scales it to fit. Add an illustration reference on the References page.

## Add entries or pages

- In `folklore.html`, duplicate a complete `details` element and edit its summary and definition list. Expand/collapse shortcuts automatically include added entries with the `folklore-entry` class.
- In `popular-culture.html`, duplicate a complete `li` with the `timeline-entry` class, then edit its title, period, text, and citation.
- In `comparison.html`, each character has a column. Edit its name in `thead` and the matching cell in each body row. To add a character, add a header cell, a `col` in `colgroup`, and a cell in each row. The left column contains the comparison topics.
- To add a page, copy an existing HTML file and update its document title, heading, content, and navigation. Add the link to every page. Keep `aria-current="page"` on only the current page’s navigation link.

Navigation and the native expandable entries still work without JavaScript. The table scrolls horizontally inside its own container on small screens.

## Styling

The design uses Bootstrap’s responsive navbar, small outline buttons, responsive table wrapper, and spacing utilities. The single-column content, serif text, and cream background stay simple. Change the variables and overrides in `styles.css`. There are no visible gradients or external fonts. Images are bundled locally. The menu’s collapse transition is disabled.

## Private notes and sharing

`PRIVATE-DEVELOPMENT-NOTES.md` is one level above this folder. Keep it outside the website and any shared ZIP. It is not loaded by the pages. Do not put private notes or course PDFs inside `assets/` or HTML comments.

To share the local files, ZIP only the `website` folder and exclude its `.git` directory.

## Browser checks

After edits, open every page, check the mobile Sections menu, expand and collapse folklore entries, follow citation links, and scroll the comparison table horizontally. Tab and Enter can be used for navigation; Escape closes the mobile menu.

For an optional HTTP preview, if Python 3 is already installed, run `python3 -m http.server 8765 --bind 127.0.0.1` from this folder and visit `http://127.0.0.1:8765`. Stop it with Control-C. The site also works by opening the HTML files directly.

## Local Bootstrap files

Bootstrap 5.3.9 is included in `assets/vendor/bootstrap/`. Each HTML file loads its CSS before `styles.css` and its JavaScript bundle before `script.js`. The compiled files came from the URLs in the official Bootstrap download documentation and were checked against its published integrity values. The MIT license and a source note are included in that folder.

No CDN request or npm installation is needed to use or share the website. Include the entire `assets` folder in your ZIP. Keep custom styling in `styles.css` and leave the vendor files unchanged.

Mobile navigation collapses below Bootstrap’s `md` breakpoint (768px). The collapse class is added by `script.js` only when Bootstrap has loaded, so links stay visible if JavaScript is unavailable.

## Included images

The homepage and the three literary pages now use four public-domain images obtained from Wikimedia Commons: two illustrations by Ivan Bilibin, a Viy illustration by Mikhail Mikeshin, and a portrait of Kvitka-Osnovyanenko by an unknown artist. Source links appear in the image captions; full provenance is in `assets/images/CREDITS.md`.

Each image is a local file, so images work offline and travel with the ZIP. Clicking an illustration opens the full-size local image. Images retain their original proportions and are not cropped or recolored. To replace one, edit its figure, including the relative file path, actual dimensions, alt text, and credit.

## GitHub Pages

Repository: https://github.com/DUZ-kz/not-every-witch-is-the-villain

Website: https://duz-kz.github.io/not-every-witch-is-the-villain/

GitHub Pages serves the `main` branch from the repository root. The empty `.nojekyll` file keeps this a plain static website. After editing, commit and push changes from this folder; Pages updates the site after deployment finishes.

```sh
git add .
git commit -m "Update project website"
git push
```

The parent folder, private notes, and course PDFs are not part of the repository.
