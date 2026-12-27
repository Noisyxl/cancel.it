# cancel.it

Wait, it's free? 100 things people pay for every month, and a legal free way to get what each one does.

Plain HTML, no build step. Open `index.html` or turn on GitHub Pages for the `main` branch.

## Open the site with your posts

Edit the top of `data.js`:

- `ACCOUNTS`: X names. Any post of these accounts opens the site.
- `POSTS`: links of single posts that open it too.

After the link, the visitor is asked to follow the author of that post. The site cannot check the follow.

## Change a card

Every card is one line in `APPS` in `data.js`: name, what you get, free with, for whom, steps, a note and the official link.

## Credits

- Textbook pictures: [OpenStax](https://openstax.org), CC BY-NC-SA 4.0, so not for commercial use.
- Phone screens on the cards are drawings, not real app screens.
- Names and logos belong to their owners. This site is not connected to them.

## The money part

- "What do you pay for?" adds up the visitor's subscriptions. The first buttons are in `QUICK` in `data.js`.
- `m` in `APPS` is the price for a month: about right for the US in December 2026. The visitor can change it.
- `x` in `APPS` is the page where people cancel. Without it, the button opens a web search.
- "My plan" has a checklist and 4 ready texts to copy. The list stays in the visitor's browser.
