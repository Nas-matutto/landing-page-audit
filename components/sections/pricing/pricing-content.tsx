"use client"

import Link from "next/link"
import { ArrowRight, CalendarClock, Check, ChevronDown, Gift, Layers, Wand2, X } from "lucide-react"
import { PrimaryCta, Reveal } from "@/components/sections/social-agent/parts"
import { PlanFinder } from "@/components/sections/pricing/plan-finder"
import { AgentFace } from "@/components/sections/prebuilt-agent-card"
import { SOCIAL_PLATFORMS } from "@/components/ui/integration-marquee"
import { SIGNUP_URL } from "@/lib/links"
import { PREBUILT_AGENTS } from "@/lib/prebuilt-agents"
import { ACTION_CATALOG, ADD_ON_AGENT_IDS, AUTO_POST_PLATFORMS, PLANS, TYPICAL, howMany, planPoints, postsLine, type CostKey } from "@/lib/pricing"
import { cn } from "@/lib/utils"

// /pricing: sold around the social media agent (Nas, 2026-12-16). Starter is
// the social agent alone; paid plans add autopilot and the add-on agents at no
// extra cost. Posts lead, actions are explained once, lower down.

const SOCIAL = PREBUILT_AGENTS.find((a) => a.id === "social_manager")!
const ADD_ONS = ADD_ON_AGENT_IDS.map((id) => PREBUILT_AGENTS.find((a) => a.id === id)!)

/** The platforms it posts to: scheduled and autopilot ones, plus LinkedIn ("Post now"). */
const POSTS_TO = SOCIAL_PLATFORMS.filter((p) => [...AUTO_POST_PLATFORMS, "LinkedIn"].includes(p.label))

const PROMISES = [
  { Icon: Gift, title: "Free to start", body: "Try the agent on your own account with Starter before you pay for anything." },
  { Icon: Layers, title: "Pay for posts, not channels", body: "You pay for the work your agent does, not for each channel you connect." },
  { Icon: CalendarClock, title: "Autopilot from Solo", body: "Your agent builds a new post every 7, 4, 3 or 2 days and posts it on schedule." },
]

const ACTION_FACTS = [
  { title: "One pool of actions", body: "Your social agent and any add-on agents draw from the same monthly actions. No separate bills." },
  { title: "Resets on the 1st", body: "Your actions top back up at the start of every month. Your dashboard shows what you've used." },
  { title: "Running low? Nothing breaks", body: "If you use them all, your agent pauses until the 1st or until you upgrade. A post that's already being made always finishes." },
  { title: "No surprise charges", body: "You're never billed for extra actions. The price on the card is the price you pay." },
]

const ADD_ON_COSTS: CostKey[] = [...ADD_ON_AGENT_IDS, "custom"]
const FACES = Object.fromEntries(PREBUILT_AGENTS.map((a) => [a.id, a.face])) as Record<CostKey, string | undefined>

export function PricingContent() {
  const solo = PLANS[1]

  return (
    <>
      {/* Hero */}
      <section className="bg-white px-6 pb-14 pt-36 text-center sm:pt-44 lg:px-8 lg:pt-40">
        <Reveal className="mx-auto max-w-3xl">
          <p className="eyebrow mb-5">Pricing</p>
          <h1 className="display text-[clamp(2.75rem,7vw,4.75rem)]">Simple pricing for your AI social media agent</h1>
          <p className="lede mx-auto mt-6 max-w-xl text-lg sm:text-xl">
            Your agent learns what works on your accounts, then creates, schedules and posts your content. Start free on
            Starter and switch on autopilot from Solo.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryCta href={SIGNUP_URL}>Start free</PrimaryCta>
            <a
              href="#find-your-plan"
              className="inline-flex w-full items-center justify-center rounded-full border border-hairline px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-mist sm:w-auto"
            >
              Find your plan
            </a>
          </div>

          {/* Where it posts */}
          <div className="mt-10 flex flex-col items-center gap-4">
            <p className="flex items-center gap-2.5 text-[13px] text-quiet">
              <AgentFace src={SOCIAL.face} size={28} />
              Your agent creates and posts to
            </p>
            <ul className="flex flex-wrap justify-center gap-2">
              {POSTS_TO.map((p) => (
                <li key={p.label} className="flex h-10 items-center gap-2 rounded-full border border-hairline bg-white pl-1.5 pr-4">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mist">
                    <p.Icon className="h-4 w-4" style={{ color: p.color }} aria-hidden="true" />
                  </span>
                  <span className="text-[14px] font-semibold text-ink">{p.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* The three things that make the decision easy */}
      <section className="bg-white px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {PROMISES.map(({ Icon, title, body }) => (
            <Reveal key={title} className="h-full">
              <div className="h-full rounded-3xl border border-hairline bg-mist p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-base font-semibold text-ink">{title}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-quiet">{body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="bg-white px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan, i) => {
              const { points, missing } = planPoints(plan)
              return (
                <Reveal key={plan.id} className="h-full">
                  <div
                    className={cn(
                      "relative flex h-full flex-col rounded-3xl border bg-white p-6",
                      plan.highlight ? "border-ink shadow-xl shadow-black/5" : "border-hairline",
                    )}
                  >
                    {plan.highlight && (
                      <span className="absolute -top-3 left-6 rounded-full bg-ink px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                        {plan.highlight}
                      </span>
                    )}
                    <h2 className="text-lg font-semibold text-ink">{plan.name}</h2>
                    <p className="mt-2">
                      <span className="text-4xl font-bold tracking-tight text-ink">${plan.price}</span>
                      <span className="ml-1 text-sm text-quiet">/ month</span>
                    </p>
                    <p className="mt-3 text-[15px] font-semibold leading-snug text-ink">
                      {plan.autopilot ? postsLine(plan.actions) : "Try it on your own account"}
                    </p>
                    <p className="mt-0.5 text-[13px] text-quiet">{plan.actions.toLocaleString("en-US")} actions a month</p>

                    <PlanRole role={plan.role} level={i + 1} />

                    <ul className="mt-4 space-y-2 text-sm text-quiet">
                      {points.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" />
                          <span>{f}</span>
                        </li>
                      ))}
                      {missing.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-faint">
                          <X className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mb-6 mt-auto pt-5">
                      {plan.addOns && <AddOnsIncluded />}
                    </div>

                    <a
                      href={SIGNUP_URL}
                      className={cn(
                        "group inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold transition-colors",
                        plan.highlight ? "bg-ink text-white hover:opacity-85" : "border border-hairline text-ink hover:bg-mist",
                      )}
                    >
                      {plan.price === 0 ? "Start free" : `Start with ${plan.name}`}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <p className="mt-6 text-center text-sm text-quiet">
            Prices in US dollars. No setup fees, no long-term contracts, cancel any time.
          </p>

          {/* AI Native: a pointer, not a pitch */}
          <Reveal className="mt-10">
            <div className="flex flex-col gap-5 rounded-3xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-white/50">AI Native</p>
                <p className="mt-2 text-lg font-semibold leading-snug sm:text-xl">Need agents across your whole company?</p>
                <p className="mt-1 text-[15px] leading-relaxed text-white/60">
                  Unlimited agents and actions, built and run for you by a dedicated team. Custom pricing.
                </p>
              </div>
              <a
                href="/book-demo"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Book a free call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <PlanFinder />

      {/* What counts as an action */}
      <section id="actions" className="border-y border-hairline bg-mist px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <p className="eyebrow mb-5">How actions work</p>
            <h2 className="display text-[clamp(2.25rem,5vw,3.5rem)]">What counts as an action?</h2>
            <p className="mt-6 text-lg leading-relaxed text-quiet">
              An action is <strong className="font-semibold text-ink">one task your agent does for you</strong>, like pulling your latest posts or
              making a new one. Small tasks take one action, bigger ones take a few. Here&apos;s what your social agent&apos;s work costs.
            </p>
          </Reveal>

          {/* The social agent, in full */}
          <Reveal className="mt-10">
            <div className="rounded-3xl border border-hairline bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <AgentFace src={SOCIAL.face} size={40} />
                <p className="text-lg font-semibold text-ink">{ACTION_CATALOG.social_manager.title}</p>
              </div>
              <CostList costs={ACTION_CATALOG.social_manager.costs} className="mt-6 grid gap-2 md:grid-cols-2" />
            </div>
          </Reveal>

          {/* One worked month, so the allowance means something */}
          <Reveal className="mt-4">
            <div className="rounded-3xl bg-ink p-6 text-white sm:p-8">
              <p className="text-[15px] leading-relaxed sm:text-lg">
                <span className="font-semibold">What a month looks like. </span>
                <span className="text-white/70">
                  On {solo.name}, {solo.actions.toLocaleString("en-US")} actions is about {howMany(solo.actions, TYPICAL.post)} finished posts, and
                  posting them costs nothing extra. Using an add-on agent too? It draws on the same actions.
                </span>
              </p>
            </div>
          </Reveal>

          {/* Add-on agents' costs, folded away */}
          <Reveal className="mt-4">
            <details className="group rounded-3xl border border-hairline bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 sm:px-8 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-base font-semibold text-ink">Add-on and custom agents</span>
                  <span className="mt-0.5 block text-sm text-quiet">What their work costs, on paid plans</span>
                </span>
                <ChevronDown className="h-5 w-5 shrink-0 text-ink transition-transform group-open:rotate-180" />
              </summary>
              <div className="grid gap-4 px-6 pb-6 sm:px-8 sm:pb-8 md:grid-cols-2 lg:grid-cols-3">
                {ADD_ON_COSTS.map((key) => {
                  const agent = ACTION_CATALOG[key]
                  const face = FACES[key]
                  return (
                    <div key={key} className="rounded-2xl border border-hairline p-5">
                      <div className="flex items-center gap-3">
                        {face ? (
                          <AgentFace src={face} size={32} />
                        ) : (
                          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-ink">
                            <Wand2 className="h-4 w-4" />
                          </span>
                        )}
                        <p className="text-[15px] font-semibold text-ink">{agent.title}</p>
                      </div>
                      <CostList costs={agent.costs} className="mt-4 space-y-2" />
                    </div>
                  )
                })}
              </div>
            </details>
          </Reveal>

          {/* The rules */}
          <div className="mt-16 grid gap-4 sm:grid-cols-2">
            {ACTION_FACTS.map((f) => (
              <Reveal key={f.title} className="h-full">
                <div className="h-full rounded-3xl border border-hairline bg-white p-7">
                  <p className="text-base font-semibold text-ink">{f.title}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-quiet">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AddOnAgents />
    </>
  )
}

function CostList({ costs, className }: { costs: (typeof ACTION_CATALOG)[CostKey]["costs"]; className?: string }) {
  return (
    <ul className={className}>
      {costs.map((c) => (
        <li key={c.what} className="flex items-center justify-between gap-3 rounded-xl bg-mist px-3 py-2 text-sm">
          <span className="text-ink/80">{c.what}</span>
          <span
            className={cn(
              "shrink-0 rounded-full border border-hairline bg-white px-2 py-0.5 text-xs font-semibold tabular-nums",
              c.cost === "0" ? "text-quiet" : "text-ink",
            )}
          >
            {c.cost === "0" ? "Free" : c.cost}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** On a paid plan card: the four add-on agents, at no extra cost. */
function AddOnsIncluded() {
  return (
    <div className="rounded-2xl border border-hairline bg-mist p-3.5">
      <div className="flex items-center gap-3">
        <div className="flex -space-x-1.5">
          {ADD_ONS.map((a) => (
            <span key={a.id} title={a.title}>
              <AgentFace src={a.face} size={26} className="ring-2 ring-mist" />
            </span>
          ))}
        </div>
        <p className="text-[13px] font-semibold leading-tight text-ink">Add-on agents included</p>
      </div>
      <p className="mt-2 text-[12px] leading-snug text-quiet">SEO, Website, SDR and Social Listening, at no extra cost.</p>
    </div>
  )
}

/** The other pre-built agents: there if you want them, never the lead. */
function AddOnAgents() {
  return (
    <section id="add-on-agents" className="scroll-mt-24 bg-white px-4 pt-20 sm:px-6 sm:pt-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow mb-5">Add-on agents</p>
          <h2 className="display text-[clamp(2.25rem,5vw,3.5rem)]">More agents, on every paid plan</h2>
          <p className="mt-6 text-lg leading-relaxed text-quiet">
            Your social agent comes first. From {PLANS[1].name}, you can also put four more agents to work at no extra cost.
            They use the same monthly actions as your social agent.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADD_ONS.map((a) => (
            <Reveal key={a.id} className="h-full">
              <div className="flex h-full flex-col rounded-3xl border border-hairline bg-white p-6">
                <AgentFace src={a.face} size={40} />
                <p className="mt-4 text-base font-semibold text-ink">{a.title}</p>
                <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-quiet">{a.blurb}</p>
                {a.href && (
                  <Link href={a.href} className="group mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                    See the agent
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-quiet">
          Need something else? Paid plans also include custom agents, built with you around your own workflow.
        </p>
      </div>
    </section>
  )
}

/**
 * The lead block of a plan card: what the plan means for you, with a
 * four-step meter filled to the plan's place on the ladder.
 */
function PlanRole({ role, level }: { role: string; level: number }) {
  const strong = level >= 3
  return (
    <div className={cn("mt-5 rounded-2xl p-4", strong ? "bg-ink text-white" : "border border-hairline bg-mist text-ink")}>
      <div className="flex gap-1" role="img" aria-label={`${level} of ${PLANS.length}`}>
        {PLANS.map((p, i) => (
          <span key={p.id} className={cn("h-1 flex-1 rounded-full", i < level ? (strong ? "bg-white" : "bg-ink") : strong ? "bg-white/20" : "bg-hairline")} />
        ))}
      </div>
      <p className="mt-2.5 text-[15px] font-semibold leading-snug">{role}</p>
    </div>
  )
}

/** Closing call to action. */
export function PricingFinalCta() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <Reveal className="mx-auto max-w-6xl rounded-[32px] bg-ink px-7 py-14 text-center text-white sm:px-12 sm:py-16">
        <h2 className="display mx-auto max-w-2xl text-[clamp(2.25rem,5vw,3.5rem)] text-white!">Start free. Switch on autopilot when you&apos;re ready.</h2>
        <p className="mx-auto mt-5 max-w-md text-lg font-light leading-snug text-white/65">
          Try your social media agent on your own account with Starter, then let it post for you from Solo.
        </p>
        <div className="mt-9 flex justify-center">
          <PrimaryCta href={SIGNUP_URL} className="bg-white text-ink">
            Get started free
          </PrimaryCta>
        </div>
      </Reveal>
    </section>
  )
}
