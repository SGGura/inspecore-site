# InspeCore

Static landing page for [InspeCore](https://inspecore.com/), an engineering company in Dnipro, Ukraine that develops non-destructive testing (NDT) instruments.

The site is plain HTML, CSS, and a small language-switch script. There is no build step. `index.html` is at the repository root, so the same files can be hosted on GitHub Pages, Vercel, Netlify, or any other static host.

## Edit the text

All visitor-facing copy is in [`index.html`](index.html).

Each translated element has two attributes:

- `data-en` — English
- `data-ua` — Ukrainian

The words between the tags are the English fallback. Browsers with JavaScript show the attribute for the active language. Browsers without JavaScript keep the fallback, so when you change an English sentence, update **both** `data-en` and the text inside the tag, and keep them identical.

```html
<h2 data-en="NDT device development" data-ua="Розробка приладів НК">NDT device development</h2>
```

Do not put child tags inside an element that has `data-en`. The script replaces that element’s text, and nested markup would be removed.

The page title and the meta description use the same `data-en` / `data-ua` attributes.

The language switcher (EN / UA) stores the choice in `localStorage` under the key `inspecore-lang` (`en` or `ua`). English is the default when nothing is stored. Ukrainian sets `<html lang="uk">`.

Open Graph and Twitter tags stay in English. They are what link-preview crawlers read; those crawlers do not run the language switch.

These strings are the same in both languages, so they are ordinary HTML, not translation attributes:

- the company name InspeCore and the instrument names (iUT-1, iEMAT-1, iUD-1, iUD-3, iUCI-1, iEA-1)
- the philosophy labels AI-Driven, Touch-Experience, and Smart-Automation
- people’s names, phone numbers, `sales@inspecore.com`, and InspeCore.com
- the footer line `© 2026 InspeCore`

Contacts on the page come from the company booklet: three named roles with phone numbers, `sales@inspecore.com`, and InspeCore.com. The booklet does not give a street address, so the location line stays Dnipro, Ukraine.

## Images

Photographs and the wordmark in `images/` are cropped from the InspeCore booklet and saved as compressed JPEG and PNG files. `favicon.svg` is a small mark in the same colors. To change a picture, replace the file and keep the filename, or update the `src` in `index.html`. The logo file is `images/logo.png`.

## Files

| File | Role |
| --- | --- |
| `index.html` | Page structure and both languages |
| `styles.css` | Layout and visual design |
| `main.js` | Language switch only |
| `favicon.svg` | Logo mark |
| `images/` | Booklet photographs and the InspeCore wordmark |
| `CNAME` | GitHub Pages custom domain (`inspecore.com`) |
| `fonts/` | IBM Plex Sans (Latin and Cyrillic), under the SIL Open Font License. See `fonts/OFL.txt`. |
| `.nojekyll` | Tells GitHub Pages not to run Jekyll |

The page does not load analytics, third-party scripts, or remote fonts.

## Preview locally

From this directory:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`. Opening `index.html` directly in a browser also works.

## Deploy to GitHub Pages with inspecore.com

1. Create a GitHub repository and push this project. Keep `index.html` at the repository root (do not move the site into a subfolder).
2. In the repository, open **Settings → Pages → Build and deployment**.
   - Source: **Deploy from a branch**
   - Branch: `main` (or the branch you publish), folder: **`/ (root)`**
3. Under **Custom domain**, enter `inspecore.com`. This repository already contains a `CNAME` file with that hostname. Leave the file in place on the branch Pages publishes. GitHub will serve the site on that domain and redirect the `*.github.io` hostname to it.
4. Add the DNS records below at Namecheap. After GitHub reports that DNS is correct and a certificate has been issued, turn on **Enforce HTTPS**.

Publishing from `main` at the repository root is what this project is set up for. The `docs/` folder option would not see `index.html`.

### Namecheap DNS

In Namecheap: **Domain List → inspecore.com → Manage → Advanced DNS**.

Delete parking records, URL redirects, and any existing A, AAAA, or CNAME records for host `@` and host `www`. Those defaults point the domain at Namecheap instead of GitHub Pages.

Add four **A records** for the apex domain. Host is `@` in each row. The addresses are the [GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) IPs:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

Add one **CNAME** record so `www` follows the apex site:

| Type | Host | Value |
| --- | --- | --- |
| CNAME | `www` | `<user>.github.io` |

Replace `<user>` with the GitHub username or organization that owns the Pages site. The target is `<user>.github.io`, not `inspecore.com` and not a project subdomain. Namecheap may show the value with a trailing dot (`<user>.github.io.`); that is fine.

TTL can stay on Automatic.

DNS changes are not instant. When they have propagated, `inspecore.com` and `www.inspecore.com` should both reach the GitHub Pages site. You can check with:

```bash
dig inspecore.com +short
dig www.inspecore.com +short
```

The apex query should list the four addresses above. The `www` query should point at `<user>.github.io`.

If GitHub’s documented Pages addresses ever change, use the addresses in their custom-domain article and update the four A records to match.
