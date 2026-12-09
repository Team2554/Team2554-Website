import { galleryPhoto, type PictureData } from "../lib/images.ts"

// ─────────────────────────────────────────────────────────────
// Gallery photos. Dates come from each photo's EXIF capture date
// (all 2025); pep-rally.jpg has no EXIF, so its March 2024 date is the
// team's. The about_us_front team photo is left out because the front
// page already features it.
// Add a photo: drop the file in public/gallery/ (about 960px wide), run
// scripts/images.sh, then add one entry with the file's own width and height.
// ─────────────────────────────────────────────────────────────

export type GalleryImage = PictureData & {
  id: number
  alt: string
  caption: string
  date: string
  year: number
  month: number
  category: string
}

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    ...galleryPhoto("build-season", 960, 638),
    alt: "Build Season",
    caption: "Students working together during build season",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
  {
    id: 2,
    ...galleryPhoto("team-meeting", 960, 540),
    alt: "Team Meeting",
    caption: "Weekly strategy meeting with all subteams",
    date: "January 2025",
    year: 2025,
    month: 1,
    category: "Team",
  },
  {
    id: 3,
    ...galleryPhoto("workshop", 960, 540),
    alt: "Team Workshop",
    caption: "Working on the robot's mechanical systems",
    date: "January 2025",
    year: 2025,
    month: 1,
    category: "Workshop",
  },
  {
    id: 4,
    ...galleryPhoto("outreach", 960, 640),
    alt: "Outreach Event",
    caption: "Team 2554 at the local STEM fair inspiring future engineers",
    date: "June 2025",
    year: 2025,
    month: 6,
    category: "Outreach",
  },
  {
    id: 5,
    ...galleryPhoto("pep-rally", 960, 639),
    alt: "JPS Spring Pep Rally",
    caption: "Showing off our robot at the JPS spring pep rally",
    date: "March 2024",
    year: 2024,
    month: 3,
    category: "Outreach",
  },
  {
    id: 6,
    ...galleryPhoto("hackjps", 960, 640),
    alt: "Hack JPS",
    caption: "Our annual hackathon where students collaborate and innovate",
    date: "June 2025",
    year: 2025,
    month: 6,
    category: "Outreach",
  },
  {
    id: 7,
    ...galleryPhoto("lehigh-competition", 960, 640),
    alt: "Lehigh Competition",
    caption: "Competing at Lehigh University",
    date: "April 2025",
    year: 2025,
    month: 4,
    category: "Competition",
  },
  {
    id: 8,
    ...galleryPhoto("mechanical-work", 960, 540),
    alt: "Mechanical Team",
    caption: "Mechanical team working on robot design",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
  {
    id: 9,
    ...galleryPhoto("electrical-work", 960, 720),
    alt: "Electrical Team",
    caption: "Electrical team organizing the electrical board",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
  {
    id: 10,
    ...galleryPhoto("programming-work-1", 960, 640),
    alt: "Programming Team",
    caption: "Programming team developing robot code",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
  {
    id: 11,
    ...galleryPhoto("programming-work-2", 960, 640),
    alt: "Programming Team Work",
    caption: "Students working on autonomous routines",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
  {
    id: 12,
    ...galleryPhoto("programming-work-3", 960, 720),
    alt: "Programming Session",
    caption: "Collaborative programming session",
    date: "February 2025",
    year: 2025,
    month: 2,
    category: "Build Season",
  },
]
