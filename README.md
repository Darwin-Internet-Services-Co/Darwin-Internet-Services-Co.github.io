# Darwin-Internet-Services-Co.github.io

Production website for Darwin Internet Services, served by GitHub Pages at
<https://darwininternetservices.com/>.

The site is plain HTML and CSS. There is no build step.

## Structure

```
index.html        Home
about.html        About
contact.html      Contact
404.html          Shown for unknown addresses
robots.txt        Search engine rules
sitemap.xml       Pages for search engines
CNAME             Custom domain for GitHub Pages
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

Search for `TODO` to find the contact page, which is waiting for its form.
When the form is added, remove `noindex` and add the page to `sitemap.xml`.

The header and footer are repeated in every HTML file, so change them in all of them.
If the domain changes, update `CNAME`, the page heads, `robots.txt` and `sitemap.xml`.

## Domain and HTTPS

At the DNS provider for `darwininternetservices.com`, change only these web records.
Leave the MX and TXT records alone, because email depends on them.

| Type  | Name  | Value |
| ----- | ----- | ----- |
| A     | `@`   | `185.199.108.153` |
| A     | `@`   | `185.199.109.153` |
| A     | `@`   | `185.199.110.153` |
| A     | `@`   | `185.199.111.153` |
| CNAME | `www` | `darwin-internet-services-co.github.io` |

Remove any other A or AAAA records on `@`, and any existing `www` record.
Then, in the repository's Settings > Pages, check that the custom domain is set
and turn on **Enforce HTTPS**. GitHub issues and renews the certificate for free;
the option can take up to a day to become available after the DNS change.
