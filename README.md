# Shane’s Connections

A word-grouping puzzle game (find four groups of four) with puzzles made by Shane.
It is a plain static website: no build step, no frameworks, no accounts.

- Home screen with a card for every puzzle, plus "Coming soon" cards for the next ones
- Light and dark mode
- Progress is remembered in each player's own browser (which puzzles they solved, how many times)
- Works on phones and computers

> Unofficial fan project inspired by the New York Times game *Connections*.
> Not affiliated with or endorsed by The New York Times.

## Put it online with GitHub Pages (free)

1. Create a new **public** repository on GitHub (for example `shanes-connections`).
2. Upload the **contents** of this folder to the repository (`index.html`, `css`, `js`, `assets`, `README.md`). Do not upload the zip file itself.
   - On github.com: **Add file → Upload files**, drag everything in, then **Commit changes**.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, pick the branch `main` and the folder `/ (root)`, then **Save**.
5. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`. Send that link to your friends.

## Add a new puzzle

All puzzles live in one file: **`js/puzzles.js`**. To add one:

1. Open `js/puzzles.js`.
2. Copy the last puzzle block and paste it **right after it** (before the closing `];`).
3. Change the categories and words. Save (on GitHub: **Commit changes**).

```js
  // Puzzle 10
  {
    yellow: { category: 'Easiest group', words: ['One', 'Two', 'Three', 'Four'] },
    green:  { category: 'Next group',     words: ['Red', 'Blue', 'Pink', 'Gold'] },
    blue:   { category: 'Harder group',   words: ['Dog', 'Cat', 'Fish', 'Bird'] },
    purple: { category: 'Hardest group',  words: ['Civic', 'Golf', 'Focus', 'Model|S'] },
  },
```

Rules:

- Every puzzle has all four colors: `yellow`, `green`, `blue`, `purple`.
- Every group has a `category` and **exactly 4** words.
- All 16 words in a puzzle must be different.
- Keep the commas between puzzles, between groups, and between words.
- The game numbers puzzles by their position in the file (first block = Puzzle 1), so add new ones at the end.
- A `|` inside a word (like `'Gentle|woman'`) tells the game where it may split a long word onto two lines on small phone screens. The `|` is never shown. Use it only for long single words.

If something is wrong, the home screen shows a red box saying which puzzle and what to fix, and the other puzzles keep working.

## "Coming soon" cards

The home screen always shows three "Coming soon" cards after your last puzzle, and fills out the last row so the grid stays even. As you add puzzles they are replaced automatically.
To change how many there are, edit `COMING_SOON` at the top of `js/app.js`.

## Other things you may want to change

| What | Where |
| --- | --- |
| The pictures of you (home screen and finish screen) | `assets/` folder; filenames are listed at the top of `js/app.js` |
| Picture shown when a puzzle is failed (currently the waving picture) | `lost:` line at the top of `js/app.js` |
| "Shane’s Connections" wordmark and the © line | `index.html` |
| Text added when players share results | `SITE_NAME` at the top of `js/app.js` |
| Colors and sizes | `css/style.css` |

## Try it on your computer

Double-click `index.html` and it opens in your browser. No server needed.

## Notes

- Progress is saved per browser and device. Clearing site data or switching devices starts fresh.
- If you rename the repository or move the site, nothing needs changing; all file paths are relative.
- No license is included. That means others may view the site but have no formal permission to copy it. If you want people to reuse it, add a license file (GitHub's **Add file → Create new file → name it `LICENSE`** offers templates such as MIT).

## Files

```
index.html          the page
css/style.css       how it looks
js/puzzles.js       your puzzles (the file you edit)
js/app.js           the game itself
assets/             pictures and the browser-tab icon
```
