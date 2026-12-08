import type { Metadata } from "next";
import Link from "next/link";
import {
    AlertTriangle,
    ArrowRight,
    BadgeCheck,
    Bot,
    Building2,
    CheckCircle2,
    ClipboardCheck,
    Eye,
    FileSearch,
    Fingerprint,
    Layers,
    Lock,
    Network,
    ScanSearch,
    ServerCog,
    ShieldCheck,
    SlidersHorizontal,
    Target,
    TrendingUp,
    UserX,
    Users,
} from "lucide-react";

import SectionNav from "@/components/aipam/SectionNav";
import Spotlight from "@/components/aipam/Spotlight";
import { BorrowedKey, CaseHero, ResultsBars, SessionTimeline, type ResultRow, type SessionStep } from "@/components/casestudy/Visuals";
import { ClosingBand, FactsStrip, FaqSplit, Heading, KeepReading, PageHero, Paras, mutedBand, sectionLine } from "@/components/pageui/blocks";
import { AgentPassport, CredentialBroker, PolicyCard, RiskScore } from "@/components/secureagents/Visuals";
import Prose from "@/components/sections/Prose";
import { cn } from "@/lib/utils";
import type { FaqEntry } from "@/components/sections/FaqAccordion";
import type { RichText } from "@/lib/rich-text";

/*
 * /case-studies/ict-provider-ai-pam
 *
 * A representative scenario, not a named customer: the provider, its size and
 * every before/after figure are illustrative and labelled as such on the page.
 * Product facts (53 MCP tools, 39 behavioural features, 10 s sweeps, the
 * 15-minute elevation example, HMAC-SHA256 audit chain, agentless gateway,
 * on-premises deployment) match the rest of the site.
 * Built from the shared page kit (components/pageui).
 */

const PATH = "/case-studies/ict-provider-ai-pam";
const TITLE = "How an ICT Provider Controls AI Development and Vibe Coding with OmniPriv AI PAM";
const DESCRIPTION =
    "AI coding agents were running on admin keys nobody could trace. See how a regional telecom and managed services provider moved every agent onto short-lived, approved and recorded access with OmniPriv AI PAM.";

export const metadata: Metadata = {
    title: { absolute: `${TITLE} | OmniPriv` },
    description: DESCRIPTION,
    alternates: { canonical: PATH },
    openGraph: { type: "article", url: PATH, title: TITLE, description: DESCRIPTION },
};

/* ─── Copy ─────────────────────────────────────────────────────────────── */

const heroIntro: RichText = [
    "AI coding agents were running on admin keys nobody could trace. Within one quarter, a regional telecom and managed services provider moved every agent onto short-lived, approved and recorded access, and cut the time to trace an agent action from hours to minutes.",
];

const FACTS = [
    { value: 0, label: "standing credentials held by AI agents (illustrative)" },
    { value: 100, suffix: "%", label: "high-risk agent actions with human approval (illustrative)" },
    { value: "< 2 min", label: "to trace an agent action, down from 3 hours (illustrative)" },
    { value: "3 days", label: "audit preparation, down from 3 weeks (illustrative)" },
];

const glance = [
    { icon: Building2, k: "Who", v: "A regional telecom and managed services provider with about 350 engineers, 120 contractors and 60 customer environments" },
    { icon: AlertTriangle, k: "Problem", v: "AI coding tools and autonomous agents used shared admin keys and long-lived tokens across core infrastructure and customer networks" },
    { icon: Layers, k: "Solution", v: "OmniPriv AI PAM, organised around three goals: see every agent, limit what it can reach, control every action" },
    { icon: TrendingUp, k: "Outcome", v: "Zero standing credentials for agents, 100% human approval on high-risk actions, and a full audit trail" },
];

const audience = [
    "CISOs",
    "Heads of infrastructure and network operations",
    "DevOps and platform leads",
    "Compliance owners",
    "Telecoms",
    "Managed service providers",
    "Cloud and hosting companies",
    "System integrators",
];

const challengeParas: RichText[] = [
    ["In ICT, engineers do not just write code. They touch routers, servers, billing systems, customer tenants and cloud consoles. When developers started vibe coding, describing what they wanted and letting an AI agent write and run it, that reach came along for free."],
    ["To be useful, an agent needs access. In practice, that access was borrowed. Agents ran under a developer's login, or someone pasted an admin API key into a config file so the tool would work. Contractors added to the same pattern, with accounts that never expired."],
];

const risks = [
    { icon: Network, title: "One leaked token, many customers", text: "A single shared key could open several customer environments." },
    { icon: UserX, title: "No identity for the agent", text: "Logs showed a developer's name, so nobody could tell who or what had acted." },
    { icon: Target, title: "Scope far wider than the task", text: "An agent fixing a script could still reach production databases and network devices." },
    { icon: AlertTriangle, title: "No approval step", text: "A bad prompt, or a prompt-injection attack hidden in a file the agent reads, could trigger a destructive command with nobody watching." },
    { icon: ClipboardCheck, title: "Audit pressure", text: "Customers and regulators ask who accessed what. \"An AI tool, probably\" is not an answer." },
];

const challengeClose =
    "The security team did not want to ban AI tools. Engineering would have worked around a ban. They needed AI access control that kept up with how fast developers already moved.";

const whyParas: RichText[] = [
    ["They already had a password vault and some admin approvals for people. Those PAM tools assume a human who logs in, does a task and logs out. AI agents work differently: many short tasks, tool calls through protocols like MCP, and often no person watching each step."],
    [
        "They needed a PAM solution that treats an AI agent as its own identity with its own limits. That is what ",
        { text: "AI PAM", href: "/ai-pam" },
        " is built for.",
    ],
];

const compare = [
    { k: "Who acts", human: "A person who logs in", agent: "An agent, often under a borrowed login or key" },
    { k: "Rhythm", human: "Logs in, does a task, logs out", agent: "Many short tasks, one after another" },
    { k: "How it acts", human: "Through a console or terminal", agent: "Tool calls through protocols like MCP" },
    { k: "Oversight", human: "Someone usually watching", agent: "Often no person watching each step" },
];

type Pillar = {
    id: string;
    icon: typeof Eye;
    eyebrow: string;
    title: string;
    visual: React.ReactNode;
    points: { title: string; body: RichText }[];
};

const pillars: Pillar[] = [
    {
        id: "see",
        icon: Eye,
        eyebrow: "See",
        title: "See every agent",
        visual: <AgentPassport />,
        points: [
            {
                title: "A separate identity for each agent.",
                body: [
                    "Each coding agent got its own identity instead of using a developer's login. Agent activity became visible and attributable, which is the base of OmniPriv's approach to ",
                    { text: "AI agent security", href: "/platform/secure-ai-agents" },
                    ".",
                ],
            },
        ],
    },
    {
        id: "limit",
        icon: SlidersHorizontal,
        eyebrow: "Limit",
        title: "Limit what it can reach",
        visual: <PolicyCard />,
        points: [
            {
                title: "Tool allowlists and bounded data scope.",
                body: [
                    "Agents can only call approved tools, and anything else is refused when policy is checked. An agent working on a billing feature reaches the billing test data, not the whole customer database. OmniPriv governs 53 MCP tools this way, each permission-gated.",
                ],
            },
            {
                title: "Just-in-time access with zero standing privileges.",
                body: [
                    "Access is granted for one task and removed when time is up. In OmniPriv's own example, an elevation lasts 15 minutes and then revokes automatically. Our ",
                    { text: "guide to just-in-time access", href: "/blog/jit-access-guide" },
                    " explains why this model is replacing standing admin rights.",
                ],
            },
            {
                title: "Credential brokering.",
                body: [
                    "The agent works through a session handle. OmniPriv injects the credential from an encrypted vault and rotates it when the session ends, so a compromised or prompt-injected agent has no secret to steal. See ",
                    { text: "credential and password management", href: "/platform/password-credential-management" },
                    " for how the vault works.",
                ],
            },
            {
                title: "Brokered access for contractors.",
                body: [
                    "Contractors and vendors reached customer environments through brokered sessions, with no shared passwords and no standing accounts. More on this in ",
                    { text: "secure remote access", href: "/platform/secure-remote-access" },
                    ".",
                ],
            },
        ],
    },
    {
        id: "control",
        icon: ShieldCheck,
        eyebrow: "Control",
        title: "Control every action",
        visual: <RiskScore />,
        points: [
            {
                title: "Human approval for risky actions.",
                body: [
                    "Low-risk work runs on its own. Restarting a service, touching production data or running a destructive command is held until a person approves. For the riskiest actions, two approvers can be required.",
                ],
            },
            {
                title: "Recording and behavioural checks.",
                body: [
                    "SSH, RDP, VNC, HTTP and database sessions are recorded and searchable. OmniPriv scores 39 behavioural features per session and sweeps active sessions every 10 seconds. Depending on the risk score, it can observe, escalate or block.",
                ],
            },
        ],
    },
];

const steps: SessionStep[] = [
    { actor: "Engineer", text: "A network engineer asks an AI agent to fix a failing provisioning script." },
    { actor: "Agent", text: "The agent signs in with its own OmniPriv identity, not the engineer's." },
    { actor: "Policy", text: "It requests access. Policy checks the request against the allowlist and data scope." },
    { actor: "Policy", text: "Read-only steps run. A command that restarts a production service is held for approval." },
    { actor: "Approver", text: "A teammate approves. The agent gets 15 minutes of elevated access through a brokered session and never sees the credential." },
    { actor: "OmniPriv", text: "The session is recorded, and access is revoked at expiry." },
    { actor: "OmniPriv", text: "Behavioural scoring runs throughout, and a risky pattern can be blocked mid-session." },
];

const results: ResultRow[] = [
    { measure: "Standing credentials held by AI agents", before: "140", after: "0", b: 140, a: 0, change: "All removed" },
    { measure: "Standing contractor admin accounts", before: "85", after: "0", b: 85, a: 0, change: "All removed" },
    { measure: "Agent actions traceable to a named identity", before: "35%", after: "100%", b: 35, a: 100, change: "+65 points" },
    { measure: "Time to trace an agent action", before: "3 hours", after: "Under 2 minutes", b: 180, a: 2, change: "About 90x faster" },
    { measure: "Time to review an agent session", before: "4 hours", after: "10 minutes", b: 240, a: 10, change: "24x faster" },
    { measure: "High-risk agent actions with human approval", before: "20%", after: "100%", b: 20, a: 100, change: "+80 points" },
    { measure: "Audit preparation time", before: "3 weeks", after: "3 days", b: 21, a: 3, change: "7x faster" },
];

const beyond = [
    {
        icon: BadgeCheck,
        title: "Audit-ready evidence",
        body: [
            "Reports map to frameworks such as SOC 2, ISO 27001, NIST SP 800-53 and PCI DSS, which helps when customers and regulators ask how AI tools are governed. See our page on ",
            { text: "privileged access audit and compliance", href: "/privileged-access-audit-compliance" },
            ".",
        ] as RichText,
    },
    {
        icon: ServerCog,
        title: "No agent rollout on every device",
        body: ["OmniPriv is agentless and supports on-premises deployment, which suits ICT teams with strict data location needs."] as RichText,
    },
    {
        icon: Users,
        title: "One policy engine",
        body: ["People, contractors, machines and AI agents are managed in one place instead of across separate PAM tools."] as RichText,
    },
];

const takeaways = [
    "Vibe coding makes privileged access a developer-speed problem, and ICT providers carry the highest stakes.",
    "AI agents need their own identity, narrow scope and short-lived access.",
    "Agents should never hold the secrets they use.",
    "Approvals and recordings keep speed and control in the same workflow.",
    "A modern cybersecurity PAM approach covers humans, contractors, machines and AI agents together.",
];

const faqs: FaqEntry[] = [
    {
        question: "What is AI access control?",
        answer: "AI access control is the set of rules that decide what an AI agent can reach, which tools it can use and when it needs approval. It applies the same least-privilege thinking used for people to AI agents.",
    },
    {
        question: "How is AI PAM different from a standard PAM solution?",
        answer: "A standard PAM solution mostly manages human admin accounts. AI PAM adds agent identities, tool allowlists, data scoping and approvals for autonomous actions, on top of vaulting, session recording and JIT access.",
    },
    {
        question: "Why does vibe coding matter for ICT providers?",
        answer: "ICT teams work close to networks, customer environments and billing systems. An AI agent with borrowed admin access can reach all of them, so the cost of one mistake or one injected prompt is much higher.",
    },
    {
        question: "Does OmniPriv work with MCP-based agents?",
        answer: "Yes. For supported Model Context Protocol workflows, OmniPriv verifies agent identity, restricts tools, enforces data boundaries and requires approval for sensitive actions.",
    },
    {
        question: "What PAM tools should an ICT team look at for AI development?",
        answer: "Look for agent identity, JIT access, credential brokering, session recording and approval workflows in one platform, rather than stitching separate PAM tools together.",
    },
];

const NAV = [
    { id: "ict-glance", label: "At a glance" },
    { id: "ict-challenge", label: "The challenge" },
    { id: "ict-why", label: "Why PAM fell short" },
    { id: "ict-solution", label: "See, limit, control" },
    { id: "ict-how", label: "How it works" },
    { id: "ict-results", label: "Results" },
    { id: "ict-faq", label: "FAQ" },
];

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    mainEntityOfPage: `https://omnipriv.com${PATH}`,
    author: { "@type": "Organization", name: "OmniPriv", url: "https://omnipriv.com" },
    publisher: { "@type": "Organization", name: "OmniPriv", url: "https://omnipriv.com" },
    about: ["AI access control", "Privileged access management", "AI coding agents"],
};

/* ─── Page ─────────────────────────────────────────────────────────────── */

export default function IctProviderCaseStudyPage() {
    return (
        <div className="aip">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
            <SectionNav items={NAV} startId="ict-hero" />
            <Spotlight />

            <PageHero
                id="ict-hero"
                titleLead="How an ICT provider controls AI development and"
                titleAccent="vibe coding."
                tagline="A case study in AI PAM for telecoms and managed service providers"
                paragraphs={[heroIntro]}
                primary={{ href: "/demo?intent=ai", label: "Request a Demo" }}
                secondary={{ href: "#ict-how", label: "See one session" }}
                visual={<CaseHero />}
            >
                <div className="mt-10 flex flex-wrap items-center gap-2.5" data-aos="fade-up">
                    <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-400/10 px-3 py-1.5 text-[0.75rem] font-semibold text-amber-700 dark:text-amber-300">
                        <ScanSearch className="h-3.5 w-3.5" aria-hidden="true" />
                        Illustrative scenario
                    </span>
                    <span className="text-[0.8125rem] text-slate-500 dark:text-slate-400">
                        A representative provider. Its size and every before/after figure on this page are illustrative.
                    </span>
                </div>
                <FactsStrip facts={FACTS} />
            </PageHero>

            {/* ─── AT A GLANCE ─────────────────────────────────────────── */}
            <section id="ict-glance" className={cn(mutedBand, sectionLine)}>
                <div className="container-xl op-sec">
                    <Heading title="At a glance" />
                    <dl className="op-body grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {glance.map((g, i) => (
                            <div key={g.k} className="aip-card min-w-0 rounded-3xl border p-6" data-aos="fade-up" data-aos-delay={String(i * 60)}>
                                <span className="icon-wrapper">
                                    <g.icon className="w-5 h-5" aria-hidden="true" />
                                </span>
                                <dt className="mt-5 font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#00667A] dark:text-[#7FE3F2]">{g.k}</dt>
                                <dd className="mt-2 text-[0.9688rem] leading-[1.6] text-slate-700 dark:text-slate-300">{g.v}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-900/[0.08] bg-white p-5 dark:border-white/[0.08] dark:bg-[#15171a] sm:p-6 lg:flex-row lg:items-center" data-aos="fade-up">
                        <span className="shrink-0 text-[0.9375rem] font-semibold text-[#0A1628] dark:text-white">Who this is for</span>
                        <ul className="flex flex-wrap gap-2">
                            {audience.map((a) => (
                                <li key={a} className="rounded-full border border-slate-900/[0.08] bg-slate-50 px-3 py-1 text-[0.8125rem] text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300">
                                    {a}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ─── THE CHALLENGE ───────────────────────────────────────── */}
            <section id="ict-challenge" className={sectionLine}>
                <div className="container-xl op-sec">
                    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
                        <div className="min-w-0" data-aos="fade-up">
                            <Heading title="The challenge: vibe coding reached the network before the controls did" />
                            <Paras items={challengeParas} className="mt-6" />
                            <p className="mt-6 text-[1.0156rem] font-semibold leading-[1.7] text-[#0A1628] dark:text-white">For an ICT provider, the risks are bigger than for most.</p>
                        </div>
                        <div className="min-w-0" data-aos="fade-up" data-aos-delay="80">
                            <BorrowedKey />
                        </div>
                    </div>

                    <ul className="op-body grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {risks.map((r, i) => (
                            <li key={r.title} className="aip-card min-w-0 rounded-3xl border p-6" data-aos="fade-up" data-aos-delay={String(i * 50)}>
                                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-300">
                                    <r.icon className="h-5 w-5" aria-hidden="true" />
                                </span>
                                <h3 className="op-card-title mt-5">{r.title}</h3>
                                <p className="op-card-text mt-2">{r.text}</p>
                            </li>
                        ))}
                    </ul>

                    <p className="mt-10 max-w-[48rem] text-[1.0625rem] leading-[1.7] text-slate-700 dark:text-slate-300" data-aos="fade-up">
                        {challengeClose}
                    </p>
                </div>
            </section>

            {/* ─── WHY EXISTING PAM WAS NOT ENOUGH ─────────────────────── */}
            <section id="ict-why" className={cn(mutedBand, sectionLine)}>
                <div className="container-xl op-sec">
                    <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
                        <div className="min-w-0" data-aos="fade-up">
                            <Heading title="Why their existing PAM tools were not enough" />
                            <Paras items={whyParas} className="mt-6" />
                        </div>
                        <div className="min-w-0 overflow-hidden rounded-3xl border border-slate-900/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#15171a]" data-aos="fade-up" data-aos-delay="80">
                            <div className="grid grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)_minmax(0,1fr)] border-b border-slate-900/[0.06] text-[0.75rem] font-semibold dark:border-white/[0.06]">
                                <span className="px-4 py-3 text-slate-500 sm:px-5" />
                                <span className="flex items-center gap-2 px-4 py-3 text-slate-600 dark:text-slate-300 sm:px-5">
                                    <Fingerprint className="h-4 w-4" aria-hidden="true" /> What PAM assumes
                                </span>
                                <span className="flex items-center gap-2 bg-[#00B8DB]/[0.06] px-4 py-3 text-[#00667A] dark:text-[#7FE3F2] sm:px-5">
                                    <Bot className="h-4 w-4" aria-hidden="true" /> How AI agents work
                                </span>
                            </div>
                            <dl>
                                {compare.map((c) => (
                                    <div key={c.k} className="grid grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)_minmax(0,1fr)] border-b border-slate-900/[0.05] last:border-b-0 dark:border-white/[0.05]">
                                        <dt className="px-4 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:px-5">{c.k}</dt>
                                        <dd className="px-4 py-4 text-[0.9063rem] leading-[1.5] text-slate-600 dark:text-slate-400 sm:px-5">{c.human}</dd>
                                        <dd className="bg-[#00B8DB]/[0.04] px-4 py-4 text-[0.9063rem] font-medium leading-[1.5] text-[#0A1628] dark:text-white sm:px-5">{c.agent}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── THE SOLUTION ────────────────────────────────────────── */}
            <section id="ict-solution" className={sectionLine}>
                <div className="container-xl op-sec">
                    <Heading title="The solution: see, limit, control">
                        <p className="text-[1.0625rem]">
                            The provider rolled out OmniPriv as its privileged access management (PAM) layer for people, contractors and AI agents under one policy engine.
                        </p>
                    </Heading>
                    <div className="op-body space-y-16 lg:space-y-20">
                        {pillars.map((p, i) => (
                            <div
                                key={p.id}
                                id={`ict-${p.id}`}
                                className={cn("grid items-center gap-10 lg:grid-cols-2 lg:gap-16", i % 2 === 1 && "lg:[&>*:first-child]:order-2")}
                            >
                                <div className="min-w-0" data-aos="fade-up">
                                    <span className="inline-flex items-center gap-2.5">
                                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#00B8DB] text-[#03121C]">
                                            <p.icon className="h-5 w-5" aria-hidden="true" />
                                        </span>
                                        <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#00667A] dark:text-[#7FE3F2]">
                                            {i + 1} · {p.eyebrow}
                                        </span>
                                    </span>
                                    <h3 className="op-h3 mt-5">{p.title}</h3>
                                    <ul className="mt-6 space-y-5">
                                        {p.points.map((pt) => (
                                            <li key={pt.title} className="flex items-start gap-3">
                                                <CheckCircle2 className="mt-[0.1875rem] h-[1.125rem] w-[1.125rem] shrink-0 op-link" aria-hidden="true" />
                                                <div className="min-w-0">
                                                    <p className="text-[1rem] font-semibold text-[#0A1628] dark:text-white">{pt.title}</p>
                                                    <Prose segments={pt.body} className="mt-1 text-[0.9688rem] leading-[1.65] text-slate-600 dark:text-slate-400" />
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="min-w-0" data-aos="fade-up" data-aos-delay="80">
                                    {p.id === "limit" ? (
                                        <div className="space-y-4">
                                            {p.visual}
                                            <CredentialBroker />
                                        </div>
                                    ) : (
                                        p.visual
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── HOW IT WORKS (dark band) ────────────────────────────── */}
            <div className="dark">
                <section id="ict-how" className="relative overflow-hidden op-band-navy scroll-mt-24">
                    <div className="aip-engine-glow pointer-events-none absolute inset-0" aria-hidden="true" />
                    <div className="container-xl op-sec relative">
                        <Heading title="How it works: one session, start to finish">
                            <p className="text-[1.0625rem] text-slate-300">The engineer barely notices. The agent keeps working, and the security team finally has control and a record.</p>
                        </Heading>
                        <div className="op-body">
                            <SessionTimeline steps={steps} />
                        </div>
                    </div>
                </section>
            </div>

            {/* ─── RESULTS ─────────────────────────────────────────────── */}
            <section id="ict-results" className={cn(mutedBand, sectionLine)}>
                <div className="container-xl op-sec">
                    <Heading title="Results">
                        <p className="text-[1.0625rem]">Illustrative figures for a representative scenario.</p>
                    </Heading>
                    <div className="op-body" data-aos="fade-up">
                        <ResultsBars rows={results} />
                        <p className="mt-4 flex items-start gap-2 text-[0.875rem] leading-relaxed text-slate-600 dark:text-slate-400">
                            <Lock className="mt-0.5 h-4 w-4 shrink-0 op-link" aria-hidden="true" />
                            Audit events are HMAC-SHA256 hash-chained, so the evidence behind real numbers cannot be quietly edited.
                        </p>
                    </div>
                </div>
            </section>

            {/* ─── BEYOND THE NUMBERS + TAKEAWAYS ──────────────────────── */}
            <section id="ict-beyond" className={sectionLine}>
                <div className="container-xl op-sec">
                    <Heading title="What the team gets beyond the numbers" />
                    <ul className="op-body grid gap-4 md:grid-cols-3">
                        {beyond.map((b, i) => (
                            <li key={b.title} className="aip-card min-w-0 rounded-3xl border p-6 lg:p-7" data-aos="fade-up" data-aos-delay={String(i * 60)}>
                                <span className="icon-wrapper">
                                    <b.icon className="w-5 h-5" aria-hidden="true" />
                                </span>
                                <h3 className="op-card-title mt-5">{b.title}</h3>
                                <Prose segments={b.body} className="op-card-text mt-2" />
                            </li>
                        ))}
                    </ul>

                    <div className="mt-14 grid items-start gap-8 rounded-3xl border border-slate-900/[0.08] bg-slate-50 p-6 dark:border-white/[0.08] dark:bg-[#111214] sm:p-8 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-12" data-aos="fade-up">
                        <div>
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#00B8DB]/10 text-[#00667A] dark:text-[#7FE3F2]">
                                <FileSearch className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <h2 className="op-h3 mt-4">Key takeaways</h2>
                        </div>
                        <ol className="space-y-3">
                            {takeaways.map((t, i) => (
                                <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
                                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#00B8DB]/[0.12] text-[0.6875rem] font-bold text-[#00667A] dark:text-[#7FE3F2]">{i + 1}</span>
                                    <span className="text-[1rem] leading-[1.6] text-slate-700 dark:text-slate-300">{t}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            <FaqSplit id="ict-faq" title="Frequently Asked Questions" items={faqs} />

            <section className={sectionLine}>
                <div className="container-xl py-12 lg:py-14">
                    <h2 className="op-h3 mb-6" data-aos="fade-up">Keep reading</h2>
                    <KeepReading
                        links={[
                            { href: "/platform/secure-ai-agents", label: "Secure AI Agents module" },
                            { href: "/blog/ai-pam-solutions", label: "Guide: AI PAM explained" },
                            { href: "/case-studies", label: "More problem patterns" },
                        ]}
                    />
                </div>
            </section>

            <ClosingBand
                title="See AI access control on your own stack"
                lead="Choose how you want to start."
                body={["Request a live demo and talk to our PAM experts, ask about a pilot on one AI agent workflow, or explore OmniPriv AI PAM first."]}
                accent={
                    <Link href="/demo?intent=ai" className="group inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-[#7FE3F2] hover:underline underline-offset-2">
                        Ask about a pilot on one AI agent workflow
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                }
                primary={{ href: "/demo?intent=ai", label: "Request a Live Demo" }}
                secondary={{ href: "/ai-pam", label: "Explore OmniPriv AI PAM" }}
            />
        </div>
    );
}
