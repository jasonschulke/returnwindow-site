# Return Window website

The marketing site for [returnwindow.app](https://returnwindow.app). It is a static [Next.js](https://nextjs.org) site styled with [Tailwind CSS](https://tailwindcss.com), built from the Tailwind Plus "Pocket" template.

Every push to `main` builds the site and publishes it to GitHub Pages (see `.github/workflows/deploy.yml`).

## Editing content

The text and images on every page can be edited in a browser at [returnwindow.app/admin/](https://returnwindow.app/admin/), using [Sveltia CMS](https://github.com/sveltia/sveltia-cms). Each save is a commit to `main`, so the live site updates a couple of minutes later.

To sign in:

1. On GitHub, create a fine-grained personal access token (Settings, Developer settings, Personal access tokens, Fine-grained tokens).
2. Give it access to this repository only, with **Contents: Read and write**.
3. Open `/admin/`, choose the option to sign in with a token, and paste it.

The content lives in these files, which can also be edited directly:

| File | What it holds |
| --- | --- |
| `src/content/settings.json` | Site name, emails, links, search and link-preview text, logo |
| `src/content/home.json` | Home page hero, retailer strip, how it works, features |
| `src/content/pricing.json` | Plans, prices and price labels (home page section and the Pricing page) |
| `src/content/faqs.json` | FAQ sections and answers |
| `src/content/navigation.json` | Top menu, footer links and footer text |
| `src/content/get-started.json` | The `/get-started/` page |
| `src/content/chrome-extension.json` | The `/extensions/chrome/` page |
| `src/content/chrome-setup.json` | The Gmail setup guide, including the retailer list in its Gmail filter |
| `src/content/not-found.json` | The page-not-found screen |
| `src/content/pages/*.md` | Privacy, terms and refund policies |
| `public/images/` | Uploaded images, the logo and the link-preview image |

Each file also has a `published` date (from the git history) and an `updated` date that the CMS sets on every save. These show in the CMS lists and are not shown on the site. The policy pages keep their own `last_updated` date, which is the one readers see.

### Page addresses

Every page except the home page has a **Page address** in the CMS. Change it (for example `/pricing/` to `/plans/`) and, after the next deploy:

- the page is served at the new address, and the site's own links, the sitemap and the canonical URL use it;
- the **Original address** (the one it launched at) and anything under **Old addresses** become small pages that send visitors on to the new address, so old links and bookmarks keep working.

If you rename a page a second time, add the previous address to **Old addresses**. GitHub Pages can't do server redirects, so these are meta-refresh pages marked `noindex`. Links typed by hand inside text fields (such as policy text) aren't rewritten, but they still land on the right page through the redirect. The build stops with a plain message if two pages share an address, or an address is invalid or already used by the site (`/admin/`, `/images/`, `/_next/`, `/404/`), so a bad edit never reaches the live site.

The pages are served by one catch-all route, `src/app/(main)/[...slug]/page.tsx`, using the addresses collected in `src/lib/routes.ts`. The page layouts live in `src/views/`.

Some things stay in code on purpose: the drawings of the product (the dashboard, popup and email mockups), page layouts, icons and colours, and the Icons8 credit in the footer.

The CMS settings are in `public/admin/config.yml`.

## Running it locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). `npm run build` writes the static site to `out/`.

## License

The underlying template is a commercial product licensed under the [Tailwind Plus license](https://tailwindcss.com/plus/license).
