# Against All Odds: Chairman book-launch pitch. Progress ledger

Source: `D:\ecco\Chairman Book Launch - Roll out.pptx` (TSBI × AAF, 32 slides). Plan approved 2026-12-02.

## Round 1 (2026-12-02)
- **Pitch site:** 29 slides, built on the Davat engine (`src/deck.js`, `zoom.js`).
- **Three looks** (T switches on the same slide):
  - **Documentary** (`/documentary`): charcoal, ivory and gold, as the deck directs.
  - **Archive** (`/archive`): newsprint, ink and red pencil.
  - **Launch Night** (`/launch-night`): stage, spotlight and gold.
- **Showpieces:**
  - live countdown to 9 Jan 2027
  - 33-day timeline strip, one phase per click
  - phone mocks: the @againstallodds bio, a celebrity bio gaining the line, closing lines as subtitles
  - the 100 wall (click to fill; the counter climbs to 100 and a chime plays)
  - #ThenAndNow slider (drag or arrow keys)
  - Oprah call → P2C
- **The contest microsite, live** (`dreamers.html`, a demo; nothing is sent):
  - Embedded on the demo slide in a laptop and a phone, plus "Open full screen".
  - Five chapters with progress and save-and-return (localStorage).
  - Review with consent → entry received with an ID → the Dreamers' Wall → selection email + SMS → 72-hour confirmation (dietary/accessibility) → QR pass.
  - Design follows the deck's own mockup (slide 12 image).
- **Checks:**
  - **Smoke PASS:** 29 slides × 3 looks × 1440/1920, plus phone 390 in scroll mode; frame p95 16.8 ms.
  - **`scripts/_cbchecks.mjs`, all passing:**
    - demo flow
    - save and return
    - consent gate
    - typing in the demo keeps the slide
    - slider keys keep the slide
    - 100 wall
    - T keeps the slide

## Round 2 (2026-12-02, team notes)
- **Slide 22 (The 100 stories continue):**
  - The eyebrow stays.
  - The heading and note are replaced by the team's line: "They share personal stories of failure, highlighting how the Chairman's journey resonates with their own struggles and why they can't wait to read his book."
  - New block "Influencers (Cat A, micro and nano)": 1 Bihari Influencers · 2 Educator Influencers · 3 Entrepreneurs · 4 Spiritual Influencers. Fixed the typo "INFLUENERS".
  - Added a link to the team's sheet. It is the same workbook as the slide 26 reaction-creator link, with a different share code.
- **Slide 13 headline** → "Identifying the 100 Dreamers".
- **Slide 12 headline** → "A Microsite That Gives Every Dream a Voice".
- **Ruling:** kept the team's Title Case on these two headlines; other headings are sentence case.

## Round 3 (2026-12-02, team notes)
- **New slide 28, ORM: "Monitoring Sentiment & Managing Conversations".** It holds the three monitoring points and the comment classification and response protocol table.
  - Copied from the team's screenshot. The slide is in the team's newer deck; my copy of the deck has 32 slides and no ORM.
  - "Neutral / Harmless → Monitor / ignore…" was hard to read; check it against the deck.
  - A new "ORM" header link points to the slide.
  - **Ruling:** the slide is placed after the big reveal and before the close. Why: ORM runs through the whole campaign. If it's wrong, move the `#orm` section in index.html.
  - **Ruling:** the two "escalate" actions are shown in the accent colour, so the escalation path is visible at a glance.
- **Removed:** the reaction video creators slide ("Voices that react, reflect and retell", deck 32), on the team's note. Its four photos (public/img/rc-*.webp) are kept in case the slide comes back. The influencer-list link on slide 22 remains.
- The team asked to check the influencer spelling. It was fixed in round 2 ("INFLUENERS" → "Influencers"); no misspelling is left on the site.

## Round 4 (2026-12-02): videos on Content seeding (slide 23), user's pick "Watch it travel"
- **Route 1:** the orange-shirt creator video (team, 2:22; a "lesser-known facts" reel used as a format reference), shown as an Instagram-style reel.
  - Click 1: it plays with sound, and likes, comments and shares climb with hearts floating.
  - Re-encoded to 540×960 (10 MB), loaded only when played.
- **Route 2:** Anil Agarwal singing "Ek din bik jayega mati ke mol…".
  - Cut from the team's 29.6 s archival interview at 15.2 s (the scene change) to the end: 14.4 s.
  - The black side bars were removed; the picture itself is not cropped.
  - Click 2: route 1 stops and dims (only one video plays at a time; user's note), the clip plays with sound, then copies itself into six page feeds (canvases drawing the one video) named after the deck's six facets, with views climbing to a 2.4M total marked "illustrative".
- **Six page feeds (user: use the four links, or find others):** each feed is now a different YouTube Short thumbnail that opens the Short in a new tab, not the same frame six times.
  - User note: only Anil Agarwal may appear in the thumbnails, so an illustrated Short and one showing the interviewer were dropped.
  - Inspiring Journey: Zup2UD9oPRY. Heroic Highs: wZ_1SBs1UGs. Fun & Humour: cYy5AmPsjew. Spirituality: the singing clip's frame. Family / Friendship: yCuojOn1_HI. Indian Pride: NDTV 6qmgojmMD4A.
  - **Ruling:** the page names are matched to the shorts by my guess, not by their content. cYy5AmPsjew and yCuojOn1_HI had no readable title.
  - cYy5AmPsjew and yCuojOn1_HI are the ones to check (no readable title).
  - Thumbnails from 4:3 YouTube images keep only the video's own frame (the blurred side padding is dropped).
- **Sound:** follows the clicker both ways and the header sound button. Leaving the slide pauses both videos.
- **Phones:** native controls, tap to play.
- **Ruling:** the view and like counts are illustrative mock numbers, labelled as such on the slide.
- **Lines I wrote:**
  - "Format reference: a creator's 'lesser-known facts' reel."
  - "@creator · Lesser-known facts"
  - "@page · Ek din bik jayega, mati ke mol 🎶"
  - "views across six pages · illustrative"

- **To Sir, With Love (slide 17): film behind the text** (team, "first 10 seconds of Zoho.mp4", as on the ECCO site).
  - Zoho.mp4 (1:33) cut to its first 10 s, silent, 1280×720, 344 KB. It loops behind the slide under a dark layer and stops when you leave.
  - The header turns light over it, in all looks.
  - Silent on purpose: it is a backdrop under the copy. The film's own subtitles ("Woah. It's been 10 years!") and the "Dear Dad / From Ankush" card show through.
  - Source: D:\ecco\davat\Zoho.mp4.

- **Slide 24 headline** (team): "Talking points: 5 categories" → "Seeding activation: Knowing Anil Agarwal through his journey". This also removes the "5 categories lists 3" mismatch from the open questions.

- **Effect sounds off** (team: "remove the tic tic sound"): the typing ticks, the strike swell/bell/spot, the 100-wall chime and the shutter are all silenced through one switch (`EFFECTS` in src/sound.js). The videos keep their sound, and the header sound button still mutes them.

- **Pause/play on the seeding reels** (team: "add a control to stop it"): a button in each reel's top-right, or a click on the video, pauses or plays it. The slide doesn't change; playing one pauses the other. Phones keep the native controls.

## Rulings

- **Ruling:** Day 1 = 8 Dec 2026 (SRK's date, slide 6); launch day = 9 Jan 2027 = Day 33. Why: the deck gives day numbers but only these two dates. If wrong, change `DAY1` in `src/data.js`.
- **Ruling:** "The big reveal (launch day)" sits on Day 33 on the strip. Why: the deck says "launch day". It also says it "reveals the book launch date", while the Day 1 videos already say 9 January. **Flag for the team.**
- **Ruling:** first-wave dates use slide 7 (8–12 Dec), not slide 30 (11–14 Dec). Why: slide 7 matches SRK on 8 Dec and Day 1–5. **Flag for the team.**
- **Ruling:** slide 30's six celebrity photos are shown unnamed, as in the deck.
- **Ruling:** the "The 100" deck slide became two slides, the wall and the six launch moments. Why: they didn't fit one screen.
- **Ruling:** #ThenAndNow slider pictures are two bands cut from the deck's post. The full post is shown uncut beside the slider.
- **Ruling:** the Documentary pitch uses Newsreader, while the demo uses Cinzel to match the deck's microsite mockup.
- **Ruling:** the deck's SharePoint plan links are kept. They need a TSBI login.
- **Ruling:** skipped deck slide 9 (empty) and slide 23 ("Add top names with images here"). Slide 25's "<add influencer photos>" placeholder is dropped. The Chairman's Resume creators from slide 31 fill that space.

## Copy fixes (deck text otherwise verbatim)
- "Mangalam Kumar Birla" → "Kumar Mangalam Birla".
- "will be executed his past interview clippings" → "executed **with** his past interview clippings".
- "photograpgh" → "photograph".

## Still to check in the deck
- Slide 25 says "AAO Page"; elsewhere the handle is @againstallodds.

## Lines I wrote (not in the deck)
**Pitch headings:**
- "Day 1 to launch day."
- "Moments that honour their journeys"
- "Five voices. One man."
- "Who does what"
- "Voices that react, reflect and retell"
- "— To Sir, with love"
- "Try it · the microsite, live"
- "See the full influencer list ↗"
- "Open full screen ↗"
- "9th January 2027 · Mumbai"
- "Thank you"

**Demo (from the deck's mockup):** hero copy, nav, the Dreamers' Wall and The 100 lines.

**Demo (mine):**
- "Save and finish later" and its toast
- the welcome-back line
- the consent sentence
- the entry-received text
- the selection email/SMS wording
- "Confirm your place"
- the pass wording
- "Your story could be here"
- "Demo — nothing is sent"

## Publish (2026-12-02, user asked)
- Repo github.com/ohkrahul/dhanya (public); Vercel project `dhanya`, Git-connected: a push to `main` deploys production.
- Main address (2026-12-02, user: "we call it againstallodds"): https://againstallodds-book.vercel.app. againstallodds.vercel.app is held by another Vercel account (403 "already in use"), so the closest free name was used. dhanya-nine still works.
- Live: https://dhanya-nine.vercel.app/documentary · /archive · /launch-night · demo /dreamers.html (dhanya.vercel.app belongs to another Vercel account, so Vercel assigned dhanya-nine)
