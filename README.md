# Darwin Internet Services website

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
_config.yml              Site settings
_config.staging.yml      Extra settings for staging: banner, hidden from search
assets/                  Stylesheet, fonts and logo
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

## To do

Search for `TODO`: the contact page is waiting for its form.
