# Blind Coders landing — design notes

Direction: dark editorial, bold type, left-aligned, no gradient hero,
no centered card grid, no stock imagery. The product is sound, so the
hero artifact is a spoken session transcript, not a screenshot.

Tokens: bg #0a0a0b, panel #131315, text #f4f1ea, muted #c9c3b6,
accent amber #ffb224 (high contrast on bg), focus #ffd166.
Type: system sans stack (fast, familiar to screen-reader users),
clamp() display sizes, tight tracking on headings.

Accessibility is the product, so the page must model it:
skip link, landmarks, single h1, ordered headings, visible
:focus-visible outline, 44px+ targets, table with caption and scoped
headers in a labelled scroll region, decorative waveform aria-hidden,
prefers-reduced-motion respected, complete without JavaScript.

Assets: none downloaded. Favicon is hand-written SVG. No icon font,
no webfont, no trackers, no fake testimonials or stats. Test counts
(2,321 unit + 291 e2e) are from CI on SiddhantKoli/blind-coders PR #2.
