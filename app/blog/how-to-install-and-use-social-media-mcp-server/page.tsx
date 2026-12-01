import Link from "next/link"
import type { ReactNode } from "react"
import { Figure } from "@/components/blog/figure"
import { SignupCta } from "@/components/blog/signup-cta"
import { BlogPostShell } from "@/components/blog/post-shell"
import { PromptBlock } from "@/components/blog/prompt-block"
import { buildPostMetadata, type Faq } from "@/lib/blog"

const SLUG = "how-to-install-and-use-social-media-mcp-server"
const IMG = `/blog/${SLUG}`

export const metadata = buildPostMetadata(SLUG)

/*
 * DRAFT (reviewed: false in lib/blog.ts). Nas edits this by hand before it goes live.
 *
 * HUMAN slots: write these in your own words. Leave a slot as "" and it renders nothing.
 * Never fill them with made-up stories.
 */
/** Why you built the MCP server and how you use it yourself. Shows after the intro. */
const NAS_TAKE = ""
/** The first question you asked Claude once it was connected, or your favourite one. Shows under step 8. */
const NAS_TIP = ""

/** Facts from the app (app-TTDM, Dec 2026): lib/mcp/keys.ts, app/dashboard/mcp/page.tsx, components/dashboard/mcp-keys.tsx. */
const SERVER_URL = "https://app.talktomedata.com/api/mcp"

const LINK = "text-ink underline decoration-social/40 underline-offset-4 hover:decoration-social"
const H2 = "text-3xl font-semibold tracking-[-0.02em] text-ink mt-12 mb-4"
const H2_STEP = "text-3xl font-semibold tracking-[-0.02em] text-ink mt-3"
const CODE = "rounded-md bg-neutral-100 px-1.5 py-0.5 font-mono text-[0.85em] text-ink"

const faqs: Faq[] = [
  {
    question: "What is the Talk to me Data MCP server?",
    answer:
      "It's a secure connection between your Talk to me Data Social Media AI Agent and AI tools like Claude and ChatGPT. Once it's connected, Claude can read your accounts, posts, follower history, audience, hooks, competitors, content plan, brand guide, comments and tracked links, and answer questions about them with your real numbers.",
  },
  {
    question: "Is the Talk to me Data MCP server free?",
    answer:
      "Yes, but with a caveat. The MCP access is included on the paid plans, but its actual usage doesn't incur additional charges in terms of Agent usage actions. On the free Starter plan you can still see the AI tools (MCP) page, but you need to upgrade before you can create a key.",
  },
  {
    question: "Can Claude post, edit or delete anything on my social media accounts?",
    answer:
      "At the moment the MCP is read-only, meaning Claude can't yet post on your behalf. It can however, read your Social Media Manager data and give you all the insights you need to prepare your next posts.",
  },
  {
    question: "What happens if I lose my MCP access key?",
    answer:
      "You can't see it again, not even from your account, because Talk to me Data only stores a scrambled version of it. Go to Settings, then AI tools (MCP), delete the old key, create a new one and paste the new values into Claude. Deleting the old key cuts its access straight away.",
  },
  {
    question: "Can I share my MCP key with my team or an agency?",
    answer:
      "No. Your key is unique to your account and works like a password: anyone who has it can read your social media data. Never paste it into a chat, an email, a shared document or a screenshot, so if you think someone else has seen it, delete it and create a new one.",
  },
  {
    question: "Does the Talk to me Data MCP server work with ChatGPT?",
    answer:
      "Yes. In ChatGPT, go to Settings, then Apps & Connectors, then Create, choose 'No authentication' and paste your Link with your key. It also works with Claude Code, Cursor, n8n and any other tool that supports remote MCP servers.",
  },
  {
    question: "How many MCP keys can I create?",
    answer:
      "You can use up to 10 per account. Create one key per tool (one for Claude, one for ChatGPT and so on) and name it after that tool, so you can switch one off later without breaking the others.",
  },
  {
    question: "How up to date is the data Claude sees?",
    answer:
      "Claude sees the same numbers as your Talk to me Data dashboard. Your data refreshes on your plan's schedule, and every answer can include when it was last updated, so you always know how fresh the numbers are.",
  },
]

const STARTER_PROMPT = `Use my Talk to me Data Social Media AI Agent.

1. List my connected accounts.
2. For each account, tell me how the last 30 days went: views, reach, follower change
   and engagement rate, compared with the 30 days before.
3. Show my 3 best and 3 worst posts by performance_vs_median, and explain what the
   best ones have in common (hook, format, topic, length).
4. Check my content plan for the next 2 weeks and tell me which planned posts
   use the patterns that worked.

Only use numbers from the connector. Say when the data was last updated.`

/** Inline "Step n" pill, same as the other social guides. */
function Step({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-social-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-social">
      Step {n}
    </span>
  )
}

/** A loud box for the one thing people must not get wrong: the key. */
function KeyWarning({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="note" className="my-8 rounded-2xl border-2 border-social bg-social-soft p-6">
      <p className="mb-2 text-lg font-semibold text-ink">{title}</p>
      <div className="space-y-2 text-ink">{children}</div>
    </div>
  )
}

function NasNote({ label, text }: { label: string; text: string }) {
  if (!text) return null
  return (
    <aside className="my-8 rounded-2xl border border-hairline bg-mist p-6">
      <p className="eyebrow mb-2">{label}</p>
      <p className="text-ink">{text}</p>
    </aside>
  )
}

/** How a question in Claude reaches your data and comes back. */
function McpFlowDiagram() {
  const boxes = [
    { x: 20, title: "Your accounts", lines: ["Instagram, TikTok,", "YouTube, Facebook"] },
    { x: 215, title: "Talk to me Data", lines: ["Social Media", "AI Agent"] },
    { x: 410, title: "MCP server", lines: ["checks your key,", "read-only"] },
    { x: 605, title: "Claude", lines: ["you ask in", "plain English"], accent: true },
  ]
  return (
    <figure className="my-8">
      <svg viewBox="0 0 780 250" role="img" aria-labelledby="mcp-flow-title" className="h-auto w-full rounded-2xl border border-social/15 bg-social-soft">
        <title id="mcp-flow-title">
          How the Talk to me Data MCP server works: your Instagram, TikTok, YouTube and Facebook accounts feed the Social Media AI
          Agent in Talk to me Data. The MCP server checks your private key and gives Claude read-only access to that data. You ask
          Claude a question in plain English and it answers with your real numbers.
        </title>
        <defs>
          <marker id="mcp-flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#141414" />
          </marker>
          <marker id="mcp-flow-arrow-pink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#d6246e" />
          </marker>
        </defs>
        <text x="390" y="32" textAnchor="middle" fontSize="12" fontWeight="600" letterSpacing="1.5" fill="#717171">
          WHAT HAPPENS WHEN YOU ASK CLAUDE
        </text>
        {boxes.map((b, i) => (
          <g key={b.title}>
            <rect x={b.x} y="60" width="155" height="96" rx="14" fill="white" stroke={b.accent ? "#d6246e" : "#141414"} strokeWidth="1.5" />
            <text x={b.x + 77.5} y="92" textAnchor="middle" fontSize="14" fontWeight="700" fill={b.accent ? "#d6246e" : "#141414"}>{b.title}</text>
            <text x={b.x + 77.5} y="116" textAnchor="middle" fontSize="11.5" fill="#555">{b.lines[0]}</text>
            <text x={b.x + 77.5} y="132" textAnchor="middle" fontSize="11.5" fill="#555">{b.lines[1]}</text>
            {i < boxes.length - 1 && (
              <path d={`M${b.x + 160},108 L${b.x + 190},108`} stroke="#141414" strokeWidth="2" markerEnd="url(#mcp-flow-arrow)" />
            )}
          </g>
        ))}
        <path d="M682,162 C682,214 488,214 488,166" fill="none" stroke="#d6246e" strokeWidth="1.5" strokeDasharray="4 5" markerEnd="url(#mcp-flow-arrow-pink)" />
        <text x="585" y="230" textAnchor="middle" fontSize="11" fill="#717171">Claude asks for the data it needs, using your key</text>
      </svg>
      <figcaption className="mt-3 text-center text-sm text-quiet">
        Your data never leaves Talk to me Data until Claude asks for it with your key, and the connection can only read, never
        post or delete.
      </figcaption>
    </figure>
  )
}

export default function InstallSocialMediaMcpServerPage() {
  return (
    <BlogPostShell slug={SLUG} faqs={faqs}>
      <div className="space-y-6 text-neutral-600 leading-relaxed">
        <NasNote label="Why I built this" text={NAS_TAKE} />

        <div className="my-8 rounded-2xl border border-social/15 bg-social-soft p-6">
          <h2 className="mb-3 text-xl font-semibold tracking-[-0.02em] text-ink">TL;DR</h2>
          <ul className="list-disc space-y-2 pl-6 text-ink marker:text-social">
            <li>In Talk to me Data: <strong>settings gear</strong>, then <strong>AI tools (MCP)</strong>, then <strong>Create key</strong></li>
            <li>Your key is <strong>unique and shown once</strong>. Copy it right away and never share it with anyone</li>
            <li>In Claude: <strong>Plugins</strong>, then <strong>Connectors</strong>, then <strong>Add custom connector</strong></li>
            <li>Name it, paste your <strong>Link with your key</strong> as the URL and click <strong>Continue</strong></li>
            <li>Keep <strong>No sign-in</strong>, add an <strong>authorization</strong> header with <span className="font-mono">Bearer your-key</span>, then click <strong>Create</strong></li>
            <li>Ask Claude about your followers, posts, hooks and competitors. It&apos;s <strong>read-only</strong>: it can&apos;t post or delete anything</li>
          </ul>
        </div>

        <h2 id="what-is-the-talk-to-me-data-mcp-server" className={H2}>What Is the Talk to me Data MCP Server?</h2>
        <p>
          The Talk to me Data MCP server is a private, read-only connection that lets Claude, ChatGPT and other AI tools read your
          Social Media AI Agent data and answer any questions you have about your accounts via your AI chatbot (like the Claude app). MCP stands for{" "}
          <a href="https://modelcontextprotocol.io/" target="_blank" rel="noopener" className={LINK}>Model Context Protocol</a>,
          an open standard that lets an AI assistant plug into outside tools and data, a bit like a USB port for AI.
        </p>
        <p>
          Without it, getting your numbers into Claude would mean you'd have to export your data into spreadsheets, take screenshots and paste all the data into a
          chat. With the MCP though, Claude fetches exactly what you ask for, in seconds: your accounts, posts, follower history and more.
          I think this is where AI agents are heading: they should work inside the tools you already use, not in yet another
          app. (I explain that idea in{" "}
          <Link href="/blog/ai-agents-for-beginners" className={LINK}>AI agents for beginners</Link>.)
        </p>

        <McpFlowDiagram />

        <h2 id="what-do-you-need-before-you-start" className={H2}>What Do You Need Before You Start?</h2>
        <ul className="list-disc space-y-2 pl-6 marker:text-social">
          <li>
            <strong className="text-ink">A paid Talk to me Data plan.</strong> MCP access comes with the paid plans, starting
            with Solo. On the free Starter plan the AI tools (MCP) page shows an upgrade button instead of Create key.
          </li>
          <li>
            <strong className="text-ink">At least one social account connected</strong> to your Social Media AI Agent, so
            there&apos;s data for Claude to read. If you haven&apos;t set that up yet, start with{" "}
            <Link href="/blog/how-to-automate-instagram-with-ai" className={LINK}>how to automate your Instagram with AI</Link>.
          </li>
          <li>
            <strong className="text-ink">A Claude account</strong> on the web (claude.ai) or the desktop app. If you don&apos;t
            see the option to add a custom connector, check that your Claude plan includes custom connectors. On a Team or
            Enterprise workspace, an owner may need to add it for you.
          </li>
          <li><strong className="text-ink">Five minutes</strong>, and somewhere safe to keep your key for a moment, like a password manager.</li>
        </ul>

        <KeyWarning title="Read this before you create your key">
          <p>
            Your MCP key is <strong>unique to your account</strong>, and anyone who has it can read your social media data, so treat
            it like a password: <strong>never share it with anyone</strong>, and never paste it into a chat, an email, a shared
            doc or a screenshot.
          </p>
          <p>
            It&apos;s also <strong>shown only once</strong>. When you click Create key, copy the values you need right away.
            Once you close that panel, the key can&apos;t be shown again, not even by us.
          </p>
        </KeyWarning>

        <div className="pt-6">
          <Step n={1} />
          <h2 id="how-do-you-open-ai-tools-mcp-in-talk-to-me-data" className={H2_STEP}>Open AI Tools (MCP) in Your Talk to me Data Account</h2>
        </div>
        <p>
          Log in to your Talk to me Data account, and go to the bottom left corner, next to your name, click the{" "}
          <strong>settings gear</strong> (1). A menu opens with Connections, AI tools (MCP), Billing and Contact. Click{" "}
          <strong>AI tools (MCP)</strong> (2).
        </p>

        <Figure
          src={`${IMG}/talk-to-me-data-settings-ai-tools-mcp.webp`}
          alt="Talk to me Data Agent Portal with the settings gear in the bottom left marked 1 and the AI tools (MCP) menu item marked 2, next to the Social Media Manager agent card"
          width={1648}
          height={1488}
          className="mx-auto max-w-xl"
          caption="Click the gear next to your name (1), then AI tools (MCP) (2). The settings menu sits in the same place on every page of your account."
        />

        <p>
          The AI tools (MCP) page opens with a short list of what connected tools can see, the Access keys box, and a How to
          connect section that fills in with your details once you create a key.
        </p>

        <div className="pt-6">
          <Step n={2} />
          <h2 id="how-do-you-create-an-mcp-key" className={H2_STEP}>How Do You Create Your MCP Access Key?</h2>
        </div>
        <p>
          In the <strong>Access keys</strong> box, type a name for your key in the field that says &quot;Name it after the tool,
          e.g. Claude&quot;. Something like <em>Claude Key for Social Media AI Agent</em> works well. Then click{" "}
          <strong>Create key</strong>.
        </p>

        <Figure
          src={`${IMG}/talk-to-me-data-mcp-create-access-key.webp`}
          alt="Access keys box in Talk to me Data with a name field, a black Create key button and one saved key named Claude Key for Social Media AI Agent, shown only by its first characters, made Dec 1, 2026, not used yet"
          width={1616}
          height={538}
          caption="Name each key after the tool that will use it. After you close the new key panel, the list only shows the first few characters, which is why you must copy the full key when it's created."
        />

        <p>A panel called <strong>Your new key is ready</strong> opens. It gives you everything you need, each with its own Copy button:</p>
        <div className="my-6 overflow-x-auto rounded-xl border border-hairline">
          <table className="w-full text-left text-sm">
            <thead className="bg-social-soft text-ink">
              <tr>
                <th className="p-4 font-semibold">Field</th>
                <th className="p-4 font-semibold">What it looks like</th>
                <th className="p-4 font-semibold">Used for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              <tr><td className="p-4 font-medium text-ink">Access key</td><td className="p-4 font-mono text-xs">ttdm_ followed by a long code</td><td className="p-4">Your token. Goes after <span className="font-mono">Bearer</span> in Claude (step 7)</td></tr>
              <tr><td className="p-4 font-medium text-ink">Server URL</td><td className="p-4 font-mono text-xs">{SERVER_URL}</td><td className="p-4">Tools that ask for a URL and a key separately</td></tr>
              <tr><td className="p-4 font-medium text-ink">Header</td><td className="p-4 font-mono text-xs">Authorization: Bearer ttdm_…</td><td className="p-4">Tools that ask for a header</td></tr>
              <tr><td className="p-4 font-medium text-ink">Link with your key</td><td className="p-4 font-mono text-xs">{SERVER_URL}?key=ttdm_…</td><td className="p-4">The URL you paste into Claude (step 5)</td></tr>
              <tr><td className="p-4 font-medium text-ink">Claude Code and config file</td><td className="p-4">A terminal command and an mcpServers entry</td><td className="p-4">Claude Code and apps set up with a config file</td></tr>
            </tbody>
          </table>
        </div>

        <KeyWarning title="Copy it now. You won't see it again.">
          <p>
            Before you do anything else, copy the <strong>Access key</strong> and the <strong>Link with your key</strong> and
            keep them somewhere safe, ideally a password manager. For your security, Talk to me Data only shows your key once and
            only stores a scrambled version of it, so nobody (including us) can look it up later.
          </p>
          <p>
            Only click <strong>I&apos;ve saved it</strong> when you have both. If you lose the key, that&apos;s fine: delete it,
            create a new one and use the new values.
          </p>
        </KeyWarning>

        <div className="pt-6">
          <Step n={3} />
          <h2 id="where-are-connectors-in-claude" className={H2_STEP}>Open Claude and Go to Plugins, Then Connectors</h2>
        </div>
        <p>
          Open Claude in your browser at claude.ai or in the desktop app. Go to <strong>Plugins</strong> and click the{" "}
          <strong>Connectors</strong> tab at the top. You&apos;ll see the connectors you already use (like Canva, Notion or
          Google Docs) and a list of popular ones. Depending on your version of Claude, connectors may also be under{" "}
          <strong>Settings</strong>, then <strong>Connectors</strong>. Either way, you end up in the same place.
        </p>

        <div className="pt-6">
          <Step n={4} />
          <h2 id="how-do-you-add-a-custom-connector-in-claude" className={H2_STEP}>How Do You Add a Custom Connector in Claude?</h2>
        </div>
        <p>
          Click the <strong>Add</strong> button in the top right corner and choose <strong>Add custom connector</strong>. A
          window opens with two fields. In the first one, type a name for the connector, for example{" "}
          <strong>Talk to me Data Social Media AI Agent</strong>. This is the name you&apos;ll see in your connectors list and in
          your chats, whenever Claude uses it.
        </p>

        <Figure
          src={`${IMG}/claude-add-custom-connector-name-and-url.webp`}
          alt="Claude's Add custom connector window with the name Talk to me Data Social Media AI Agent filled in and an empty MCP server URL field below it, with Cancel and Continue buttons"
          width={1800}
          height={1132}
          caption="The first screen of Add custom connector. The name is just a label for you; the URL underneath is what actually connects Claude to your data."
        />

        <div className="pt-6">
          <Step n={5} />
          <h2 id="what-url-do-you-paste-into-claude" className={H2_STEP}>Paste Your Link With Your Key as the MCP Server URL</h2>
        </div>
        <p>
          In the <strong>MCP server URL</strong> field, just below the name, paste the <strong>Link with your key</strong> you
          copied from your Talk to me Data account in step 2. It starts with{" "}
          <span className={CODE}>{SERVER_URL}?key=</span> and ends with your key. Then click <strong>Continue</strong>.
        </p>
        <p>
          This link has your key inside it, so the same rule applies: keep it private and don&apos;t share it.
        </p>

        <div className="pt-6">
          <Step n={6} />
          <h2 id="which-authentication-option-should-you-choose" className={H2_STEP}>Keep &quot;No Sign-In&quot; Selected</h2>
        </div>
        <p>
          On the second screen, Claude asks how to authenticate. It usually picks <strong>No sign-in</strong> for you and marks it{" "}
          <em>Detected</em>. Leave it on <strong>No sign-in</strong>. Talk to me Data uses your private key instead of a login
          page, which is exactly what this option is for.
        </p>
        <p>
          Claude shows a yellow note saying that without sign-in, anyone with the server URL can use the connector, and that an
          API key should go under Request headers. That&apos;s the next step, and it&apos;s why your key matters: without a
          valid key, the server refuses every request.
        </p>

        <Figure
          src={`${IMG}/claude-custom-connector-no-sign-in-bearer-header.webp`}
          alt="Second screen of Claude's Add custom connector window: Authentication set to No sign-in with a Detected badge, and under Request headers an authorization header with a hidden value and the Required box ticked"
          width={1800}
          height={1322}
          caption="No sign-in stays selected, and your key goes in the authorization header. Claude hides the value once it's entered and never shows it again."
        />

        <div className="pt-6">
          <Step n={7} />
          <h2 id="how-do-you-add-the-bearer-token-header" className={H2_STEP}>How Do You Add the Bearer Token Header?</h2>
        </div>
        <p>Scroll down to <strong>Request headers</strong> and fill in one header:</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>In the left dropdown, select <strong>authorization</strong>.</li>
          <li>
            In the value field on the right, type <span className={CODE}>Bearer</span>, one space, then paste your{" "}
            <strong>Access key</strong> from step 2. It looks like this:{" "}
            <span className={CODE}>Bearer ttdm_xxxxxxxxxxxx</span>
          </li>
          <li>Leave <strong>Required</strong> ticked.</li>
        </ol>
        <p>Three things trip people up here:</p>
        <ul className="list-disc space-y-2 pl-6 marker:text-social">
          <li>
            <strong className="text-ink">Paste only the value, not the word &quot;Authorization:&quot;.</strong> The Header box
            in Talk to me Data shows <span className={CODE}>Authorization: Bearer ttdm_…</span>. The name is already set by the
            dropdown, so the value field only needs <span className={CODE}>Bearer ttdm_…</span>.
          </li>
          <li>
            <strong className="text-ink">Keep the space after Bearer</strong>, and don&apos;t add quote marks. Claude sends the
            value exactly as you type it.
          </li>
          <li>
            <strong className="text-ink">Use the same key as in your link.</strong> Your token is the Access key: the code that
            starts with <span className={CODE}>ttdm_</span>. It&apos;s also the part of your Link with your key after{" "}
            <span className={CODE}>?key=</span>.
          </li>
        </ul>
        <p>
          Then click <strong>Create</strong>. The connector appears in your list, and Claude can start using it in any new chat.
        </p>

        <div className="my-6 overflow-x-auto rounded-xl border border-hairline">
          <table className="w-full text-left text-sm">
            <caption className="p-4 text-left font-semibold text-ink">Where each value goes</caption>
            <thead className="bg-social-soft text-ink">
              <tr>
                <th className="p-4 font-semibold">In Claude</th>
                <th className="p-4 font-semibold">What to enter</th>
                <th className="p-4 font-semibold">Where it comes from</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              <tr><td className="p-4 font-medium text-ink">Name</td><td className="p-4">Talk to me Data Social Media AI Agent</td><td className="p-4">Your choice</td></tr>
              <tr><td className="p-4 font-medium text-ink">MCP server URL</td><td className="p-4 font-mono text-xs">{SERVER_URL}?key=ttdm_…</td><td className="p-4">Link with your key</td></tr>
              <tr><td className="p-4 font-medium text-ink">Authentication</td><td className="p-4">No sign-in</td><td className="p-4">Leave as detected</td></tr>
              <tr><td className="p-4 font-medium text-ink">Request header</td><td className="p-4"><span className="font-mono text-xs">authorization</span> = <span className="font-mono text-xs">Bearer ttdm_…</span></td><td className="p-4">Access key</td></tr>
            </tbody>
          </table>
        </div>

        <SignupCta eyebrow="Your data, in Claude" heading="Ask Claude about your social media, with real numbers" accent="social">
          Sign up free and connect your Instagram, TikTok, YouTube or Facebook. When you&apos;re ready to use your data in
          Claude, MCP access comes with every paid plan.
        </SignupCta>

        <div className="pt-6">
          <Step n={8} />
          <h2 id="how-do-you-use-the-mcp-server-in-claude" className={H2_STEP}>Start Chatting: Ask Claude About Your Social Media</h2>
        </div>
        <p>
          Open a new chat and ask a question about your accounts, in plain English. Claude decides when to use the connector,
          and shows <em>Used Talk to me Data Social Media AI Agent</em> above its answer when it does. Click that line to see
          exactly what it looked up.
        </p>
        <p>Here&apos;s a real question I asked about my own account, @sellingwithnas, on 1 December 2026:</p>

        <Figure
          src={`${IMG}/claude-answering-with-social-media-agent-data.webp`}
          alt="Claude answering How many views did I have on Instagram in the past 30 days using the Talk to me Data Social Media AI Agent connector: 53,457 views in the last 28 days, about 53,600 views across 15 Reels posted in 30 days, a top Reel with 44,203 views, and 31,889 accounts reached with 17 follows and 2 unfollows"
          width={1800}
          height={1561}
          caption="A real answer from my account. Claude pulled Instagram's own 28-day total, counted views on the Reels posted in the last 30 days, found the top Reel and even noted that my second account wasn't included."
        />

        <p>
          Notice what it did without being asked: it explained that Instagram reports a 28-day total, not 30, worked out the
          30-day number from individual Reels instead, and pointed out that one Reel brought in about 82% of those views. The
          median Reel got 477. That&apos;s the kind of context you&apos;d normally dig for in a dashboard.
        </p>

        <NasNote label="My tip" text={NAS_TIP} />

        <h3 className="mt-8 text-xl font-semibold text-ink">Questions to ask Claude first</h3>
        <ul className="list-disc space-y-2 pl-6 marker:text-social">
          <li>&quot;Which of my accounts grew fastest this month, and why?&quot;</li>
          <li>&quot;Show me my 5 best posts this quarter and what they have in common.&quot;</li>
          <li>&quot;Which hook styles beat my median, and which ones should I stop using?&quot;</li>
          <li>&quot;What are my tracked competitors doing that I&apos;m not?&quot;</li>
          <li>&quot;Read my content plan for next week. Which posts look weakest, and how would you fix them?&quot;</li>
          <li>&quot;Which tracked links got the most clicks, and from which posts?&quot;</li>
        </ul>
        <p>Or copy this starter prompt for a full monthly review in one go:</p>

        <PromptBlock prompt={STARTER_PROMPT} label="Monthly social media review prompt for Claude" leadSource="prompt_social_mcp_claude" />

        <h2 id="what-data-can-claude-see" className={H2}>What Can Claude See in Your Social Media Data?</h2>
        <p>
          Claude can read the same data your Social Media AI Agent works with, and nothing else. Only your own data is shared,
          and only while your key exists.
        </p>
        <div className="my-6 overflow-x-auto rounded-xl border border-hairline">
          <table className="w-full text-left text-sm">
            <thead className="bg-social-soft text-ink">
              <tr>
                <th className="p-4 font-semibold">Data</th>
                <th className="p-4 font-semibold">What Claude gets</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              <tr><td className="p-4 font-medium text-ink">Accounts and overview</td><td className="p-4">Followers, views, engagement, best formats and posting times, and your agent&apos;s analysis</td></tr>
              <tr><td className="p-4 font-medium text-ink">Posts</td><td className="p-4">Every post with its hook, caption and numbers, ranked however you like</td></tr>
              <tr><td className="p-4 font-medium text-ink">Growth</td><td className="p-4">Follower history, day by day</td></tr>
              <tr><td className="p-4 font-medium text-ink">Audience</td><td className="p-4">Who you reach, and platform demographics when connected</td></tr>
              <tr><td className="p-4 font-medium text-ink">Hooks and competitors</td><td className="p-4">What makes people stop scrolling, and what to borrow from accounts you track</td></tr>
              <tr><td className="p-4 font-medium text-ink">Content plan and brand</td><td className="p-4">Your planned posts with scripts and captions, and your brand guide</td></tr>
              <tr><td className="p-4 font-medium text-ink">Comments and links</td><td className="p-4">Recent comments and tracked-link clicks</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          It&apos;s <strong>read-only</strong>. Claude can&apos;t post, schedule, change or delete anything. Creating and
          scheduling posts stays inside the{" "}
          <Link href="/agents/social-media" className={LINK}>Social Media AI Agent</Link>. Engagement rate is calculated the same
          way as in your dashboard: likes, comments, shares and saves divided by followers. When Claude mentions a
          post&apos;s &quot;performance vs median&quot;, 2.0 means it did twice as well as your typical post. For the competitor
          side, see{" "}
          <Link href="/blog/how-to-spy-on-competitors-instagram" className={LINK}>how to spy on your competitors&apos; Instagram</Link>.
        </p>

        <h2 id="how-do-you-keep-your-mcp-key-safe" className={H2}>How Do You Keep Your MCP Key Safe?</h2>
        <p>Treat your key exactly like a password. These rules cover almost every way a key leaks:</p>
        <ul className="list-disc space-y-2 pl-6 marker:text-social">
          <li><strong className="text-ink">Never share it with anyone</strong>, including teammates, freelancers or agencies. They should get their own access instead.</li>
          <li><strong className="text-ink">Don&apos;t paste it into a chat with Claude or any other AI.</strong> It belongs only in the connector settings.</li>
          <li><strong className="text-ink">Keep it out of screenshots, emails, shared docs and code you push to GitHub.</strong> That includes the Link with your key.</li>
          <li><strong className="text-ink">Use one key per tool</strong> (up to 10), named after the tool. Then you can switch one off without breaking the others.</li>
          <li>
            <strong className="text-ink">Delete a key the moment you think it&apos;s been seen.</strong> In AI tools (MCP), click{" "}
            <strong>Delete</strong> next to it. Any tool using it loses access straight away. Then create a new one.
          </li>
          <li>
            <strong className="text-ink">Check &quot;last used&quot;.</strong> Each key in your list shows when it was last used.
            If a key you don&apos;t use anymore shows recent activity, delete it.
          </li>
        </ul>

        <h2 id="how-to-use-the-mcp-server-with-chatgpt-and-other-tools" className={H2}>How to Use the MCP Server With ChatGPT, Claude Code and Other Tools</h2>
        <p>The same server works with any tool that supports remote MCP servers. Create a separate key for each one:</p>
        <ul className="list-disc space-y-2 pl-6 marker:text-social">
          <li>
            <strong className="text-ink">ChatGPT:</strong> Settings, then Apps &amp; Connectors, then Create. Choose{" "}
            <strong>No authentication</strong> and paste your Link with your key.
          </li>
          <li>
            <strong className="text-ink">Claude Code:</strong> copy the command from the <em>Run in your terminal</em> box on the
            AI tools (MCP) page. It adds the server with your Bearer header in one line.
          </li>
          <li>
            <strong className="text-ink">Cursor, n8n and social media tools:</strong> use the <strong>Server URL</strong> and the{" "}
            <strong>Header</strong> values when a tool asks for both.
          </li>
          <li>
            <strong className="text-ink">Apps set up with a config file:</strong> paste the <em>mcpServers entry</em> into the
            app&apos;s MCP config.
          </li>
        </ul>
        <p>
          If you&apos;re already using Claude to make content, this pairs well with the workflow in{" "}
          <Link href="/blog/how-to-grow-on-social-media-with-claude-and-ai-agent" className={LINK}>how to grow on social media with Claude and an AI agent</Link>.
        </p>

        <h2 id="why-isnt-the-mcp-connector-working" className={H2}>Why Isn&apos;t the MCP Connector Working?</h2>
        <p>Most problems come from the key or the header. Here&apos;s what each message means and how to fix it:</p>
        <div className="my-6 overflow-x-auto rounded-xl border border-hairline">
          <table className="w-full text-left text-sm">
            <thead className="bg-social-soft text-ink">
              <tr>
                <th className="p-4 font-semibold">What you see</th>
                <th className="p-4 font-semibold">Why</th>
                <th className="p-4 font-semibold">Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              <tr><td className="p-4 font-medium text-ink">&quot;Missing or invalid access key&quot;</td><td className="p-4">The key is missing, cut short or has extra characters</td><td className="p-4">Check the header is <span className="font-mono text-xs">Bearer ttdm_…</span> with one space, no quotes and no &quot;Authorization:&quot;. Re-paste the full key</td></tr>
              <tr><td className="p-4 font-medium text-ink">&quot;This access key was deleted or does not exist&quot;</td><td className="p-4">The key was deleted in Talk to me Data</td><td className="p-4">Create a new key and update the connector in Claude</td></tr>
              <tr><td className="p-4 font-medium text-ink">&quot;MCP access is part of the paid plans&quot;</td><td className="p-4">Your plan is on Starter</td><td className="p-4">Upgrade under Billing; your key starts working straight away</td></tr>
              <tr><td className="p-4 font-medium text-ink">&quot;Too many calls&quot;</td><td className="p-4">Each key allows 60 calls a minute and 5,000 a day</td><td className="p-4">Wait a minute (or until midnight UTC for the daily limit). A normal question uses about 3 to 8 calls</td></tr>
              <tr><td className="p-4 font-medium text-ink">Claude answers without using the connector</td><td className="p-4">It didn&apos;t realise your question needs your data</td><td className="p-4">Say &quot;use my Talk to me Data Social Media AI Agent&quot;, and check the connector is switched on for the chat</td></tr>
              <tr><td className="p-4 font-medium text-ink">Numbers look out of date</td><td className="p-4">Data refreshes on your plan&apos;s schedule</td><td className="p-4">Ask Claude when the data was last updated; it can tell you</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Lost your key or not sure it was pasted correctly? Don&apos;t try to recover it. Delete it in AI tools (MCP), create a
          new one, and edit the connector in Claude with the new link and header. It takes two minutes.
        </p>

        <h2 id="summary" className={H2}>Summary</h2>
        <p>
          Installing the Talk to me Data MCP server takes eight steps: open the settings gear, go to AI tools (MCP), create a key
          and copy it straight away, then in Claude go to Plugins, Connectors and Add custom connector, name it, paste your Link
          with your key, keep No sign-in, add an authorization header with <span className="font-mono">Bearer</span> and your
          key, and click Create. From then on, Claude can answer questions about your social media with your real numbers.
        </p>
        <p>
          Your key is the one thing to be careful with. It&apos;s unique, it&apos;s shown once, and it should never be shared
          with anyone. Keep it in a password manager, use one per tool, and delete it the moment you&apos;re unsure.
        </p>

        <SignupCta heading="Bring your social media data into Claude" accent="social">
          Sign up free, connect your accounts and let the Social Media AI Agent analyse them. Upgrade to a paid plan to create
          your MCP key and ask Claude anything about your numbers.
        </SignupCta>
      </div>
    </BlogPostShell>
  )
}
