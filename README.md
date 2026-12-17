# Kirill Ivannikov - Art Director

[Live portfolio](https://kll7a.github.io/portfolio-for-company/)

## Publishing a version

- Keep the base design on `main`. Create a branch such as `company/acme` from main for each new design. Keep the branch to reuse it.
- A push to main or any company/* branch publishes that version at the same URL. Use draft/* for unpublished edits.
- To restore a version, open [Actions > Deploy to GitHub Pages](https://github.com/Kll7a/portfolio-for-company/actions/workflows/deploy.yml), choose **Run workflow**, select its branch and run. Choose main for the base version.
- This repository and branch names are public. Use neutral names for confidential applications.

## Branding

Update public/favicon.svg, public/art-director-wide.jpg (1200x630), public/art-director-square.jpg (800x800) and public/art-director-x.jpg. Edit index.html for titles, descriptions, image dimensions and theme color. Published image and icon URLs include the commit ID. Some services cache the page itself.

## Local development

Use Node 24. Run npm install and npm run dev. Build with npm run build.
