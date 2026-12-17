import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AgentsPageContent } from "@/components/sections/agents-page-content"

export const metadata: Metadata = {
  title: "AI Agents | Talk to me Data",
  description: "Start free with an AI agent that grows your social media: it creates, schedules and posts your content. Paid plans add agents for SEO and GEO, your website, sales outreach and social listening at no extra cost, and Scale includes a custom agent.",
  alternates: { canonical: "https://talktomedata.com/agents" },
}

export default function AgentsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <AgentsPageContent />
      </main>
      <Footer />
    </div>
  )
}
