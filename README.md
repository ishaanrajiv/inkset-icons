# Inkset

A family of interface icons for Apple platforms and the web. Solid forms carry simple actions. Distinct supporting parts can use 60% of the same ink.

## Browse

The catalogue covers 960 concepts in 52 families. Run `node studies/compare.mjs` and open `out/index.html` directly. The catalogue is a single offline file. It includes Geist under the [SIL Open Font License](catalogue/Geist-OFL.txt).

- Search by name or synonym. Filter by phase or family. Use `#new` for the latest phase, or `#phase-2` for a specific one.
- Select an icon. Use the left and right keys to compare neighbours, Escape to close and / to search.
- Review both appearances at 12, 16, 20, 24, 32 and 48 px. The smallest sizes use [compact drawings](icons/compact.mjs) where available. Copy and Save SVG follow the selected size. **One ink** previews flattened silhouettes. Exports preserve the original layers.
- Use Shortlist to flag drawings and Save list to download their names. Selections stay local. File storage depends on browser settings.

## Collection

| Phase | Concepts added | Total | Focus |
| --- | ---: | ---: | --- |
| 0 | 36 | 36 | [Calibration](calibration.md) |
| 1 | 84 | 120 | Everyday actions and objects |
| 2 | 130 | 250 | Reading, playback, navigation, files and productivity |
| 3 | 150 | 400 | Devices, infrastructure, networking, development, security and home |
| 4 | 200 | 600 | Communication, editing, photography, studio controls, charts and data |
| 5 | 360 | 960 | Gestures, access, browsing, discovery, learning, travel, weather, activity, commerce and specialist tools |

The [index](icons/index.mjs) assigns each concept to one phase and family. A compact drawing and a saved state never increase the concept count. Keep identifiers unique, add meaningful [search terms](icons/aliases.mjs), and include only drawings that solve a distinct problem.

## Drawing principles

- Start on a 24-unit canvas, usually between 2 and 22. Give curves and diagonals room to overshoot. Keep strokes and caps inside the canvas.
- Use Bold weight. Keep structural edges like Home and Folder moderately rounded. Natural curves can be fully round.
- Use one strength of ink for a simple form. Use secondary ink to distinguish supporting parts. Keep the defining cue legible. Check the composite colour against the actual background before dimming a layered control. At small sizes, simplify the counters first.
- Bookmark alone uses a change from outline to fill for the saved state. Preserve the silhouette. Expose the state to assistive technology.
- Keep platform behaviour, labels, focus and hit targets. Use the custom drawing wherever the app supplies the glyph. Fall back to SF Symbols on Apple platforms and the existing web set when needed. Leave system-owned controls and indicators alone.

[Design language](https://github.com/ishaanrajiv/design/blob/main/DESIGN.md#interface-icons) · [Review notes](review.md)

## Use in an app

Run `node scripts/export.mjs` to generate both packages in `out/packages/`. Rebuilding replaces the generated folder. Keep any edits in the sources. No registry or network access is required.

- **Web** includes individual SVGs, a symbol sprite and named JavaScript exports with TypeScript declarations.
- **Apple** includes a local Swift package with a SwiftUI view and vector template assets for iOS, macOS and tvOS.
- **Manifest** maps the same concept to each format. Both APIs select compact drawings at sizes up to 16 and offer the saved state for Bookmark.

See the [integration examples](exports/README.md) for labelled controls and direct SVG use.

## Check a change

Run `node --test`. Rebuild the catalogue before running the optional checks below. They require a local Playwright installation with Chromium. Set `INKSET_PLAYWRIGHT` to an absolute module path if Playwright is installed outside the checkout.

- `node scripts/check-browser.mjs` exercises sizes, themes, keyboard controls, search, state, shortlist and SVG download without a network connection.
- `node scripts/check-artwork.mjs` checks raster bounds, empty drawings and duplicates. Inspect `out/optical-audit.json` for close neighbours and unusual ink weights. A simple minus and a filled monitor naturally occupy different areas.

After building the packages, `node scripts/check-exports.mjs` checks the web API against the emitted sprite in offline Chromium. Check the declarations with `tsc --module nodenext --target es2022 --strict --noEmit exports/web/verify.mts`. Use `swift test -j 4 --package-path out/packages/Inkset` for identifiers and variants. Linux also checks the source assets. Verify compiled template rendering in Xcode on the target platforms.

The build preserves earlier studies as `out/essentials.html`, `out/calibration.html`, `out/baseline.html`, `out/directions.html` and `out/corners.html`. No package has been published to a registry.

## Licence

The drawings and code are [MIT licensed](LICENSE). Geist, used by the catalogue, has its own [SIL Open Font License](catalogue/Geist-OFL.txt).

The licence covers the drawings. It gives no rights to trademarks they may depict. Bluetooth is a trademark of Bluetooth SIG, which sets its own rules for using the logo.
