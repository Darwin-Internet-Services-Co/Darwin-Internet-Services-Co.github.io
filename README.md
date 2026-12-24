# Darwin-Internet-Services-Co.github.io

Production website for Darwin Internet Services, served by GitHub Pages at
<https://darwin-internet-services-co.github.io/>.

The site is plain HTML and CSS. There is no build step.

## Structure

```
index.html        Home
services.html     Services
about.html        About
contact.html      Contact
404.html          Shown for unknown addresses
robots.txt        Search engine rules
sitemap.xml       Pages for search engines
.nojekyll         Tells GitHub Pages to serve the files as they are
assets/css/       Stylesheet (colors are variables at the top)
assets/fonts/     IBM Plex Sans (SIL Open Font License)
assets/img/       Logo and favicon
```

## Preview locally

Links start at the site root, so use a local server instead of opening the files directly:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Before launch

Search for `TODO` to find the placeholders:

- `contact.html`: email, phone, address and hours. Then remove `noindex` and add the page to `sitemap.xml`.
- `about.html`: company background.

The header and footer are repeated in every HTML file, so change them in all of them.
If you add a custom domain, update the addresses in the page heads, `robots.txt` and `sitemap.xml`.
