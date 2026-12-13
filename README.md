# Itumeleng D. Kgongwane — Portfolio Site

Static, responsive multi-page portfolio built with HTML, CSS and JavaScript.

## Source structure

- `pages/` — page HTML.
- `assets/css/` — shared stylesheet.
- `assets/js/` — navigation, search, content and page behavior.
- `assets/images/` — approved photos and other image assets, grouped by purpose.
- `data/` — published article and LinkedIn content.
- `tools/` — site assembly and sitemap/feed generation scripts.

The build assembles a flat public site in `dist/` so existing page, stylesheet, script and image URLs remain unchanged. Edit files in the source folders, not the generated `dist/` output.

## Pages

- `index.html` — introduction and previews that route visitors to the dedicated pages.
- `about.html` — owner profile and professional perspective.
- `expertise.html` — advisory services and who/what/how/why context.
- `work.html` — six case studies with project context and outcomes.
- `career.html` — education and career timeline with filters.
- `awards.html` — awards and recognition.
- `blogs.html` — searchable local article archive and article reader.
- `insights.html` — curated LinkedIn post previews and links to original posts.
- `resources.html` — reusable engineering-to-investment readiness worksheet.
- `contact.html` — contact details and email-based enquiry form.
- `search.html` — site-wide search across pages, projects, roles and awards.
- `privacy.html` — visitor-facing privacy and browser-storage information.

## Content and assets

All provided career and project information is kept in the relevant page. Selected owner photos are used for the homepage and About portrait, the PGDip milestone, finance studies, a climate-and-finance presentation, and Sappi award events. The 2024 and 2021 award cards use representative photos from a separate Sappi awards event, with captions clarifying that those are not photos of the specific awards. No generic stock or external photos are used.

The site uses a single light theme with a white background, navy navigation and restrained blue accents.

### Photo suggestions and locations

Find a marked location by searching the page source for its placeholder name, such as `data-photo-slot="award-global-gold-2022"`. Save approved photos in `assets/images/portfolio/`; the site uses the matching `images/portfolio/...` path.

| Placeholder name | Picture suggestion |
| --- | --- |
| `home-portrait` | Current professional portrait; vertical crop. |
| `home-lab-research` | Itumeleng at the GIBS PGDip Class of 2024 celebration. |
| `home-mill-process` | Mill, manufacturing equipment or an approved site photograph. |
| `home-speaking-recognition` | Speaking, presenting or receiving recognition. |
| `about-profile` | Professional portrait. |
| `about-lab-research` | Research, trials or technical review. |
| `about-team-leadership` | Team collaboration, mentoring or project leadership. |
| `about-speaking` | Industry discussions, presentations or events. |
| `career-mill-operations` | Manufacturing, mill visits or process improvement. |
| `career-r-and-d` | R&amp;D collaboration, testing or scale-up. |
| `career-education` | Graduation, study or a professional milestone. |
| `career-fordham-finance` | Itumeleng at Fordham Gabelli School of Business in New York. |
| `career-climate-presentation` | Itumeleng presenting on climate-related risks and financial impact. |
| `work-product-development` | Product trials, materials or packaging work. |
| `work-mill-scale-up` | Process equipment, site work or mill operations. |
| `work-collaboration` | Project teams, customer trials or technical reviews. |
| `expertise-technical-review` | Technical review, analysis or process assessment. |
| `expertise-commercial-analysis` | Financial modelling, market analysis or planning. |
| `expertise-speaking` | Presentations, workshops or leadership discussions. |
| `award-global-gold-2022` | Itumeleng at the Sappi Technical Innovation Awards, holding the framed award. |
| `award-general-manager-2024` | Representative Sappi awards-event photo; it is not a photo of this specific award. |
| `award-value-2021` | Representative Sappi awards-event photo; it is not a photo of this specific award. |

Currently marked picture locations are `home-portrait`, `home-lab-research`, `about-profile`, `career-fordham-finance`, `career-climate-presentation` and the three `award-...` entries above. The `home-lab-research` slot shows the supplied PGDip celebration photo, rather than a lab photo. All three Sappi award cards now show supplied event photos; captions identify the 2024 and 2021 images as representative photos from a separate event, not images of those specific awards. Other names in the table are suggestions for future photos and do not yet have a marked location in the page source. The homepage award panel is decorative CSS and has no photo placeholder. Article thumbnails are optional and use the `image` and `imageAlt` fields in `data/content.json`.

The primary navigation links directly to Home, Selected work, Expertise, About, Career, Blogs and Resources. LinkedIn updates and Awards are grouped under More. The only site-wide search form sits below the homepage hero text and portrait and opens the results page. Visitors can return to the homepage to start another search. The contact call-to-action remains visible on larger screens.

The homepage features a branded **Follow on LinkedIn** action, and every page footer includes a labelled LinkedIn follow link alongside email and phone contact icons. LinkedIn is the only social profile currently linked because it is the only profile URL supplied and verified in the site content. Add other social links only after the owner confirms the correct public profile URLs; do not guess handles or link to unrelated accounts.

The Resources page includes a project readiness checklist. Progress is stored only in the visitor’s browser using local storage and is never submitted. Visitors can print the worksheet or save it as a PDF from their browser.

The shared privacy notice is dismissed for the current browser session using session storage. The site currently has no analytics or advertising cookies; its Google Fonts request is described in `privacy.html`.

### Publishing articles and LinkedIn posts

This is a static site deployed through GitHub Actions, so it cannot securely authenticate administrators or save uploads by itself. A real editor for profile, case studies, articles and photos needs a CMS plus an authenticated backend. A Git-backed CMS such as Decap CMS is possible, but it requires an OAuth/authentication service and permissions to be configured before publishing an admin screen. Never put GitHub credentials or access tokens in browser JavaScript. Until that is configured, make approved changes in the repository as described below.

The homepage shows clearly labelled topic placeholders for its blog and LinkedIn preview areas when no posts are available; the dedicated Blogs and LinkedIn pages show a concise empty state instead. These placeholders are replaced automatically by published content. Add approved writing and post previews to `data/content.json`, add any image files under `assets/images/portfolio/`, then commit and push changes to `main`. The Blogs page lists and searches the local article archive, including article body text, and articles open on that page. LinkedIn previews are manually curated and shown on the homepage and LinkedIn page. Do not enter unpublished or unapproved material.

### Site updates and deployment

The publishing channel is the GitHub repository and its Actions deployment workflow, not an in-browser CMS:

1. Edit the relevant page in `pages/` for profile, career, project or navigation changes, or update `data/content.json` for blog and LinkedIn content.
2. Add approved image assets under `assets/images/` and use descriptive alt text.
3. Preview and validate the changes locally, then commit and push them to the `main` branch.
4. The **Build and deploy portfolio** workflow validates JavaScript and JSON, generates the sitemap, robots rules and RSS feed for the GitHub Pages URL, assembles the static site and deploys it.
5. Review the workflow run under the repository’s **Actions** tab. A manual run is also available through **Actions → Build and deploy portfolio → Run workflow**.

For the first deployment, configure the repository’s GitHub Pages publishing source as **GitHub Actions**. Deployment can only be confirmed after the repository’s Pages settings and workflow permissions allow the workflow to run; no browser upload or authenticated editor is provided by this static implementation.

Add an article to the `articles` array in `data/content.json`:

```json
{
  "slug": "engineering-commercial-value",
  "title": "Connecting engineering to commercial value",
  "date": "2026-11-08",
  "category": "Engineering & innovation",
  "excerpt": "A short introduction shown on the home page and Blogs archive.",
  "image": "images/portfolio/article-image.jpg",
  "imageAlt": "A concise description of the photograph",
  "body": [
    "The first paragraph of the article.",
    "The next paragraph of the article."
  ]
}
```

For a LinkedIn preview, add an item to `linkedinPosts` with `date` (`YYYY-MM-DD`), `title`, `excerpt`, and the original LinkedIn post `url`. An optional local `image` path and descriptive `imageAlt` can be included together. Previews are intentionally curated manually: LinkedIn does not provide a public feed that this static site can safely read automatically. The site links visitors to the original post.

The contact form prepares an email in the visitor's email application; this static site does not store submissions. Testimonials should only be published with approved quotes and attributions.

### Sitemap, robots rules and RSS

After the final public HTTPS URL is confirmed, generate `sitemap.xml`, `robots.txt` and `feed.xml` from the repository root:

```sh
node tools/generate-site-files.mjs https://your-public-domain.example
```

The command uses the optional URL path as a deployment prefix when needed, lists pages from `pages/` and published articles from `data/content.json` in the sitemap, and adds published articles to the RSS feed. The generated files are not committed with a placeholder domain. The `site.js` script also sets a canonical URL and Open Graph URL from the deployed HTTPS origin; valid article URLs retain their article query when the article is open.

Once deployed, verify the site in Google Search Console and submit the generated sitemap. Check the generated feed and sitemap against the public deployment. Search engine indexing and ranking are not guaranteed.

## Validation

Build the public site with `node tools/build-site.mjs dist`. Check JavaScript syntax with `node --check assets/js/script.js`, `node --check assets/js/search.js`, `node --check assets/js/content.js`, `node --check assets/js/resources.js`, `node --check assets/js/site.js` and `node --check tools/generate-site-files.mjs`. Validate `data/content.json` and local HTML navigation when publishing content or changing links. Links that look like buttons remain anchor elements for navigation and keyboard accessibility; action controls use actual buttons.
