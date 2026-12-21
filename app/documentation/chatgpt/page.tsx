import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Check, X } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CONTACT_EMAIL } from "@/components/legal-page"
import { Reveal } from "@/components/sections/social-agent/parts"
import { Screenshot } from "@/components/docs/screenshot"

const BASE_URL = "https://talktomedata.com"
const PAGE_URL = `${BASE_URL}/documentation/chatgpt`
const SERVER_URL = "https://app.talktomedata.com/api/mcp"
const AI_TOOLS_URL = "https://app.talktomedata.com/dashboard/mcp"
/** Our listing in ChatGPT's plugin directory. Empty until it's published. */
const CHATGPT_DIRECTORY_URL = ""
const CHATGPT_PLUGINS_URL = "https://chatgpt.com/plugins"

const TITLE = "Connect ChatGPT to Talk to me Data | Documentation"
const DESCRIPTION =
  "Step-by-step guide to connecting ChatGPT to your Talk to me Data Social Media Manager: add Talk to me Data, sign in, and ask ChatGPT about your posts or have it make and schedule them."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: "Talk to me Data", type: "article" },
}

const SHOTS = "docs/chatgpt"

const CAN = [
  "See your Social Media Manager data: accounts, posts, follower history, audience, hooks, competitors, content plan, brand and tracked links",
  "Create posts from your own photos and videos, text posts and video scripts, and edit or delete posts in your content plan",
  "Post or schedule posts to the accounts you connected for posting, after you confirm",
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
  "Here are three photos from the weekend: make an Instagram carousel with a caption.",
]

const TROUBLE = [
  {
    q: "I can’t find Add custom MCP server",
    a: "Adding an app by its address works on chatgpt.com in a browser, not in the mobile apps. If the + on the Plugins page doesn’t offer it, open Settings → Security and login and turn on Developer mode, then look again. In a work or school workspace, an admin may need to allow custom apps.",
  },
  {
    q: "ChatGPT answers in text but shows no charts or post previews",
    a: "Start a new chat. If that doesn’t help, open Settings → Apps, disconnect Talk to me Data and connect it again so ChatGPT picks up the latest version.",
  },
  {
    q: "ChatGPT asks me to confirm before it posts",
    a: "ChatGPT checks with you before anything that posts, schedules, changes or deletes. Confirm and it goes ahead; nothing goes out until you do.",
  },
  {
    q: "It says I need a paid plan",
    a: "Connecting an AI app is part of the Solo, Grow and Scale plans. See the plans on our pricing page, then connect again.",
  },
  {
    q: "It says there have been too many calls",
    a: "Each connection can make up to 60 requests a minute and 5,000 a day. Wait a minute, or until midnight UTC for the daily limit.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Connect ChatGPT to Talk to me Data",
  description: DESCRIPTION,
  url: PAGE_URL,
  step: [
    { "@type": "HowToStep", name: "Open Plugins in ChatGPT", text: "On chatgpt.com, open Plugins and click +." },
    { "@type": "HowToStep", name: "Add a custom MCP server", text: `Choose Add custom MCP server, name it Talk to me Data, paste ${SERVER_URL} as the server URL and choose OAuth.` },
    { "@type": "HowToStep", name: "Sign in", text: "Sign in to Talk to me Data when the page opens." },
    { "@type": "HowToStep", name: "Allow", text: "Check what ChatGPT will be able to do and click Allow." },
    { "@type": "HowToStep", name: "Ask ChatGPT", text: "Start a new chat and ask about your social media." },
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

export default function ChatGptDocsPage() {
  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <section className="bg-white px-6 pb-12 pt-36 sm:pt-44 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="eyebrow mb-5">
                <Link href="/documentation" className="hover:text-ink">Documentation</Link> / ChatGPT
              </p>
              <h1 className="display text-[clamp(2.5rem,6.5vw,4.25rem)]">Connect ChatGPT to Talk to me Data</h1>
              <p className="lede mt-6 text-lg sm:text-xl">
                Ask ChatGPT about your social media and get your real numbers, charts and posts back. Or have it make a post, write the caption and schedule it, without leaving the chat.
              </p>
            </Reveal>

            <Reveal className="mt-10 rounded-3xl border border-hairline bg-mist p-7">
              <p className="eyebrow mb-4">Before you start</p>
              <ul className="space-y-2 text-[15px] text-ink">
                <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0" />A Talk to me Data account on the Solo, Grow or Scale plan, with the Social Media Manager set up</li>
                <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0" />A ChatGPT account, on chatgpt.com in a browser for the setup</li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="bg-white px-6 pb-16 lg:px-8">
          <div className="mx-auto max-w-3xl">
            {CHATGPT_DIRECTORY_URL && (
              <Reveal className="mb-10 rounded-3xl bg-ink p-7 text-white">
                <p className="eyebrow text-white/50">Quickest way</p>
                <p className="mt-2 text-lg font-semibold">Open Talk to me Data in ChatGPT’s directory and click Connect, then skip to step 3.</p>
                <a href={CHATGPT_DIRECTORY_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-ink hover:opacity-90">
                  Open in ChatGPT <ArrowUpRight className="h-4 w-4" />
                </a>
              </Reveal>
            )}

            <Step n={1} title="Open Plugins in ChatGPT">
              <p>
                On chatgpt.com, open <b className="text-ink">Plugins</b>, or go straight to{" "}
                <a href={CHATGPT_PLUGINS_URL} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">chatgpt.com/plugins</a>, and click <b className="text-ink">+</b>.
              </p>
              <p>
                Don’t see <b className="text-ink">Add custom MCP server</b>? Open <b className="text-ink">Settings</b> → <b className="text-ink">Security and login</b>, turn on <b className="text-ink">Developer mode</b>, and look again.
              </p>
              <Screenshot src={`${SHOTS}/01-plugins.png`} alt="ChatGPT’s Plugins page with the add button open" />
            </Step>

            <Step n={2} title="Add Talk to me Data">
              <p>Choose <b className="text-ink">Add custom MCP server</b> and fill it in:</p>
              <ul className="space-y-2">
                <li><b className="text-ink">Name:</b> Talk to me Data</li>
                <li><b className="text-ink">MCP server URL:</b> <Code>{SERVER_URL}</Code></li>
                <li><b className="text-ink">Authentication:</b> OAuth. Leave the client ID and secret empty: ChatGPT registers itself, and you don’t need a key.</li>
              </ul>
              <p>Click <b className="text-ink">Create</b>.</p>
              <Screenshot src={`${SHOTS}/02-add-server.png`} alt="The Add custom MCP server window with the name, URL and OAuth filled in" />
            </Step>

            <Step n={3} title="Sign in">
              <p>
                A Talk to me Data page opens. Sign in with the account that has your Social Media Manager. If you’re already signed in, you go straight to the next step.
              </p>
              <Screenshot src={`${SHOTS}/03-sign-in.png`} alt="The Talk to me Data sign-in page saying Sign in to connect ChatGPT to Talk to me Data" narrow />
            </Step>

            <Step n={4} title="Check what ChatGPT can do, then Allow">
              <p>The page lists what ChatGPT will be able to do. Click <b className="text-ink">Allow</b> and you’re taken back to ChatGPT.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-hairline p-5">
                  <p className="mb-3 text-sm font-semibold text-ink">ChatGPT can</p>
                  <ul className="space-y-2 text-sm">
                    {CAN.map((c) => <li key={c} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-ink" />{c}</li>)}
                  </ul>
                </div>
                <div className="rounded-2xl border border-hairline p-5">
                  <p className="mb-3 text-sm font-semibold text-ink">ChatGPT can’t</p>
                  <ul className="space-y-2 text-sm">
                    {CANNOT.map((c) => <li key={c} className="flex gap-2"><X className="mt-0.5 h-4 w-4 shrink-0 text-ink" />{c}</li>)}
                  </ul>
                </div>
              </div>
              <Screenshot src={`${SHOTS}/04-allow.png`} alt="The Allow page listing what ChatGPT will be able to do" narrow />
            </Step>

            <Step n={5} title="Start a new chat and ask">
              <p>
                Ask about your social media and ChatGPT uses Talk to me Data. If it doesn’t, pick <b className="text-ink">Talk to me Data</b> from the <b className="text-ink">+</b> menu in the message box first. Some things to try:
              </p>
              <ul className="space-y-2">
                {PROMPTS.map((p) => <li key={p} className="rounded-xl border border-hairline bg-mist px-4 py-3 text-ink">“{p}”</li>)}
              </ul>
              <Screenshot src={`${SHOTS}/05-chart.png`} alt="A views chart from Talk to me Data inside a ChatGPT chat" />
            </Step>

            <Step n={6} title="Post and schedule from the chat">
              <p>
                When ChatGPT makes a post, a window opens in the chat with the post, its caption and the questions each platform needs. Change the caption if you like, then press <b className="text-ink">Schedule</b> or <b className="text-ink">Post now</b>. ChatGPT also checks with you before it posts or schedules anything itself.
              </p>
              <p>
                To post your own photos or video, attach them to your message and ask for a post: they go straight to Talk to me Data. You can also ask for an upload box, which takes you through your files, where it goes, the caption, then schedule or post.
              </p>
              <p>For TikTok, you choose who can see the post and answer TikTok’s other questions in the window, then press Post yourself.</p>
              <Screenshot src={`${SHOTS}/06-post-window.png`} alt="A post window in ChatGPT with the caption, platform questions, Schedule and Post now" />
            </Step>
          </div>
        </section>

        <section className="bg-mist px-6 py-16 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-3xl gap-5">
            <Reveal className="rounded-3xl border border-hairline bg-white p-7">
              <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">What it uses</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-quiet">
                Each lookup uses 1 action from your Talk to me Data plan, and listing your accounts is free. Making posts uses the same actions as in the app. ChatGPT’s own work, like reading your data and writing its answer, counts towards your ChatGPT plan, not ours.
              </p>
            </Reveal>
            <Reveal className="rounded-3xl border border-hairline bg-white p-7">
              <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">Disconnecting</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-quiet">
                In ChatGPT, open Settings → Apps, choose Talk to me Data and disconnect it. To cut access from our side as well, open{" "}
                <a href={AI_TOOLS_URL} className="text-ink underline underline-offset-4">Settings → AI tools (MCP)</a> in Talk to me Data and disconnect ChatGPT. Access stops straight away.
              </p>
            </Reveal>
            <Reveal className="rounded-3xl border border-hairline bg-white p-7">
              <h2 className="text-xl font-semibold tracking-[-0.01em] text-ink">Claude, Claude Code and other tools</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-quiet">
                For Claude, follow the <Link href="/documentation/claude" className="text-ink underline underline-offset-4">Claude guide</Link>. Other AI apps connect with an access key: create one for each tool on the{" "}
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
