import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight, ArrowUpRight, Check, Wand2,
  Server, Sparkles, Repeat, Activity, RefreshCw, Plug, Shield, LayoutDashboard,
  BarChart3, House, Receipt, Target,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { PREBUILT_AGENTS } from "@/lib/prebuilt-agents"
import { ADD_ON_AGENT_IDS, CUSTOM_AGENTS_PLAN, PLANS, planPoints } from "@/lib/pricing"
import { SIGNUP_URL } from "@/lib/links"
import { IntegrationMarquee } from "@/components/ui/integration-marquee"
import { AgentFace, PrebuiltAgentCard } from "@/components/sections/prebuilt-agent-card"
import { SocialAgentShowcase } from "@/components/sections/social-agent-showcase"

// /agents: led by the social media agent, the one every plan includes, the
// free one too (Nas, 2026-12-17). The other four ready-made agents are add-ons
// on paid plans at no extra cost, and the custom agent comes with Scale. Plan
// names, prices and what each plan includes come from lib/pricing.ts, so this
// page moves with /pricing.

const SOCIAL = PREBUILT_AGENTS.find((a) => a.id === "social_manager")!
const ADD_ONS = ADD_ON_AGENT_IDS.map((id) => PREBUILT_AGENTS.find((a) => a.id === id)!)
const [STARTER, SOLO] = PLANS
const PAID_NAMES = PLANS.filter((p) => p.price > 0).map((p) => p.name)

// ─── Custom agents we've built ──────────────────────────────────────────────

const CUSTOM_BUILDS: { title: string; result: string; href: string; Icon: LucideIcon }[] = [
  { title: "Lead Finder", result: "50 to 200 verified leads in your CRM every week", href: "/agents/lead-finder", Icon: Target },
  { title: "Invoice Processing", result: "Every invoice read and entered into your accounts, up to 90% faster", href: "/agents/invoice-processing", Icon: Receipt },
  { title: "Real Estate Agent", result: "Up to 100 likely sellers per search, with comps and mailing lists", href: "/agents/real-estate-agent", Icon: House },
  { title: "Data Entry & Reporting", result: "Reports on schedule and 10+ hours of manual work back every week", href: "/agents/data-entry-reporting", Icon: BarChart3 },
]

// ─── Free to start, then paid ───────────────────────────────────────────────

const PATHS = [
  {
    eyebrow: "Free plan",
    title: "Your social media agent",
    steps: ["Sign up free", "Connect your social accounts", "Get your analysis and your first posts"],
    cta: { label: "Start free", href: SIGNUP_URL, external: true },
  },
  {
    eyebrow: "Paid plans",
    title: "Autopilot and four more agents",
    steps: [
      `Upgrade to ${PAID_NAMES.slice(0, -1).join(", ")} or ${PAID_NAMES[PAID_NAMES.length - 1]}`,
      "Switch on autopilot posting",
      "Add the SEO, Website, SDR and Social Listening agents",
    ],
    cta: { label: "See plans", href: "/pricing#plans", external: false },
  },
]

const WE_HANDLE = [
  { icon: Server, title: "Runs around the clock", body: "Your agents live on our cloud. Nothing to install, host or maintain." },
  { icon: Sparkles, title: "The best AI, included", body: "Claude, ChatGPT and Gemini are built in. No API keys or AI accounts needed." },
  { icon: Repeat, title: "Works on autopilot", body: "On paid plans your agents run on their own: weekly refreshes, daily leads, posts on schedule." },
  { icon: Plug, title: "Plugs into your tools", body: "Instagram, TikTok, Search Console, GitHub, WordPress, Gmail, Outlook and more, in a few clicks." },
  { icon: Activity, title: "Monitored 24/7", body: "If something breaks, we catch it and fix it before it costs you a result." },
  { icon: RefreshCw, title: "Gets better over time", body: "As AI improves, so do your agents. No upgrades for you to manage." },
  { icon: Shield, title: "Your data stays yours", body: "Isolated environments, never used for training. Secure by default." },
  { icon: LayoutDashboard, title: "One dashboard", body: "Every agent's results, and the actions they've used, in one place." },
]

// ─── Main component ───────────────────────────────────────────────────────────

export function AgentsPageContent() {
  const starter = planPoints(STARTER).points
  const paid = planPoints(SOLO).points

  return (
    <>
      {/* ── Hero: the social agent leads ── */}
      <section className="relative overflow-hidden bg-white pb-20 pt-36 sm:pt-44 lg:pb-24 lg:pt-40">
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10 lg:px-8">
          <div className="rise-in text-center lg:text-left">
            <p className="eyebrow mb-5">AI agents</p>
            {/* Two lines on desktop: the break only shows from lg. */}
            <h1 className="display text-[clamp(2.5rem,6.5vw,4.5rem)]">
              AI agents that start <br className="hidden lg:block" />
              with <span className="mark-sweep">your social media</span>
            </h1>

            <p className="lede mx-auto mb-10 mt-6 max-w-2xl text-lg lg:mx-0 lg:max-w-xl">
              Your social media agent is free to start. It learns what works on your accounts, then creates, schedules
              and posts your content. Upgrade and four more agents join it, for SEO, your website, sales outreach and
              social listening, at no extra cost.
            </p>

            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <a
                href={SIGNUP_URL}
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-ink px-5 py-3 text-[15px] font-semibold tracking-[0.2px] text-white transition-opacity hover:opacity-85 sm:w-auto"
              >
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full" />
                <span className="relative flex items-center gap-2">
                  Start free <ArrowRight className="h-4 w-4" />
                </span>
              </a>
              <Link
                href="/pricing"
                className="inline-flex w-full items-center justify-center rounded-full border border-hairline px-5 py-3 text-[15px] font-semibold tracking-[0.2px] text-ink transition-colors hover:bg-mist sm:w-auto"
              >
                See plans
              </Link>
            </div>
            <p className="mt-5 text-[13px] text-faint">Social media agent on every plan · Four more agents on paid plans</p>
          </div>

          {/* The social agent's own ambassador, in pink, waving beside the headline */}
          {SOCIAL.body && (
            <div className="rise-in relative mx-auto w-[170px] sm:w-[200px] lg:w-[240px] xl:w-[260px]" style={{ animationDelay: "0.15s" }}>
              <div aria-hidden className="absolute -bottom-2 left-1/2 h-5 w-[78%] -translate-x-1/2 rounded-[50%] bg-ink/10 blur-md" />
              <div className="float-y">
                <Image
                  src={SOCIAL.body.src}
                  alt={SOCIAL.body.alt}
                  width={SOCIAL.body.width}
                  height={SOCIAL.body.height}
                  priority
                  className="relative h-auto w-full select-none"
                  draggable={false}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── The social agent: try it, then what's free and what's paid ── */}
      <section id="social-media-agent" className="scroll-mt-24 bg-white pb-24 sm:pb-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="reveal mb-12 text-center">
              <p className="eyebrow mb-5">On every plan</p>
              <h2 className="display mb-4 text-[clamp(1.75rem,4vw,2.75rem)]">Meet your social media agent</h2>
              <p className="lede mx-auto max-w-xl text-lg">
                Most people start here and use it most. Try the preview, then put it to work on your own accounts.
              </p>
            </div>

            <div className="reveal">
              <SocialAgentShowcase badge="Free to start" />
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="reveal flex flex-col rounded-3xl border border-hairline bg-white p-6 sm:p-8">
                <p className="eyebrow">Free on {STARTER.name}</p>
                <p className="mt-2 text-xl font-semibold text-ink">Try it on your own account</p>
                <ul className="mb-6 mt-5 space-y-2.5">
                  {starter.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[15px] text-quiet">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-ink" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href={SIGNUP_URL} className="group mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                  Start free
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>

              <div className="reveal flex flex-col rounded-3xl bg-ink p-6 text-white sm:p-8">
                <p className="eyebrow text-white/60!">From {SOLO.name}, ${SOLO.price} a month</p>
                <p className="mt-2 text-xl font-semibold">Your social media on autopilot</p>
                <ul className="mb-6 mt-5 space-y-2.5">
                  {paid.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[15px] text-white/75">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-white" />
                      {f}
                    </li>
                  ))}
                  <li className="flex items-start gap-2.5 text-[15px] text-white/75">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-white" />
                    Four add-on agents, at no extra cost
                  </li>
                </ul>
                <Link href="/pricing#plans" className="group mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                  Compare plans
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Add-on agents: on paid plans, never the lead ── */}
      <section id="add-on-agents" className="scroll-mt-24 border-y border-hairline bg-mist py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="reveal mb-14 text-center">
              <p className="eyebrow mb-5">Add-on agents</p>
              <h2 className="display mb-4 text-[clamp(1.75rem,4vw,2.75rem)]">Four more agents, on every paid plan</h2>
              <p className="lede mx-auto max-w-2xl text-lg">
                From {SOLO.name}, put these to work beside your social agent at no extra cost. They draw on the same
                monthly actions, so there&apos;s nothing else to pay.
              </p>
              <div className="mt-6 flex justify-center -space-x-1.5">
                {ADD_ONS.map((a) => (
                  <span key={a.id} title={a.title}>
                    <AgentFace src={a.face} size={36} className="ring-2 ring-mist" />
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ADD_ONS.map((agent) => (
                <div key={agent.id} className="reveal">
                  <PrebuiltAgentCard agent={agent} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Custom agent: Scale only, one per account ── */}
      <section id="custom-agents" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="reveal grid items-center gap-8 rounded-3xl border border-hairline bg-mist p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto]">
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-white text-ink">
                  <Wand2 className="h-5 w-5" />
                </div>
                <p className="eyebrow mb-3 mt-6">Custom agent · On {CUSTOM_AGENTS_PLAN.name}</p>
                <h2 className="display text-[clamp(1.75rem,4vw,2.5rem)]">Got a job none of these do?</h2>
                <p className="lede mt-4 max-w-2xl text-lg">
                  {CUSTOM_AGENTS_PLAN.name} includes one custom agent, built with you around your own workflow. Describe
                  the job in plain language and we&apos;ll build an agent that does it for you, every day.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/book-demo"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-opacity hover:opacity-85"
                >
                  Book a free call
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing#plans"
                  className="inline-flex items-center justify-center rounded-full border border-hairline bg-white px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-mist"
                >
                  See {CUSTOM_AGENTS_PLAN.name}
                </Link>
              </div>
            </div>

            {/* Custom agents we've already built: proof the custom route delivers */}
            <div className="reveal mt-10">
              <p className="eyebrow mb-5 text-center">Custom agents we&apos;ve built</p>
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
                {CUSTOM_BUILDS.map(({ title, result, href, Icon }) => (
                  <Link key={href} href={href} className="group flex flex-col bg-white p-5 transition-colors hover:bg-mist">
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink">
                        <Icon className="h-4 w-4" />
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-faint transition-colors group-hover:text-ink" />
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-ink">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-quiet">{result}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works, and what we take care of ── */}
      <section className="border-y border-hairline bg-mist py-24 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

              {/* Left: heading + free, then paid */}
              <div className="reveal lg:sticky lg:top-32">
                <p className="eyebrow mb-5">How it works</p>
                <h2 className="display mb-6 text-[clamp(2rem,4.5vw,3.25rem)]">
                  Start with social, add the rest when you&apos;re ready
                </h2>
                <p className="lede mb-8 text-lg">
                  Either way, you get the result without the setup. No servers, no AI accounts, no developer on your team.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  {PATHS.map((path) => (
                    <div key={path.eyebrow} className="flex flex-col rounded-3xl border border-hairline bg-white p-6">
                      <p className="eyebrow">{path.eyebrow}</p>
                      <p className="mt-2 text-base font-semibold text-ink">{path.title}</p>
                      <ol className="mb-6 mt-4 space-y-3">
                        {path.steps.map((step, i) => (
                          <li key={step} className="flex items-start gap-3">
                            <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-hairline text-[11px] font-semibold tabular-nums text-ink">
                              {i + 1}
                            </span>
                            <span className="text-sm leading-relaxed text-quiet">{step}</span>
                          </li>
                        ))}
                      </ol>
                      {path.cta.external ? (
                        <a href={path.cta.href} className="group mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                          {path.cta.label}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </a>
                      ) : (
                        <Link href={path.cta.href} className="group mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                          {path.cta.label}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: what we handle grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <p className="eyebrow col-span-full mb-2">Taken care of for you</p>
                {WE_HANDLE.map((item, i) => (
                  <div key={i} className="reveal rounded-3xl border border-hairline bg-white p-5 transition-colors hover:border-ink">
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-hairline">
                      <item.icon className="h-4 w-4 text-ink" />
                    </div>
                    <h3 className="mb-1.5 text-sm font-semibold text-ink">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-quiet">{item.body}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ── Integrations ── */}
      <section className="overflow-hidden bg-white py-24">
        <div className="mx-auto mb-12 max-w-4xl px-6 text-center">
          <div className="reveal">
            <p className="eyebrow mb-5">Integrations</p>
            <h2 className="display mb-4 text-[clamp(1.75rem,4vw,2.75rem)]">
              Works with your existing tools
            </h2>
            <p className="lede mx-auto max-w-xl text-lg">
              Your agents get results inside the platforms you already use. No migrations, no new logins: connect in a
              few clicks, or we wire it up for you.
            </p>
          </div>
        </div>

        <IntegrationMarquee />
      </section>

      {/* ── Bottom CTA ── */}
      <section className="border-t border-hairline bg-mist py-24 sm:py-32">
        <div className="container relative mx-auto px-4 text-center sm:px-6 lg:px-8">
          <div className="reveal">
            <h2 className="display text-[clamp(2rem,4.5vw,3.25rem)]">
              Put your social media agent to work today
            </h2>
            <p className="lede mx-auto mt-6 max-w-xl text-lg">
              Start free with your social media agent. When you&apos;re ready, upgrade for autopilot and four more agents
              at no extra cost.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={SIGNUP_URL}
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-ink px-5 py-3 text-[15px] font-semibold tracking-[0.2px] text-white transition-opacity hover:opacity-85 sm:w-auto"
              >
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-full" />
                <span className="relative flex items-center gap-2">
                  Start free
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
              <Link
                href="/pricing"
                className="inline-flex w-full items-center justify-center rounded-full border border-hairline bg-white px-5 py-3 text-[15px] font-semibold tracking-[0.2px] text-ink transition-colors hover:bg-mist sm:w-auto"
              >
                See plans
              </Link>
            </div>
            <p className="mt-6 text-[13px] text-faint">Free plan to start · Cancel any time</p>
          </div>
        </div>
      </section>
    </>
  )
}
