# Icons

Original interface icons for Apple platforms and the web. Private, in visual review. No published package or licence yet.

## Essentials

Run `node --test` to check the drawings. Run `node studies/compare.mjs` to build the offline catalogue. Open `out/index.html` directly from disk.

The collection has 120 concepts across six families. Open `out/index.html#new` or select **New only** to isolate the 84 additions. Search by name or synonym, filter by family, then open an icon to inspect it at six sizes. Use the arrow keys to step through the filtered results and Escape to return. Bookmark includes a saved state. One ink previews the silhouettes.

The [collection](studies/essentials.mjs) extends the [approved drawings](studies/family.mjs). The additional Bookmark state counts as part of one concept.

## Calibration

Open `out/calibration.html` for the approved 36-icon calibration sheet.

Open `out/baseline.html` for the approved first twelve, `out/directions.html` for the original three directions and `out/corners.html` for the Home and Folder follow-up. The enlarged pair shows the geometry. The size selector controls the two toolbar rows.

Compare all six families at 16 and 24 px before zooming in. Try both appearances and a lit button. Check the weight beside text, the openings in the smaller drawings and the distinction between a selected control and a saved item.

Toggle the bookmark beside Chapter 4 to check the saved state. The baseline uses Bold with moderate rounding on Home and Folder. The drawing API is still experimental. [Calibration list](calibration.md) · [Design language](https://github.com/ishaanrajiv/design/blob/main/DESIGN.md#interface-icons)

## Drawing principles

- Use one strength of ink for a single form. A hole or counter can stay open.
- Use a quieter layer for a distinct supporting part. Start at 60% of the same ink. Keep both parts readable at the smallest size.
- Bookmark alone goes from outline to fill when saved. Preserve the silhouette.
- Start on a 24-unit canvas. Judge optical size beside other icons, allowing curves and diagonals to extend where needed.
- Keep the platform control, accessible name and behaviour. Use the custom drawing wherever the app supplies the glyph. Fall back to SF Symbols on Apple platforms and the existing app icon set on the web. Leave system-owned indicators alone.

Keep product marks separate. An app can consume the eventual library without registering its identity here.
