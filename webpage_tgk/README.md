# Thommen George Karimpanal | Academic website

This static site works on GitHub Pages with no build step or dependency installation. Open `index.html` in a browser for a local preview. The publication list also works with JavaScript disabled. JavaScript adds publication filters and rotates the homepage announcements. With JavaScript disabled, all announcements are displayed together.

## Deploy to GitHub Pages

1. Put the contents of this folder at the root of the site's repository. Include the hidden `.nojekyll` file.
2. In the repository, open **Settings → Pages** and select **Deploy from a branch**.
3. Select the default branch and **/(root)**, then save. GitHub shows the site URL after the deployment succeeds.

The site's relative links support an account site such as `gkthom.github.io` and a project site under another repository name. [GitHub Pages publishing documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Update content

- Edit the announcement slots inside `#announcement-list` in `index.html`. There are ten slots. To publish a spare slot, fill in its date and text, add a link if needed, then remove `hidden` from its opening `<li>`. The rotation and count include only published slots.
- Edit `about.html` for biography, affiliations, appointments and education.
- Edit `research.html` for research themes, highlights and grants.
- Edit `publications.html` for the searchable bibliography. The filter reads each entry's `data-publication-year` attribute.
- Edit `teaching.html` for courses, research enquiries and supervision.
- Edit `professional.html` for awards, conference service and outreach.
- Edit `projects.html` for engineering projects, talks and demos.
- Update the shared navigation links on all HTML pages if you add or rename a page.
- `assets/site.css` contains the site styles. `assets/site.js` draws the homepage illustration, rotates the announcements and handles publication filtering.
- Hedvig Letters Serif is served from `assets/fonts/` under the included SIL Open Font License. It is used for headings.

## Source profiles

- [Personal website](https://www.thommengk.com/)
- [Deakin Experts](https://experts.deakin.edu.au/49747-thommen-george-karimpanal)

The bibliography links to individual papers and the complete external indexes. Dates and titles awaiting confirmation have been omitted from the public biography.
