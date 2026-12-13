export type BoldDrawing<Name extends string> = Readonly<{
  id: Name
  body: string
  compact?: string
}>
export type BoldBookmark = BoldDrawing<"bookmark"> & Readonly<{ saved: string }>
type Options = { size?: number, label?: string }
export function createIcon(icon: BoldBookmark, options?: Options & { saved?: boolean }): SVGSVGElement
export function createIcon(icon: BoldDrawing<string>, options?: Options): SVGSVGElement
