# Kirill Ivannikov - Art Director

[Live portfolio](https://kll7a.github.io/portfolio-for-company/)

## Publishing a version

- Keep the base design on `main`. Create a branch such as `company/acme` from main for each new design. Keep the branch to reuse it.
- A push to main or a company branch rebuilds all sites together. The root serves main. Each `company/<slug>` branch is served at `/portfolio-for-company/<slug>/`, for example [Uzum](https://kll7a.github.io/portfolio-for-company/uzum/). Use lowercase letters, digits and hyphens for slugs. Use draft/* for unpublished edits.
- Set each site's canonical URL and preview metadata in index.html to its own path. Keep the deployment workflow in sync with main. To republish, run [Deploy to GitHub Pages](https://github.com/Kll7a/portfolio-for-company/actions/workflows/deploy.yml) from main.
- This repository and branch names are public. Use neutral names for confidential applications.

## Branding

Update public/favicon.svg, public/art-director-wide.jpg (1200x630), public/art-director-square.jpg (800x800) and public/art-director-x.jpg. Edit index.html for titles, descriptions, image dimensions and theme color. Published image and icon URLs include the commit ID. Some services cache the page itself.

## Local development

Use Node 24. Run npm install and npm run dev. Build with npm run build.
