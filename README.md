# Ahmad Kamal Ariffin · Portfolio

The Ops Desk is a static portfolio for Ahmad Kamal Ariffin. Desk objects link to a chronological career journey, O2MS, and ATDN+. The project and career sections are expandable; the project previews respond to input in the browser. Demo records are fictional, no input leaves the page, and refreshing resets the demos. The ATDN+ preview simulates the staff scan flow and does not connect to the Laravel application.

## Preview locally

```sh
python3 -m http.server 8000 --directory docs
```

Open `http://localhost:8000`. The site needs no dependencies, build, secrets, or server-side runtime.

## GitHub Pages

In this repository’s **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/docs**. GitHub Pages publishes the contents of `docs/` to https://kariffin.github.io/personal-website3/. All internal asset paths work under that project subpath.

## Product websites and contact forms

The public marketing pages are `docs/o2ms/` and `docs/atdn/`. They live on the portfolio’s GitHub Pages site; the application repositories remain private and neither application is deployed here.

1. In [Formspree](https://formspree.io/), create a form and set its email notifications to `frugalfoxcompany@gmail.com`. Complete any email verification Formspree requests.
2. Copy the public Form ID from the provided `https://formspree.io/f/<FORM_ID>` endpoint into `formId` in `docs/assets/reach.js`. Both pages use that ID, and each submission includes its product name. Never add Gmail passwords or API keys to the repository.
3. After redeploying, submit a clearly labeled test from each product page using non-sensitive data. Confirm both notifications arrive in Gmail and test replying to the submitted email address. If supported by your plan, restrict allowed domains to the production site.

Until an ID is configured, both forms are disabled. The O2MS page offers a direct email link. Once enabled, submissions are processed by Formspree, not GitHub Pages, before notification to Gmail.

## Edit content

- `docs/index.html`: copy, projects, experience, links and metadata.
- `docs/assets/site.css` and `docs/assets/site.js`: styling and demo interactions.
- `resume/public-resume.html`: print source for the downloadable résumé. It intentionally omits private contact details. After changes, print it to PDF (A4; disable browser headers and footers) and replace `docs/assets/ahmad-kamal-ariffin-resume.pdf`.
