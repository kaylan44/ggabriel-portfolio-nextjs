---
name: add-project
description: Guide to add a new project to the portfolio. Reads the project code if available, takes automated screenshots, lets the user pick which ones to use, shows a full recap for confirmation, then updates config/projects.ts, locales/fr.ts, locales/en.ts.
---

You are helping add a new project to Guillaume Gabriel's portfolio.

## Step 1 — Gather required info

Ask the user in a **single message** for:

- **id** — kebab-case slug, e.g. `my-project`
- **companyName** — display name, e.g. `My Project`
- **websiteLink** — the live URL to screenshot
- **type** — `"Personal"` or `"Professional"`
- **category** — one or more of: `"Full Stack"`, `"Frontend"`, `"Backend"`, `"UI/UX"`, `"Web Dev"`, `"Mobile Dev"`, `"DevOps"`, `"Shopify"`, `"Data Viz"`
- **techStack** — from `ValidSkills` in `config/constants.ts`
- **githubLink** — optional GitHub repo URL or local path to the project code
- **startDate** / **endDate** — format `YYYY-MM-DD`

Also ask: **"Is the project code available somewhere? (GitHub URL or local path)"**
If yes, you will read it to auto-fill descriptions, tech stack and bullets.

## Step 2 — Read the project code (if available)

If the user provides a GitHub URL or local path:

**GitHub URL:**
- Use WebFetch or the GitHub MCP to read, in order: `CLAUDE.md`, `README.md`, `package.json`, main entry files.
- `CLAUDE.md` takes priority — it often contains architecture decisions, tech choices, and feature summaries written for Claude specifically.
- Extract: tech stack (from dependencies), project purpose, main features, any notable architectural decisions.

**Local path:**
- Read, in order: `CLAUDE.md`, `README.md`, `package.json` (or equivalent), then skim the main source files.
- `CLAUDE.md` takes priority — treat it as the most authoritative source of project context.
- Extract: tech stack, project purpose, main features, architecture notes.

Use what you learn to **pre-fill**:
- `techStack` (verify against `ValidSkills` in `config/constants.ts`)
- `shortDescription` (FR + EN)
- `detailsdesc` — 2–3 sentence paragraph (FR + EN)
- `bullets` — 3–5 bullet points (FR + EN)

If no code is available, ask the user to provide these texts directly.

## Step 3 — Take screenshots automatically

Load Chrome browser tools via ToolSearch before use:

```
ToolSearch: select:mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__navigate,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__javascript_tool,mcp__claude-in-chrome__tabs_create_mcp
```

### 3a — Open the site and prepare

1. Navigate to `websiteLink`.
2. Wait for full load: use `javascript_tool` to check `document.readyState === 'complete'`.
3. **Hide scrollbars** — inject via `javascript_tool` before every screenshot:
   ```js
   document.documentElement.style.setProperty('scrollbar-width', 'none');
   const s = document.createElement('style');
   s.textContent = '::-webkit-scrollbar { display: none !important; width: 0 !important; }';
   document.head.appendChild(s);
   ```
4. Set viewport to **1440 × 900** for desktop shots.

### 3b — Take at least 5 screenshots

For each screenshot:
- Scroll to the section with `javascript_tool`: `window.scrollTo({ top: <offset>, behavior: 'instant' })`
- **Re-inject the scrollbar CSS** after each scroll (SPAs may reset it)
- Capture with the `computer` tool (screenshot action)
- Save each file directly to `public/projects/<id>/` with a descriptive name: `<id>-hero.png`, `<id>-features.png`, `<id>-about.png`, `<id>-cta.png`, `<id>-footer.png`, etc.

Suggested coverage (adapt to the actual site):
1. **Hero / above the fold** — `scrollTop: 0`
2. **Second section** — first content block
3. **Middle section** — features, services, or gallery
4. **Lower section** — testimonials, pricing, or CTA
5. **Footer area**
6. *(Bonus)* Any visually distinctive section
7. *(Bonus)* Mobile view at 390 px width

### 3c — Present screenshots to the user

Display all screenshots inline and ask in a **single message**:

```
📸 Screenshots taken (N total):

1. <id>-hero.png       — Hero section
2. <id>-features.png   — Features grid
3. <id>-about.png      — About / story
4. <id>-cta.png        — CTA block
5. <id>-footer.png     — Footer
6. <id>-mobile.png     — Mobile view (390 px)

Which screenshot should be the **project card cover** (shown on the projects list page)?
Which screenshots should appear in each **tab** inside the project detail page?
  → Tab 1: title + screenshot number(s)
  → Tab 2: title + screenshot number(s)
  → Tab 3: title + screenshot number(s)  [optional]

Example answer: cover=1, tab1="Desktop Overview" images=1,2, tab2="Mobile" images=6
```

**Wait for the user's answer before continuing.**

## Step 4 — Full recap before writing any code

Once you have all info (screenshots chosen + text content), show a complete recap and ask for confirmation:

```
─────────────────────────────────────────
  RECAP — ready to add to the portfolio
─────────────────────────────────────────
id:            <id>
companyName:   <companyName>
type:          <Personal|Professional>
category:      <…>
techStack:     <…>
websiteLink:   <…>
githubLink:    <… or none>
startDate:     <YYYY-MM-DD>
endDate:       <YYYY-MM-DD>

Cover image:   <filename>

Tabs:
  Tab 1 — "<title>"  →  <filename(s)>
  Tab 2 — "<title>"  →  <filename(s)>
  Tab 3 — "<title>"  →  <filename(s)>  [if any]

Short description (FR):
  <text>
Short description (EN):
  <text>

Details paragraph (FR):
  <text>
Details paragraph (EN):
  <text>

Bullets (FR):
  • <bullet 1>
  • <bullet 2>
  …
Bullets (EN):
  • <bullet 1>
  • <bullet 2>
  …

Files that will be modified:
  • config/projects.ts
  • locales/fr.ts
  • locales/en.ts
  • public/projects/<id>/  (images already saved)
─────────────────────────────────────────
✅ Confirm to write  |  ✏️ Tell me what to change
```

**Do not write any code until the user confirms.**
If the user asks for changes, update the recap and ask again.

## Step 5 — Save chosen screenshots

After confirmation:
- Keep only the selected screenshots in `public/projects/<id>/`
- Delete unused ones to keep the folder clean

## Step 6 — Update `config/projects.ts`

### 6a — Add import statements at the top (after the other project imports)

```ts
import <camelId>Cover from "@/public/projects/<id>/<cover-file>";
import <camelId>Tab1 from "@/public/projects/<id>/<tab1-file>";
// …one import per selected image
```

### 6b — Insert the project object **at the top** of the `return [...]` array in `createProjects()`

```ts
{
  id: "<id>",
  companyName: "<companyName>",
  type: "<Personal|Professional>",
  category: [/* ValidCategory[] */],
  shortDescription: i18n('projects.<id>.description'),
  websiteLink: "<url>",
  githubLink: "<url>",          // omit if none
  techStack: [/* ValidSkills[] */],
  startDate: new Date("<YYYY-MM-DD>"),
  endDate: new Date("<YYYY-MM-DD>"),
  companyLogoImg: <camelId>Cover,
  pagesInfoArr: [
    {
      title: "<Tab 1 title>",
      description: i18n('projects.<id>.tab1desc'),
      imgArr: [<camelId>Tab1],
    },
    // repeat for each tab chosen by the user
  ],
  descriptionDetails: {
    paragraphs: [i18n('projects.<id>.detailsdesc')],
    bullets: [
      i18n('projects.<id>.bullet1'),
      // …
    ],
  },
},
```

## Step 7 — Update `locales/fr.ts`

Add a block grouped with the other project keys:

```ts
'projects.<id>.description': "<FR short description>",
'projects.<id>.tab1desc': "<FR tab 1 description>",
// one key per tab
'projects.<id>.detailsdesc': `<FR paragraph>`,
'projects.<id>.bullet1': "<FR bullet>",
// …
```

## Step 8 — Update `locales/en.ts`

Same structure as FR, with English copy.

## Step 9 — Verify

1. Run `npx tsc --noEmit` to check for TypeScript errors.
2. Fix any errors before reporting done.
3. Show a final summary: files changed, screenshots saved, i18n keys added.

## Rules

- **Always hide scrollbars** before every screenshot — re-inject the CSS after each scroll.
- Screenshots must be saved directly to `public/projects/<id>/`; never use temp paths.
- **Never write any code before the user confirms the recap.**
- Always add the new project **first** in the `return [...]` array.
- All i18n keys follow the pattern `projects.<id>.<key>`.
- If a tab uses an Arcade embed or video, set `imgArr: []` and add `arcadeSrc` or `videoSrc`.
- Do not add `githubLink` if none is provided.
- Use exact types from `config/constants.ts` for `ValidCategory`, `ValidSkills`, `ValidExpType`.
- Never invent filenames — use the actual names of files you saved.
