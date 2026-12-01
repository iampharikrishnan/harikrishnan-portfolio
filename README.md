# Harikrishnan P — Personal Site

A single-page personal portfolio / profile site built with **Vue 3 + Vite**.
Everything you'd put in a resume header, plus what I work on at **Rentomojo**
(backend developer, 4 years; company went public recently): Package Builder
(Gemini API on the backend), Limitless, Reward, Order Modification, Financial
Module, Service Request, Chatbot, KYC.

Use the deployed link in your resume, LinkedIn, and GitHub profile.

## Edit your content

All text lives in one file: [`src/data/profile.js`](src/data/profile.js)
(name, contact, experience, rentomojo work, skills, education,
certifications). No component changes needed.

## Run locally

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## Deploy on GitHub Pages (free)

This repo ships a GitHub Actions workflow
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) that builds
and publishes automatically. `vite.config.js` uses `base: './'`, so assets
work on a project page (`https://<user>.github.io/<repo>/`).

1. Create a **public** GitHub repository (free Pages requires public on free
   plans).
2. Push this project to the `main` branch.
3. In the repo, open **Settings → Pages → Build and deployment** and set
   **Source: GitHub Actions**.
4. Wait for the *Deploy to GitHub Pages* workflow to finish; your site will
   be at `https://<user>.github.io/<repo>/`.

### Already using GitHub CLI?

```sh
gh repo create <repo> --public --source . --push
gh api repos/{owner}/<repo>/pages -X POST -f build_type=workflow
```

### Tip

GitHub Pages also offers a free custom domain under **Settings → Pages →
Custom domain**.

## Project structure

```
public/               static assets (favicon)
src/
  App.vue             page layout
  components/         NavBar, Hero, About, Work, Experience, Projects,
                      Skills, Education, Contact, Footer
  data/profile.js     ALL site content
  style.css           theme
index.html
vite.config.js        base: './'
.github/workflows/deploy.yml   GitHub Pages deployment
```
