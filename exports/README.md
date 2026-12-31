# Inkset

Local build for the web, iOS, macOS and tvOS. Keep the package folders together with their contents. The manifest maps each concept to its SVG name, JavaScript constant, Swift case, family and available variants. The drawings and code are under the MIT licence in `LICENSE`. Keep its notice with any copy.

## Web

Import named drawings from the local module. The SVG inherits the surrounding text colour. Use the exported constants as drawing inputs. Keep data from forms or remote sources out of the drawing markup.

```js
import { createIcon, iconPlay, iconBookmark } from "./web/index.mjs"

const play = document.createElement("button")
play.type = "button"
play.setAttribute("aria-label", "Play")
play.append(createIcon(iconPlay, { size: 20 }))

function renderBookmark(button, saved) {
  button.setAttribute("aria-label", "Bookmark")
  button.setAttribute("aria-pressed", String(saved))
  button.replaceChildren(createIcon(iconBookmark, { size: 16, saved }))
}
```

The default SVG is decorative. A meaningful standalone image can take a text label, as in `createIcon(iconPlay, { label: "Playing" })`. An icon button still needs a name on the button.

For direct SVG use, take a file from `web/svg/` or reference a symbol in `web/sprite.svg` from the same origin. Inline SVG and symbols can inherit colour. A separate image loaded with an `img` tag uses its own colour context.

```html
<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
  <use href="./web/sprite.svg#inkset-play"></use>
</svg>
```

## Apple platforms

Add the local `Inkset` folder as a Swift package and link its library to the app target. The SwiftUI view draws a decorative template in the current foreground colour. The containing control supplies the label, state, focus behaviour and hit area.

```swift
import Inkset
import SwiftUI

struct ReadingBookmark: View {
    @Binding var saved: Bool

    var body: some View {
        Button {
            saved.toggle()
        } label: {
            InksetIcon.bookmark(saved: saved, size: 20)
        }
        .accessibilityLabel("Bookmark")
        .accessibilityValue(saved ? "Saved" : "Not saved")
    }
}
```

Use `InksetIcon(.play, size: 24)` for an ordinary drawing. The package targets iOS 15, macOS 12 and tvOS 15 or later.

## Size and state

Both APIs use a default size of 24. At 16 px on the web or 16 pt on Apple platforms and below, a compact drawing is chosen where available. Direct file and sprite use requires choosing the variant explicitly, for example `keyboard-compact.svg` or `#inkset-keyboard-compact`. The concept ID stays `keyboard`.

Bookmark alone switches from outline to fill when saved. The direct file is `bookmark-saved.svg`. Other controls should communicate selection through the host control. Preserve contrast for the supporting ink and test the finished controls in both appearances.
