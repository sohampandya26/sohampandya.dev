# sohampandya.dev — Portfolio Site

A terminal-inspired portfolio for **Soham Pandya** — Security Researcher + Developer.

🔗 Live: https://sohampandya-dev.vercel.app/

## Folder structure
```
portfolio/
├── index.html          # page content & structure
├── assets/
│   ├── css/
│   │   └── style.css   # red/black/white terminal theme, fully responsive
│   ├── js/
│   │   └── script.js   # boot-sequence typing, nav, scroll reveals
│   └── img/             # add photos/screenshots/og-image here
├── robots.txt           # search engine crawl rules
├── sitemap.xml           # search engine sitemap
├── LICENSE               # MIT
├── .gitignore
└── README.md
```

No build step, no dependencies — plain HTML/CSS/JS.

## Run locally
```bash
git clone https://github.com/sohampandya26/portfolio.git
cd portfolio
python3 -m http.server 8000
```
Open http://localhost:8000

## Deploy to sohampandya.dev

**Vercel / Netlify**
1. Push this repo to GitHub.
2. Import it in Vercel or Netlify — root directory, no build command.
3. Add custom domain `sohampandya.dev` in the dashboard and update DNS as instructed.

**GitHub Pages**
1. Push this repo, enable Pages on `main` branch, root folder.
2. Settings → Pages → Custom domain → `sohampandya.dev`, then add the DNS records GitHub provides.

## Tech
- Vanilla HTML5 / CSS3 / JavaScript (no framework, no build tools)
- Fonts: JetBrains Mono, Fira Code
- Fully responsive, reduced-motion aware, keyboard-accessible

## Edit guide
| Want to...                    | Edit                                      |
|-------------------------------|--------------------------------------------|
| Add/remove a project          | `<article class="project-card">` in `index.html` |
| Change accent color           | `--red` in `assets/css/style.css` (`:root`) |
| Add a resume/CV button        | `.hero-cta` block in `index.html`         |
| Update social links           | `.contact-socials` block in `index.html`  |

## License
MIT — see [LICENSE](./LICENSE)
