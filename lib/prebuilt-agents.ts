/**
 * The pre-built agents anyone can start on sign-up, in the order the app
 * offers them.
 *
 * ⚠️ Mirrors the app (app-TTDM: lib/ready-made.ts → READY_MADE_TYPES, and the
 * cards in components/dashboard/ready-made-agents.tsx). The social agent is
 * on every plan; the other four are add-ons on paid plans only, at no extra
 * cost (Nas, 2026-12-16; see lib/pricing.ts). Faces and bodies are copied from app-TTDM
 * public/faces and public/bodies: one colour per agent (Social pink, SEO
 * green, Website white, SDR red, Listening black).
 */

export type PrebuiltAgentId = "social_manager" | "seo_manager" | "website_manager" | "sdr_agent" | "social_listening"

export interface PrebuiltAgent {
  id: PrebuiltAgentId
  title: string
  /** For tight spots: tabs, the hero's rotating word. */
  short: string
  face: string
  /** The full-body ambassador in this agent's colour (transparent cutout), when there is one. */
  body?: { src: string; width: number; height: number; alt: string }
  /** Its page on this site, when it has one. */
  href?: string
  /** The outcome, in one line. */
  blurb: string
  features: string[]
}

export const PREBUILT_AGENTS: PrebuiltAgent[] = [
  {
    id: "social_manager",
    title: "Social Media Manager",
    short: "Social Media",
    face: "/faces/social-pink-cap.jpg",
    body: { src: "/bodies/social-pink.png", width: 419, height: 1000, alt: "The social media agent, in a pink hoodie and cap, waving" },
    href: "/agents/social-media",
    blurb: "Grows your social media for you. It learns what works on your accounts, then plans, designs and posts your content.",
    features: [
      "Finds the formats and hooks that get you views",
      "Designs finished posts, ready to publish",
      "Schedules and posts to Instagram, TikTok, Facebook, X and Threads",
    ],
  },
  {
    id: "seo_manager",
    title: "SEO & GEO Manager",
    short: "SEO & GEO",
    face: "/faces/seo-green-cap.jpg",
    body: { src: "/bodies/seo-green.png", width: 442, height: 1000, alt: "The SEO agent, in a green hoodie and cap, waving" },
    href: "/agents/seo-geo",
    blurb: "Gets you found on Google and recommended by ChatGPT, Gemini and Claude.",
    features: [
      "Finds the fixes worth the most clicks",
      "Writes the fixes and new pages for you",
      "Tracks whether AI assistants recommend you",
    ],
  },
  {
    id: "website_manager",
    title: "Website Manager",
    short: "Your Website",
    face: "/faces/website-white-cap.jpg",
    href: "/agents/website-manager",
    blurb: "Keeps your website up to date. Ask for any change in plain English and it's live in minutes.",
    features: [
      "Your live site, on desktop and phone",
      "Changes made in your code, through GitHub or WordPress",
      "One-click undo on every change",
    ],
  },
  {
    id: "sdr_agent",
    title: "SDR AI Agent",
    short: "Sales Outreach",
    face: "/faces/sdr-red-cap.jpg",
    body: { src: "/bodies/sdr-red.png", width: 455, height: 1000, alt: "The SDR agent, in a red hoodie and cap, waving" },
    href: "/agents/ai-sdr-agent",
    blurb: "Fills your pipeline. It finds your ideal customers, writes to each one and lines up every follow-up.",
    features: [
      "Finds B2B leads that match your ideal customer",
      "Writes a tailored email sequence for every lead",
      "Sends from your own mailbox",
    ],
  },
  {
    id: "social_listening",
    title: "Social Listening",
    short: "Social Listening",
    face: "/faces/listening-ai-cap.jpg",
    body: { src: "/bodies/listening-black.png", width: 419, height: 1000, alt: "The social listening agent, in a black hoodie and AI cap, waving" },
    href: "/agents/social-listening",
    blurb: "Turns online conversations into customers. It finds people asking for what you sell and drafts your reply.",
    features: [
      "Reads Reddit, X, Threads, YouTube, LinkedIn, Facebook and Instagram",
      "Skips the self-promotion, vendors and job posts",
      "Drafts a reply and a DM for you to send",
    ],
  },
]
