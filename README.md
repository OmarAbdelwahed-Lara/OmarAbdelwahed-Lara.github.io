# Omar Abdelwahed — Engineering Portfolio

The source code for my personal engineering portfolio. The site is built with [Astro](https://astro.build), a free tool that turns simple text files into a fast, static website. It is hosted free on GitHub Pages.

You do **not** need to know how to code to update it. Almost everything you will change lives in two places:

| What you want to change | File or folder |
| --- | --- |
| Email, LinkedIn, GitHub, résumé PDF | `src/data/site.json` |
| Home Depot job details and dates | `src/data/experience.json` |
| Skills list (demonstrated / developing) | `src/data/skills.json` |
| Projects (one folder each) | `src/content/projects/` |
| Technical reports (PDFs) | `public/reports/` |
| Résumé PDF | `public/resume/` |

---

## 1. Publishing the site for the first time (free, about 15 minutes)

You only do this once.

1. **Create a GitHub account** at <https://github.com/signup> (free). Pick your username carefully. Your site address will be `https://YOUR-USERNAME.github.io`.
2. **Create a repository** (a project folder on GitHub): click **+** (top right) → **New repository**.
   - Repository name: **`YOUR-USERNAME.github.io`** (exactly your username, then `.github.io`).
   - Set it to **Public**. Do not tick any of the "Add a README" options.
   - Click **Create repository**.
3. **Upload the files.** On the new empty repository page, click **uploading an existing file**. Unzip the portfolio folder on your computer, open it, select everything inside it, and drag it onto the page. Then click **Commit changes**.
   - Do **not** upload a `node_modules` or `dist` folder if you have one. They aren't needed.
   - If GitHub says there are too many files, upload in two batches (e.g. the `public` folder first, then everything else).
4. **Add the publishing instructions.** The hidden `.github` folder often doesn't upload by drag-and-drop, so create it by hand:
   - Click **Add file → Create new file**.
   - In the name box, type `.github/workflows/deploy.yml` (the slashes create the folders).
   - Open `.github/workflows/deploy.yml` from the zip in any text editor (on a phone, use the copy in `DEPLOY-WORKFLOW.txt`), copy all of it, and paste it in.
   - Click **Commit changes**.
5. **Turn on GitHub Pages:** repository **Settings → Pages**. Under **Source**, choose **GitHub Actions**.
6. Open the **Actions** tab. You'll see the deploy running. After 1–2 minutes it turns green, and your site is live at `https://YOUR-USERNAME.github.io`.

From then on, **every change you save on GitHub republishes the site automatically** within a couple of minutes.

> Using a different repository name (e.g. `portfolio`) also works. Your address becomes `https://YOUR-USERNAME.github.io/portfolio`, and the setup handles that automatically.

---

## 2. Making changes on GitHub (no software needed)

1. Open the file on github.com.
2. Click the **pencil icon** (Edit).
3. Make your change and click **Commit changes**.
4. Wait about 2 minutes, then refresh your site.

If something breaks, the **Actions** tab shows a red ✗ with the error message. Every earlier version is saved in the file's **History**, so nothing is ever lost.

---

## 3. Contact details and résumé — `src/data/site.json`

```json
"email": "your.name@example.com",
"linkedin": "https://www.linkedin.com/in/your-profile",
"github": "https://github.com/your-username",
"resumePdf": "/resume/Omar-Abdelwahed-Resume.pdf",
"resumeUpdated": "January 2027",
```

- Leave a field as `""` and it simply won't appear on the site.
- Only add an email address you're happy for anyone to see. A professional address works best.
- **Résumé:** upload your PDF into `public/resume/` (Add file → Upload files), then put its path in `resumePdf`. The file name should have no spaces.

Keep the quotes and commas exactly as shown. A missing comma is the most common reason a change fails.

---

## 4. Work experience — `src/data/experience.json`

Fill in `title` (e.g. your exact job title) and `dates` (e.g. `"2021 – Present"`). Edit the `points` list so every line is accurate. Add, remove or reword any line.

## 5. Skills — `src/data/skills.json`

Each skill has a `status`:

- `"demonstrated"`: shown in a project on this site. Put the project's folder name in `evidence`, e.g. `["wind-tunnel-sphere-drag"]`.
- `"developing"`: currently learning or about to use.

SolidWorks and STAR-CCM+ start as `developing` because no project on the site shows them yet. If you used them in coursework, add that project and switch them to `demonstrated`.

---

## 6. Projects

Each project is a folder in `src/content/projects/` containing an `index.md` file. The top of the file (between the `---` lines) holds the details, and the rest is the write-up.

### Filling in an existing project

Open its `index.md` and:

1. Fill in the details at the top: `completed`, `course`, `team`, `tools`.
2. List **your own** work under `myContribution` and the team's under `teamContribution`:
   ```yaml
   team: "Team of 4"
   myContribution:
     - "Designed the panel mount and servo linkage in SolidWorks"
     - "Wrote the sensor comparison control logic"
   teamContribution:
     - "Electronics wiring and final testing"
   ```
3. Replace each `> **Pending** ...` line with your real content.
   - The grey `<!-- TO ADD ... -->` notes are reminders for you. They are **never shown** on the website. Delete them when you're done.
4. When everything is filled in, change `writeupPending: true` to `writeupPending: false`. This removes the "write-up in preparation" banner.

### Images, graphs, CAD and CFD screenshots

Upload the image into the **same folder** as the project's `index.md`, then write:

```markdown
![Velocity contours at 10 m/s](./velocity-contours.png)
```

The text in square brackets is the description read aloud to blind visitors and shown if the image fails to load, so describe what the image shows. Images are automatically resized and compressed. High-resolution PNG or JPG is fine.

**Cover image** (shown on the project card and at the top of the page): upload it to the project folder and add to the details at the top:

```yaml
cover: ./cover.jpg
coverAlt: "Solar tracker prototype mounted on its test stand"
```

### Equations

Write LaTeX between `$$` for display equations or `$` for inline ones:

```markdown
$$
C_D = \frac{F_D}{\tfrac{1}{2}\rho V^2 A}
$$
```

### Tables

```markdown
| Speed (m/s) | Force (N) | C_D |
| --- | --- | --- |
| 10 | 0.21 | 0.47 |
```

### Technical reports (PDF)

1. Upload the PDF to `public/reports/` (no spaces in the name, e.g. `wind-tunnel-report.pdf`).
2. Add it to the project's details:
   ```yaml
   downloads:
     - label: "Technical report (PDF)"
       file: /reports/wind-tunnel-report.pdf
   ```

### Videos

Upload short MP4 files to `public/images/` (keep them under about 20 MB), then add this to the write-up:

```html
<video src="/images/heat-sink-flow.mp4" controls muted playsinline></video>
```

For longer videos, upload to YouTube (Unlisted) and link to them.

### Adding a new project

1. Copy an existing project folder that's similar (e.g. one of the planned ones).
2. Rename the folder. The name becomes the web address, e.g. `heat-sink-study` → `/projects/heat-sink-study/`. Use lowercase letters and hyphens only.
3. Edit its `index.md`.

Field reference:

| Field | Options |
| --- | --- |
| `type` | `university` or `independent` |
| `status` | `Planned`, `In progress` or `Completed` |
| `categories` | any of: `CAD`, `CFD`, `FEA`, `Thermodynamics`, `Heat Transfer`, `Mechanical Design`, `Experimental`, `MATLAB`, `Multidisciplinary` |
| `featured` | `true` to show a university project on the home page (first three by `order`) |
| `order` | number; lower appears first |

When a planned project starts, change `status` to `In progress`. When it's done, change it to `Completed`, add a `completed` date and replace the "No results yet" section with your findings.

---

## 7. Working on your own computer (optional)

If you later want to preview changes before publishing:

1. Install [Node.js](https://nodejs.org) (version 22 or newer).
2. In the portfolio folder, run `npm install` once.
3. Run `npm run dev` and open the address it prints (usually <http://localhost:4321>). The page refreshes as you save files.

---

## 8. Moving to another host or your own domain

The site is plain static files, so you're never locked in.

- **Own domain** (about $15–20 per year from any registrar): GitHub **Settings → Pages → Custom domain**.
- **Cloudflare Pages / Netlify / Vercel** (all have free plans): connect the GitHub repository and use build command `npm run build` with output folder `dist`. Set an environment variable `SITE_URL` to your site's address.

## Technical notes

- Astro static site generation, no backend, no database, no paid services.
- Fonts (IBM Plex) and the equation renderer (KaTeX) are bundled with the site, so no outside services are loaded.
- Includes sitemap, link-preview image, structured data, skip link, keyboard and screen-reader support, reduced-motion support and print styles (the Résumé page prints cleanly).
