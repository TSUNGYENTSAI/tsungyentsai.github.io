# tsungyentsai.github.io

Personal site of Tsung-Yen Tsai (蔡宗諺) — systems-oriented engineer for
physical-world automation: robotics, simulation, optimization.

Static HTML, no build step. Career facts are sourced from my private career
repository (claims-controlled wording); correct those sources before updating
the website. Homepage copy and layout are authored in `index.html`.

## Pages

| Page | Content |
| --- | --- |
| `index.html` | Introduction, experience, selected projects, three articles |
| `projects/` | One page per project: problem, method, results, limits |
| `writing.html` | All articles by subject; articles in Chinese are marked |
| `posts/` | The articles |
| `resume.html` | Generated, see below |

The homepage puts the person first: professional background comes before personal projects.
A project gets a picture, one question and one line of topics there. Everything else,
including films, demos and results, belongs on its project page.

**Add a project:** copy one `<article class="project">` in `index.html` and one page in
`projects/`. Put a clip (MP4, no sound, 16:9), a poster (WebP) and a 1200 × 630 sharing image
(JPG) in `assets/media/`. Say what the project is (for example "Independent research ·
Simulation"). With an odd number of projects the last card lies across the row by itself. The
project page opens with the main finding, and gives the conditions next to every result. Results
come from what the project repository has published.

**Add an article:** add it to `writing.html`.

`javascripts/site.js` plays each clip once when it is on screen, one at a time, and adds the
Play, Pause and Replay button. It also opens "Experience in detail" for links to `#career-history`.
With reduced motion or data saving it waits for Play; without JavaScript the native
controls remain. The clips are crops of the films in the local repository `project-video`:
`situation-aware/one-line` (0:00 to 0:17), `mapf-splice/deadlock` (0:03 to 0:18) and
`cube-asrs/long` (0:00 to 0:08).

## Writing workflow

- `planning/`: tracked article-series plans and writing decision records.
- `drafts/`: local working drafts; intentionally gitignored.
- `posts/`: published HTML articles.

## Visual style

The homepage and articles follow the warm-white / muted-green
[Personal Visual System](https://github.com/TSUNGYENTSAI/personal-visual-system)
(specification 1.4). Breakpoints follow the guide: 960 px and 640 px. Shared tokens, typography, responsive layout, and
keyboard focus states live in `stylesheets/styles.css`; homepage layout is
scoped to `.home-page` in `stylesheets/homepage.css`. Existing article
figures live in `stylesheets/article-figures.css` and use the same tokens.

Lato Regular, Bold, and Italic are served locally from `assets/fonts/` under
the included OFL license. Chinese text falls back to Noto Sans TC when
installed, then PingFang TC or Microsoft JhengHei. No font CDN is required.

Preview locally with `python3 -m http.server 8765 --bind 127.0.0.1` and open
`http://127.0.0.1:8765/`. Check the homepage, the project pages, `writing.html` and the articles
at 1440, 768, and 390 px widths after changing shared styles. Wide article
tables scroll within their own containers; comparison tables stack on mobile.

Articles link to `#writing`, `#career`, `#career-history` and `#thinking` on the homepage;
keep these ids. The portrait is `assets/images/yen-cutout.webp`, a smaller copy of `yen-cutout.png`, which was made with built-in ImageGen from `assets/images/yen.jpg`
(prompt in `assets/images/yen-cutout.prompt.txt`).

Article pages keep their existing sticky left sidebar on desktop;
at 960 px and below it returns to compact top navigation. Homepage changes do
not require edits to article content or shared styles.

Resume links point to `resume.html`, an HTML reading version
with local fonts, a mobile layout, and a PDF download button. Its content comes
from `career/90_generated/resumes/general/general.html`. The download at
`assets/resume/tsung-yen-tsai-general.pdf` is a byte-for-byte copy of the latest checked General PDF from
`career/90_generated/resumes/general/Tsung-Yen Tsai - General.pdf`, built from
`career/50_career_assets/role_positioning/resume_variants/general.yaml`.
After updating that source, regenerate and visually verify its HTML/PDF in the
career repository, then run `python3 tools/sync_general_resume.py` in this
website repository. The script owns web presentation and synchronizes both
artifacts. Do not edit generated `resume.html` or the PDF copy directly.

The website refines the source palette with neutral charcoal text (`#303438`)
and gray supporting text (`#666A70`). Headings and navigation use neutrals;
gray-blue identifies text links. Project pages use deep green for the main action, with thin dividers and open layouts.
Article pages retain their existing spacing and interaction treatment.
