# Ahmad Kamal Ariffin · Portfolio

The Ops Desk is a static portfolio for Ahmad Kamal Ariffin. Desk objects link to a chronological career journey, O2MS, and ATDN+. The project and career sections are expandable; the project previews respond to input in the browser. Demo records are fictional, no input leaves the page, and refreshing resets the demos. The ATDN+ preview simulates the staff scan flow and does not connect to the Laravel application.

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
