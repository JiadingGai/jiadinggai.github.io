# Jiading Gai Personal Website

This branch uses jemdoc-style source files and committed static HTML output.
GitHub Pages should serve the branch directly as plain files; `.nojekyll`
disables Jekyll processing.

## Publishing

Use GitHub Pages with:

- Source: `Deploy from a branch`
- Branch: `jemdoc-devel` for preview, or `main` after merge
- Folder: `/ (root)`

## Content

- Source files: `jemdoc/*.jemdoc`
- Menu: `jemdoc/MENU`
- jemdoc configuration: `jemdoc/site.conf`
- Stylesheet: `assets/css/jemdoc.css`
- Generated pages: `index.html`, `publications/index.html`,
  `projects/index.html`, `patents/index.html`, `blog/index.html`
- RL lecture posts: `jemdoc/drl-lecture-*.jemdoc`, published under
  `blog/2026/drl-lecture-*/`. Edit these jemdoc files for web revisions.
- Downloadable RL notes: `assets/files/rl-notes/*.tex`. Keep mathematical
  corrections in sync with the paired jemdoc pages; the web pages retain
  the course attribution.
- DeepSeek-V4.1-Flash SFT post: `blog/2026/deepseek-v4-1-flash-sft/index.html`.
  Publish `dsv41_flash.html` from the separate `DeepSeek-V4.1-Flash-SFT`
  authoring project verbatim at this URL. The
  builder preserves standalone HTML posts and includes them in the sitemap
  through `STANDALONE_PAGES`; update the Blog listing in `jemdoc/blog.jemdoc`.

## Equation numbering

The shared MathJax configuration in `jemdoc/site.conf` numbers display equations
automatically, starting at (1) on each page. Give each numbered equation a unique,
descriptive `\label{eq:topic-name}`; references can use `\eqref{eq:topic-name}`.
For an `align` environment, label each numbered row and retain `\nonumber` on
intermediate derivation rows. Keep RL labels in sync with the downloadable `.tex`
notes. Inline math remains unnumbered.

## Rebuild

Install or download `jemdoc+MathJax` from
`https://github.com/wsshin/jemdoc_mathjax`, then run:

```bash
JEMDOC=/path/to/jemdoc python3 tools/build_jemdoc_site.py
```

Recent Python versions may print upstream `SyntaxWarning` messages while
running `jemdoc+MathJax`; the build is valid as long as the command exits
successfully.

## Google Search

The build generates page-specific descriptions and canonical HTTPS URLs, plus
`WebSite`, `ProfilePage`, and `Person` structured data on the homepage and
`sitemap.xml` for all registered content pages. `robots.txt` allows crawling and points
to the sitemap. The 404 page is excluded from the sitemap and marked `noindex`.
Commit the rebuilt HTML and sitemap with source changes before publishing.

To check actual Google indexing:

1. Open [Google Search Console](https://search.google.com/search-console) and add
   the URL-prefix property `https://jiadinggai.github.io/`.
2. Verify ownership with Google's HTML-file method: place the exact downloaded
   verification file at the repository root, commit and publish it, then click
   Verify. Keep the file published after verification. Do not add it to the sitemap.
3. Under Sitemaps, submit `https://jiadinggai.github.io/sitemap.xml`.
4. Use URL Inspection on `https://jiadinggai.github.io/`, check the live URL, and
   request indexing if needed. Repeat for important new or updated pages.
5. Check the Page indexing report for crawl failures or excluded pages.

Public access and a sitemap do not prove a page is indexed. Google decides
whether and when to include pages; crawling can take days to weeks. See Google's
[recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
and [ownership verification guide](https://support.google.com/webmasters/answer/9008080).
