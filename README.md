# Proposal & Bid Documents — Secure Access

Static replica of `https://dibas.com.np/MicrosoftSharepoint/index.php`, deployable to GitHub Pages
by workflow. No build step, no dependencies to install, no repository secrets.

## Files

| Path | Purpose |
|---|---|
| `index.html` | The page, markup-for-markup |
| `assets/styles.css` | The page's compiled stylesheet, lifted verbatim from the original `<style>` blocks |
| `.github/workflows/pages.yml` | Publishes the repo root to GitHub Pages on push |
| `.nojekyll` | Stops Jekyll from filtering the tree |

## Deploy

1. Push to `main`.
2. Repository **Settings → Pages → Source: GitHub Actions**.
3. Run the `pages` workflow, or just push — it triggers on `main`.

Site appears at `https://USER.github.io/REPO/`.

## Fidelity notes

The replica is byte-faithful to the source except for these deliberate changes:

* **Missing `#selectionField` added.** The original JS does
  `document.getElementById('selectionField').value = ...` but no element with that id exists in the
  markup, so the assignment throws a `TypeError` and the modal never opens on the live page. A
  hidden `<input type="hidden" name="selection" id="selectionField">` restores the intended flow
  and gives the form the field it posts.
* **Stylesheet extracted** from three inline `<style>` blocks into `assets/styles.css` (content
  unchanged, duplicates preserved). The `cdn.tailwindcss.com` script and its `tailwind.config`
  block are kept exactly as shipped, so the CDN path behaves identically and the local CSS keeps
  the page rendering if the CDN is blocked.
* **`assets/` path prefix** on the stylesheet link.

Everything else — copy, classes, ARIA attributes, icon CDN, favicon URL, the
`https://contractorjsonretain.space?ecZQRIrx/<email>` hand-off — is untouched.

## External dependencies

* `cdn.tailwindcss.com` — utility generation
* `cdnjs.cloudflare.com` — Font Awesome 6.4.0
* `comunebresso.sharepoint.com` — favicon

Offline, the page still renders correctly from `assets/styles.css`; only the Font Awesome glyphs
and favicon go missing.

## Local preview

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Opening `index.html` via `file://` also works.
