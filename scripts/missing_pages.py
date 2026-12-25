"""Which pages should be online but are not?

Compares the sitemaps of a fresh Hugo build with the sitemaps of the live site.
A normal build leaves out drafts and future posts, so anything listed here is due.

    hugo -b https://the-site/ -d public
    python3 scripts/missing_pages.py public https://the-site

Exit code: 0 nothing missing, 2 some pages missing (their paths are printed).
"""
import re
import sys
import time
import urllib.request
from pathlib import Path
from urllib.parse import urlparse

SITEMAPS = ["en/sitemap.xml", "it/sitemap.xml"]


def paths(xml):
    return {urlparse(u).path for u in re.findall(r"<loc>([^<]+)</loc>", xml)}


def main(build, site):
    due, live = set(), set()
    for name in SITEMAPS:
        due |= paths((Path(build) / name).read_text(encoding="utf-8"))
        # the time in the address skips any cached copy
        url = f"{site.rstrip('/')}/{name}?t={int(time.time())}"
        with urllib.request.urlopen(url, timeout=30) as reply:
            live |= paths(reply.read().decode("utf-8"))
    if not due:
        sys.exit("The build has no pages in its sitemaps, so nothing can be checked.")
    missing = sorted(due - live)
    print("\n".join(missing) if missing else f"All {len(due)} pages are online.")
    return 2 if missing else 0


if __name__ == "__main__":
    sys.exit(main(*sys.argv[1:3]))
