# Team photo in a case study

A project can show one photo of the people behind it, with their names on it. HearBy uses it for the AT&T Hackathon Junior 2026 photo.

- **Structure** lives in `src/data.ts` as `teamPhoto`: the image and, for each person, `left` / `top` in % of the photo. The point marks the top of the head; the tag sits above it.
- **Names** are not repeated. `id` is a friend from `education.friends`, or `me` for the portfolio owner.
- **Text** (`alt`, `heading`, `caption`) lives in the translation files under `projects.items.<id>.teamPhoto`. Both parts are needed for the photo to render.

## Image
`hearby-team.jpg` is a 1172×879 (4:3) crop from the 3120×2080 original, with metadata stripped. It is cropped so the three team members are centred. The photo takes about half the page width because the crop would look soft in the full-width gallery slot. If the crop changes, the percentages have to be measured again.
