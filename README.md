# Sh33han: Abdullah Ibne Nasiruddin's portfolio

React + Vite + Tailwind CSS + Framer Motion. All the words, links and photo names live in plain files in `src/content/`, so you can edit the site without touching the code.

Live at **https://abdullah-sheehan.github.io/me/** (GitHub Pages, deployed by `.github/workflows/deploy.yml` on every push to `main`).

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # static site in dist/

## Deploy
1. Push this folder to the `main` branch of the `me` repository.
2. Once, in the repository: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
3. Each push builds and publishes the site. Watch progress in the **Actions** tab.

The workflow passes the Pages address to the build, so link previews and the 404 page work with no edits.

## Admin dashboard (edit the site in your browser)
A private dashboard at a secret address. Nothing on the site links to it, and search engines are told to skip it:

    https://abdullah-sheehan.github.io/me/ctkvwaz078j37e4euszg6mcu/

Sign in with your email and password and you can edit every part of the site: profile, About, education, research,
projects, leadership, skills, achievements and competitions, Off the clock, the case study, menus, headings and German words.
Add, duplicate, reorder or delete any card, and upload photos. **Save** makes it live at once (no rebuild): visitors get
the new text the next time they load the page.

How it works: what you save goes to Firebase (Google's free database), not to GitHub. The site loads it from there and
falls back to the text in `src/content/*.json` if Firebase can't be reached. Once you use the dashboard, the dashboard is
the real copy: "Download a backup" (bottom left) saves everything as one file.

Only your Firebase account may save. That is enforced by Firebase itself (`firestore.rules`), not by the hidden address,
so the address being in this repository is fine. To move the dashboard, change `ADMIN_PATH` in `vite.config.js`.

### One-time Firebase setup (about 10 minutes, free, no card)
1. Go to https://console.firebase.google.com, **Create a project** (any name, e.g. `sheehan-site`). Google Analytics is not needed.
2. **Build > Authentication > Get started**. Under **Sign-in method**, enable **Email/Password** and save.
   On the **Users** tab, **Add user** with your email and a strong password. Copy the **User UID** shown next to it.
   On the **Settings** tab: under **User actions**, untick **Enable create (sign-up)**; under **Authorized domains**, add `abdullah-sheehan.github.io`.
3. **Build > Firestore Database > Create database**. Pick a location near you (e.g. `asia-south1`, Mumbai), start in **production mode**.
   Open its **Rules** tab, paste the contents of `firestore.rules`, replace `YOUR_UID` with your User UID, and **Publish**.
4. **Project settings** (gear icon) > **General** > **Your apps** > the web icon `</>`. Give it a nickname, register (no hosting needed),
   and copy the `apiKey`, `authDomain`, `projectId` and `appId` values into `src/firebase-config.js`.
5. Push. Open the dashboard address, sign in, and press **Save** once to make Firebase the live copy.

Forgot the password? Use "Forgot password" on the sign-in page, or reset it in **Authentication > Users**.

Free plan limits (Spark): 50 000 reads a day and 1 GB stored. A visit costs one read plus one per photo you uploaded in the
dashboard, so it's plenty for a portfolio. Photos are shrunk to at most 1600 px and stored in the database
(Firebase's file storage now needs a billing account, this way doesn't). Photos you add to `public/images` yourself work too.

**Working on your PC:** `npm run dev`, then http://localhost:5173/admin/?local edits the JSON files in `src/content` directly (no login, nothing online).

## Editing the files: where everything lives
Run `npm run dev` while you edit: the page in your browser updates the moment you save a file.

### Text (src/content/)
One file per part of the site:

| File | What it holds |
|---|---|
| `profile.json` | name, taglines, email, photo, social links |
| `menu.json` | the side menu (order and labels) |
| `about.json` | About paragraphs and the "At a glance" panel |
| `education.json` | schools, CGPA |
| `research.json` | research interests |
| `projects.json` | home page project cards (`projects`) and the All projects page (`allProjects`) |
| `leadership.json` | current roles and earlier work |
| `skills.json` | skill groups on the home page and the full skills page with levels |
| `achievements.json` | awards, the highlights slider, certifications |
| `offClock.json` | Off the clock page: hobbies, travels, quote, favourites |
| `caseStudy.json` | the ME 366 case study page |
| `sections.json` | the small label and big heading above each section |
| `ui.json` | German words for buttons and labels (English stays in the code) |

**Any text** can be written two ways:

    "title": "CAD Quest 3.0"                                          (same in English and German)
    "title": { "en": "Mechanical Division Lead", "de": "Leiter der Mechanikabteilung" }

If you only write English, German shows the English too, so nothing breaks.

**To add a card** (a project, award, role, trip, favourite...): find the list in its file, copy one whole `{ ... },` block (mind the commas: JSON needs one between blocks and none after the last), paste it below, and change the text. Delete a block to remove a card. The order in the file is the order on the page.

**Icons**: some entries take an `icon` name (for example `"icon": "bot"` in research.json). The names you can use are listed in `src/components/icons.js`.

### Photos
Put the file in `public/images/` and write its name in the content file, for example `"image": "images/my-photo.jpg"`. Profile photos are `public/profile-v4.jpg` and `public/avatar-v4.jpg`.

### Page title, link preview, loading screen
In `index.html` (the `<title>`, the `meta` description and the loading-screen text).

### CV
`public/cv.pdf` is what Download CV serves. Its source is `cv-source/cv.html`: open it in Chrome, Print > Save as PDF (A4, no headers or footers, 1 page), and replace `public/cv.pdf`.

## Code layout (only if you want to change the design)

    src/
      content/      all text (see above)
      App.jsx       picks the page from the address (#projects-all, #skills-all...) and lays out menu + page + footer
      pages/        one file per page: HomePage (the order of home sections), ProjectsPage, SkillsPage,
                    CaseStudyPage, OffClockPage, NotFound
      sections/     one file per home page section: Hero, About, Education, Research, Projects, ...
      components/   shared pieces: Nav (menu), Section (heading + frame), Backdrop, Logo, PhotoSlider, Footer, icons
      lib/          hooks.js (scroll reveal, theme, sliders, routing), motion.js (animation presets), remote.js (live content from Firebase)
      firebase-config.js  your Firebase project's web config
    admin/          the dashboard (its own page; built to the secret address)
    firestore.rules who may read and write in Firebase
      i18n.js       the language switch
      index.css     colours (CSS variables at the top), backdrop animation, shared styles

To reorder or hide a home section, edit `src/pages/HomePage.jsx` (and `src/content/menu.json` for the menu).
To add a new page: make `src/pages/MyPage.jsx`, add its hash in `route()` in `src/lib/hooks.js`, and one line in `App.jsx`.

## Own domain later (optional)
**Settings > Pages > Custom domain**, add the DNS records GitHub shows, tick **Enforce HTTPS**, then re-run the workflow.
