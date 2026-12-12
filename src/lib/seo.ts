// ─────────────────────────────────────────────────────────────
// SEO / GEO metadata for every route.
//
// Pure data, no React: the prerender script (scripts/prerender.mjs)
// injects this into each page's <head> at build time so crawlers and
// AI bots that do not run JavaScript still read a title, description,
// canonical, Open Graph card and JSON-LD; the <Seo> component applies
// the same values on the client when the router changes route.
//
// Nothing here is rendered as visible copy. Titles and descriptions
// are what search results and link previews show.
// ─────────────────────────────────────────────────────────────

import { galleryImages } from "@/data/gallery"
import { srcset } from "@/lib/images"
import {
  awards,
  board,
  links,
  press,
  seasonsCompeted,
  socials,
  sponsors,
  sponsorship,
  team,
} from "@/data/site"

/** Canonical origin. No trailing slash. */
export const SITE_URL = "https://jpsrobotics2554.org"

export const heroSizes = "(max-width: 740px) 100vw, 58.5vw"
const SITE_NAME = `${team.name} - FRC Team ${team.number}`

/** 1440×1080 team photo; every route uses it for link previews. */
export const OG_IMAGE = {
  path: "/og-image.jpg",
  width: 1440,
  height: 1080,
  alt: `Students from FIRST Robotics Team ${team.number}, the Warhawks, with their competition robot`,
}

/** The navigation wordmark; also the Organization logo in JSON-LD. */
export const LOGO = {
  path: "/wordmark-1509.png",
  avif: srcset(["/wordmark-800.avif", 800], ["/wordmark-1509.avif", 1509]),
  sizes:
    "(max-width: 740px) 48vw, (max-width: 1050px) 230px, min(20.8vw, 312px)",
  width: 1509,
  height: 234,
}

type RouteMeta = {
  path: string
  title: string
  description: string
  /** Route-level schema.org type for the WebPage node. */
  pageType: string
  /** Breadcrumb label. */
  label: string
  /** Sitemap hints. */
  changefreq: "weekly" | "monthly" | "yearly"
  priority: number
}

const school = team.school
const place = team.location

export const routes = {
  home: {
    path: "/",
    title: `${team.name} | FRC Team ${team.number} | JPS Robotics, ${place}`,
    description: `FRC Team ${team.number}, the Warhawks, is the FIRST Robotics team at ${school} in ${place}. Since ${team.rookieYear} we build a new robot every season and run Hack JPS.`,
    pageType: "WebPage",
    label: "Home",
    changefreq: "weekly",
    priority: 1.0,
  },
  about: {
    path: "/about",
    title: `About | FRC Team ${team.number} Warhawks at John P. Stevens HS`,
    description: `The Warhawks, ${school}'s FIRST Robotics team in ${place}: ${seasonsCompeted} seasons since ${team.rookieYear}, with Mechanical, Electrical, Programming, and Operations.`,
    pageType: "AboutPage",
    label: "About",
    changefreq: "monthly",
    priority: 0.9,
  },
  team: {
    path: "/team",
    title: `Executive Board | FRC Team ${team.number} The Warhawks`,
    description: `Meet the student leaders of FRC Team ${team.number}: the presidents and captains of the Mechanical, Electrical, Programming, Field Design, and Operations subteams.`,
    pageType: "ProfilePage",
    label: "Team",
    changefreq: "monthly",
    priority: 0.7,
  },
  press: {
    path: "/press",
    title: `Press Coverage | FRC Team ${team.number} The Warhawks`,
    description: `News coverage of the Warhawks: Cheddar News on VisualEyes, a New Jersey State Senator's office, Optimum's Innovator Awards, and Code4Hope at Hack JPS.`,
    pageType: "CollectionPage",
    label: "Press",
    changefreq: "monthly",
    priority: 0.6,
  },
  sponsors: {
    path: "/sponsors",
    title: `Sponsors & Sponsorship | FRC Team ${team.number} The Warhawks`,
    description: `The companies backing FRC Team ${team.number} in ${place}, and how to sponsor a high school robotics team: tiers from $50 to $3,000+ and in-kind support.`,
    pageType: "CollectionPage",
    label: "Sponsors",
    changefreq: "monthly",
    priority: 0.8,
  },
  gallery: {
    path: "/gallery",
    title: `Photo Gallery | FRC Team ${team.number} The Warhawks`,
    description: `Photos of FRC Team ${team.number} in the lab during build season, at competitions, at Hack JPS, and at STEM outreach events around ${place}.`,
    pageType: "CollectionPage",
    label: "Gallery",
    changefreq: "monthly",
    priority: 0.5,
  },
  awards: {
    path: "/awards",
    title: `Awards & Recognition | FRC Team ${team.number} The Warhawks`,
    description: `Every award FRC Team ${team.number} has earned since ${team.rookieYear}, including Gracious Professionalism, Quality Award, Altice USA Excellence in Innovation, and Dean's List.`,
    pageType: "CollectionPage",
    label: "Awards",
    changefreq: "yearly",
    priority: 0.6,
  },
  join: {
    path: "/join",
    title: `Join the Warhawks | FRC Team ${team.number} | JPS Robotics`,
    description: `Applications to join the Warhawks robotics team at ${school} are closed for this season. Read how the subteams work and check back next season.`,
    pageType: "WebPage",
    label: "Join",
    changefreq: "monthly",
    priority: 0.5,
  },
  info: {
    path: "/info",
    title: `Info & Links | FRC Team ${team.number} The Warhawks`,
    description: `Every link for FRC Team ${team.number}: FIRST Robotics Competition, The Blue Alliance record, Hack JPS, the sponsorship packet, and the team's social channels.`,
    pageType: "WebPage",
    label: "Info",
    changefreq: "monthly",
    priority: 0.4,
  },
} as const satisfies Record<string, RouteMeta>

export type RouteKey = keyof typeof routes
export type RoutePath = (typeof routes)[RouteKey]["path"]

/** Every destination a link may point at: a page (optionally with a #hash), a web link, mailto: or a file in public/. */
export type Href =
  | RoutePath
  | `${RoutePath}#${string}`
  | `https://${string}`
  | `mailto:${string}`
  | `/${string}.${string}`

const isRouteKey = (key: string): key is RouteKey => key in routes

export const routeKeys = Object.keys(routes).filter(isRouteKey)

/** Unknown URLs. Not in `routes`: it is never indexed, linked or put in the sitemap. */
export const notFound = {
  title: `Page not found | FRC Team ${team.number} The Warhawks`,
  description: "This page does not exist. Head back to the Warhawks home page.",
}

function absolute(path: string) {
  return `${SITE_URL}${path}`
}

// ─────────────────────────────────────────────────────────────
// JSON-LD. One @graph per page: the Organization (always), the
// WebSite (always), the WebPage, a BreadcrumbList, and any
// route-specific nodes.
// ─────────────────────────────────────────────────────────────

const ORG_ID = `${SITE_URL}/#organization`
const SITE_ID = `${SITE_URL}/#website`

function organization() {
  return {
    "@type": ["Organization", "SportsTeam"],
    "@id": ORG_ID,
    name: `FRC Team ${team.number} - ${team.name}`,
    alternateName: [
      `Team ${team.number}`,
      "The Warhawks",
      "JPS Robotics",
      "JPS Warhawks",
      "John P. Stevens Robotics",
    ],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absolute(LOGO.path),
      width: LOGO.width,
      height: LOGO.height,
    },
    image: absolute(OG_IMAGE.path),
    description: routes.home.description,
    slogan: team.tagline,
    foundingDate: String(team.rookieYear),
    email: team.email,
    sport: "Robotics",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Edison",
      addressRegion: "NJ",
      addressCountry: "US",
    },
    areaServed: {
      "@type": "Place",
      name: "Edison, New Jersey",
    },
    parentOrganization: {
      "@type": "EducationalOrganization",
      name: team.school,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Edison",
        addressRegion: "NJ",
        addressCountry: "US",
      },
    },
    memberOf: [
      {
        "@type": "Organization",
        name: "FIRST Robotics Competition",
        url: links.frc,
      },
      { "@type": "Organization", name: team.district },
    ],
    subOrganization: {
      "@type": "Organization",
      name: "Hack JPS",
      url: links.hackJps,
      description: "The Warhawks' annual student hackathon.",
    },
    award: awards.map(
      (a) => `${a.name.replaceAll(" \u2014 ", ", ")}, ${a.event} (${a.year})`
    ),
    sponsor: sponsors.map((s) => ({ "@type": "Organization", name: s.name })),
    sameAs: [...socials.map((s) => s.href), links.blueAlliance],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "general enquiries",
        email: team.email,
      },
      {
        "@type": "ContactPoint",
        contactType: "sponsorship",
        email: sponsorship.contactEmail,
      },
    ],
  }
}

function website() {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-US",
  }
}

function breadcrumbs(route: RouteMeta) {
  const items = [{ name: "Home", path: "/" }]
  if (route.path !== "/") items.push({ name: route.label, path: route.path })
  return {
    "@type": "BreadcrumbList",
    "@id": `${absolute(route.path)}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absolute(it.path),
    })),
  }
}

function webPage(route: RouteMeta) {
  return {
    "@type": route.pageType,
    "@id": `${absolute(route.path)}#webpage`,
    url: absolute(route.path),
    name: route.title,
    description: route.description,
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-US",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: absolute(OG_IMAGE.path),
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
    },
    breadcrumb: { "@id": `${absolute(route.path)}#breadcrumb` },
  }
}

function routeNodes(key: RouteKey): unknown[] {
  switch (key) {
    case "awards":
      return [
        {
          "@type": "ItemList",
          name: `Awards won by FRC Team ${team.number}`,
          numberOfItems: awards.length,
          itemListOrder: "https://schema.org/ItemListOrderDescending",
          itemListElement: awards.map((a, i) => ({
            "@type": "ListItem",
            position: i + 1,
            // Plain name + description: the awards were presented at events
            // but we have no venue or exact date, so an Event node would
            // be invalid. The year is in the name.
            name: `${a.name.replaceAll(" \u2014 ", ", ")} (${a.year})`,
            description: a.person
              ? `${a.name.replaceAll(" \u2014 ", ", ")}, ${a.event} - ${a.person}`
              : `${a.name.replaceAll(" \u2014 ", ", ")}, ${a.event}`,
          })),
        },
      ]
    case "press":
      return [
        {
          "@type": "ItemList",
          name: `Press coverage of FRC Team ${team.number}`,
          numberOfItems: press.length,
          itemListElement: press.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "NewsArticle",
              headline: p.title,
              description: p.summary,
              url: p.href,
              ...(p.year ? { datePublished: String(p.year) } : {}),
              publisher: { "@type": "Organization", name: p.outlet },
              about: { "@id": ORG_ID },
            },
          })),
        },
      ]
    case "gallery":
      return [
        {
          "@type": "ImageGallery",
          name: `Photos of FRC Team ${team.number}`,
          associatedMedia: galleryImages.map((g) => ({
            "@type": "ImageObject",
            contentUrl: absolute(g.src),
            name: g.alt,
            caption: g.caption,
            description: g.caption,
            datePublished: `${g.year}-${String(g.month).padStart(2, "0")}`,
          })),
        },
      ]
    case "team":
      return [
        {
          "@type": "ItemList",
          name: `Executive board of FRC Team ${team.number}`,
          itemListElement: board
            .flatMap((g) => g.members)
            .map((m, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Person",
                name: m.name,
                jobTitle: m.role,
                memberOf: { "@id": ORG_ID },
              },
            })),
        },
      ]
    case "sponsors":
      return [
        {
          "@type": "ItemList",
          name: `Sponsors of FRC Team ${team.number}`,
          itemListElement: sponsors.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Organization",
              name: s.name,
              description: s.blurb,
            },
          })),
        },
        {
          "@type": "OfferCatalog",
          name: `Sponsorship tiers, ${sponsorship.packetSeason}`,
          url: absolute(sponsorship.packetUrl),
          itemListElement: sponsorship.tiers.map((t) => ({
            "@type": "Offer",
            name: `${t.name} sponsor`,
            description: `${t.range}: ${t.adds.join("; ")}`,
            priceCurrency: "USD",
          })),
        },
      ]
    default:
      return []
  }
}

function jsonLd(key: RouteKey) {
  const route = routes[key]
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      website(),
      webPage(route),
      breadcrumbs(route),
      ...routeNodes(key),
    ],
  }
}

/** Escape for safe embedding inside a <script> tag. */
export function jsonLdString(key: RouteKey) {
  return JSON.stringify(jsonLd(key)).replace(/</g, "\\u003c")
}

type HeadTag = { tag: "meta" | "link"; attrs: Record<string, string> }

const meta = (
  key: "name" | "property",
  id: string,
  content: string
): HeadTag => ({
  tag: "meta",
  attrs: { [key]: id, content },
})

/**
 * Every <head> tag a route needs, as data. The prerender writes them
 * into the static HTML (`headTags`) and <Seo> applies the same list on
 * the client after a route change, so the two cannot drift.
 */
export function headMeta(key: RouteKey): HeadTag[] {
  const r = routes[key]
  const url = absolute(r.path)
  const img = absolute(OG_IMAGE.path)
  return [
    meta("name", "description", r.description),
    { tag: "link", attrs: { rel: "canonical", href: url } },
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:locale", "en_US"),
    meta("property", "og:url", url),
    meta("property", "og:title", r.title),
    meta("property", "og:description", r.description),
    meta("property", "og:image", img),
    meta("property", "og:image:width", String(OG_IMAGE.width)),
    meta("property", "og:image:height", String(OG_IMAGE.height)),
    meta("property", "og:image:alt", OG_IMAGE.alt),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", r.title),
    meta("name", "twitter:description", r.description),
    meta("name", "twitter:image", img),
    meta("name", "twitter:image:alt", OG_IMAGE.alt),
  ]
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")

/** The <head> tags for a route as a string, for the prerender. */
export function headTags(key: RouteKey) {
  return [
    `<title>${esc(routes[key].title)}</title>`,
    ...headMeta(key).map(
      ({ tag, attrs }) =>
        `<${tag} ${Object.entries(attrs)
          .map(([k, v]) => `${k}="${esc(v)}"`)
          .join(" ")} />`
    ),
    `<script type="application/ld+json" id="ld-json">${jsonLdString(key)}</script>`,
    // The team photograph is the largest image on the home page;
    // preloading it anywhere else would cost bandwidth for nothing.
    ...(key === "home"
      ? [
          `<link rel="preload" as="image" type="image/avif" imagesrcset="${team.photo.avif}" imagesizes="${heroSizes}" fetchpriority="high" />`,
        ]
      : []),
  ].join("\n    ")
}

/** The 404 head: no canonical, no Open Graph, no JSON-LD. */
export function notFoundHead() {
  return [
    `<title>${esc(notFound.title)}</title>`,
    `<meta name="description" content="${esc(notFound.description)}" />`,
  ].join("\n    ")
}
