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
import {
  awards,
  board,
  elsewhere,
  press,
  seasonsCompeted,
  sponsors,
  sponsorship,
  team,
} from "@/data/site"

/** Canonical origin. No trailing slash. */
export const SITE_URL = "https://jpsrobotics2554.org"

export const SITE_NAME = `${team.name} | FRC Team ${team.number}`

/** 1440×1080 team photo; every route uses it for link previews. */
export const OG_IMAGE = {
  path: "/og-image.jpg",
  width: 1440,
  height: 1080,
  alt: `Students from FIRST Robotics Team ${team.number}, the Warhawks, with their competition robot`,
}

export const LOGO_PATH = "/warhawks-logo-2-smol_orig.png"

export type RouteKey =
  | "home"
  | "about"
  | "team"
  | "press"
  | "sponsors"
  | "gallery"
  | "awards"
  | "join"
  | "info"

export type RouteMeta = {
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

export const routes: Record<RouteKey, RouteMeta> = {
  home: {
    path: "/",
    title: `${team.name} | FRC Team ${team.number} | ${school} Robotics, ${place}`,
    description: `Team ${team.number} The Warhawks is the FIRST Robotics Competition team at ${school} in ${place}. Since ${team.rookieYear} we have designed, built, and competed with a new robot every season in ${team.district}, run Hack JPS, and reached thousands of students through outreach.`,
    pageType: "WebPage",
    label: "Home",
    changefreq: "weekly",
    priority: 1.0,
  },
  about: {
    path: "/about",
    title: `About the Warhawks | FRC Team ${team.number} at ${school}`,
    description: `Who the Warhawks are: ${school}'s FIRST Robotics team in ${place}, competing since ${team.rookieYear} across ${seasonsCompeted} seasons with four subteams: Mechanical, Electrical, Programming, and Operations.`,
    pageType: "AboutPage",
    label: "About",
    changefreq: "monthly",
    priority: 0.9,
  },
  team: {
    path: "/team",
    title: `Executive Board | FRC Team ${team.number} The Warhawks`,
    description: `Meet the student leadership of FRC Team ${team.number}: the presidents and captains running the Mechanical, Electrical, Programming, Field Design, and Operations subteams at ${school}.`,
    pageType: "ProfilePage",
    label: "Team",
    changefreq: "monthly",
    priority: 0.7,
  },
  press: {
    path: "/press",
    title: `Press Coverage | FRC Team ${team.number} The Warhawks`,
    description: `News coverage of the Warhawks, including Cheddar News on VisualEyes, recognition from the New Jersey State Senate, Optimum's Innovator Awards, and Code4Hope at Hack JPS.`,
    pageType: "CollectionPage",
    label: "Press",
    changefreq: "monthly",
    priority: 0.6,
  },
  sponsors: {
    path: "/sponsors",
    title: `Sponsors & Sponsorship | FRC Team ${team.number} The Warhawks`,
    description: `The companies and neighbors backing FRC Team ${team.number} in ${place}, and how to sponsor a high school robotics team: tiers from $50 to $3,000+, the ${sponsorship.packetSeason} sponsorship packet, and in-kind support.`,
    pageType: "CollectionPage",
    label: "Sponsors",
    changefreq: "monthly",
    priority: 0.8,
  },
  gallery: {
    path: "/gallery",
    title: `Photo Gallery | FRC Team ${team.number} The Warhawks`,
    description: `Photos of the Warhawks in the lab, at FIRST Mid-Atlantic competitions, at Hack JPS, and at STEM outreach events around ${place}.`,
    pageType: "CollectionPage",
    label: "Gallery",
    changefreq: "monthly",
    priority: 0.5,
  },
  awards: {
    path: "/awards",
    title: `Awards & Recognition | FRC Team ${team.number} The Warhawks`,
    description: `Every award FRC Team ${team.number} has earned since ${team.rookieYear}: District Event Finalist, Quality Award, Gracious Professionalism Award, Altice USA Excellence in Innovation, and FIRST Dean's List honors.`,
    pageType: "CollectionPage",
    label: "Awards",
    changefreq: "yearly",
    priority: 0.6,
  },
  join: {
    path: "/join",
    title: `Join the Team | FRC Team ${team.number} The Warhawks at ${school}`,
    description: `Applications to join the Warhawks robotics team at ${school} are closed for this season. Check back next season.`,
    pageType: "WebPage",
    label: "Join",
    changefreq: "monthly",
    priority: 0.9,
  },
  info: {
    path: "/info",
    title: `Info & Links | FRC Team ${team.number} The Warhawks`,
    description: `Every link for FRC Team ${team.number} in one place: FIRST Robotics Competition, The Blue Alliance record, Hack JPS, the sponsorship packet, and the team's social channels.`,
    pageType: "WebPage",
    label: "Info",
    changefreq: "monthly",
    priority: 0.4,
  },
}

export function routeByPath(pathname: string): RouteMeta | null {
  const clean = pathname.replace(/\/+$/, "") || "/"
  return Object.values(routes).find((r) => r.path === clean) ?? null
}

export function absolute(path: string) {
  return `${SITE_URL}${path === "/" ? "/" : path}`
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
    name: `FRC Team ${team.number}, ${team.name}`,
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
      url: absolute(LOGO_PATH),
      width: 1509,
      height: 234,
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
        url: "https://www.firstinspires.org/robotics/frc",
      },
      { "@type": "Organization", name: team.district },
    ],
    subOrganization: {
      "@type": "Organization",
      name: "Hack JPS",
      url: team.hackathonUrl,
      description: "The Warhawks' annual student hackathon.",
    },
    sponsor: sponsors.map((s) => ({ "@type": "Organization", name: s.name })),
    sameAs: [
      ...elsewhere.filter((e) => e.href !== team.hackathonUrl).map((e) => e.href),
      "https://www.tiktok.com/@warhawks2554",
      "https://github.com/Team2554",
      "https://www.thebluealliance.com/team/2554",
    ].filter((v, i, a) => a.indexOf(v) === i),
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
            item: {
              "@type": "Event",
              name: `${a.name} (${a.year})`,
              description: a.person
                ? `${a.name}, ${a.event}, ${a.person}`
                : `${a.name}, ${a.event}`,
              startDate: String(a.year),
              organizer: { "@id": ORG_ID },
            },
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
          itemListElement: board.flatMap((g) => g.members).map((m, i) => ({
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
            item: { "@type": "Organization", name: s.name, description: s.blurb },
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
    case "about":
      return [
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: `What is FRC Team ${team.number}?`,
              acceptedAnswer: {
                "@type": "Answer",
                text: `The Warhawks are the FIRST Robotics Competition team at ${team.school} in ${team.location}, competing in ${team.district} since ${team.rookieYear}.`,
              },
            },
            {
              "@type": "Question",
              name: "What do the subteams do?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Mechanical builds the robot and practice field; Electrical wires the control board; Programming writes the Java robot code and autonomous routines; Operations runs outreach such as Hack JPS and STEM Day, sponsorships, and media.",
              },
            },
            {
              "@type": "Question",
              name: "Do I need experience to join?",
              acceptedAnswer: {
                "@type": "Answer",
                text: `No. Tryouts are open to all ${team.school} students and most members join with no robotics experience.`,
              },
            },
          ],
        },
      ]
    default:
      return []
  }
}

export function jsonLd(key: RouteKey) {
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

/**
 * The <head> tags for a route as a string — used by the prerender to
 * write real HTML, and mirrored client-side by <Seo>.
 */
export function headTags(key: RouteKey) {
  const r = routes[key]
  const url = absolute(r.path)
  const img = absolute(OG_IMAGE.path)
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")
  return [
    `<title>${esc(r.title)}</title>`,
    `<meta name="description" content="${esc(r.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(r.title)}" />`,
    `<meta property="og:description" content="${esc(r.description)}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(r.title)}" />`,
    `<meta name="twitter:description" content="${esc(r.description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    `<meta name="twitter:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    `<script type="application/ld+json" id="ld-json">${jsonLdString(key)}</script>`,
    // The hero wordmark is the home page's largest contentful paint;
    // preloading it anywhere else would cost bandwidth for nothing.
    ...(key === "home"
      ? [`<link rel="preload" as="image" href="${LOGO_PATH}" fetchpriority="high" />`]
      : []),
  ].join("\n    ")
}
