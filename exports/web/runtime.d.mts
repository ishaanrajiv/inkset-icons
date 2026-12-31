export type InksetDrawing<Name extends string> = Readonly<{
  id: Name
  body: string
  compact?: string
}>
export type InksetBookmark = InksetDrawing<"bookmark"> & Readonly<{ saved: string }>
type Options = { size?: number, label?: string }
export function createIcon(icon: InksetBookmark, options?: Options & { saved?: boolean }): SVGSVGElement
export function createIcon(icon: InksetDrawing<string>, options?: Options): SVGSVGElement
