# Harmanpreet Singh · Portfolio

A responsive, motion-rich, static portfolio for Harmanpreet Singh, developer and founder of Team Addoners. It presents projects, infrastructure, a chronological career journey, and lightweight contact information. The site is domain-independent.

## Features

- Editorial layout with Inter Tight and Instrument Serif typography
- Responsive Home, Projects, Infrastructure, About and Contact pages
- Six project detail pages with original illustrative panels or existing project screenshots
- Animated page transitions, heading reveals, counters, and a three-panel showcase
- Interactive project filtering, virtual service rack and accessible mobile navigation
- Reduced-motion support, keyboard navigation and progressive enhancement
- No framework, build process, database, account system or tracking required

## Repository layout

```text
/
├── index.html                Home
├── style.css                 Shared styles and motion
├── script.js                 Progressive interactions
├── about/index.html          Biography and career milestones
├── contact/index.html        Contact and email draft
├── infrastructure/index.html Cloud architecture and service rack
├── projects/
│   ├── index.html            Filterable project listing
│   └── <project>/index.html  Dedicated project detail pages
├── assets/
│   ├── mark.svg              Site mark
│   ├── portrait.jpg          Owner-supplied portrait
│   └── projects/             Existing Addoners screenshots
├── ASSETS.md                 Asset rights and attribution
├── LICENSE                   MIT license for original code
└── README.md                 This guide
```

## Run locally

Use any static HTTP server from the repository root. For example, with Python 3 installed:

```sh
python -m http.server 8000
```

Then open http://localhost:8000/. The directory-style URLs require an HTTP server, not a `file://` URL.

To validate JavaScript syntax with Node.js:

```sh
node --check script.js
```

## Deployment (Cloudflare Pages)

Connect the Git repository, with production branch `main`.

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Root directory | Repository root (blank) |
| Build command | Blank |
| Build output directory | Root (blank / `/`) |

The static files are already ready to serve. No environment variables or secrets are required. Deploy via Git; the internal links are relative and work on any properly configured custom domain. The contact form opens a local email draft and never collects or transmits submitted data itself.

## Customize

- Edit the Home and About pages for your own content.
- Update the project cards and corresponding project detail pages.
- Replace the portrait and screenshots with your own authorized assets.
- Edit the CSS variables for palette, typography and spacing.
- Use a new version query in shared asset references after changing CSS or JS when necessary.

## License and attribution

The original implementation is MIT-licensed (see [LICENSE](LICENSE)). Personal photos, project screenshots, name, brand identity, project copy, and third-party fonts are not licensed for reuse under the MIT software license; see [ASSETS.md](ASSETS.md).

Visual inspiration: [Divyansh Chaudhary's portfolio](https://divyansh.sbs/). This implementation was rebuilt independently with original HTML, CSS, JavaScript, illustrations and owner-supplied portfolio content. No reference-site source code or personal imagery was copied.

The 3.64M download figure is an owner-provided approximate cumulative project download count across distribution platforms, including unofficial mirrors; it is not a count of unique users or independently audited.
