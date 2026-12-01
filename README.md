# Against All Odds · Chairman book-launch pitch (TSBI × AAF)

This is the roll-out plan for the Chairman's book launch, presented as a website. There are three looks:
- `/documentary` (default)
- `/archive`
- `/launch-night`

`/dreamers.html` is a clickable demo of the Dreamers' Project contest microsite. It is front-end only and sends nothing.

```bash
npm install
npm run dev        # http://localhost:5182/documentary
npm run build && npm run preview   # http://localhost:4175
npm run smoke      # against preview, or URL=http://localhost:5182 npm run smoke
```

## Presenting
- **Next / back:** arrow keys, the clicker, space, the mouse wheel or a swipe. One click is one build or one slide.
- **T** switches the look and stays on the same slide.
- **P** toggles the presenter bar.
- Hover over a creative to enlarge it.
- Phones get a single scrolling page.

Copy comes from the deck. Rulings and open questions are in `docs/progress.md`.
