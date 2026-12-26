# Mohammed Shaham — Creative AI Frontend Developer

Version 2 of the personal portfolio for a frontend developer in Kottakkal, Kerala. It includes four case studies, two planned concepts, an interactive development workflow and personal photography. AI engineering is a future direction.

[Version 2 screenshots](docs/screenshots/v2/) · [Dark desktop](docs/screenshots/v2/dark-1440/hero.webp) · [Light mobile](docs/screenshots/v2/light-390/hero.webp) · [Project showcase](docs/screenshots/v2/dark-1440/work.webp)

## Local development

Use Node.js 22.12+ or a newer supported release and npm. From the project root run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. On Windows, `npm.cmd` also works from PowerShell. Stop the server with Ctrl+C in that terminal.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run the local Vite server |
| `npm run lint` | Check JavaScript and JSX |
| `npm run build` | Create the static site in `dist/` |
| `npm run preview` | Serve the most recent production build locally |

## Structure

```text
src/
  components/
    layout/     navigation and theme controls
    motion/     signature opening and scroll effects
    ui/         common actions, signature, screenshot previews
  data/         identity, content, visibility and media paths
    hooks/        route scroll position and motion lifecycle
  pages/        home and project case studies
  sections/     editorial content, showcase and lightbox
  styles/       layout, themes, learning sections and projects
public/
  fonts/        self-hosted WOFF2 fonts and licenses
  images/       optimized photos, objects and future screenshots
  resume/       location for a real PDF
docs/
  screenshots/  rendered desktop and mobile views
  imagery.md    asset origins, edit prompts and brand notes
```

React, React Router and Vite handle the application. Tailwind utilities complement the editorial CSS. Lucide supplies UI icons. The type system uses Inter for display type, Manrope for prose and IBM Plex Mono for metadata.

## Content guide

| File under `src/data` | Contents |
| --- | --- |
| `profile.js` | Name, wordmark, headline lines, biography, education, location, email, social profiles, photos, signature strokes, resume path and search metadata |
| `siteConfig.js` | Edition, production origin and section visibility |
| `projects.js` | Project groups, statuses, case-study notes, verified stacks, links and screenshots |
| `skills.js` | Capabilities, grouped tools, workflow examples and public repositories |
| `journey.js` | Education, learning, goals, photo positions and future interests |
| `gallery.js` | Lightbox pictures and interests |
| `certificates.js` | Optional credentials |

### Add project screenshots and live URLs

1. Put real desktop and mobile screenshots under `public/images/projects/`. WebP or AVIF works well. Remove private account details and credentials from captures.
2. Set `screens.desktop` and `screens.mobile` in the relevant record in `projects.js`. Each takes `{ src, alt, width, height }`. Set `screens.details` to an array of additional screenshots, with optional `caption`. Those appear below the case-study notes.
3. Optionally set `previewColor` to a background hex color from the application. Set `github` and `live` to confirmed public URLs. Empty links and optional case-study fields are hidden. An empty screenshot slot displays its pending label.
4. Add verified role, flow and evidence to the optional `role`, `flow` and `study` fields as available. The groups are `featured`, `building` and `concept`. Records with a unique `slug` have a route at `/work/<slug>`. The first featured project is the flagship.

### Resume and certificates

- Copy the real PDF into `public/resume/`. Set `profile.resume` to the matching public path, for example `/resume/mohammed-shaham.pdf`. Leave the field empty until the file exists. Test the download from both the header and footer.
- Put certificate images under `public/images/certificates/`. Add objects with `title`, `issuer`, `date`, `image` and optional verification `url` to `certificates.js`. Enable `sections.certificates` in `siteConfig.js`. Both the switch and at least one record are required.

### Photography and brand

- The three personal originals and the edited hero are in `public/images/profile/`. The hero is an AI-assisted monochrome variation of the outdoor photo. The full-body photograph remains available in the gallery. To change the hero, replace the two hero assets or point `photos.hero` to a different local pair and update its alt text. Review the mobile and desktop crops.
- The hero has a 640px wide small version and a 1122px main image. The professional portrait uses 560px and 1107px widths. The gallery uses 560px and 960px widths. Update width descriptors when exporting different sizes. Preserve the aspect ratio and remove location metadata from new photos.
- Add coding, football or lifestyle photos to `public/images/gallery/` and append entries with `title`, `src`, `alt`, `width` and `height` to `gallery.js`. Optional `small` and `smallWidth` enable responsive loading. Add a dedicated education photo to the Betterinu entry in `journey.js` using `photo: { src, alt, width, height }`. The lightbox displays the original photo colors.
- The public mark is a custom SVG variation of the supplied handwriting. Change `profile.signature.viewBox` and its `strokes` in pen order to revise it. Use brand artwork instead of a private signing specimen. See [image sources and prompts](docs/imagery.md).

### Themes, motion and accessibility

The inline theme bootstrap in `index.html` checks local storage and then system preference before paint. The theme toggle persists `theme` across visits. Color values and layout rules live in `src/styles/base.css`. The native scrolling system respects reduced motion. The intro skips direct anchors and uses the session storage key `brand-intro`. A fresh session plays the multi-stroke signature followed by the masked hero reveal, finishing at 1.42 seconds.

GSAP and ScrollTrigger load on first scroll or direct anchor navigation. IntersectionObserver triggers a small reveal for previews that are still below the viewport. The gallery uses a native modal dialog with arrow keys, Escape, swipe and focus return. The workflow supports arrow navigation. Clipboard access requires localhost or HTTPS.

## Deployment

1. Set `site.origin` to the real HTTPS origin without a trailing slash for absolute Open Graph and canonical links. Vite emits page-specific HTML metadata for the homepage and each case study.
2. Run lint and build. Deploy **only `dist/`** at the site root. No server-side API or secret is needed. All files in `public/` are copied into the build.
3. Serve static files first. Map `/work/<slug>` to `/work/<slug>.html`, then fall back to `/index.html` for other application routes. The included `public/_redirects` handles this on Netlify. Update those entries when adding or renaming case study routes.
4. Test direct refreshes on `/work/betterinu-football-league`, `/work/netflix-clone`, `/work/user-admin` and `/work/sportify`. Confirm project and contact destinations, copy email, lightbox controls, theme persistence and reduced motion on the deployed site.
