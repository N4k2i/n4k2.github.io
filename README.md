# Naki // N4-K2 About Me Website

A framework-free personal website designed for GitHub Pages.

## What this project uses

- HTML
- CSS
- Vanilla JavaScript
- JSON content files
- No npm
- No bundler
- No external JavaScript libraries
- No Carrd
- No framework required

## Important files

- `index.html` — main page structure and visible text
- `css/tokens.css` — colors, spacing, fonts, theme variables
- `css/components.css` — most visual components
- `css/utilities.css` — generated utility classes for future customization
- `js/data.js` — project information used by the interactive project section
- `js/projects.js` — project renderer and modal
- `js/search.js` — project search and filters
- `js/secrets.js` — hidden achievement behavior
- `data/site.json` — editable profile data
- `data/projects.json` — project information in JSON form

## Local testing

You can open `index.html` directly, but using a tiny local web server is better.

If Python is installed:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## GitHub Pages

1. Create a GitHub repository.
2. Upload all files from this project to the repository root.
3. Open the repository's **Settings**.
4. Open **Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose your main branch and `/(root)`.
7. Save.
8. GitHub will publish the static site.

For a main personal Pages site, the conventional repository name is:

```text
YOUR-USERNAME.github.io
```

## Notes


The writing project "Casualties: Unknown — Broken Lives" remains present.
