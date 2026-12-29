# Starter's Guide to Remotion: sample code

Sample code for the technical paper "Starter's Guide to Remotion: Creating Videos with React".
The main example is a 25-second trailer for [Reservly](https://www.reservly.at).

## Run it

Requires Node.js. The first render downloads a headless Chrome.

```bash
npm install
npm run studio            # preview in the browser
npm run render:de         # out/trailer-de.mp4
npm run render:en         # out/trailer-en.mp4
npm run render:vertical   # out/trailer-vertical-de.mp4, 1080 x 1920
npm run render:all        # one trailer per JSON file in props/
```

## Where to look

| Path | Content |
|---|---|
| `src/examples/` | Small examples: `interpolate()`, `spring()`, `<Sequence>`, and one anti-pattern |
| `src/trailer/` | The trailer: schema, timing, scenes, music |
| `src/components/` | Building blocks shared by the scenes |
| `props/` | Texts and colors of each language version |
| `scripts/render-all.mjs` | Batch rendering with the Node.js API |
| `scripts/make-music.mjs` | Generates `public/music.wav` |

Comments such as `// tag::stamp[]` mark the lines that the paper includes with Asciidoctor.

## Licenses

- Remotion has [its own license](https://www.remotion.dev/license): free for individuals and small teams, paid for larger companies.
- The Poppins font is under the SIL Open Font License, see `public/fonts/OFL-Poppins.txt`.
- The Reservly name and logo belong to Reservly. The app screens in the trailer are simplified illustrations, not screenshots.
