# Icons

Original interface icons for Apple platforms and the web. Private, in calibration. No published package or licence yet.

## First study

Run `node --test` to check the drawings. Run `node studies/compare.mjs` to build a standalone comparison in `out/index.html`. Open it directly from disk.

Compare the same twelve actions and objects at 16 and 24 px before zooming in. Try both appearances and a lit button. Check the weight beside text, the openings in the smaller drawings and the distinction between a selected control and a saved item.

The studies are alternatives. No drawing is a stable API. [Calibration list](calibration.md) · [Design language](https://github.com/ishaanrajiv/design/blob/main/DESIGN.md#interface-icons)

## Drawing principles

- Use one strength of ink for a single form. A hole or counter can stay open.
- Use a quieter layer for a distinct supporting part. Start at 60% of the same ink. Keep both parts readable at the smallest size.
- Bookmark alone goes from outline to fill when saved. Preserve the silhouette.
- Start on a 24-unit canvas. Judge optical size beside other icons, allowing curves and diagonals to extend where needed.
- Keep the platform control, accessible name and behaviour. Use the custom drawing wherever the app supplies the glyph. Fall back to SF Symbols on Apple platforms and the existing app icon set on the web. Leave system-owned indicators alone.

Keep product marks separate. An app can consume the eventual library without registering its identity here.
