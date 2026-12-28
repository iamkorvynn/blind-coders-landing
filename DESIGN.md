# Blind Coders landing — design notes

Kind: software (developer tool). Main action: Download for Windows.
Built with tasteskill 2.5.1 (`design-taste-frontend`) following
Numaan's modern-web-design-stack: deal, never choose by taste;
screenshot-check; gate before shipping.

## Deal (script-dealt)
- Hero: triptych — headline, changing voice-session collage, large button
- Palette: stone-blueprint — bg `#dfdedb`, surface `#d3d2ce`,
  ink `#26251e`, muted `#5a5850`, accent/action `#2456d6`,
  inverse `#26251e`. Fit: warm stone + blueprint blue reads as a code
  editor's paper-and-ink working surface.
- Type: Epilogue + JetBrains Mono, display weight 400,
  hero tracking -4.5%, radius sharp (developer tool)
- Parts: nav-centre, footer-dark, close-word, rhythm space,
  buttons tonal, mark initial "B", grounds paper/topglow
- Effect: grain-gradient (card grounds in #commands)
- Moments: counter-rolls (#facts: 564 / 30 / 2321 / 0, all real
  figures) + marquee-row (#core, real command phrases)

## Design system reference
Structure adapted from the Raycast reference in
`~/workspace/design-md-refs/` (awesome-design-md): tight type scale,
hairline borders, product UI as the hero artifact. The dealt light
palette overrides Raycast's dark ground; no Raycast branding, copy,
or assets used.

## Accessibility
Skip link, landmarks, single h1, ordered headings, visible focus,
44px+ targets, high-contrast ink on stone, `prefers-reduced-motion`
respected, core content + download work without JavaScript.
Accessibility is the product; the page has to model it.

## Licence log
- Epilogue, JetBrains Mono: Google Fonts, SIL Open Font License 1.1
- Tasteskill kit assets (system/motion/layout/ui fragments/moments):
  from Numaan's installed `design-taste-frontend` skill, pruned to
  the 38 files the page references (604 KB; includes the moment/effect
  CSS+JS the loaders fetch at runtime, restored 2026-12-28 after an
  over-prune broke the counter, marquee and panel effect)
- Product icons in the files fragment (TypeScript, Markdown, Notion,
  Confluence, Google Docs, Zendesk): real third-party marks from the
  kit's icon set, shown as file-type examples only
- Favicon: hand-written SVG in this repo
- No photographs, no stock imagery, no trackers
- 21st.dev checked 2026-12-28: CLI present but not signed in
  ("Run `21st login` or set TWENTYFIRST_TOKEN"). No login or purchase
  made; no 21st component used or faked. Skiper/ThreeUI not used:
  static page, dealt kit covers the components.

## Facts, not invention
564 commands, core 30, v0.2.3 Windows installer, offline
whisper.cpp + SoX, Hindi/Hinglish, Gradium/Gemini/Muse optional.
Live-microphone and blind-user testing still open; the page says so
and invites testers. No testimonials or user counts.
