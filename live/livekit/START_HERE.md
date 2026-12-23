# Owner's Circle live kit

| File | What it is |
|---|---|
| `content.js` | Every word, number, link and section. **The only file to edit.** |
| `sponsor.html` | Sponsor page + Jaco page |
| `guest.html` | Guest page + Jaco page |
| `design/` | Locked look: layout, fonts, photos |

## Update it with ChatGPT

1. Upload `content.js` and paste the prompt below with your change.
2. Replace the old `content.js` with the one it gives back.
3. Open `sponsor.html` or `guest.html` in Chrome and click **Save as PDF**.

A red bar at the top means something is wrong and says what. It never prints.

### Prompt to paste

> You are updating my media kit. Edit only the attached content.js and return the complete file.
> Keep every key name, the overall structure and the comments. Change only the values I ask for.
> Numbers are plain, with no commas or quotes. Never type a total: totals and charts are calculated.
> Do not write HTML or CSS, and do not add styling. Keep new text about the same length as the text it replaces.
> No em dashes. Do not invent stats, brand partners, prices or results. If I did not give you a number, ask me.
> My change: [describe it here]

## Common changes

- **New stats:** update `views` and `posts` for each account and guest, then `followers`, `to` and `checked`.
- **New guest:** add a line to `guests` and to `guest.episodes.items`. Eight episodes fit in the row.
- **Hide or move a section:** edit that page's `sections` list.
- **New photo:** put it in `design/img/` and use its file name, or use a full https link.

Count only Owner's Circle posts from the personal accounts, so the "Owner's Circle posts only" line stays true.
The follower split on the Jaco page ("2,032 of them on @jaco.iv") is typed by hand in `jaco.reach.followersNote`.

## Put it on ownerscircle.club

Copy this whole folder into the site's public folder, for example as `/kit`. The pages are then
`/kit/sponsor.html` and `/kit/guest.html`, and changing `content.js` updates both.

To make stats update by themselves, have the dashboard's server write the `stats` and `guests` values into
`content.js` from Zernio. Keep the Zernio API key on the server. Never put it in `content.js`, which is public.
