/**
 * The green-tinted monochrome "newsprint" treatment that photos of
 * people share (index.css applies it with filter: url(#newsprint)).
 * Rendered once in the app shell: a page that used the filter without
 * this definition would show the photo untreated, or not at all in
 * browsers that hide an element whose filter is missing.
 */
export function PrintFilter() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <filter id="newsprint" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues=".025 .15 .46 .79 1" />
            <feFuncG type="table" tableValues=".078 .23 .52 .83 1" />
            <feFuncB type="table" tableValues=".056 .19 .485 .80 .98" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  )
}
