import { OG_IMAGE } from "@/lib/og"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FAQSection } from "@/components/sections/faq-section"
import { PricingContent, PricingFinalCta } from "@/components/sections/pricing/pricing-content"
import { ACCOUNT_UPKEEP, ACTION_CATALOG, AUTO_POST_PLATFORMS, CUSTOM_AGENTS_PLAN, PLANS, TYPICAL, listOf, postsFor } from "@/lib/pricing"

const BASE_URL = "https://talktomedata.com"
const PAGE_URL = `${BASE_URL}/pricing`

const [STARTER, SOLO, GROW, SCALE] = PLANS
const SOCIAL_COSTS = ACTION_CATALOG.social_manager.costs

const TITLE = "AI Social Media Agent Pricing | Talk to me Data"
const DESCRIPTION = `Pricing for the Talk to me Data AI social media agent, which creates, schedules and posts your content. Start free on Starter, then Solo ($${SOLO.price}), Grow ($${GROW.price}) or Scale ($${SCALE.price}) with autopilot and add-on agents at no extra cost.`

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["ai social media agent pricing", "ai social media manager pricing", "ai social media automation pricing", "instagram automation pricing", "social media autopilot pricing", "ai agent pricing"],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: [OG_IMAGE],
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: PAGE_URL,
    siteName: "Talk to me Data",
  },
  twitter: {
    images: [OG_IMAGE],
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
}

// ── FAQ ───────────────────────────────────────────────────────────────────────

const FAQS = [
  {
    question: "Is there a free plan?",
    answer: `Yes. Starter is free. It includes your social media agent with ${STARTER.actions} actions a month, enough to analyse your account, research your competitors and build posts when you ask, then schedule and post them. Autopilot and the add-on agents start on ${SOLO.name}.`,
  },
  {
    question: "How many posts do I get each month?",
    answer: `A finished post, from idea to designed, is about ${TYPICAL.post} actions, and the weekly analysis of an account uses about ${ACCOUNT_UPKEEP} a month. So with one account, ${SOLO.name}'s ${SOLO.actions} actions make about ${postsFor(SOLO.actions)} posts a month, ${GROW.name}'s ${GROW.actions} about ${postsFor(GROW.actions)} and ${SCALE.name}'s ${SCALE.actions.toLocaleString("en-US")} about ${postsFor(SCALE.actions)}. Each extra account adds its own weekly analysis, and chatting with your agent or asking for changes uses a few actions too, about 2 a question. The plan finder above adds it up for you.`,
  },
  {
    question: "Which platforms can it post to?",
    answer: `It schedules and posts to ${listOf(AUTO_POST_PLATFORMS)}, on autopilot if you like. LinkedIn posts go out when you press Post now, and Pinterest is coming soon. It analyses Instagram, TikTok, YouTube and Facebook Pages to learn what works for you.`,
  },
  {
    question: "How many social accounts can I connect?",
    answer: `${STARTER.name} and ${SOLO.name} connect up to ${SOLO.socialAccounts} social accounts, ${GROW.name} up to ${GROW.socialAccounts} and ${SCALE.name} up to ${SCALE.socialAccounts}. You pay for the work your agent does, in actions, not per account, so connecting another account costs nothing. On a paid plan each account gets a weekly analysis, about ${ACCOUNT_UPKEEP} actions a month.`,
  },
  {
    question: "When does autopilot start?",
    answer: `On ${SOLO.name}. Switch it on and your agent builds a new post every 7, 4, 3 or 2 days and posts it on schedule. Most people review every post at first, then turn on autopilot once they trust it. On Starter your agent builds posts when you ask, and schedules or posts them when you say.`,
  },
  {
    question: "What is an action?",
    answer: `An action is one task your agent does for you. Pulling your latest posts takes ${SOCIAL_COSTS[0].cost.replace("–", " to ")}, your weekly analysis about ${SOCIAL_COSTS[1].typical}, a finished post about ${TYPICAL.post}, and finding competitors in your niche ${SOCIAL_COSTS[3].cost.replace("–", " to ")}. Scheduling and posting are free, except on X, where each post is ${SOCIAL_COSTS[5].cost} actions, or 20 with a link.`,
  },
  {
    question: "Can I use other AI agents too?",
    answer: `Yes, on any paid plan. From ${SOLO.name} you can add the SEO & GEO Manager, Website Manager, SDR AI Agent and Social Listening agent at no extra cost. They use the same monthly actions as your social agent. ${CUSTOM_AGENTS_PLAN.name} also includes a custom agent, built with you around your own workflow.`,
  },
  {
    question: "Can I use it with Claude or ChatGPT?",
    answer: `Yes, on any paid plan. Create a key on the AI tools (MCP) page and connect Claude, ChatGPT or another AI tool to your social media agent. It can then read your accounts, posts, audience, competitors and content plan, and answer with your real numbers. The connection is read-only, and using it doesn't cost any actions. On Starter you need to upgrade to ${SOLO.name} or above to create a key.`,
  },
  {
    question: "What happens if I run out of actions?",
    answer:
      "Your agent pauses until your actions reset or until you upgrade. On a paid plan they reset each month on the day you upgraded; on Starter, on the 1st. You're never charged extra, and a post that's already being made always finishes.",
  },
  {
    question: "Can I change or cancel my plan?",
    answer: "Any time, from the billing page in your dashboard. There are no setup fees and no long-term contracts.",
  },
  {
    question: "What is AI Native?",
    answer:
      "AI Native is for companies that want agents across every team. You get unlimited agents and actions, custom integrations with your own systems, and a dedicated team that builds and runs your agents for you. Pricing is shaped around your workflows.",
  },
]

// ── Structured data ───────────────────────────────────────────────────────────

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Product",
      "@id": `${PAGE_URL}#product`,
      name: "Talk to me Data AI Social Media Agent",
      description: DESCRIPTION,
      url: PAGE_URL,
      brand: { "@type": "Brand", name: "Talk to me Data" },
      offers: PLANS.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        description: plan.description,
        price: plan.price,
        priceCurrency: "USD",
        url: PAGE_URL,
        availability: "https://schema.org/InStock",
      })),
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Pricing", item: PAGE_URL },
      ],
    },
  ],
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <PricingContent />
        <FAQSection eyebrow="FAQ" heading="Questions about pricing" items={FAQS} />
        <PricingFinalCta />
      </main>
      <Footer />
    </div>
  )
}
