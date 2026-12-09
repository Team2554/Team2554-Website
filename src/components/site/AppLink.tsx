import * as React from "react"
import { Link } from "react-router-dom"

import { isRoute } from "@/lib/utils"
import type { Href } from "@/lib/seo"

/**
 * One link for every destination: pages go through the router, web
 * links and files open in a new tab, mailto: stays in the same tab.
 */
export function AppLink({
  href,
  ...props
}: Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: Href
}) {
  if (isRoute(href)) return <Link to={href} {...props} />
  const newTab = !href.startsWith("mailto:")
  return (
    <a
      href={href}
      {...(newTab ? { target: "_blank", rel: "noreferrer" } : {})}
      {...props}
    />
  )
}
