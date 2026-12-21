# Blog guide for Claude

This blog is written by Emanuel Soda and Maria Nucera. Both of us use Claude on it.
Follow this guide so the blog stays consistent, whoever is writing.

Before making anything new, open the nearest existing post or page and match it.
If this guide and the existing posts disagree, say so and ask.

## Writing

- A post is a light story. Explain every result and number inside the story, not as a textbook note.
- Give the idea first, then the technical word.
- Every number in the text must match the printed output. Use inline code where you can, then read the rendered page.
- Claims stay as strong as the experiment: one run, one slide or a toy model is said as such.

## Every post has

- A three-line `short:` box in the front matter: question, how, answer.
- A "guess first" box.
- Hover definitions for technical terms (`static/js/glossary.js`, English and Italian).
- A description, and alt text on every picture.
- An animated cover in `static/images/covers/` and a 1200x630 PNG in `static/images/social/`.
- Its topics under `params.topics` in `config.yaml`.
- An Italian version, `index.it.html`, which is edited by hand. Change both languages together.
- A row in the README table once published.

## Look

- Follow Apple's Human Interface Guidelines for every layout, table, figure and widget.
- One exception: the glass is **clear, never frosted**. No extra blur, no tinted or opaque fill.
- A results table is a rounded card (`.ins` in `static/css/grid.css`), never a bare Markdown table.
- "Remember" and take-home boxes use `.defbox`.
- Respect dark mode and reduced motion.

## Plots

- One dot (or other mark) per run, the average in black with its 95% confidence interval, no end caps.
- Bold value labels, a boxed frame, no gridlines, no text column on the right.
- Row labels: the name, with a short muted hint.
- Labels never overlap marks or lines.
- A drawing that shows the same things twice has the same kinds and counts on both sides.
- Try a new plot design as an image first. Put it in the post once the author likes it.
- Phones get their own narrow version in `static/images/phone/<post folder>/`, with the same file name
  as the wide picture. After re-knitting a Python post, run `python scripts/phone_plots.py`
  and look at the results. Other Python posts use the same script; R posts use
  `Rscript scripts/phone_plots.R`. Plots that come out differently on every run keep the wide picture.

## Building

- Hugo **0.101.0**. Netlify only runs Hugo, so knit on your computer and commit `index.Rmd` **and** `index.html`
  (plus its figures).
- Preview drafts and future posts with `hugo server -D -F`. The live site shows neither.
- Re-knitting can rename figures. Check the Italian page afterwards.
- Interactive plots load the small "basic" plotly library (see `layouts/_default/single.html`).
  It does scatter, bar and pie only.

## Do not, without being asked

- Commit, push or publish.
- Unhide a post. Drafts, future dates and `_build: render: never` are on purpose.
- Edit or re-knit the other author's posts.
- Commit `.omc/` or `design-mockups/`.
