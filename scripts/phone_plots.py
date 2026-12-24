"""Phone versions of the plots in the Python posts, drawn from each post's own code.

Run after re-knitting a post:  python scripts/phone_plots.py [part of a post folder name ...]
The R posts have their own script, scripts/phone_plots.R.
Writes static/images/phone/<post folder>/<same file name as the wide picture>.
layouts/_default/single.html shows them instead of the wide ones on narrow screens.
"""
import importlib.util, json, os, re, shutil, sys, tempfile

# Recent macOS refuses conda's libgfortran; scipy ships a good copy. The path is only read at
# start-up, so set it and start again.
_scipy = importlib.util.find_spec("scipy")
_libs = os.path.join(os.path.dirname(_scipy.origin), ".dylibs") if _scipy else ""
if sys.platform == "darwin" and os.path.isdir(_libs) and os.environ.get("DYLD_LIBRARY_PATH") != _libs:
    os.environ.update(DYLD_LIBRARY_PATH=_libs, KMP_DUPLICATE_LIB_OK="TRUE")
    os.execv(sys.executable, [sys.executable] + sys.argv)

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = 4.2  # inches: at this width 11 pt of text is about 11 px on a phone

# chunk name -> text swaps that make its figure narrow (side-by-side panels get stacked)
PART1 = {
    "scatter": [("figsize=(7.5, 5.2)", f"figsize=({W}, 4.8)"),
                ('fontsize=11, loc="upper left")', 'fontsize=9.5, loc="upper left", ncol=3, columnspacing=0.2, handletextpad=0)\nax.set_ylim(None, 1.55)')],
    "crowd-plot": [("figsize=(8.4, 5.0)", f"figsize=({W}, 5.4)"), ("ax.set_xticks(pieces)", "ax.set_xticks(pieces[::2])"),
                   ("ax.set_ylim(-4, 112)", "ax.set_ylim(-4, 135)"), ("fontsize=10.5", "fontsize=9"), ("ax.text(20.4, 44, bar_text", "ax.text(-0.6, 53, bar_text"),
                   ('fontsize=11, ha="right")', 'fontsize=10, ha="left")'),
                   ('fig.savefig("../../../static/images/pineapple/" + file, dpi=200, facecolor="white")', "keep(file, fig)")],
    "histograms": [("figsize=(7.5, 6)", f"figsize=({W}, 6)")],
    "zoom": [("figsize=(7.5, 3.8)", f"figsize=({W}, 3.8)")],
}
PART2 = {
    "detective-fig": [("figsize=(7.5, 3.3)", f"figsize=({W}, 3.8)")],
    "curves": [("figsize=(7.5, 4.6)", f"figsize=({W}, 4.4)")],
    "two-pizzas": [("plt.subplots(1, 2, figsize=(10, 6), sharex=True)", f"plt.subplots(2, 1, figsize=({W}, 10), sharex=True)")],
    "distributions": [("plt.subplots(1, 2, figsize=(10, 5), sharey=True)", f"plt.subplots(2, 1, figsize=({W}, 8))"),
                      ('"attention weight" if label == "guilty" else ""', '"attention weight"'),
                      ("kinds)\n    _ = ax.set_yscale", "kinds, fontsize=9.5)\n    _ = ax.set_yscale")],
    "wanted": [("figsize=(7.5, 5.4)", f"figsize=({W}, 4.4)")],
}
PART3 = {"ham-curve": [("figsize=(7.5, 4.8)", f"figsize=({W}, 4.8)"),
                       ('loc="center right", bbox_to_anchor=(1, 0.55)', 'loc="upper left"'), ("fontsize=11,", "fontsize=10,")]}

# The other Python posts. "" stands for the chunk without a name.
ISLANDS = {
    "Island": [("figsize=(10, 10)", f"figsize=({W}, {W})"), ("fontsize=20", "fontsize=12")],
    "vis": [("figsize=(10, 10)", f"figsize=({W}, {W})")],
    "": [("plt.figure()", f"plt.figure(figsize=({W}, 3.6))")],
}
TRANSPORT = {
    "toy_vis": [("plt.subplots(1, 3, figsize=(15, 4))", f"plt.subplots(3, 1, figsize=({W}, 10.5))")],
    **{name: [("figsize=(7, 6)", f"figsize=({W}, 4.4)")] for name in ("sim_vis", "coupling_vis", "fate_vis")},
}
RANDOMISATION = {"plot": [("fig, ax = plt.subplots()", f"fig, ax = plt.subplots(figsize=({W}, 5.0))"),
                          ("fontsize=11.5, va=", "fontsize=9.5, va="), ("fontsize=12, labelcolor", "fontsize=9.5, labelcolor"), ("end + 0.028", "end + 0.036")]}


# the Italian copies are saved by the same chunks, so they come out narrow too
DATES = {
    "curve": [("figsize=(7.5, 4.8)", f"figsize=({W}, 4.4)"), ("range(0, 20, 2)", "range(0, 20, 3)"),
              ("ax.text(12.4, 0.51, names[0], fontsize=12", "ax.text(9.6, 0.62, names[0], fontsize=11"), ("ms=5", "ms=4"), ("ax.text(7, 0.29,", "ax.text(7, 0.21,"),
              ('italian.savefig("../../../static/images/dates/curve-it.png", dpi=150)', 'keep("curve-it.png", italian)')],
    "plans": [("figsize=(9, 5)", f"figsize=({W}, 4.8)"),
              ("ax.text(-0.025, y - 0.12, name, transform=at, ha=\"right\", va=\"center\", fontsize=12.5", "ax.text(0.03, y - 0.42, name, transform=at, ha=\"left\", va=\"center\", fontsize=11.5"),
              ("ax.text(-0.025, y + 0.16, hint, transform=at, ha=\"right\", va=\"center\", fontsize=11", "ax.text(0.03, y - 0.25, hint, transform=at, ha=\"left\", va=\"center\", fontsize=10"),
              ("np.linspace(-0.13, 0.13, 10)", "np.linspace(0, 0.2, 10)"), ("[y, y], color", "[y + 0.1] * 2, color"),
              ("ax.scatter(v.mean(), y,", "ax.scatter(v.mean(), y + 0.1,"), ("ax.text(v.max() + 0.025, y,", "ax.text(v.max() + 0.035, y + 0.1,"),
              ("ax.set_ylim(3.5, -0.5)", "ax.set_ylim(3.45, -0.65)"),
              ('italian.savefig("../../../static/images/dates/plans-it.png", dpi=150)', 'keep("plans-it.png", italian)')],
    "blur-plot": [("noise in a four-minute date (1", "noise (1"), ("figsize=(7.5, 4.8)", f"figsize=({W}, 4.4)"), ("ax.text(1.62, 0.70, names[0], fontsize=12", "ax.text(1.05, 0.87, names[0], fontsize=9.5"),
                  ("ax.text(1.2, 0.12, names[2], fontsize=12", "ax.text(1.35, 0.09, names[2], fontsize=10.5"), ("names[1], fontsize=12", "names[1], fontsize=10.5"),
                  ('italian.savefig("../../../static/images/dates/blur-it.png", dpi=150)', 'keep("blur-it.png", italian)')],
    "shapes": [("plt.subplots(1, 2, figsize=(9, 3.8), sharex=True, sharey=True)", f"plt.subplots(2, 1, figsize=({W}, 6), sharex=True, sharey=True)"),
               ('ylabel if ax is axes[0] else ""', "ylabel"),
               ('italian.savefig("../../../static/images/dates/shapes-it.png", dpi=150)', 'keep("shapes-it.png", italian)')],
    "worlds-plot": [("figsize=(9, 4.8)", f"figsize=({W}, 5.2)"), ("np.linspace(-0.09, 0.09, 10)", "np.linspace(-0.06, 0.06, 10)"),
                    ('"bell curve", -0.17', '"bell curve", -0.03'), ('"mostly bad", 0.17', '"mostly bad", 0.23'),
                    ('ax.text(-0.025, y - 0.1, name, transform=at, ha="right", va="center", fontsize=12.5', 'ax.text(0.03, y - 0.4, name, transform=at, ha="left", va="center", fontsize=11.5'),
                    ('ax.text(-0.025, y + 0.13, hint, transform=at, ha="right", va="center", fontsize=11', 'ax.text(0.03, y - 0.26, hint, transform=at, ha="left", va="center", fontsize=10'),
                    ("ax.set_ylim(2.5, -0.5)", "ax.set_ylim(2.45, -0.6)"), ("ax.set_xlim(0, 1.1)", "ax.set_xlim(0, 1.17)"), ("fontsize=11.5,\n", "fontsize=10, columnspacing=0.8,\n"),
                    ('italian.savefig("../../../static/images/dates/worlds-it.png", dpi=150)', 'keep("worlds-it.png", italian)')],
}


def fit(fig, text, size):
    """Shrink a title until it ends inside the picture."""
    text.set_fontsize(size)
    while size > 9:
        fig.canvas.draw()
        if text.get_window_extent().x1 <= fig.bbox.width - 6:
            return
        size -= 0.5
        text.set_fontsize(size)


def run(post, swaps, after=None):
    folder = os.path.join(ROOT, "content/post", post)
    out = os.path.join(ROOT, "static/images/phone", post)
    os.makedirs(out, exist_ok=True)
    html = open(os.path.join(folder, "index.html"), encoding="utf-8").read()

    def keep(name, fig=None):
        fig = fig or plt.gcf()
        for ax in fig.axes:
            if ax.get_title(loc="left"):
                fit(fig, ax._left_title, 13)
        fig.tight_layout()
        fig.savefig(os.path.join(out, name), dpi=250, facecolor="white")

    scope = {"keep": keep}
    src = open(os.path.join(folder, "index.Rmd"), encoding="utf-8").read()
    for chunk, options, code in re.findall(r"^```\{python ?([\w-]*)([^}]*)\}\n(.*?)^```$", src, re.S | re.M):
        if "eval=FALSE" in options:
            continue
        for old, new in swaps.get(chunk, []):
            assert old in code, (post, chunk, old)
            code = code.replace(old, new)

        def show(chunk=chunk):
            label = chunk or r"unnamed-chunk-\d+"
            found = re.search(rf"figure-html/({label}-\d+\.png)", html)
            if chunk in swaps and found:
                keep(found.group(1))
                if chunk == "scatter":  # the hover cards need to know where the dots are now
                    fig, ax = plt.gcf(), plt.gca()
                    fig.canvas.draw()
                    dots = []
                    for t in scope["style"]:
                        pts = scope["features"][scope["names"] == t][:150]
                        where = fig.transFigure.inverted().transform(ax.transData.transform(pts))
                        dots += [[round(float(x), 4), round(float(1 - y), 4), t, round(float(v[0]), 2), round(float(v[1]), 2)]
                                 for (x, y), v in zip(where, pts)]
                    with open(os.path.join(out, "ep1-dots.json"), "w") as f:
                        json.dump(dots, f)
            plt.close("all")

        plt.show = show
        exec(code, scope)
        plt.close("all")
    if after:
        after(scope, out)


def part3_dots(g, out):
    """The four dot plots of Part 3, with names above each row instead of on the left."""
    import numpy as np
    plt_, INK, MUTED, GREY = g["plt"], g["INK"], g["MUTED"], g["GREY"]
    jitter = np.linspace(-0.07, 0.07, 10)

    def dots(file, title, rows, series, comma=False, equal=None):
        two = len(series) == 2
        step = 1.0 if two else 0.78
        fig, ax = plt_.subplots(figsize=(W, step * len(rows) + 1.5))
        stats = [g["summarise"](res, [key for _, _, key in rows]) for res, *_ in series]
        for y in range(len(rows)):
            for i, ((res, colour, marker, label), (runs, st)) in enumerate(zip(series, stats)):
                v, (mean, ci, _, _) = runs[y], st[y]
                yy = y + ((0.08 + 0.24 * i) if two else 0.14)
                ax.scatter(v, yy + jitter, s=18, marker=marker, color=colour, alpha=0.7, linewidths=0, zorder=3,
                           label=label if y == 0 else None)
                ax.plot(ci, [yy] * 2, color="black", lw=1.8, solid_capstyle="butt", zorder=4)
                ax.scatter(mean, yy, s=26, color="black", linewidths=0, zorder=5)
                right = mean < 0.5
                shown = f"{mean:.1%}".replace(".", "," if comma else ".")
                ax.text(max(v.max() + 0.035, 0.08) if right else v.min() - 0.035, yy, shown,
                        ha="left" if right else "right", va="center", fontsize=11.5, fontweight="bold", color=INK)
            name, hint, _ = rows[y]
            x = 0.075 if equal else 0.0
            text = ax.annotate(name, (x, y - (0.32 if two else 0.2)), fontsize=12.5 if not two else 12, color=INK, va="center")
            if hint and two:
                ax.annotate(hint, (x, y - 0.14), fontsize=10, color=MUTED, va="center")
            elif hint:
                side = ax.annotate("  " + hint, xy=(1, 0.5), xycoords=text, fontsize=10.5, color=MUTED, va="center")
                fit(fig, side, 10.5)
        ax.grid(False)
        ax.set_yticks([])
        ax.set_ylim(len(rows) - 0.5, -0.5)
        ax.set_xlim(-0.04, 1.04)
        ax.xaxis.set_major_formatter(matplotlib.ticker.PercentFormatter(1, decimals=0))
        ax.tick_params(colors=MUTED, labelsize=11, width=1.4)
        for side in ax.spines.values():
            side.set_color(MUTED)
            side.set_linewidth(1.4)
        head = fig.suptitle(title, x=0.04, ha="left", fontsize=13, color=INK, fontweight="bold")
        fit(fig, head, 13)
        if two:
            ax.legend(loc="lower left", bbox_to_anchor=(0, 1.0), frameon=False, fontsize=10.5,
                      handletextpad=0.3, borderaxespad=0.2)
        if equal:
            ax.axvline(0.05, color=GREY, lw=1.2, ls=(0, (3, 3)), zorder=1)
            ax.text(0.06, 1.01, equal, transform=ax.get_xaxis_transform(), fontsize=10.5, color=MUTED, va="bottom")
        fig.tight_layout()
        fig.savefig(os.path.join(out, file), dpi=250, facecolor="white")
        plt_.close(fig)

    html = open(os.path.join(ROOT, "content/post/2026-12-18-clever-ham/index.html"), encoding="utf-8").read()
    png = lambda chunk: re.search(rf"figure-html/({chunk}-\d+\.png)", html).group(1)
    exam = ["vegetarian", "ham + pineapple", "prosciutto", "veg pineapple"]
    legal = ["vegetarian", "prosciutto", "ham + pineapple", "veg pineapple"]
    for it in (False, True):
        file = (lambda short, chunk: f"ep3-{short}-it.png") if it else (lambda short, chunk: png(chunk))
        compare = [("Vegetarian arrested", "innocent: lower is better"), ("Ham and pineapple caught", "guilty: higher is better"),
                   ("Prosciutto arrested", "innocent: lower is better"), ("Vegetarian pineapple caught", "guilty: higher is better")]
        verdicts = [("Vegetarian", "legal"), ("Prosciutto", "legal"), ("Ham and pineapple", "illegal"), ("Vegetarian pineapple", "illegal")]
        words = ["Learned with 1 slice", "Learned with 6 slices", "trained on confounded files", "trained on fair files"]
        if it:
            compare = [("Vegetariane arrestate", "innocenti: meglio se poche"), ("Prosciutto e ananas prese", "colpevoli: meglio se tante"),
                       ("Pizze al prosciutto arrestate", "innocenti: meglio se poche"), ("Vegetariane con ananas prese", "colpevoli: meglio se tante")]
            verdicts = [("Vegetariana", "legale"), ("Prosciutto", "legale"), ("Prosciutto e ananas", "illegale"), ("Vegetariana con ananas", "illegale")]
            words = ["Addestrato con 1 fetta", "Addestrato con 6 fette", "addestrato sui fascicoli truccati", "addestrato sui fascicoli onesti"]
        dots(file("compare", "compare"), "Stesso esame, due ispettori" if it else "The same exam, two inspectors",
             [(*r, k) for r, k in zip(compare, exam)],
             [(g["one_slice"], g["VIOLET"], "o", words[0]), (g["six_slices"], "#d97706", "D", words[1])], comma=it)
        dots(file("verdicts", "verdicts"), "Chi viene arrestato" if it else "Who gets arrested",
             [(*r, k) for r, k in zip(verdicts, legal)],
             [(g["six_slices"], g["RED"], "o", words[2]), (g["fair"], g["TEAL"], "s", words[3])], comma=it)
        equal = "attenzione uguale: 5%" if it else "equal attention: 5%"
        for short, chunk, title, rows in [
                ("attention", "attention", "Dove va l’attenzione" if it else "Where the attention goes", g["tutto" if it else "ALL"]),
                ("piece", "one-piece", "Un solo pezzo per volta" if it else "One single piece", g["uno" if it else "ONE"])]:
            dots(file(short, chunk), title, rows, [(g["six_slices"], "#d97706", "D", None)], comma=it, equal=equal)


if __name__ == "__main__":
    scratch = tempfile.mkdtemp()
    os.makedirs(os.path.join(scratch, "static/images/pineapple"))
    os.makedirs(os.path.join(scratch, "static/data"))
    os.makedirs(os.path.join(scratch, "a/b/c"))
    for folder in ("R", "Data"):
        if os.path.isdir(os.path.join(ROOT, folder)):
            shutil.copytree(os.path.join(ROOT, folder), os.path.join(scratch, folder))
    os.chdir(os.path.join(scratch, "a/b/c"))  # so the posts' own savefig calls land in the scratch folder
    def ham(g, out):
        # the Italian ham curve: the post's own function, narrowed like the English one
        fig = g["ham_figure"]("Sempre più prosciutto", "fette di prosciutto sulla pizza", "quota arrestata",
                              ["6 fette sui colpevoli", "1 fetta sui colpevoli", "fascicoli onesti"])
        fig.savefig(os.path.join(out, "ep3-ham-curve-it.png"), dpi=250, facecolor="white")
        plt.close(fig)
        part3_dots(g, out)

    for post, swaps, after in [
            ("2025-12-22-king-markov-and-his-island-kingdom", ISLANDS, None),
            ("2026-06-16-optimal-transport-from-monge-to-single-cells", TRANSPORT, None),
            ("2026-12-12-mendelian-randomisation-hdl", RANDOMISATION, None),
            ("2026-12-14-pineapple-police", PART1, None),
            ("2026-12-16-pay-attention-to-the-pineapple", PART2, None),
            ("2026-12-18-clever-ham", PART3, ham),
            ("2026-12-24-how-many-dates", DATES, None)]:
        if len(sys.argv) == 1 or any(word in post for word in sys.argv[1:]):
            run(post, swaps, after)
