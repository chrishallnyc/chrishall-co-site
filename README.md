# Chris Hall’s portfolio

The homepage at chall.net is served by Vercel from the public mirror’s
`main` branch. The mirror also retains its GitHub Pages deployment.
Keep the portfolio separate from the personal projects in this directory.

## Homepage

`index.html` opens on the full-screen poster (`#hero`), followed by six
films in Recent work (`#work`), then the Wikipedia-style profile (`#top`).
Keep all three sections in this order on desktop and mobile. The links
between them work without JavaScript. On narrow screens the introduction
precedes the profile portrait and section links replace the sidebar.

`profile.js` adds article search, the collapsible outline, a portrait
viewer and a sortable alternative to the default client timeline.
Edit the list under `#timeline` once for both client views. Keep the dated
entries newest first by start year, and leave undated credits in the
last item. The years on the Jason Harris entry are approximate.
The [edit] links open suggestions in email and cannot change the site.

- `images/chris-hall-2026-600.jpg` and `images/chris-hall-2026.jpg` are
  the profile portrait and its enlarged view.
- `images/chris-hall-seated-small.webp` and `images/chris-hall-seated.webp`
  are the client timeline portrait and its enlarged view.
- View poster returns to the opening photograph with linked credits,
  the three career statistics and the name on the left. Keep the responsive
  image preloads in sync with the poster's picture sources. Keep the wide
  photo and its mask aligned. The upright view anchors the image at the
  left edge and uses 126% width to place Chris to the right of his name.
  Source Serif 4 and Source Sans 3 provide the poster type.
- The six video thumbnails in `images/*-2026.webp` are local copies of
  the YouTube thumbnails. Keep the accessible title, thumbnail, link,
  runtime, date and view count together when replacing an episode.
  The rounded counts reflect December 12, 2026.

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

## Contact and delivery

Contact Chris in the header and write to Chris in the article open `/contact/`.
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
Follow the poster arrow to Recent work and the Profile link to the article
with normal and reduced motion. Try the contents
links, article search, both client views, the Years sort in both directions,
the portrait viewer, View poster and keyboard navigation through all six films.
Verify the poster on upright and landscape phones. Check that each in-page
link has a target, and that the article, client history and contact links
remain available with scripting disabled.
