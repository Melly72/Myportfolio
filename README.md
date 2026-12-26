# Emmanuel Kipchumba — Portfolio

A responsive portfolio built with HTML, CSS, and JavaScript.

## Run locally

From the project directory, run:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the site when changes are pushed to `main`.

1. In the repository settings, open **Pages**.
2. Set the build and deployment source to **GitHub Actions**.
3. Push to `main` and wait for the Pages workflow to finish.

The published website is publicly accessible even when its source repository is private. Private-repository Pages availability depends on your GitHub plan. The portfolio includes contact information and a downloadable CV; review those details before publishing.

## Add achievement photos

Put each image in `assets/images/`, then replace the matching photo placeholder in `index.html` with an `<img>` element. The placeholders include example paths and alt text.
