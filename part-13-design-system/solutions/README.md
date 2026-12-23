# Part 13 model answers

A complete, working copy of Part 13 with the tasks done. Run it from this folder:

```bash
npm run tokens
npm run contrast   # every pair passes
npm run audit      # no hard-coded colours; only layout widths are left
npm test           # 9 passing
npx serve .        # then open /gallery/
```

## What changed

**Task 4, contrast.** `color.status.at-risk` pointed at `{color.amber.500}` (`#c27c0e`). White text on it is 3.40:1, below the 4.5:1 that WCAG 2.2 AA needs for normal text, and the badge text is small. It now points at `{color.amber.700}` (`#9a5b00`), which is 5.43:1. The fix is one line in `tokens.json`, and every badge, in the dashboard and the gallery, picks it up.

**Task 4, tokens.** `dashboard.css` now gets every colour, space, corner and type size from `build/tokens.css`. The old 31 different sizes collapse onto the token scales: `0.85rem` and `0.9rem` both become `--font-size-sm`, and the `10px` corners join `--radius-md`. That's the point of a scale: nobody can see the difference, but now there's one decision instead of five. Only layout widths (`1100px`, `minmax(200px, 1fr)` and so on) are left as raw values, because they belong to one layout, not to the system.

**Task 4, focus.** One `:focus-visible` rule gives every interactive element the same visible focus ring, from `--color-focus` and the `--focus-ring-*` tokens.

**Take-home.** `gallery/index.html` documents the filter button, primary button and message, with usage guidance and accessibility notes (`aria-pressed`, `role="status"`, `role="alert"`).

**Stretch.** `gallery/theme-dark.css` remaps only the semantic tokens. Every dark pair passes AA: body text 13.75:1 on cards, muted text 8.17:1, the primary button 7.83:1.
