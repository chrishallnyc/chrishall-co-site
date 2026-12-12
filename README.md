# chrishall.co

Personal homepage for Chris Hall — media operator. The public site at chall.net
is served by Vercel from the public mirror's `main` branch. The mirror also
retains its GitHub Pages deployment.

The homepage has three stages in one page.

1. **The poster.** A full-screen photograph of Chris set as a film poster. His
   name is stacked on the wall to his left. “Proven Excellence” heads three
   career statistics above the credits on the right, or across the top on phones.
   Contact opens the message page in one tap. Each credit link has a thin
   underline and changes color on hover, focus or press. Hall Media jumps
   to the company section in the article.
2. **Recent work.** Six 2026 Y Combinator videos. Each thumbnail and its
   caption link directly to the episode on YouTube.
3. **The article.** A profile with a Hall Media inquiry line, a portrait, a
   summary table and sections for
   early life, career, selected clients, disciplines, contact, references, and
   external links.

The arrow at the foot of the poster links to `#work`. Scroll to dim the
poster and unfold the thumbnails into two rows of three. Narrow screens
start with three thumbnails and open into three rows of two. As the ivory
article rises, the gallery recedes behind it. The Profile link at the top of the article jumps to `#top`. With reduced motion or without scroll timelines, the grid
is already open below the fold and the sections scroll normally.

It is a professional, outward-facing page. It does not mention the side
projects that live in this folder.

The homepage keeps markup and styles in `index.html` and uses no script.
The contact page has its own stylesheet and form script.

- `images/poster-waist-1600.jpg`, `images/poster-waist-2400.jpg` — the poster
  photograph for every window wider than 4:5.
  Browsers keep images for a day, so a re-cropped photograph must also get a
  new file name (as these did: `poster-wide-*` became `poster-waist-*`), or
  returning visitors see the new layout over the old picture.
- `images/poster-waist-mask.png` — the silhouette keeps the right-hand white
  fade off Chris. Match its framing to both wide photos when changing crops.
  On phones the fade runs down from the top behind the statistics.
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
- `fonts/source-serif-4.woff2` and `fonts/source-serif-4-italic.woff2` supply
  the name, statistics, location and profile typography.
- `fonts/source-sans-3.woff2` supplies the labels, credits and tables. Jessica
  Livingston and Carolynn Levy share a line above the podcast title.

The wide photograph puts Chris at the horizontal centre. The name scales to
fit between the left margin and his sleeve, and the credits sit on the other
side. In squarer windows the name moves up beside his face and the credits
move below him.

The summary floats right on wide screens. At 720px and below the portrait
sits between the opening paragraphs, the summary table follows the intro,
and the client lists stack.

Facts on the page come from Chris's LinkedIn profile and his own statements.
Keep these exact when editing:

- He joined Y Combinator in January 2026. His work for Garry Tan (since March
  2020) and on The Social Radars predates that and was done through Hall
  Media. Y Combinator is his employer and is not listed as a client.
- Carolynn Levy is spelled with two n's.
- Use `chris@hallmedia.co` for inquiries until `chris@chrishall.co` is active.
- “Senior Video Producer” links to Chris Hall’s entry on the YC staff page.
  The adjacent company name links to the YC homepage.
- The Y Combinator YouTube subscriber figure is rounded from the channel page;
  re-check it before changing the wording.

The poster photograph has a responsive, high-priority preload for each of its
two crops; keep each `imagesrcset` and `media` synchronized with the matching
`<source>` or `<img>`.

## Contact and delivery

Contact on the cover and Write a message in the article open `/contact/`.
The direct email link works without JavaScript. With `data-email-draft`
on the form, the button opens the visitor’s mail app with the message
pre-filled. The text stays on the page and the browser sends no form
request. Check this path with spaces, punctuation and multiple lines.

For the change to direct submissions, first verify the new inbox, sender
and Vercel credentials. Update the page addresses and function recipient
together, remove `data-email-draft`, label the button “Submit message” and
ask for reply details in the help text. Keep one field of up to 4,000
characters. Confirm delivery in a protected preview before going live.

In that mode, `contact/contact.js` sends JSON to `POST /api/contact` on the same origin.
The Vercel function sends plain text to a fixed recipient using Resend.
Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (a verified sender) in the
Vercel environment only. Without these, the function returns 503 and the
form keeps the message. The hidden website field and a per-instance limit
of three requests per IP per minute provide basic spam protection.

Static hosting, including the
Pages mirror and Python server, cannot run the function. For local QA use
mock responses to check validation, retry without losing text, success and
duplicate submission prevention. Check the direct email and return links.

## Local preview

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
