import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Check, X } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CONTACT_EMAIL } from "@/components/legal-page"
import { Reveal } from "@/components/sections/social-agent/parts"
import { Screenshot } from "@/components/docs/screenshot"

const BASE_URL = "https://talktomedata.com"
const PAGE_URL = `${BASE_URL}/documentation/claude`
const SERVER_URL = "https://app.talktomedata.com/api/mcp"
const AI_TOOLS_URL = "https://app.talktomedata.com/dashboard/mcp"
/** Our listing in Claude's Connectors Directory. Empty until it's published. */
const CLAUDE_DIRECTORY_URL = ""

const TITLE = "Connect Claude to Talk to me Data | Documentation"
const DESCRIPTION =
  "Step-by-step guide to connecting Claude to your Talk to me Data Social Media Manager: add the connector, sign in, and ask Claude about your posts or have it make and schedule them."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: "Talk to me Data", type: "article" },
}

const SHOTS = "docs/claude"

const CAN = [
  "See your Social Media Manager data: accounts, posts, follower history, audience, hooks, competitors, content plan, brand and tracked links",
  "Create posts, text posts and video scripts, and edit or delete posts in your content plan",
  "Post or schedule posts to the accounts you connected for posting",
  "Update your brand, refresh your data, track competitors and make tracked links",
]
const CANNOT = [
  "Connect or disconnect your social accounts",
  "Post to TikTok on its own: you answer TikTok’s questions and press Post yourself",
  "See your other agents’ data",
]

const PROMPTS = [
  "How many views did my Instagram get in the last 30 days?",
  "Show me my 5 best posts this quarter and what they have in common.",
  "What are my competitors posting that I’m not?",
  "Make a carousel about our new menu and schedule it for Friday at 6pm.",
  "Here’s a video: write a caption and post it to Instagram and TikTok.",
]

const TROUBLE = [
  {
    q: "Claude answers in text but shows no charts or post previews",
    a: "Charts and post windows show in Claude on the web and in the desktop app; the mobile apps show the answer as text. If you’re on the web or desktop, start a new chat. If that doesn’t help, open Settings → Connectors, disconnect Talk to me Data and connect it again so Claude picks up the latest version.",
  },
  {
    q: "Claude asks me to upload a photo or video again",
    a: "Files you attach to a Claude message stay with Claude: it can’t pass them on to other apps. When you ask for a post from your own photo or video, Claude opens an upload box from Talk to me Data. Add the file there and it goes straight to your account.",
  },
  {
    q: "It says I need a paid plan",
    a: "Connecting an AI app is part of the Solo, Grow and Scale plans. Upgrade in the app under Billing, then connect again.",
  },
  {
    q: "It says there have been too many calls",
    a: "Each connection can make up to 60 requests a minute and 5,000 a day. Wait a minute, or until midnight UTC for the daily limit.",
  },
  {
    q: "Claude shows “Not verified by Anthropic” next to the connector",
    a: "That label appears on every connector added by its address rather than from Claude’s directory. It’s about how it was added, not about what it can do.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Connect Claude to Talk to me Data",
  description: DESCRIPTION,
  url: PAGE_URL,
  step: [
    { "@type": "HowToStep", name: "Open Claude’s connectors", text: "In Claude, open Settings, then Connectors." },
    { "@type": "HowToStep", name: "Add a custom connector", text: `Click Add custom connector, name it Talk to me Data and paste ${SERVER_URL} as the server URL.` },
    { "@type": "HowToStep", name: "Connect and sign in", text: "Click Connect and sign in to Talk to me Data." },
    { "@type": "HowToStep", name: "Allow", text: "Check what Claude will be able to do and click Allow." },
    { "@type": "HowToStep", name: "Ask Claude", text: "Start a new chat and ask about your social media." },
  ],
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t border-hairline py-10 sm:grid-cols-[4rem_1fr]">
      <span className="font-mono text-sm font-medium text-faint">{String(n).padStart(2, "0")}</span>
      <div className="min-w-0">
        <h3 className="text-xl font-semibold tracking-[-0.01em] text-ink">{title}</h3>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-quiet">{children}</div>
      </div>
    </Reveal>
  )
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded-md border border-hairline bg-mist px-1.5 py-0.5 font-mono text-[13px] text-ink break-all">{children}</code>
}

export default function ClaudeDocsPage() {
  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <section className="bg-white px-6 pb-12 pt-36 sm:pt-44 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="eyebrow mb-5">
                <Link href="/documentation" className="hover:text-ink">Documentation</Link> / Claude
              </p>
              <h1 className="display text-[clamp(2.5rem,6.5vw,4.25rem)]">Connect Claude to Talk to me Data</h1>
              <p className="lede mt-6 text-lg sm:text-xl">
                Ask Claude about your social media and get your real numbers, charts and posts back. Or have it make a post, write the caption and schedule it, without leaving the chat.
              </p>
            </Reveal>

            <Reveal className="mt-10 rounded-3xl border border-hairline bg-mist p-7">
              <p className="eyebrow mb-4">Before you start</p>
              <ul className="space-y-2 text-[15px] text-ink">
                <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0" />A Talk to me Data account on the Solo, Grow or Scale plan, with the Social Media Manager set up</li>
                <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0" />A Claude account. Charts and post windows show on Claude on the web and in the desktop app.</li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="bg-white px-6 pb-16 lg:px-8">
          <div className="mx-auto max-w-3xl">
            {CLAUDE_DIRECTORY_URL && (
              <Reveal className="mb-10 rounded-3xl bg-ink p-7 text-white">
                <p className="eyebrow text-white/50">Quickest way</p>
                <p className="mt-2 text-lg font-semibold">Open Talk to me Data in Claude’s directory and click Connect, then skip to step 3.</p>
                <a href={CLAUDE_DIRECTORY_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-ink hover:opacity-90">
                  Open in Claude <ArrowUpRight className="h-4 w-4" />
                </a>
              </Reveal>
            )}

            <Step n={1} title="Open Claude’s connectors">
              <p>
                In Claude, open <b className="text-ink">Settings</b> → <b className="text-ink">Connectors</b>, or go straight to{" "}
                <a href="https://claude.ai/settings/connectors" target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">claude.ai/settings/connectors</a>.
              </p>
              <Screenshot src={`${SHOTS}/01-connectors.png`} alt="Claude’s Connectors settings with the Add custom connector button" />
            </Step>

            <Step n={2} title="Add Talk to me Data">
              <p>Click <b className="text-ink">Add custom connector</b> and fill it in:</p>
              <ul className="space-y-2">
                <li><b className="text-ink">Name:</b> Talk to me Data</li>
                <li><b className="text-ink">Remote MCP server URL:</b> <Code>{SERVER_URL}</Code></li>
                <li>Leave everything under Advanced settings as it is: Claude registers itself and you don’t need a client ID, secret or key.</li>
              </ul>
              <p>Click <b className="text-ink">Add</b>.</p>
              <Screenshot src={`${SHOTS}/02-add-connector.png`} alt="The Add custom connector window with the name and server URL filled in" />
            </Step>

            <Step n={3} title="Connect and sign in">
              <p>
                Click <b className="text-ink">Connect</b> next to Talk to me Data. A Talk to me Data page opens. Sign in with the account that has your Social Media Manager. If you’re already signed in, you go straight to the next step.
              </p>
              <Screenshot src={`${SHOTS}/03-sign-in.png`} alt="The Talk to me Data sign-in page saying Sign in to connect Claude to Talk to me Data" narrow />
            </Step>

            <Step n={4} title="Check what Claude can do, then Allow">
              <p>The page lists what Claude will be able to do. Click <b className="text-ink">Allow</b> and you’re taken back to Claude.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-hairline p-5">
                  <p className="mb-3 text-sm font-semibold text-ink">Claude can</p>
                  <ul className="space-y-2 text-sm">
                    {CAN.map((c) => <li key={c} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-ink" />{c}</li>)}
                  </ul>
                </div>
                <div className="rounded-2xl border border-hairline p-5">
                  <p className="mb-3 text-sm font-semibold text-ink">Claude can’t</p>
                  <ul className="space-y-2 text-sm">
                    {CANNOT.map((c) => <li key={c} className="flex gap-2"><X className="mt-0.5 h-4 w-4 shrink-0 text-ink" />{c}</li>)}
                  </ul>
                </div>
              </div>
              <Screenshot src={`${SHOTS}/04-allow.png`} alt="The Allow page listing what Claude will be able to do" narrow />
            </Step>

            <Step n={5} title="Start a new chat and ask">
              <p>Claude shows “Used Talk to me Data” above answers that use your data. Some things to try:</p>
              <ul className="space-y-2">
                {PROMPTS.map((p) => <li key={p} className="rounded-xl border border-hairline bg-mist px-4 py-3 text-ink">“{p}”</li>)}
              </ul>
              <Screenshot src={`${SHOTS}/05-chart.png`} alt="A views chart from Talk to me Data inside a Claude chat" />
            </Step>

            <Step n={6} title="Post and schedule from the chat">
              <p>
                When Claude makes a post, a window opens in the chat with the post, its caption and the questions each platform needs. Change the caption if you like, then press <b className="text-ink">Schedule</b> or <b className="text-ink">Post now</b>. Nothing goes out until you do.
              </p>
              <p>
                To post your own photo or video, ask Claude for a post and it opens an upload box. Add your files there: files attached to a Claude message stay with Claude. The box takes you through four steps: your files, where it goes, the caption, then schedule or post.
              </p>
              <p>For TikTok, you choose who can see the post and answer TikTok’s other questions in the window, then press Post yourself.</p>
              <Screenshot src={`${SHOTS}/06-post-window.png`} alt="A post window in Claude with the caption, platform questions, Schedule and Post now" />
            </Step>
          </div>
        </section>

        <section className="bg-mist px-6 py-16 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-3xl gap-5">
            <Reveal className="rounded-3xl border border-hairline bg-white p-7">
              <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">What it costs</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-quiet">
                Each lookup uses 1 action from your Talk to me Data plan, and listing your accounts is free. Making posts uses the same actions as in the app. Claude’s own work, like reading your data and writing its answer, counts towards your Claude plan, not ours.
              </p>
            </Reveal>
            <Reveal className="rounded-3xl border border-hairline bg-white p-7">
              <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">Disconnecting</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-quiet">
                In Claude, open Settings → Connectors, choose Talk to me Data and remove it. To cut access from our side as well, open{" "}
                <a href={AI_TOOLS_URL} className="text-ink underline underline-offset-4">Settings → AI tools (MCP)</a> in Talk to me Data and disconnect Claude. Access stops straight away.
              </p>
            </Reveal>
            <Reveal className="rounded-3xl border border-hairline bg-white p-7">
              <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">ChatGPT, Claude Code and other tools</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-quiet">
                For ChatGPT, follow the <Link href="/documentation/chatgpt" className="text-ink underline underline-offset-4">ChatGPT guide</Link>. Other AI apps connect with an access key. Create one for each tool on the{" "}
                <a href={AI_TOOLS_URL} className="text-ink underline underline-offset-4">AI tools (MCP)</a> page in Talk to me Data, which shows the exact settings for each.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="bg-white px-6 py-16 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Reveal><h2 className="display text-[clamp(1.75rem,4vw,2.5rem)]">If something isn’t working</h2></Reveal>
            <div className="mt-8 divide-y divide-hairline border-y border-hairline">
              {TROUBLE.map((t) => (
                <details key={t.q} className="group py-5">
                  <summary className="cursor-pointer list-none text-[15px] font-semibold text-ink">{t.q}</summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-quiet">{t.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-[15px] text-quiet">
              Still stuck? Email <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline underline-offset-4">{CONTACT_EMAIL}</a> and a real person will get back to you. See also our{" "}
              <Link href="/privacy-policy#ai-tools-you-connect" className="text-ink underline underline-offset-4">Privacy Policy</Link> and{" "}
              <Link href="/terms-of-service" className="text-ink underline underline-offset-4">Terms of Service</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
