import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CONTACT_EMAIL } from "@/components/legal-page"
import { Reveal } from "@/components/sections/social-agent/parts"

const PAGE_URL = "https://talktomedata.com/documentation"
const TITLE = "Documentation | Talk to me Data"
const DESCRIPTION = "Guides for setting up and using Talk to me Data, including connecting Claude and ChatGPT to your Social Media Manager."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: "Talk to me Data", type: "website" },
}

const GUIDES = [
  {
    href: "/documentation/claude",
    tag: "Claude connector",
    title: "Connect Claude to Talk to me Data",
    body: "Add the connector, sign in and allow it. Then ask Claude about your posts and results, or have it make and schedule posts for you.",
  },
  {
    href: "/documentation/chatgpt",
    tag: "ChatGPT app",
    title: "Connect ChatGPT to Talk to me Data",
    body: "Add Talk to me Data in ChatGPT, sign in and allow it. Then ask ChatGPT about your posts and results, or have it make and schedule posts for you.",
  },
]

export default function DocumentationPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="bg-white px-6 pb-20 pt-36 sm:pt-44 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <p className="eyebrow mb-5">Documentation</p>
              <h1 className="display text-[clamp(2.5rem,6.5vw,4.25rem)]">Guides</h1>
              <p className="lede mt-6 text-lg sm:text-xl">How to set up and get the most from Talk to me Data.</p>
            </Reveal>
            <div className="mt-12 grid gap-4">
              {GUIDES.map((g) => (
                <Reveal key={g.href}>
                  <Link href={g.href} className="group block rounded-3xl border border-hairline bg-white p-7 transition-colors hover:border-ink">
                    <p className="eyebrow">{g.tag}</p>
                    <h2 className="mt-3 text-xl font-semibold tracking-[-0.01em] text-ink">{g.title}</h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-quiet">{g.body}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                      Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
            <p className="mt-10 text-[15px] text-quiet">
              Can’t find what you need? Email <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline underline-offset-4">{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
