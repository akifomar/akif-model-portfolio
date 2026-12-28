# Akif Omar Moharkan — Modelling Portfolio

Personal modelling portfolio website and downloadable 3-page PDF comp card for **Akif Omar Moharkan** (Fashion, Editorial & Commercial Model · Actor).

## Repository Structure

```text
akif-model-portfolio/
├── index.html
├── README.md
├── .gitignore
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   └── images/
│       ├── editorial/
│       │   ├── color-gel-studio.jpg
│       │   └── studio-window-profile.jpg
│       ├── full-body/
│       ├── portraits/
│       │   ├── cover-portrait.jpg
│       │   ├── profile-front.jpg
│       │   ├── profile-three-quarter-left.jpg
│       │   └── profile-three-quarter-right.jpg
│       └── runway/
│           ├── stage-showcase-lineup.jpg
│           └── stage-showcase-portrait.jpg
├── css/
│   └── style.css
├── js/
│   └── main.js
└── documents/
    └── akif-model-portfolio.pdf
```

## Preview Locally

Open `index.html` directly in your browser, or run:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy to GitHub Pages

1. Create a new public repository on GitHub named `akif-model-portfolio`.
2. Push this repository from your project directory:

```bash
git remote add origin https://github.com/<your-github-username>/akif-model-portfolio.git
git push -u origin main
```

3. On GitHub, open **Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. Your live portfolio URL will be:
   `https://<your-github-username>.github.io/akif-model-portfolio/`
