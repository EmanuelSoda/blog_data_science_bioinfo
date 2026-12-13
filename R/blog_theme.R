# One look for the charts in the R posts. Source it after library(tidyverse).
blog_violet <- "#4a3fd6"
blog_colours <- c("#4a3fd6", "#e0392f", "#2a9d8f", "#e9a100", "#1f2a44",
                  "#d45d9e", "#3b82c4", "#7a9e3a", "#8b5e3c", "#8a8fa3")

theme_blog <- function(base_size = 15) {
  ggplot2::theme_minimal(base_size = base_size) +
    ggplot2::theme(
      panel.grid.minor = ggplot2::element_blank(),
      plot.title = ggplot2::element_text(face = "bold"),
      plot.title.position = "plot",
      # white, so the chart stays readable when the page is dark
      plot.background = ggplot2::element_rect(fill = "white", colour = NA),
      strip.text = ggplot2::element_text(face = "bold")
    )
}

scale_fill_blog <- function(...) ggplot2::scale_fill_manual(values = blog_colours, ...)
scale_colour_blog <- function(...) ggplot2::scale_colour_manual(values = blog_colours, ...)
