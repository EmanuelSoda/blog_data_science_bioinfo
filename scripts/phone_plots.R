# Phone versions of the plots in the R posts, drawn by re-running each post's own code.
#
#   Rscript scripts/phone_plots.R                      all R posts
#   Rscript scripts/phone_plots.R <post folder> ...    only these
#
# The posts are knitted in a temporary copy, so nothing in content/ changes. Only the pictures
# go to static/images/phone/<post folder>/, under the same names as the wide ones.

root <- normalizePath(file.path(dirname(sub("--file=", "", grep("--file=", commandArgs(), value = TRUE))), ".."))
width <- 4.2  # inches: at this width 11 pt of text is about 11 px on a phone

# post -> chunk height in inches, by figure name, where the default does not look right
heights <- list(
  "2022-07-15-hello-world" = c(),
  "2022-08-03-vehicle-speed-on-different-grounds" = c(),
  "2022-08-06-netflix-description-analysis" = c("unnamed-chunk-9" = 13),
  "2023-05-28-the-curse-of-dimensionality" = c(),
  "2024-01-04-unraveling-the-mystery-of-the-goat-tower-a-probabilistic-approach" = c(),
  "2024-01-07-can-you-fold-all-your-socks" = c(),
  "2026-12-13-map-of-films" = c(),
  # same shape as the wide pictures: height = 4.2 * wide height / 6
  "2027-03-01-datasaurus" = c("bars" = 2.8, "points" = 2.03, "all" = 6.44, "violins" = 2.8),
  "2026-12-21-colour-palettes" = c("default" = 2.8, "deutan" = 2.8, "grey" = 2.8, "kinds" = 1.68, "compare" = 1.96, "final" = 4.2)
)

# Figures from code that does not give the same result twice (NMF, UMAP). A redraw could say
# something else than the text, so phones keep the wide picture.
unstable <- list(
  "2026-12-13-map-of-films" = c("unnamed-chunk-9-1.png", "unnamed-chunk-10-1.png", "unnamed-chunk-13-1.png"),
  "2023-05-28-the-curse-of-dimensionality" = c(
    "unnamed-chunk-4-1.png", "unnamed-chunk-5-1.png", "unnamed-chunk-5-4.png",  # random sample, UMAP
    "unnamed-chunk-6-1.png", "unnamed-chunk-9-1.png"),                          # text cut off when narrow
  "2022-08-06-netflix-description-analysis" = c(
    "unnamed-chunk-17-1.png", "unnamed-chunk-18-1.png", "unnamed-chunk-20-1.png", "unnamed-chunk-21-1.png",  # model scores
    "unnamed-chunk-8-1.png")                                                    # text cut off when narrow
)

# post -> text swaps in the code that make a figure fit a narrow screen
swaps <- list(
  "2024-01-04-unraveling-the-mystery-of-the-goat-tower-a-probabilistic-approach" = list(c(
    'labs(x = "# of goat on the roof"',
    'scale_x_discrete(breaks = seq(0, 40, 5)) + theme(legend.position = "bottom") + labs(x = "# of goat on the roof"'))
)

posts <- commandArgs(trailingOnly = TRUE)
if (length(posts) == 0) posts <- names(heights)

scratch <- tempfile("phone")
dir.create(scratch)
for (folder in c("R", "Data")) if (dir.exists(file.path(root, folder))) file.copy(file.path(root, folder), scratch, recursive = TRUE)

for (post in posts) {
  local({
    source_dir <- file.path(root, "content/post", post)
    work <- file.path(scratch, "content/post", post)
    dir.create(work, recursive = TRUE)
    file.copy(file.path(source_dir, "index.Rmd"), work)

    html <- paste(readLines(file.path(source_dir, "index.html"), warn = FALSE), collapse = "\n")
    wanted <- regmatches(html, gregexpr("figure-html/[^\"]+\\.png", html))[[1]]
    wanted <- setdiff(basename(wanted), unstable[[post]])

    code <- sprintf("
      invisible(Sys.setlocale('LC_COLLATE', 'en_US.UTF-8'))  # sort letters as the posts were knitted
      knitr::opts_hooks$set(fig.width = function(options) {
        options$fig.width <- %s
        tall <- options$fig.height
        options$fig.height <- if (tall >= 8) tall * 0.8 else 4
        h <- c(%s)[options$label]
        if (length(h) && !is.na(h)) options$fig.height <- unname(h)
        options$dpi <- 250
        options$fig.retina <- 1
        options
      })", width, paste(sprintf("'%s' = %s", names(heights[[post]]), heights[[post]]), collapse = ", "))
    lines <- readLines(file.path(work, "index.Rmd"), warn = FALSE)
    lines <- gsub("base_size *= *[0-9]+", "base_size = 11", lines)
    for (swap in swaps[[post]]) {
      stopifnot(any(grepl(swap[1], lines, fixed = TRUE)))
      lines <- sub(swap[1], swap[2], lines, fixed = TRUE)
    }
    # the theme's own default size is for wide charts too
    theme <- file.path(scratch, "R/blog_theme.R")
    writeLines(sub("base_size = 15", "base_size = 11", readLines(theme), fixed = TRUE), theme)
    start <- which(lines == "---")[2]
    lines <- append(lines, c("```{r phone-setup, include=FALSE}", code, "```"), after = start)
    writeLines(lines, file.path(work, "index.Rmd"))

    old <- setwd(work)
    on.exit(setwd(old))
    knitr::opts_chunk$restore()
    knitr::opts_hooks$restore()
    knitr::opts_knit$set(base.dir = paste0(work, "/"))
    knitr::opts_chunk$set(fig.path = "figure-html/", screenshot.force = FALSE, error = FALSE)
    knitr::knit("index.Rmd", output = "phone.md", quiet = TRUE, envir = new.env(parent = globalenv()))

    out <- file.path(root, "static/images/phone", post)
    dir.create(out, recursive = TRUE, showWarnings = FALSE)
    drawn <- file.exists(file.path("figure-html", wanted))
    file.copy(file.path("figure-html", wanted[drawn]), out, overwrite = TRUE)
    message(post, ": ", sum(drawn), " of ", length(wanted), " drawn",
            if (any(!drawn)) paste0("; missing ", paste(wanted[!drawn], collapse = ", ")))
  })
}
