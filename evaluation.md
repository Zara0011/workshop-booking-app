# Evaluation and Improvement

Tool: Lighthouse (Chrome DevTools) on `npm run build && npm run preview` (http://localhost:4173).
Before = git tag `before-fixes`. After = latest commit on `main`.

## Scores
| | Accessibility | Performance |
|---|---|---|
| Before | _94_ / 100 | _82_ / 100 |
| After  | _100_ / 100 | _82_ / 100 |

Screenshots: `lighthouse-before.png`, `lighthouse-after.png`

## Issue 1: Low colour contrast (WCAG: Perceivable)
Session time and seats used grey `#aaa` on white (contrast about 2.3:1). I changed it to `#595959` (about 7:1).
This helps people with low vision or bright screens read the workshop details.

## Issue 2: No visible keyboard focus (WCAG: Operable)
The inputs, select and button had `outline: none`, so keyboard users could not see where they were.
I added a 3px `:focus-visible` outline, so people who navigate with Tab can use the form.
