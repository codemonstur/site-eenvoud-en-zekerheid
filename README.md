# eenvoud-en-zekerheid

Static website about simplicity and certainty, built with pandoc and hosted on
GitHub Pages.

## Structure

| Path | What it is |
|------|------------|
| `src/static/` | Static files copied as-is to the site root (`index.html`, `style.css`, `favicon.svg`, `.nojekyll`) |
| `src/pages/` | Markdown pages rendered to HTML with `src/templates/page.html` |
| `src/templates/` | Pandoc templates |
| `docs/` | Build output — the deployable site (committed for Pages) |
| `src/docs/userstories/` | User stories for features |
| `.github/workflows/` | Daily build workflow |

## Build and preview locally

```sh
make build
make serve          # http://localhost:8080
```

## Local hostname via the reverse proxy

`src/config/local/local.properties` configures the site to be served on port
8080 under the hostname `localhost.eenvoud.com`. The shared reverse proxy in
`../services` picks up this configuration automatically:

```sh
make serve                                   # in this project
sudo make proxy                              # in ../services (port 80)
sudo ../services/ci/set-local-hosts.sh       # adds localhost.eenvoud.com to /etc/hosts
```

Then open <http://localhost.eenvoud.com>.

## Hosting on GitHub Pages

1. Push the repository to GitHub.
2. **Settings → Pages → Source: Deploy from a branch** (`main`, `/docs`).
3. Push to `main` — GitHub Pages serves `docs/` from the branch.

The site is fully static: relative links only, no server-side code, no
third-party CDNs.
