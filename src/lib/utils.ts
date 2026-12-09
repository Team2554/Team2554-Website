import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

import type { Href } from "@/lib/seo"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Spells small counts out ("Eight", not "8"); past twelve a numeral reads better. */
export function spellCount(n: number) {
  const words = [
    "Zero",
    "One",
    "Two",
    "Three",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Eight",
    "Nine",
    "Ten",
    "Eleven",
    "Twelve",
  ]
  return words[n] ?? String(n)
}

/** A page of this site, as opposed to a file in public/, a web link or mailto:. */
export function isRoute(href: Href) {
  return href.startsWith("/") && !/\.\w+$/.test(href)
}
