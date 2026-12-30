# Alex Foster: portfolio

Plain HTML and CSS, with no build step. Live at <https://afost16.github.io/alexfoster/>.

## Structure

```
index.html                       Home page
designing-with-dynamics.html     Case study: Designing with Dynamics
rockman.html                     Case study: PBS KIDS
assets/
  css/
    base.css                     Shared by every page: colors, type, layout
    <page>.css                   Rules for one page, loaded after base.css
  js/
    case-study-nav.js            Side navigation on case studies
    back-link.js                 Back link on case studies: returns to the same spot on the home page
  documents/
    alex-foster-resume.pdf       Linked from the home page. Replace the file to update it, keeping the name.
  images/
    home/  publications/         Home page images
    <case-study>/                One folder per case study
    _unused/                     Not used by any page
```

Pages stay at the top level because their file names are their public URLs. Renaming one breaks existing links to it.

## Preview

Open `index.html` in a browser.

## Publish

GitHub Pages publishes whatever is on `main`. Work on a branch, check it locally, then merge.

## Add a case study

1. Copy an existing case study page and its stylesheet, and give both the same new name.
2. Put its images in `assets/images/<name>/`.
3. Add a card to the "Selected Work" section of `index.html`.
4. Point the "Next case study" link at the bottom of an existing case study to the new page.

## Conventions

- File names are lowercase with hyphens, and paths are case-sensitive once published.
- Styles go in `assets/css/`, not in the HTML.
- GitHub Pages skips folders that start with an underscore, so `_unused/` stays in the repo but off the site.
