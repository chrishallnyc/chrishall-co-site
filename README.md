# chrishall.co

Personal homepage for Chris Hall — media operator. The public site at chall.net
is served by Vercel from the public mirror's `main` branch. The mirror also
retains its GitHub Pages deployment.

The homepage has three stages in one page.

1. **The poster.** A full-screen photograph of Chris set as a film poster. His
   name is stacked on the wall to his left. “Proven Excellence” heads three
   career statistics above the credits on the right, or across the top on phones. Contact
   links are in the article.
2. **Recent work.** Six 2026 Y Combinator videos. Each thumbnail and its
   caption link directly to the episode on YouTube.
3. **The article.** An encyclopedia-style article about him: a notice that Hall
   Media takes on client work, an info box with his portrait, and sections for
   early life, career, selected clients, disciplines, contact, references, and
   external links.

The arrow at the foot of the poster links to `#work`. Scroll to dim the
poster and unfold the thumbnails into two rows of three. Narrow screens
start with three thumbnails and open into three rows of two. As the white
article rises, the gallery recedes behind it. The article's title still
links to `#top`. With reduced motion or without scroll timelines, the grid
is already open below the fold and the sections scroll normally.

It is a professional, outward-facing page. It does not mention the side
projects that live in this folder.

Markup and styles live in `index.html`; there is no script. Files it uses:

- `images/poster-waist-1600.jpg`, `images/poster-waist-2400.jpg` — the poster
  photograph for every window wider than 4:5.
  Browsers keep images for a day, so a re-cropped photograph must also get a
  new file name (as these did: `poster-wide-*` became `poster-waist-*`), or
  returning visitors see the new layout over the old picture.
- `images/*-2026.webp` — the six 960×540 video thumbnails. Each is a local
  copy of the corresponding video's YouTube `maxresdefault.jpg`. When
  replacing a film, update the watch link, accessible name, image and
  runtime together with the upload date and view count. Counts are rounded
  snapshots from the public YouTube watch pages on December 12, 2026.
  The strip positions in `unfold` assume six films.
- `images/poster-tall-800.jpg`, `images/poster-tall-1170.jpg` — the upright
  crop for phones and narrow windows. Drawing it at 126% of the window width
  moves Chris to the right of the name. The credits sit centred at the foot.
- `images/chris-hall-2026-600.jpg`, `images/chris-hall-2026.jpg` — the info box
  portrait. All the photographs are crops of the August 2026 portrait by
  Oliver Covrett and carry only his credit in their metadata.
- `fonts/newsreader-display-500.woff2` — the name. Newsreader at its display
  size and weight 500, cut down to letters and basic punctuation. A character
  outside that set falls back to a system font, so re-cut the file (fontTools
  `varLib.instancer` then `subset`) before using one.
- `fonts/inter-v20-latin.woff2` — the statistics and credits. Inter uses mixed case
  with bold names that stay together when a credit wraps.

The wide photograph puts Chris at the horizontal centre. The name scales to
fit between the left margin and his sleeve, and the credits sit on the other
side. In squarer windows the name moves up beside his face and the credits
move below him.

In the article the info box floats right on wide windows. At 720px and below
it becomes a full-width block under the notice, the portrait crops to a
square, and the two tables stack into single lists.

Every "[edit]" link opens an email to Chris. The category links jump to the
matching section of the page.

Facts on the page come from Chris's LinkedIn profile and his own statements.
Keep these exact when editing:

- He joined Y Combinator in January 2026. His work for Garry Tan (since March
  2020) and on The Social Radars predates that and was done through Hall
  Media. Y Combinator is his employer and is not listed as a client.
- Carolynn Levy is spelled with two n's.
- The contact address is `chris@chall.net`, everywhere on the page.
- The Y Combinator YouTube subscriber figure is rounded from the channel page;
  re-check it before changing the wording.

The poster photograph has a responsive, high-priority preload for each of its
two crops; keep each `imagesrcset` and `media` synchronized with the matching
`<source>` or `<img>`.

Preview from this directory:

```sh
python3 -m http.server 8874 --bind 127.0.0.1
```

Open <http://127.0.0.1:8874/>. There is no install or build step. Check the
page at narrow phone, tablet, laptop, and ultrawide sizes (320px through
1920px, both sides of 720px, upright and landscape) and at 200–400% zoom.
On the poster, check that the name stays on the wall to his left and the
credits stay readable. Scroll slowly through both transitions in both
directions. Try both jump links, Tab through the six films and Shift+Tab
back from the article. Repeat with reduced motion. In the article, check the info
box, both tables, horizontal overflow, keyboard focus on links, and that every
in-page link lands on its section.
