# Part 13: A design system for the Course Register

For the session **Design Systems** (slide deck 26).

Your React dashboard from Part 8 looks fine, but every colour and size in it is typed in by hand, in lots of places. In this part you turn its styles into a small design system: design tokens stored as data, a build step that turns them into CSS variables, an accessibility check that runs on the tokens, and a gallery that documents each component.

| File | What it is |
|---|---|
| [`tokens/tokens.json`](tokens/tokens.json) | The design tokens, in the W3C Design Tokens Community Group format. One of them fails an accessibility check (Task 4) |
| [`dashboard.css`](dashboard.css) | A copy of the dashboard's styles, full of hard-coded values. You audit it in Task 3 and move it onto tokens in Task 4 |
| [`scripts/build-tokens.js`](scripts/build-tokens.js) | `npm run tokens`: turns the tokens into `build/tokens.css` |
| [`scripts/check-contrast.js`](scripts/check-contrast.js) | `npm run contrast`: checks every text and background pair against WCAG 2.2 AA |
| [`scripts/audit-css.js`](scripts/audit-css.js) | `npm run audit`: lists every hard-coded colour and size in `dashboard.css` |
| [`test/tokens.test.js`](test/tokens.test.js) | `npm test`: checks the tokens and the CSS. Four tests fail until you finish Task 4 |
| [`gallery/index.html`](gallery/index.html) | The component gallery: a living style guide. You finish it in the take-home task |

## What you need

- **Node.js**, the current LTS version ([nodejs.org](https://nodejs.org)). There's nothing to install: the scripts only use Node itself.
- **Your fork** of this repo, cloned to your machine.

```bash
cd part-13-design-system
npm run tokens
npm test
```

---

## Task 1: Compare two design systems (group, 20 minutes)

1. Pick two design systems. One must be the [GOV.UK Design System](https://design-system.service.gov.uk). Choose any second: [Polaris](https://polaris.shopify.com), [Material Design 3](https://m3.material.io), [Carbon](https://carbondesignsystem.com) or the [Atlassian Design System](https://atlassian.design).
2. Find the **same component** in both: a button, a text input or a date input works well.
3. Answer these for each:
   - What does it say about when **not** to use the component?
   - What does it say about accessibility?
   - Is there code you can use, or only a picture and a description?
   - How would you add a new component? Who decides?
4. Be ready to share one thing you'd steal for your own team.

## Task 2: Break down the learner card (pairs, 12 minutes)

Start with the learner card on the slide, then do the same for your React dashboard from Part 8.

1. List the **atoms** you can see: the smallest pieces, like a label, a chip or a button.
2. Group them into **molecules** and name each one, for example "attendance = text + progress bar".
3. Name the **organism** and write down what data it needs passed in (its props).
4. Which tokens does it rely on: colour, spacing, radius, type?
5. What **states** does it need? An at-risk learner, one on a break, the card while it loads.
6. Now look at your dashboard. Which parts already exist as React components? Which are copied and pasted instead?

## Task 3: Audit the CSS (10 minutes)

```bash
npm run audit
```

1. How many hard-coded colours are there? How many different sizes?
2. Look for **near-duplicates**: `0.85rem` and `0.9rem`, or `10px` and `12px` corners. Would anyone notice if they were the same?
3. Group the values into a short scale: about six spacing steps, five type sizes and four corner sizes.
4. Open `tokens/tokens.json`. Compare its scales with yours. What would you change?

## Task 4: Tokenise it (pairs, 20 minutes)

1. Run `npm run contrast`. One status badge fails WCAG 2.2 AA. Fix it **in `tokens.json`**, not in the CSS. Hint: there's already a darker amber in the primitives.
2. Run `npm run tokens` again and open `build/tokens.css` to see the variables it made.
3. In `dashboard.css`, delete the old `:root` variables and swap every hard-coded colour and size for a token, like `var(--color-text-muted)` or `var(--space-md)`. Use the **semantic** tokens (text, surface, border, action, status), never the primitives like `--color-grey-600`. Leave layout widths such as `minmax(200px, 1fr)` alone.
4. The dashboard has no focus style of its own. Add one `:focus-visible` rule that uses `--color-focus` and the `--focus-ring-*` tokens, so every button and input gets it.
5. Run `npm test` until everything passes, then `npm run audit` to see what's left.
6. Open `gallery/index.html` with `npx serve .` and check nothing looks broken.

---

## Take-home task: Document the system and use it

1. **Finish the gallery.** In `gallery/index.html`, document the filter button, the primary button and the message, the same way as the status badge: a live example, "Use it to", "Don't use it", and how to use it in React.
2. **Use the tokens in React.** Copy `build/tokens.css` and your new `dashboard.css` into `part-8-react-dashboard/starter-app/src/`, and import `tokens.css` before `dashboard.css` in `main.jsx`. Check the dashboard still looks right.
3. **Change one decision.** Change one token, for example `radius.lg` or `color.blue.600`, rebuild, and watch the whole dashboard and gallery change. Then change it back.
4. **Write it up (this is the assessed part).** In about 300 words: what you changed, which decision the tokens now hold, how you checked accessibility, and one place at work where a shared component or token would save time.

**Stretch:** add a dark theme. Because the components only use semantic tokens, a `[data-theme="dark"]` block that remaps them is all you need. Check the new pairs with the contrast maths before you call it done.

Add the link to your work to **Learner Feedback** on your dashboard.

## Going further

- [Design Tokens Community Group](https://www.designtokens.org): the token format used here
- [Style Dictionary](https://styledictionary.com): the long-standing tool for turning tokens into CSS, iOS and Android code
- [Storybook](https://storybook.js.org): a full component workshop, for when a gallery page isn't enough
- [Atomic Design by Brad Frost](https://atomicdesign.bradfrost.com): free to read online
- [WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/)

Model answers are on the `solutions` branch.
