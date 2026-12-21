/**
 * Public pricing, as sold on /pricing.
 *
 * ⚠️ Mirrors the app's billing page (app-TTDM: lib/constants.ts → PLAN_TIERS,
 * PLAN_RAILS; lib/action-costs.ts → ACTION_CATALOG;
 * components/dashboard/billing-actions.tsx). The app enforces the limits;
 * this file only describes them. Change both together.
 *
 * One meter (Nas, 2026-10-28): every agent's work is paid for in actions.
 *
 * Social first (Nas, 2026-12-16): pricing is sold around the social media
 * agent. Starter has the social agent only. The other pre-built agents are
 * add-ons on the paid plans, at no extra cost, using the same actions. The
 * paid plans differ in actions, connected social accounts (Nas, 2026-12-21:
 * 5, 10 and 50, and 5 on Starter; app-TTDM SOCIAL_PLAN_LIMITS.accounts) and
 * custom agents: Scale only, one per account. Don't write "from $0" or
 * "no card required": the free plan may change.
 *
 * Resets (app-TTDM lib/billing-period.ts): a paid plan's actions reset each
 * month on the day its subscription started; Starter keeps the calendar month.
 */

import type { PrebuiltAgentId } from "@/lib/prebuilt-agents"

export type PlanId = "starter" | "solo" | "grow" | "scale"

export interface Plan {
  id: PlanId
  name: string
  price: number
  actions: number
  /** Custom agents at once. Pre-built agents never count. */
  customAgents: number
  /** Social accounts connected at once (app-TTDM SOCIAL_PLAN_LIMITS.accounts). */
  socialAccounts: number
  /** PLAN_RAILS.background + sendEmail: agents work on their own, post and send. */
  autopilot: boolean
  /** The add-on agents (SEO & GEO, Website, SDR, Social Listening). Paid plans only. */
  addOns: boolean
  /** What the plan means for you, in one line. */
  role: string
  description: string
  highlight?: string
}

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 0,
    actions: 50,
    customAgents: 0,
    socialAccounts: 5,
    autopilot: false,
    addOns: false,
    role: "Try your social media agent",
    description: "Try the social media agent on your own account: analysis, competitor research and posts built when you ask.",
  },
  {
    id: "solo",
    name: "Solo",
    price: 29,
    actions: 450,
    customAgents: 0,
    socialAccounts: 5,
    autopilot: true,
    addOns: true,
    role: "Your social media on autopilot",
    description: "For one person growing a brand. Your agent creates, schedules and posts for you, on autopilot.",
  },
  {
    id: "grow",
    name: "Grow",
    price: 49,
    actions: 900,
    customAgents: 0,
    socialAccounts: 10,
    autopilot: true,
    addOns: true,
    role: "Twice the posts, every month",
    description: "For businesses posting several times a week across their channels.",
    highlight: "Most popular",
  },
  {
    id: "scale",
    name: "Scale",
    price: 99,
    actions: 1800,
    customAgents: 1,
    socialAccounts: 50,
    autopilot: true,
    addOns: true,
    role: "Post every day, all month",
    description: "For brands and teams posting every day.",
  },
]

/** The first plan with custom agents (Scale). */
export const CUSTOM_AGENTS_PLAN = PLANS.find((p) => p.customAgents > 0)!

export function customAgentsLabel(n: number): string {
  if (n === 0) return `Custom agents on ${CUSTOM_AGENTS_PLAN.name}`
  if (n === 1) return "1 custom agent, built with you"
  return `Up to ${n} custom agents, built with you`
}

/**
 * Where the social agent schedules and posts on its own (Nas, 2026-12-16).
 * LinkedIn only through "Post now"; Pinterest is coming soon.
 */
export const AUTO_POST_PLATFORMS = ["Instagram", "TikTok", "Facebook", "X", "Threads"]

/** "Connect up to 10 social accounts" */
export function accountsLabel(n: number): string {
  return `Connect up to ${n} social ${n === 1 ? "account" : "accounts"}`
}

/** A plan card's social bullets: what's included, then (Starter only) what isn't. */
export function planPoints(plan: Plan): { points: string[]; missing: string[] } {
  if (!plan.autopilot) {
    return {
      // Starter keeps scheduling and posting; only autopilot is paid (Nas, 2026-12-16).
      points: [accountsLabel(plan.socialAccounts), "Account analysis when you ask", "Competitor research in your niche", "Posts built and designed when you ask", "Schedules and posts them when you say"],
      missing: ["No autopilot posting", "No Claude or ChatGPT connection (MCP)", "No add-on agents", "No custom agents"],
    }
  }
  const social = [
    accountsLabel(plan.socialAccounts),
    `Schedules and posts to ${listOf(AUTO_POST_PLATFORMS)}`,
    "Weekly analysis, refreshed for you",
    "Competitor tracking in your niche",
    // app-TTDM lib/mcp/keys.ts: MCP_PAID_ONLY.
    "Connects to Claude and ChatGPT (MCP)",
  ]
  return plan.customAgents > 0
    ? { points: [...social, customAgentsLabel(plan.customAgents)], missing: [] }
    : { points: social, missing: [customAgentsLabel(0)] }
}

/** "a, b and c" */
export function listOf(items: string[]): string {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`
}

/** The pre-built agents that come on top of the social agent, on paid plans. */
export const ADD_ON_AGENT_IDS: PrebuiltAgentId[] = ["seo_manager", "website_manager", "sdr_agent", "social_listening"]

// ── What counts as an action (app-TTDM lib/action-costs.ts) ─────────────────

export type CostKey = PrebuiltAgentId | "custom"

export interface ActionCost {
  what: string
  /** As shown: "~11", "1–4", "0". */
  cost: string
  /** A single number for the month examples (the middle of the range). */
  typical: number
}

export const ACTION_CATALOG: Record<CostKey, { title: string; costs: ActionCost[] }> = {
  social_manager: {
    title: "Social Media Manager",
    costs: [
      { what: "Pulling an account's latest posts", cost: "1–5", typical: 4 },
      { what: "Your weekly analysis of an account", cost: "~6", typical: 6 },
      { what: "A finished post, from idea to designed", cost: "~11", typical: 11 },
      { what: "Finding competitors in your niche", cost: "10–15", typical: 12 },
      { what: "Scheduling and posting it for you", cost: "0", typical: 0 },
      // app-TTDM lib/social/x-text.ts: X_POST_ACTIONS, X_LINK_POST_ACTIONS.
      { what: "Posting to X (20 with a link)", cost: "2", typical: 2 },
      { what: "Asking Claude or ChatGPT about your data (MCP)", cost: "0", typical: 0 },
    ],
  },
  seo_manager: {
    title: "SEO & GEO Manager",
    costs: [
      { what: "Reading Search Console and checking your pages", cost: "0", typical: 0 },
      { what: "A ready-to-paste fix, like new page titles", cost: "~5", typical: 5 },
      { what: "Checking one search on ChatGPT, Gemini & Claude", cost: "up to 15", typical: 15 },
      { what: "Writing a full blog post", cost: "10–20", typical: 15 },
    ],
  },
  website_manager: {
    title: "Website Manager",
    costs: [
      { what: "A change to your site, made and put live", cost: "5–15", typical: 7 },
      { what: "Reading a page of your site", cost: "~2", typical: 2 },
      { what: "Undoing a change", cost: "0", typical: 0 },
    ],
  },
  sdr_agent: {
    title: "SDR AI Agent",
    costs: [
      { what: "A lead found, checked and written to", cost: "~4", typical: 4 },
      { what: "Turning your ideal customer into a search", cost: "~1", typical: 1 },
      { what: "Sending an email from your mailbox", cost: "1", typical: 1 },
      { what: "Reading a reply and acting on it", cost: "1", typical: 1 },
    ],
  },
  social_listening: {
    title: "Social Listening",
    costs: [
      { what: "One look across Reddit and X", cost: "~5", typical: 5 },
      { what: "One look on every platform, Facebook search too", cost: "~13", typical: 13 },
      { what: "Redrafting a reply", cost: "~1", typical: 1 },
    ],
  },
  custom: {
    title: "Custom agents",
    costs: [
      { what: "Each tool your agent uses, like reading a sheet", cost: "1", typical: 1 },
      { what: "A quick question to your agent", cost: "~2", typical: 2 },
      { what: "Working through your inbox, or a research job", cost: "10–20", typical: 15 },
    ],
  },
}

/** How many of something an allowance buys, rounded down to a friendly number (app-TTDM howMany). */
export function howMany(actions: number, each: number): number {
  const n = Math.floor(actions / Math.max(1, each))
  return n >= 100 ? Math.floor(n / 10) * 10 : n >= 20 ? Math.floor(n / 5) * 5 : n
}

export const TYPICAL = {
  post: ACTION_CATALOG.social_manager.costs[2].typical,
  lead: ACTION_CATALOG.sdr_agent.costs[0].typical,
  change: ACTION_CATALOG.website_manager.costs[0].typical,
}

/**
 * What one account's weekly refresh costs a month on a paid plan: a pull of
 * its latest posts and its weekly analysis, about 4.3 times a month (~43).
 */
export const ACCOUNT_UPKEEP = Math.round(
  (ACTION_CATALOG.social_manager.costs[0].typical + ACTION_CATALOG.social_manager.costs[1].typical) * (52 / 12),
)

/** Finished posts a plan makes after the weekly analysis of `accounts` accounts. */
export function postsFor(actions: number, accounts = 1): number {
  return howMany(Math.max(0, actions - accounts * ACCOUNT_UPKEEP), TYPICAL.post)
}

/** "≈ 35 finished posts a month": what a paid plan's actions buy, for one account. */
export function postsLine(actions: number): string {
  return `≈ ${postsFor(actions)} finished posts a month`
}

// ── Plan finder ─────────────────────────────────────────────────────────────

/**
 * One slider per kind of work, priced from the catalog above. Social posts
 * lead; the rest are add-on work, folded away on the page. SEO's "fix or
 * page" averages a fix (~5) and a blog post (~15); a custom-agent task is a
 * mid-sized job (~10).
 */
export interface FinderWork {
  key: CostKey
  label: string
  unit: string
  max: number
  step: number
  each: number
}

export const FINDER_WORK: FinderWork[] = [
  { key: "social_manager", label: "Finished social posts", unit: "posts", max: 160, step: 2, each: TYPICAL.post },
  { key: "seo_manager", label: "SEO fixes and new pages", unit: "fixes", max: 40, step: 1, each: 10 },
  { key: "website_manager", label: "Changes to your website", unit: "changes", max: 100, step: 1, each: TYPICAL.change },
  { key: "sdr_agent", label: "Leads found and written to", unit: "leads", max: 400, step: 10, each: TYPICAL.lead },
  { key: "social_listening", label: "Social listening looks", unit: "looks", max: 60, step: 1, each: ACTION_CATALOG.social_listening.costs[0].typical },
  { key: "custom", label: "Custom agent tasks", unit: "tasks", max: 120, step: 2, each: 10 },
]

export interface FinderInput {
  work: Record<CostKey, number>
  /** Social accounts connected; on autopilot each gets a weekly analysis (ACCOUNT_UPKEEP). */
  accounts: number
  customAgents: number
  autopilot: boolean
}

export const FINDER_DEFAULTS: FinderInput = {
  work: { social_manager: 0, seo_manager: 0, website_manager: 0, sdr_agent: 0, social_listening: 0, custom: 0 },
  accounts: 1,
  customAgents: 0,
  autopilot: false,
}

/** The weekly analyses' actions a month: only on autopilot, which runs them. */
export function upkeepActions(input: FinderInput): number {
  return input.autopilot ? input.accounts * ACCOUNT_UPKEEP : 0
}

export interface Recommendation {
  /** null = more than Scale covers: AI Native. */
  plan: Plan | null
  /** Typical actions a month for this work. */
  used: number
}

export function monthlyActions(input: FinderInput): number {
  return FINDER_WORK.reduce((sum, w) => sum + input.work[w.key] * w.each, 0) + upkeepActions(input)
}

/** Whether any of this work is for an add-on agent. */
export function usesAddOns(input: FinderInput): boolean {
  return ADD_ON_AGENT_IDS.some((id) => input.work[id] > 0)
}

/** The cheapest plan that covers this work, or AI Native. */
export function recommend(input: FinderInput): Recommendation {
  const used = monthlyActions(input)
  const addOns = usesAddOns(input)
  const plan = PLANS.find(
    (p) =>
      used <= p.actions &&
      input.customAgents <= p.customAgents &&
      input.accounts <= p.socialAccounts &&
      (!input.autopilot || p.autopilot) &&
      (!addOns || p.addOns),
  )
  return { plan: plan ?? null, used }
}
