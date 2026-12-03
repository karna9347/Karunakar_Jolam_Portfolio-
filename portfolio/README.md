# Karunakar Jolam — Portfolio

A responsive, single-page personal portfolio built with plain HTML, CSS and JavaScript (no build step, no dependencies).

## Sections
Hero · About · Skills · Projects · Education (with Experience) · Contact

## Features
- Dark theme with gradient headings and the Kanit font (Google Fonts)
- Magnetic, mouse-following hero portrait
- Scroll-driven skills marquee
- Letter-by-letter scroll reveal in the About section
- Sticky, stacking project cards that scale as you scroll
- Fade-in animations (respects `prefers-reduced-motion`)
- Fully responsive from mobile to wide screens

## Project structure
```
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   └── images/
│       └── portrait.webp
├── .gitignore
└── README.md
```

## Run locally
No installation needed. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

An internet connection is needed only to load the Kanit font from Google Fonts.

## Deploy with GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site will be available at `https://<your-username>.github.io/<repo-name>/`.

## Contact
- Email: karnakarjolam5@gmail.com
- LinkedIn: [linkedin.com/in/karunakarjolam](https://linkedin.com/in/karunakarjolam)
- Location: Hyderabad, India
