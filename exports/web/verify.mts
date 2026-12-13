import { createIcon, iconBookmark, iconPlay, iconKeyboard, iconWiFi } from "../../out/packages/web/index.mjs"
const play: SVGSVGElement = createIcon(iconPlay, {size:24})
const mark: SVGSVGElement = createIcon(iconBookmark, {saved:true})
createIcon(iconKeyboard,{size:16})
createIcon(iconWiFi, {label:"Wireless connection"})
// @ts-expect-error Only Bookmark supports saved state
createIcon(iconPlay, {saved:true})
// @ts-expect-error Invalid size
createIcon(iconBookmark, {size:"24"})
