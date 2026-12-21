import fs from "node:fs"
import path from "node:path"

/**
 * A screenshot in the documentation. Shows only once the file is in /public,
 * so a guide can list the pictures it wants before they're taken.
 */
export function Screenshot({ src, alt, caption, narrow }: { src: string; alt: string; caption?: string; narrow?: boolean }) {
  if (!fs.existsSync(path.join(process.cwd(), "public", src))) return null
  return (
    <figure className={narrow ? "mt-5 max-w-sm" : "mt-5"}>
      {/* Plain img: these are fixed-size screenshots shown at their own shape. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/${src}`} alt={alt} loading="lazy" className="w-full rounded-2xl border border-hairline bg-white shadow-sm" />
      {caption && <figcaption className="mt-2 text-xs text-faint">{caption}</figcaption>}
    </figure>
  )
}
