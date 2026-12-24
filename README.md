# Data science and bioinformatics, explained from the ground up

The source of the blog by [Emanuel Soda](https://github.com/EmanuelSoda) and
[Maria Nucera](https://github.com/MariaRosariaNucera).

**Read it here: <https://vocal-kataifi-b3b529.netlify.app>**

## Posts

| Date | Post |
| --- | --- |
| 2027-02-14 | [The Swipe Right Score](content/post/2027-02-14-swipe-right-score/index.Rmd) |
| 2027-02-14 | [Finding the Genes of Attraction](content/post/2027-02-14-genes-of-attraction-gwas/index.Rmd) |
| 2027-02-14 | [Is Pretty Privilege in Your Genes?](content/post/2027-02-14-hundred-tiny-nudges/index.Rmd) |
| 2027-02-14 | [The Charm Gene](content/post/2027-02-14-charm-gene/index.Rmd) |
| 2026-12-24 | [How Many Dates Until the One?](content/post/2026-12-24-how-many-dates/index.Rmd) |
| 2026-12-14 | [The Pineapple Police](content/post/2026-12-14-pineapple-police/index.Rmd) |
| 2026-12-13 | [Look Before You Predict: Three Ways to Understand 1,600 Films](content/post/2026-12-13-map-of-films/index.Rmd) |
| 2026-12-12 | [Nature's Lottery: Mendelian Randomisation and the Good Cholesterol](content/post/2026-12-12-mendelian-randomisation-hdl/index.Rmd) |
| 2026-06-16 | [Moving Mountains: Optimal Transport from Monge to Single Cells](content/post/2026-06-16-optimal-transport-from-monge-to-single-cells/index.Rmd) |
| 2025-12-22 | [Good King Markov and his island kingdom](content/post/2025-12-22-king-markov-and-his-island-kingdom/index.Rmd) |
| 2024-01-07 | [Can You Fold All Your Socks?](content/post/2024-01-07-can-you-fold-all-your-socks/index.Rmd) |
| 2024-01-04 | [Unraveling the Mystery of the Goat Tower](content/post/2024-01-04-unraveling-the-mystery-of-the-goat-tower-a-probabilistic-approach/index.Rmd) |
| 2024-01-04 | [Solving the Tribonacci Riddle](content/post/2024-01-04-solving-the-tribonacci-riddle-finding-2024-in-the-sequence/index.Rmd) |
| 2023-05-28 | [Navigating the Maze of High-Dimensional Data](content/post/2023-05-28-the-curse-of-dimensionality/index.Rmd) |
| 2022-08-06 | [The One-Line Critic: Can a Computer Guess Your Film?](content/post/2022-08-06-netflix-description-analysis/index.Rmd) |
| 2022-08-03 | [Vehicle speed on different grounds](content/post/2022-08-03-vehicle-speed-on-different-grounds/index.Rmd) |
| 2022-07-15 | [Hello World](content/post/2022-07-15-hello-world/index.Rmd) |

## How it works

The site is built with [Hugo](https://gohugo.io) 0.101.0 and
[blogdown](https://bookdown.org/yihui/blogdown/), and deployed by Netlify.

Each post is an R Markdown file (`index.Rmd`) with R or Python code. It is
knitted on the author's computer into `index.html`, and both files are
committed. Netlify only runs Hugo: it does not run any code.

| Folder | What is in it |
| --- | --- |
| `content/` | posts and the About page |
| `layouts/` | page templates and the interactive shortcodes |
| `static/` | styles and images |
| `themes/hugo-lithium/` | the base theme, with its own licence |
| `Data/` | data used by the older posts |

## Preview the site

With Hugo 0.101.0 installed:

```bash
hugo server
```

## Write or edit a post

Open the project in R, edit `content/post/<date>-<name>/index.Rmd`, then knit it:

```r
blogdown::build_site(build_rmd = "content/post/<date>-<name>/index.Rmd", run_hugo = FALSE)
```

Posts with Python code also need Python, which R reaches through `reticulate`.

## Licence

- **Code** (in the posts, `layouts/` and `static/`): [MIT](LICENSE).
- **Text, figures and drawings** of the posts:
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Reuse them if you
  credit the authors.
- The theme in `themes/hugo-lithium/` and the data in `Data/` belong to their
  own authors and keep their own terms.
