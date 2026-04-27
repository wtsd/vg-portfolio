# Vlad Gafurov Photography Portfolio

A clean, editorial-style static photography portfolio for GitHub Pages. The site uses plain HTML, CSS, and vanilla JavaScript, so it can be developed locally without any build tools or package managers.

## Run locally

1. Clone the repository.
2. Open `index.html` directly in your browser, or serve the folder with any simple static server if you prefer live reload.
3. Because the site uses only relative paths, it works as a normal static folder.

## Project structure

```text
.
|-- index.html
|-- styles.css
|-- script.js
|-- assets/
|   `-- photos/
|       |-- photo-01.jpg
|       |-- photo-02.jpg
|       |-- ...
|       `-- photo-20.jpg
`-- .github/
    `-- workflows/
        `-- deploy.yml
```

## Add or replace photos

1. Put your image files in `assets/photos/`.
2. Keep the filenames aligned with the markup if you want the current gallery to work as-is:
   - `photo-01.jpg`
   - `photo-02.jpg`
   - ...
   - `photo-20.jpg`
3. Replace the placeholder files with your real exported images using the same names, or update the `src`, `alt`, and lightbox data attributes in `index.html`.
4. For best performance on GitHub Pages, export images at web-friendly sizes and compress them before committing.

## Update Instagram or email

Edit the contact section in `index.html`:

- Instagram link text and URL are in the `#contact` section.
- Email text and `mailto:` link are also in the `#contact` section.

## How deployment works

The workflow file at `.github/workflows/deploy.yml` automatically deploys the repository to GitHub Pages whenever code is pushed to the `main` branch.

It uses the official GitHub Pages actions:

- `actions/configure-pages`
- `actions/upload-pages-artifact`
- `actions/deploy-pages`

No external CI services, package installs, or build steps are required.

## Enable GitHub Pages

1. Push this repository to GitHub.
2. In the GitHub repository, open `Settings`.
3. Go to `Pages`.
4. Under `Build and deployment`, set the source to `GitHub Actions`.
5. Push to `main`, or run the workflow manually from the `Actions` tab.

## Notes

- The site is fully static and works on GitHub Pages.
- Images use native lazy loading outside the hero image.
- The lightbox supports close, previous/next controls, keyboard navigation, `Esc`, and basic swipe gestures on mobile.
- All file references are relative, so the site can be hosted from the repository root on GitHub Pages.
