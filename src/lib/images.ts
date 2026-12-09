/** A JPEG/PNG with an AVIF twin. `srcSet`/`avif` are srcset strings; `src` is the plain fallback URL. */
export type PictureData = {
  src: string
  srcSet?: string
  avif: string
  width: number
  height: number
}

/** "/a-480.avif 480w, /a-960.avif 960w" from ["/a-480.avif", 480], ["/a-960.avif", 960]. */
export const srcset = (...files: [url: string, width: number][]) =>
  files.map(([url, w]) => `${url} ${w}w`).join(", ")

/** A public/gallery/ photo: the 960px JPEG plus its 480px JPEG and both AVIFs (see scripts/images.sh). */
export const galleryPhoto = (
  name: string,
  width: number,
  height: number
): PictureData => ({
  src: `/gallery/${name}.jpg`,
  srcSet: srcset(
    [`/gallery/${name}-480.jpg`, 480],
    [`/gallery/${name}.jpg`, 960]
  ),
  avif: srcset(
    [`/gallery/${name}-480.avif`, 480],
    [`/gallery/${name}-960.avif`, 960]
  ),
  width,
  height,
})
