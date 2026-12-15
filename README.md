# Ahmad Kamal Ariffin · Portfolio

A single-page portfolio for O2MS, Kehadiran+, and Ahmad Kamal Ariffin’s executive résumé. The project and experience sections are expandable; the two project previews respond to input in the browser. All demo data is fictional, no input leaves the page, and refreshing resets the demos. Kehadiran+ is a portfolio prototype, not a live integration.

## Preview locally

```sh
python3 -m http.server 8000 --directory docs
```

Open `http://localhost:8000`. The site needs no dependencies, build, secrets, or server-side runtime.

## GitHub Pages

In this repository’s **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/docs**. GitHub Pages publishes the contents of `docs/` to https://kariffin.github.io/personal-website3/. All internal asset paths work under that project subpath.

## Edit content

- `docs/index.html`: copy, projects, experience, links and metadata.
- `docs/assets/site.css` and `docs/assets/site.js`: styling and demo interactions.
- `resume/public-resume.html`: print source for the downloadable résumé. It intentionally omits private contact details. After changes, print it to PDF (A4; disable browser headers and footers) and replace `docs/assets/ahmad-kamal-ariffin-resume.pdf`.
