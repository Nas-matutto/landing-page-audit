import type { Metadata } from "next"
import Link from "next/link"
import { Email, ExternalLink, LegalPage, legal } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Terms of Service | Talk to me Data",
  description:
    "The agreement between you and Talk to Me Data for using our website, app and AI agents: plans, payment, cancelling, acceptable use and liability.",
  alternates: { canonical: "https://talktomedata.com/terms-of-service" },
}

const COMPANY = {
  legalName: "MATUTTO LTD",
  number: "12558540",
  address: "106 Cranston Court, 56 Bloemfontein Road, London W12 2FG",
}

const { h2, p, ul, link } = legal

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="20 December 2026">
      <section>
        <p className={p}>
          These terms are the agreement between you and us for your use of Talk to Me Data. Please read them carefully. By creating an account or using the Service, you agree to them. If you don&rsquo;t agree, please don&rsquo;t use the Service.
        </p>
      </section>

      {/* 1 */}
      <section>
        <h2 className={h2}>1. About us</h2>
        <p className={p}>
          Talk to Me Data is a trading name of <strong>{COMPANY.legalName}</strong>, a company registered in England and Wales (company number <strong>{COMPANY.number}</strong>), registered office <strong>{COMPANY.address}</strong>.
        </p>
        <p className={p}>
          &ldquo;We&rdquo;, &ldquo;us&rdquo; and &ldquo;our&rdquo; mean {COMPANY.legalName}. &ldquo;You&rdquo; means the person using the Service or, if you use it for a business, that business. The &ldquo;Service&rdquo; means our website at talktomedata.com, our app at app.talktomedata.com, and the AI agents we provide.
        </p>
        <p className={p}>
          <strong>Contact:</strong> <Email />
        </p>
      </section>

      {/* 2 */}
      <section>
        <h2 className={h2}>2. Business customers and consumers</h2>
        <p className={p}>Most of our customers use the Service for their business. Some people use it for a personal brand.</p>
        <ul className={ul}>
          <li>
            <strong>If you use the Service for your trade, business, craft or profession</strong> (including as a sole trader or creator earning from your content), you are a <strong>business customer</strong>. If you accept these terms for an organisation, you confirm you have authority to bind it.
          </li>
          <li>
            <strong>If you use the Service wholly or mainly outside your trade or business</strong>, you are a <strong>consumer</strong>. Some sections apply differently to consumers, and they say so. Nothing in these terms affects your legal rights as a consumer.
          </li>
        </ul>
      </section>

      {/* 3 */}
      <section>
        <h2 className={h2}>3. Your account</h2>
        <ul className={ul}>
          <li>You must be at least <strong>18</strong> to use the Service.</li>
          <li>Give us accurate information and keep it up to date.</li>
          <li>Keep your login details secure. You are responsible for everything that happens under your account. Tell us straight away at <Email /> if you think someone else has accessed it.</li>
          <li>One person or business per account unless we agree otherwise.</li>
        </ul>
      </section>

      {/* 4 */}
      <section>
        <h2 className={h2}>4. What the Service does</h2>
        <p className={p}>Talk to Me Data provides AI agents that work across the tools you use. Depending on your plan, this includes:</p>
        <ul className={ul}>
          <li><strong>General agents</strong> that can read and act on data in tools you connect (for example Gmail, Google Calendar, Google Sheets, Slack, Notion and others), on request or on a schedule you set.</li>
          <li><strong>The Social Media Manager</strong>, which analyses public social media data for your accounts and competitors, suggests content, helps you design posts and, if you connect your accounts, publishes them to Instagram, Facebook, TikTok, X or Threads at the time you choose.</li>
          <li><strong>The Property Leads agent</strong>, which uses US public property records to help you find potential leads.</li>
          <li><strong>Custom agents</strong>, which we build for you after a kickoff call. Custom agents are available on the Scale plan only, which includes one custom agent. Any extra terms for custom work will be agreed with you in writing.</li>
        </ul>
        <p className={p}>
          We keep improving the Service, so features may change. If we remove a feature that is a significant part of what you pay for, we will tell you in advance and, if you are on a paid plan, you may cancel and get a pro-rata refund for the rest of your current billing period.
        </p>
        <p className={p}>
          Some features may be labelled <strong>beta</strong> or <strong>preview</strong>. They are provided as they are, may change or be removed, and may be less reliable.
        </p>
      </section>

      {/* 5 */}
      <section>
        <h2 className={h2}>5. Plans, actions and payment</h2>
        <ul className={ul}>
          <li><strong>Plans.</strong> We offer a free Starter plan and paid plans. The current plans, prices and what each one includes (number of agents, monthly actions and other limits) are shown on our pricing and billing pages when you sign up or upgrade.</li>
          <li><strong>Actions.</strong> Most things an agent does use &ldquo;actions&rdquo;, for example a data pull, a tool call or a piece of AI writing. Each plan includes a monthly allowance of actions. On a paid plan, the allowance resets each month on the day of the month your paid subscription started: for example, if you upgraded on the 9th, it resets on the 9th of every month. If that day doesn&rsquo;t exist in a month, it resets on the last day of that month. On the free Starter plan, it resets on the 1st of each calendar month. Unused actions don&rsquo;t carry over. When you run out, agents pause until the allowance resets or you upgrade. Because the allowance is checked before a task starts, one task in progress may finish slightly over the limit. We won&rsquo;t charge you for that.</li>
          <li><strong>Billing.</strong> Paid plans are billed <strong>monthly in advance</strong> and <strong>renew automatically</strong> each month until you cancel. Payments are taken by our payment provider, Stripe. Prices are in the currency shown at checkout and include or exclude VAT as stated there.</li>
          <li><strong>Free trials and promotional offers.</strong> If we give you a free month or other offer, we&rsquo;ll tell you the terms when you claim it, including when paid billing starts and how to cancel before it does.</li>
          <li><strong>Failed payments.</strong> If a payment fails, we&rsquo;ll let you know and may retry it. If it still hasn&rsquo;t been paid after 14 days, we may downgrade your account to the free plan.</li>
          <li><strong>Price changes.</strong> We may change our prices. We will give you at least <strong>30 days&rsquo; notice</strong> by email before a new price applies to you. The new price will apply from your next billing period after the notice ends. If you don&rsquo;t want to pay it, you can cancel before then.</li>
        </ul>
      </section>

      {/* 6 */}
      <section>
        <h2 className={h2}>6. Cancelling</h2>
        <p className={p}>
          <strong>Anyone can cancel at any time</strong> from the Billing page in the app (via &ldquo;Manage billing&rdquo;) or by emailing <Email />. Your paid plan stays active until the end of the billing period you&rsquo;ve paid for, then your account moves to the free plan. We don&rsquo;t refund part-used billing periods, except as set out in this section or where the law requires it.
        </p>
        <p className={p}>
          <strong>Consumers: your 14-day right to cancel.</strong> If you are a consumer, you have a legal right to cancel a paid subscription within <strong>14 days</strong> of the day you first buy it, without giving a reason. Because the Service starts straight away, when you subscribe you ask us to start providing it during that 14-day period. If you then cancel within the 14 days, we will refund what you paid <strong>minus a proportionate amount for the Service provided up to the day you told us you were cancelling</strong>. To cancel, email <Email /> or use the Billing page. We will refund you within 14 days of your cancellation, using the payment method you used.
        </p>
      </section>

      {/* 7 */}
      <section>
        <h2 className={h2}>7. Connecting your tools and social media accounts</h2>
        <ul className={ul}>
          <li>When you connect a tool or social media account, you authorise us to access it and take the actions you ask for (or schedule) on your behalf, within the permissions you approved.</li>
          <li>You must only connect accounts you own or are authorised to use.</li>
          <li>
            You remain responsible for your use of those tools and platforms, and must follow their terms. These include the{" "}
            <ExternalLink href="https://help.instagram.com/581066165581870">Instagram Terms of Use</ExternalLink>,{" "}
            <ExternalLink href="https://www.facebook.com/terms.php">Meta&rsquo;s Terms</ExternalLink>,{" "}
            <ExternalLink href="https://www.tiktok.com/legal/terms-of-service">TikTok&rsquo;s Terms of Service</ExternalLink>,{" "}
            <ExternalLink href="https://policy.pinterest.com/en/terms-of-service">Pinterest&rsquo;s Terms of Service</ExternalLink>, and Google&rsquo;s terms.
          </li>
          <li>
            <strong>YouTube.</strong> The Social Media Manager uses YouTube API Services. By using its YouTube features, you agree to be bound by the{" "}
            <ExternalLink href="https://www.youtube.com/t/terms">YouTube Terms of Service</ExternalLink>. See also the{" "}
            <ExternalLink href="https://policies.google.com/privacy">Google Privacy Policy</ExternalLink>.
          </li>
          <li>
            <strong>Publishing.</strong> We only publish a post when you choose &ldquo;Post now&rdquo; or schedule it to be posted automatically. <strong>You are responsible for reviewing every post before it is published</strong>, including any AI-generated text or images, and for any disclosures the platform or law requires (for example, marking paid partnerships or ads).
          </li>
          <li>Platforms can change or restrict their APIs, suspend our access, or reject posts at any time. We will tell you if a post fails, but we are not responsible for a platform&rsquo;s decisions or outages.</li>
          <li>
            <strong>AI assistants you connect (MCP).</strong> On a paid plan, you can connect an AI assistant or app, such as Claude or ChatGPT, to your account. It can do only what you allowed when you connected it, using your plan and its actions the same way as the app. Anything it creates, schedules or publishes at your request counts as if you did it in the app, and the rules above on reviewing posts apply. For TikTok, you answer TikTok&rsquo;s questions and press Post yourself. The assistant is provided by its own company under its own terms, and we are not responsible for what it says, or for what it does with the data you let it see.
          </li>
          <li>You can disconnect any tool, account or AI assistant at any time in the app.</li>
        </ul>
      </section>

      {/* 8 */}
      <section>
        <h2 className={h2}>8. AI-generated content</h2>
        <ul className={ul}>
          <li>Our agents use AI models to analyse data and produce text, images and suggestions (&ldquo;Output&rdquo;). AI Output can be <strong>inaccurate, incomplete or out of date</strong>, and similar Output may be given to other users.</li>
          <li><strong>Check Output before you rely on it or share it</strong>, especially for anything with legal, financial or reputational consequences. The Service does not give professional (legal, financial, tax or property) advice.</li>
          <li>Subject to these terms, <strong>you own the Output created for you</strong>, as far as the law allows, and you can use it for any lawful purpose. We don&rsquo;t claim ownership of it.</li>
        </ul>
      </section>

      {/* 9 */}
      <section>
        <h2 className={h2}>9. Property Leads</h2>
        <ul className={ul}>
          <li>Property Leads uses public records from US local government sources. These records may contain errors or be out of date, and we don&rsquo;t guarantee their accuracy or completeness.</li>
          <li>If you use the Service to contact property owners, <strong>you are responsible for following all laws that apply to you</strong>. For US contacts, these include telemarketing and do-not-call rules, anti-spam laws and fair housing laws.</li>
          <li>If you upload contact lists, you confirm you have the right to share them with us for matching. For that data we act as your processor (see section 12).</li>
        </ul>
      </section>

      {/* 10 */}
      <section>
        <h2 className={h2}>10. Acceptable use</h2>
        <p className="text-muted-foreground leading-relaxed mb-2">You must not use the Service to:</p>
        <ul className={ul}>
          <li>break any law, or infringe anyone&rsquo;s rights (including intellectual property and privacy rights);</li>
          <li>send spam or unsolicited marketing, or harass, threaten or discriminate against anyone;</li>
          <li>publish content that is illegal, misleading, hateful, sexually explicit involving minors, or that breaks the rules of the platform it is posted to;</li>
          <li>collect or use personal data without a lawful basis;</li>
          <li>build a competing product, or copy, reverse engineer or resell the Service without our written permission;</li>
          <li>get around usage limits, access controls or security measures, or access another customer&rsquo;s data;</li>
          <li>overload, disrupt or attack the Service or its providers; or</li>
          <li>use automated means to create accounts or access the Service, other than through features we provide.</li>
        </ul>
      </section>

      {/* 11 */}
      <section>
        <h2 className={h2}>11. Your content</h2>
        <ul className={ul}>
          <li>&ldquo;Your Content&rdquo; means everything you or your connected tools give us: instructions, files, brand assets, contact lists and data from connected accounts.</li>
          <li>You keep ownership of Your Content. You give us a non-exclusive, worldwide, royalty-free licence to host, copy, process and transmit it <strong>only as needed to provide and improve the Service</strong> for you. When we say &ldquo;improve&rdquo;, we don&rsquo;t mean training AI models on it: we don&rsquo;t do that.</li>
          <li>You confirm you have the rights you need in Your Content and that using it with the Service won&rsquo;t break any law or anyone&rsquo;s rights.</li>
          <li>
            Our{" "}
            <Link href="/privacy-policy" className={link}>
              Privacy Policy
            </Link>{" "}
            explains how we handle personal data.
          </li>
        </ul>
      </section>

      {/* 12 */}
      <section>
        <h2 className={h2}>12. Data protection (for business customers)</h2>
        <p className={p}>
          When our agents process personal data contained in Your Content on your behalf (for example emails or contacts), <strong>you are the controller and we are your processor</strong>. For that processing, we will:
        </p>
        <ul className={ul}>
          <li>process the data only on your documented instructions (these terms and your use of the Service) unless the law requires otherwise;</li>
          <li>make sure anyone we authorise to process it is bound by confidentiality;</li>
          <li>take appropriate technical and organisational security measures;</li>
          <li>only use the sub-processors listed in our Privacy Policy. We will tell you about any new sub-processor in advance, and you may object. If we can&rsquo;t resolve your objection, you may cancel and get a pro-rata refund of prepaid fees. We will put data protection terms in place with every sub-processor that are at least as protective as these;</li>
          <li>only transfer the data outside the UK with appropriate safeguards;</li>
          <li>help you respond to requests from people exercising their data rights, and with security, breach notification, impact assessments and consultations with the ICO, taking into account the nature of the processing;</li>
          <li>notify you without undue delay after becoming aware of a personal data breach affecting that data;</li>
          <li>delete or return the data when you close your account, unless the law requires us to keep it; and</li>
          <li>give you the information you reasonably need to show compliance with Article 28 of the UK GDPR, and allow for and contribute to reasonable audits on reasonable notice.</li>
        </ul>
        <p className={p}>
          The subject matter is providing the Service. The duration is the life of your account. The data types and people concerned depend on what you connect and upload.
        </p>
      </section>

      {/* 13 */}
      <section>
        <h2 className={h2}>13. Our intellectual property</h2>
        <p className={p}>
          We (and our licensors) own the Service, including its software, design, templates, the agent mascot and our trade marks. We give you a limited, non-exclusive, non-transferable right to use the Service during your subscription for your own business or personal purposes, in line with these terms. If you send us feedback or ideas, we can use them freely without paying you.
        </p>
      </section>

      {/* 14 */}
      <section>
        <h2 className={h2}>14. Third-party services</h2>
        <p className={p}>
          The Service relies on and connects to third-party services (such as Google, Meta, TikTok, Slack and Stripe). We don&rsquo;t control them and aren&rsquo;t responsible for them. Your use of them is governed by their own terms and privacy policies.
        </p>
      </section>

      {/* 15 */}
      <section>
        <h2 className={h2}>15. Availability</h2>
        <p className={p}>
          We work hard to keep the Service running, but we don&rsquo;t promise it will always be available, uninterrupted or error-free. We may need to suspend it for maintenance, security or reasons outside our control. We&rsquo;ll try to give notice of planned downtime.
        </p>
      </section>

      {/* 16 */}
      <section>
        <h2 className={h2}>16. Suspension and termination</h2>
        <ul className={ul}>
          <li>
            <strong>By you:</strong> you can stop using the Service and close your account at any time. See our{" "}
            <Link href="/data-deletion" className={link}>
              Data Deletion Instructions
            </Link>
            .
          </li>
          <li>
            <strong>By us:</strong> we may suspend or close your account if you seriously or repeatedly break these terms, don&rsquo;t pay, or if we must do so by law, or to protect the Service or other users. Where reasonable, we&rsquo;ll warn you first and give you a chance to fix the problem. We may also close the Service or a free account on at least <strong>30 days&rsquo; notice</strong>. If we close a paid account for a reason other than your breach, we&rsquo;ll refund any prepaid fees for the unused period.
          </li>
          <li>After your account closes, we delete your data as described in our Privacy Policy. Please export anything you want to keep before then.</li>
          <li>Sections that by their nature should continue (including 8, 11, 12, 13, 17, 18 and 20) continue after the agreement ends.</li>
        </ul>
      </section>

      {/* 17 */}
      <section>
        <h2 className={h2}>17. Our responsibility for loss or damage</h2>
        <p className="text-muted-foreground leading-relaxed mb-2"><strong>For everyone:</strong></p>
        <ul className={ul}>
          <li>Nothing in these terms limits or excludes our liability for death or personal injury caused by our negligence, for fraud or fraudulent misrepresentation, or for anything else that cannot be limited or excluded by law.</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mb-2"><strong>If you are a consumer:</strong></p>
        <ul className={ul}>
          <li>We are responsible for loss or damage you suffer that is a foreseeable result of us breaking these terms or failing to use reasonable care and skill. We are not responsible for loss or damage that is not foreseeable.</li>
          <li>We provide the Service for domestic and private use. If you use it for any commercial or business purpose, we have no liability to you for any loss of profit, loss of business, business interruption or loss of business opportunity.</li>
          <li>If digital content we provide damages a device or digital content belonging to you because we failed to use reasonable care and skill, we will either repair the damage or pay you compensation.</li>
          <li>Your legal rights under the Consumer Rights Act 2015 are not affected. For example, digital services must be provided with reasonable care and skill. Citizens Advice can give you more information.</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed mb-2"><strong>If you are a business customer:</strong></p>
        <ul className={ul}>
          <li>The Service is provided &ldquo;as is&rdquo;. To the extent the law allows, we exclude all implied terms and warranties, including those of satisfactory quality and fitness for a particular purpose.</li>
          <li>We are not liable for any loss of profits, revenue, business, goodwill, anticipated savings or data, or for any indirect or consequential loss.</li>
          <li>We are not liable for the content of AI Output, for posts published at your instruction, for the actions of third-party platforms, or for your use of property records.</li>
          <li>Our total liability to you arising out of or in connection with these terms, whether in contract, tort (including negligence) or otherwise, is limited to the <strong>greater of £100 and the total fees you paid us in the 12 months before the event giving rise to the claim</strong>.</li>
        </ul>
      </section>

      {/* 18 */}
      <section>
        <h2 className={h2}>18. Indemnity (business customers only)</h2>
        <p className={p}>
          If you are a business customer, you will be responsible for any claims, losses and reasonable costs we suffer as a result of Your Content, posts published at your instruction, or your breach of sections 7, 9 or 10.
        </p>
      </section>

      {/* 19 */}
      <section>
        <h2 className={h2}>19. Changes to these terms</h2>
        <p className={p}>
          We may update these terms, for example to reflect changes in the law or the Service. We&rsquo;ll change the &ldquo;Last updated&rdquo; date, and if the changes materially affect you we&rsquo;ll give you at least <strong>30 days&rsquo; notice</strong> by email or in the app. If you don&rsquo;t agree to the changes, you can cancel before they take effect. If you&rsquo;re on a paid plan and the change is to your significant disadvantage, you&rsquo;ll get a pro-rata refund of any prepaid fees.
        </p>
      </section>

      {/* 20 */}
      <section>
        <h2 className={h2}>20. General</h2>
        <ul className={ul}>
          <li><strong>Complaints.</strong> If you have a problem, email <Email /> and we&rsquo;ll try to resolve it quickly.</li>
          <li><strong>Transfer.</strong> We may transfer our rights and obligations under these terms to another organisation, and will tell you if we do. If you are a consumer and unhappy with the transfer, you may cancel and get a refund of any prepaid fees. You may only transfer your rights with our written consent.</li>
          <li><strong>No third-party rights.</strong> Nobody else has any rights under these terms, except anyone we transfer our rights to.</li>
          <li><strong>Severability.</strong> If a court decides any part of these terms is unlawful, the rest stays in force.</li>
          <li><strong>No waiver.</strong> If we don&rsquo;t enforce a right straight away, we can still enforce it later.</li>
          <li><strong>Entire agreement.</strong> These terms, our Privacy Policy and anything we agree in writing for custom agents are the whole agreement between us.</li>
          <li><strong>Events outside our control.</strong> We are not responsible for delays or failures caused by events outside our reasonable control, including outages at our providers or platforms.</li>
          <li><strong>Governing law.</strong> These terms are governed by the law of <strong>England and Wales</strong>. The courts of England and Wales have exclusive jurisdiction, except that if you&rsquo;re a consumer living in Scotland or Northern Ireland, you can bring proceedings in your local courts, and the laws of your part of the UK that protect consumers still apply to you.</li>
        </ul>
      </section>
    </LegalPage>
  )
}
