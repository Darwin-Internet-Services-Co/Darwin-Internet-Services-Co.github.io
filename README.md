# Darwin Internet Services, Co. website

| Repository | Site | Published when |
| ---------- | ---- | -------------- |
| `Darwin-Internet-Services-Co-staging.github.io` | <https://darwin-internet-services-co.github.io/Darwin-Internet-Services-Co-staging.github.io/> | You push to `main` |
| `Darwin-Internet-Services-Co.github.io` | <https://darwin-internet-services-co.github.io/> (moves to `darwininternetservices.com` once DNS is set up) | You run **Release to production** |

Make every change in `Darwin-Internet-Services-Co-staging.github.io`. A release replaces everything in the
production repository except its `.github` folder.

## Release

1. Push to `main` in `Darwin-Internet-Services-Co-staging.github.io` and check the staging site.
2. In the production repository, open **Actions > Release to production > Run workflow**.

To undo a release, run it again with the full ID of an earlier staging commit.

## Structure

```
index.html, about.html, contact.html, 404.html   Page content
_layouts/default.html    Header, footer and page head, shared by every page
_data/navigation.yml     Menu links
_data/calling_codes.yml  Country codes for the contact form
_config.yml              Site settings
_config.staging.yml      Extra settings for staging: banner, hidden from search
assets/                  Stylesheet, script, fonts and the logo files the site uses
brand/                   Full set of logo files (not published on the site)
.github/workflows/       Build and publish steps (different in each repository)
```

The site is built with [Jekyll](https://jekyllrb.com/). Write links inside the site as
`{{ '/about.html' | relative_url }}` so they work in both places.

## Preview locally

With Ruby 3.3 installed:

```bash
bundle install
```

```bash
bundle exec jekyll serve --config _config.yml,_config.staging.yml
```

Then open <http://localhost:4000>.

## Brand

The logo is a blue-white star rising behind a glass server rack, with a glowing tree of life on
the front. The dark wiring behind the glass follows Charles Darwin's 1837 tree sketch.
Use `brand/logo-glass.png` on screens and the `flat` files for one-color work, print and
engraving. The page header and browser tab use a simpler drawing made for small sizes.

| Use | Color |
| --- | ----- |
| Backgrounds and text | `#0b0c10`, `#ffffff`, `#f4f4f7`, `#555b68` |
| Links | `#a3176e`, hover `#6f1391`. In dark mode `#ff9b63`, hover `#ffc566` |
| Star | `#ffffff` `#d3efff` `#6cbcff` `#1f7bf2` |
| Rack, top to bottom | `#ffba3a` `#ff7a22` `#ff483a` `#e82268` `#aa1896` `#681ab0` |

Lettering is [Inter](https://rsms.me/inter/), regular and semibold.

## Contact form

GitHub Pages can't receive form submissions, so the form posts to an outside service
such as [Formspree](https://formspree.io/). To connect it, put the form's address in
`contact_form_endpoint` in `_config.yml`, then remove `noindex: true` from `contact.html`.

Until then, staging shows the form without sending anything and the live site says
"coming soon". Country codes are listed in `_data/calling_codes.yml`.
