# sheafpack.org

The website for [Sheaf](https://github.com/sheafpack/Sheaf), the open format for Bible study resources, built with [Astro](https://astro.build) and edited with [Sveltia CMS](https://sveltiacms.app). It is hosted for free on Cloudflare (Workers static assets). sheafpack.com redirects here.

## Working on it

Needs Node 22.23 or newer. `.node-version` says 26, the version it was tested with; Cloudflare's build uses it.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # the site goes to dist/
npm run preview    # serve dist/
```

| Path | What |
|---|---|
| `src/content/` | The editable content: news posts, pages, and the home page settings (YAML) |
| `src/content.config.ts` | The fields each kind of content has |
| `src/pages/` | Page templates |
| `src/styles/site.css` | All the styling, light and dark |
| `public/admin/` | The editor: `index.html` loads Sveltia CMS, `config.yml` describes the content |
| `public/_headers` | Security and cache headers, applied by Cloudflare |
| `wrangler.jsonc` | The Cloudflare Worker that serves `dist/` |

A new page is a Markdown file in `src/content/pages/`; it is served at `/<file name>/`. If you add or rename a field, change both `src/content.config.ts` and `public/admin/config.yml`.

## Editing in the browser

Open **https://sheafpack.org/admin/** and choose **Sign In Using Access Token**. The token is a GitHub fine-grained personal access token:

1. GitHub › Settings › Developer settings › Fine-grained tokens › Generate new token.
2. Resource owner **sheafpack**, repository access **Only select repositories** › `sheafpack/website`.
3. Repository permissions: **Contents: Read and write** (Metadata is added by itself). Nothing else.
4. Pick an expiry, generate, and paste it into the sign-in box. The browser keeps it until you sign out.

If the organisation asks for approval of fine-grained tokens, approve it under the organisation's Settings › Personal access tokens.

Each save is a commit to `main`, and Cloudflare rebuilds the site in about a minute. Anyone who edits needs write access to the repository.

On your own computer you can also edit without signing in: run `npm run dev`, open http://localhost:4321/admin/index.html in Chrome or Edge, and choose **Work with Local Repository** (pick this folder). Changes are written to the files; commit them as usual.

The editor script is pinned to one version of Sveltia CMS with its SHA-384, so a changed file on the CDN is refused. To move to a newer version: `scripts/update-sveltia.sh` (or `scripts/update-sveltia.sh 5.19.0`), check that `/admin/` still works, and commit.

## Hosting on Cloudflare (free)

Done once. Both `sheafpack.org` and `sheafpack.com` need to be on Cloudflare (free plan): Cloudflare › Add a domain, then at the registrar, change each domain's nameservers to the two Cloudflare gives you. (Skip this if the domains are registered with Cloudflare.)

### 1. The Worker

The site is served as static files by a Cloudflare Worker (no Worker script runs; static files are free and unlimited). `wrangler.jsonc` describes it.

1. Cloudflare › Workers & Pages › Create › **Import a repository**. Allow Cloudflare's GitHub app access to `sheafpack/website` only, and pick it.
2. Project name: **`sheafpack`**. It must match `name` in `wrangler.jsonc`.
3. Build command `npm run build`, deploy command `npx wrangler deploy`, production branch `main`. Deploy.
4. The site appears at `https://sheafpack.<your subdomain>.workers.dev`.
5. The Worker › Settings › Domains & Routes › Add › **Custom domain** › `sheafpack.org`. Cloudflare adds the DNS record and certificate itself.

Without `wrangler.jsonc`, `wrangler deploy` tries to turn the site into a server app (Astro's Cloudflare adapter, KV sessions, Cloudflare Images) and fails; keep the file. Leave Cloudflare Web Analytics off: the privacy page says the site has no analytics.

### 2. Redirect www and sheafpack.com to sheafpack.org

For each of `www.sheafpack.org`, `sheafpack.com` and `www.sheafpack.com`, the host needs a proxied DNS record for the redirect to catch:

1. In the zone's DNS, add `AAAA` records with content `100::` and **Proxied** (orange cloud): name `www` in the sheafpack.org zone; names `@` and `www` in the sheafpack.com zone.
2. In each zone, Rules › **Redirect Rules** › Create rule › Custom filter expression:
   - sheafpack.org zone: `(http.host eq "www.sheafpack.org")`
   - sheafpack.com zone: `(http.host eq "sheafpack.com") or (http.host eq "www.sheafpack.com")`

   Then: type **Dynamic**, expression `concat("https://sheafpack.org", http.request.uri.path)`, status **301**, **Preserve query string** on.
3. SSL/TLS › Edge Certificates: turn on **Always Use HTTPS** in both zones.

Check: `curl -sI https://www.sheafpack.com/news/` shows `301` and `location: https://sheafpack.org/news/`.

### 3. Email records (recommended)

The domains send no email, so tell other mail servers to refuse mail claiming to come from them. In each of the two zones add:

- `TXT` `@` `v=spf1 -all`
- `TXT` `_dmarc` `v=DMARC1; p=reject;`

If you want an address such as `hello@sheafpack.org` later, Cloudflare Email Routing (free) forwards it to a mailbox you choose; it replaces these records with its own.

### 4. Optional: a "Sign in with GitHub" button

Token sign-in needs no server. For a GitHub sign-in button instead, deploy the free Cloudflare Worker [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) (or its successor, Sveltia CMS Additions), following its README: a GitHub App with Contents and Pull requests read and write, its Redirect URI set to `<worker URL>/callback`, and the Worker's variables `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` and `ALLOWED_DOMAINS=sheafpack.org`. Then in `public/admin/config.yml`, replace `auth_methods: [token]` with `base_url: <worker URL>`.

## License

Code and text: MIT OR Apache-2.0, at your option. The Gentium fonts are under the SIL Open Font License (`public/fonts/Gentium-OFL.txt`).
