import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    Bot,
    ClipboardCheck,
    Code2,
    FileCheck2,
    Fingerprint,
    KeyRound,
    Link2,
    TimerOff,
    UserMinus,
    Vault,
} from "lucide-react";

import SectionNav from "@/components/aipam/SectionNav";
import Spotlight from "@/components/aipam/Spotlight";
import { ClosingBand, FactsStrip, FaqSplit, Heading, PageHero, Paras, mutedBand, sectionLine } from "@/components/pageui/blocks";
import { AccessFlow, ContractWindow, DecisionLog, SoftwareHero } from "@/components/softwarehouse/Visuals";
import { cn } from "@/lib/utils";
import type { FaqEntry } from "@/components/sections/FaqAccordion";
import type { RichText } from "@/lib/rich-text";

import { requireSolution } from "../data";

/*
 * /solutions/pam-for-software-houses
 *
 * SEO brief (Dec 2026): one H1 ("Privileged Access Management for Software
 * Houses"), sections are H2 and items inside them H3. Focus keyword "PAM for
 * software houses". Five body links keep their keyword anchor text:
 * /solutions/ai-agent-security, /platform/password-credential-management,
 * /platform/workflow-access-control, /blog/jit-access-guide,
 * /privileged-access-audit-compliance. FAQ structured data is generated from
 * the `faqs` array by FaqSplit, so editing a question keeps the schema in step.
 * Breadcrumb structured data comes from PageHero's breadcrumbs.
 * Sample values in the illustrations are illustrative.
 */

const solution = requireSolution("pam-for-software-houses");
const PATH = `/solutions/${solution.slug}`;

export const metadata: Metadata = {
    title: { absolute: solution.metaTitle },
    description: solution.metaDescription,
    alternates: { canonical: PATH },
    openGraph: {
        type: "website",
        siteName: "OmniPriv",
        url: PATH,
        title: solution.metaTitle,
        description: solution.metaDescription,
        images: ["/og-image.png"],
    },
    twitter: {
        card: "summary_large_image",
        title: solution.metaTitle,
        description: solution.metaDescription,
        images: ["/og-image.png"],
    },
};

/* ─── Copy ─────────────────────────────────────────────────────────────── */

const heroParas: RichText[] = [
    ["Your team holds the keys to your clients' systems. Developers log in to client servers, databases and code repos every day, and that access is the most valuable thing a client trusts you with."],
    ["Privileged access management (PAM) for software houses gives you one place to decide who can use those keys, for how long, and to keep a record of everything done with them. OmniPriv does this for your developers, your contractors and your AI coding agents, under one set of rules."],
];

const FACTS = [
    { value: 9, label: "modules in one platform" },
    { value: 39, label: "behavioral features scored per session" },
    { value: "10 s", label: "auto-block sweep for anomalous sessions" },
    { value: "6 / 42", label: "compliance frameworks and controls mapped" },
];

const familiar = [
    "Client server passwords live in a WhatsApp group or a shared spreadsheet.",
    "A developer leaves, and nobody is sure which client logins they still know.",
    "A client sends a security questionnaire, and you have no audit trail to show them.",
    "AI coding agents can push to client repos, and nobody checks what they push.",
];

const useCases: { icon: typeof Code2; title: string; text: string; link?: { href: string; label: string } }[] = [
    {
        icon: ClipboardCheck,
        title: "Pass client security reviews",
        text: "Session recordings and audit logs show who reached which system, when, and what they did. When a client sends a security questionnaire, you send evidence instead of promises.",
        link: { href: "/privileged-access-audit-compliance", label: "Privileged access audit and compliance" },
    },
    {
        icon: KeyRound,
        title: "Stop sharing client passwords",
        text: "Credentials stay in the OmniPriv vault, and developers connect to servers and databases without ever seeing the password. That ends the shared spreadsheet and the WhatsApp group.",
        link: { href: "/platform/password-credential-management", label: "Credential vault and password management" },
    },
    {
        icon: Code2,
        title: "Control access to client code",
        text: "Manage access to GitHub, GitLab and client-hosted repos in one place. Developers get admin rights only when they need them, and a force push or a repo made public raises an alert. A push to main can wait for a lead developer.",
        link: { href: "/platform/workflow-access-control", label: "Approval workflows and access control" },
    },
    {
        icon: Bot,
        title: "Guardrails for AI coding agents",
        text: "Agents work through the OmniPriv proxy. They can open pull requests, but they can't push to protected branches, reach the wrong repos or touch secrets without approval, and every step is recorded.",
        link: { href: "/solutions/ai-agent-security", label: "AI coding agent security" },
    },
    {
        icon: UserMinus,
        title: "Offboard in one step",
        text: "Remove a person once, and their access to every client server, database and repo goes with them. There is no scramble to change passwords after someone leaves, and no guessing which logins they still know.",
    },
    {
        icon: TimerOff,
        title: "Contractor access that expires",
        text: "Freelancers and outsourced teams get access to one project for a set time, and it closes on its own when the work ends. Nobody keeps standing access to a client system after the job is done.",
        link: { href: "/blog/jit-access-guide", label: "Just-in-time access guide" },
    },
];

const FRAMEWORKS = ["SOC 2", "ISO 27001", "NIST SP 800-53", "HIPAA", "PCI DSS", "SOX 404"];

const STACK: { group: string; items: { name: string; logo?: string }[] }[] = [
    { group: "Client repos", items: [{ name: "GitHub", logo: "/tech/github.svg" }, { name: "GitLab", logo: "/tech/gitlab.svg" }, { name: "Client-hosted repos" }] },
    { group: "Servers", items: [{ name: "Linux", logo: "/tech/linux.svg" }, { name: "Windows", logo: "/tech/windows.svg" }] },
    { group: "Databases", items: [{ name: "PostgreSQL", logo: "/tech/postgresql.svg" }, { name: "MySQL", logo: "/tech/mysql.svg" }, { name: "Redis", logo: "/tech/redis.svg" }] },
    { group: "Cloud consoles", items: [{ name: "AWS", logo: "/tech/aws.svg" }, { name: "Azure", logo: "/tech/azure.svg" }, { name: "Google Cloud", logo: "/tech/gcp.svg" }] },
];

const faqs: FaqEntry[] = [
    {
        question: "What is PAM for software houses?",
        answer: "It is a way to control and record the privileged access your team has to client systems: servers, databases, code repos and cloud consoles. Instead of sharing passwords, you decide who can connect, to what, and for how long, and every session is recorded.",
    },
    {
        question: "How is this different from a password manager?",
        answer: "A password manager stores and shares passwords, so people still see them. OmniPriv keeps the credential in the vault and connects the developer for them. It also adds approvals, time limits and session recording, which a password manager doesn't do.",
    },
    {
        question: "Can OmniPriv control AI coding agents?",
        answer: "Yes. Copilots, agents and automated scripts work through the OmniPriv proxy under the same rules as your developers. They can open pull requests, but pushes to protected branches, access to the wrong repos and secrets need approval.",
    },
    {
        question: "Will it help with client security questionnaires and audits?",
        answer: "Yes. Session recordings, audit logs and 20 report types mapped to frameworks such as SOC 2, ISO 27001 and HIPAA give you evidence to send, rather than a written promise.",
    },
    {
        question: "How do I remove a developer or contractor's access?",
        answer: "Remove the person once in OmniPriv and their access to every client server, database and repo is removed with them. Contractor access can also be set to expire on a date, so it closes by itself.",
    },
];

const NAV = [
    { id: "sh-familiar", label: "Sound familiar?" },
    { id: "how", label: "How it works" },
    { id: "sh-uses", label: "Use cases" },
    { id: "sh-jit", label: "Access that ends" },
    { id: "sh-evidence", label: "Audit evidence" },
    { id: "sh-stack", label: "Integrations" },
    { id: "sh-faq", label: "FAQ" },
];

/* ─── Page ─────────────────────────────────────────────────────────────── */

export default function PamForSoftwareHousesPage() {
    return (
        <div className="aip">
            <SectionNav items={NAV} startId="sh-hero" />
            <Spotlight />

            <PageHero
                id="sh-hero"
                titleLead="Privileged Access Management"
                titleAccent="for Software Houses"
                paragraphs={heroParas}
                primary={{ href: "/demo", label: "Request a Demo" }}
                secondary={{ href: "#how", label: "See how it works" }}
                visual={<SoftwareHero />}
            >
                <FactsStrip facts={FACTS} />
            </PageHero>

            {/* ─── SOUND FAMILIAR? ─────────────────────────────────────── */}
            <section id="sh-familiar" className={cn(mutedBand, sectionLine)}>
                <div className="container-xl op-sec">
                    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
                        <div className="min-w-0 lg:sticky lg:top-40" data-aos="fade-up">
                            <Heading title="Sound familiar?" />
                            <p className="mt-6 text-[1.0625rem] leading-[1.7] text-slate-600 dark:text-slate-400">
                                If you nodded at even one of these, your privileged accounts are being managed by habit, not by rule.
                            </p>
                        </div>
                        <ol className="grid gap-3 sm:grid-cols-2">
                            {familiar.map((f, i) => (
                                <li key={f} className="aip-card min-w-0 rounded-3xl border p-6" data-aos="fade-up" data-aos-delay={String((i % 2) * 70)}>
                                    <span className="font-mono text-[0.75rem] font-semibold text-amber-600 dark:text-amber-300">{String(i + 1).padStart(2, "0")}</span>
                                    <p className="mt-3 text-[1rem] leading-[1.6] font-medium text-[#0A1628] dark:text-white">{f}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            {/* ─── HOW IT WORKS ────────────────────────────────────────── */}
            <section id="how" className={cn("scroll-mt-24", sectionLine)}>
                <div className="container-xl op-sec">
                    <Heading title="One set of rules for people and AI agents">
                        <p className="text-[1.0625rem]">
                            Every request from a developer, contractor or AI agent goes through OmniPriv before it reaches a client system. Nothing gets through any other way.
                        </p>
                    </Heading>
                    <div className="op-body">
                        <AccessFlow />
                    </div>
                    <div className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
                        <div className="min-w-0" data-aos="fade-up">
                            <DecisionLog />
                        </div>
                        <div className="min-w-0" data-aos="fade-up" data-aos-delay="80">
                            <h3 className="op-h3">Every decision, on the record</h3>
                            <p className="mt-4 text-[1.0156rem] leading-[1.7] text-slate-600 dark:text-slate-400">
                                OmniPriv also watches how each session behaves. It scores 39 behavioral features per session, and a sweep every 10 seconds blocks sessions that look abnormal automatically.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── USE CASES ───────────────────────────────────────────── */}
            <section id="sh-uses" className={cn(mutedBand, sectionLine)}>
                <div className="container-xl op-sec">
                    <Heading title="Six client-access risks. One governed platform." />
                    <ul className="op-body grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {useCases.map((u, i) => (
                            <li key={u.title} className="aip-card flex min-w-0 flex-col rounded-3xl border p-6 lg:p-7" data-aos="fade-up" data-aos-delay={String((i % 3) * 70)}>
                                <div className="flex items-center justify-between">
                                    <span className="icon-wrapper">
                                        <u.icon className="w-5 h-5" aria-hidden="true" />
                                    </span>
                                    <span className="font-mono text-[0.75rem] font-semibold text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                                </div>
                                <h3 className="op-card-title mt-5">{u.title}</h3>
                                <p className="op-card-text mt-2">{u.text}</p>
                                {u.link && (
                                    <div className="mt-auto pt-6">
                                        <Link
                                            href={u.link.href}
                                            className="group inline-flex items-center gap-1.5 border-t border-slate-900/[0.06] pt-4 text-[0.875rem] font-semibold op-link dark:border-white/[0.06] w-full"
                                        >
                                            {u.link.label}
                                            <ArrowRight className="ml-auto h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                                        </Link>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ─── ACCESS SHOULD END WHEN THE JOB ENDS (dark band) ─────── */}
            <div className="dark">
                <section id="sh-jit" className="relative overflow-hidden op-band-navy">
                    <div className="aip-engine-glow pointer-events-none absolute inset-0" aria-hidden="true" />
                    <div className="container-xl op-sec relative">
                        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
                            <div className="min-w-0" data-aos="fade-up">
                                <span className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[#7FE3F2]">Least privilege in practice</span>
                                <h2 className="op-h2 mt-4">Access should end when the job ends</h2>
                                <p className="mt-6 text-[1.0156rem] leading-[1.7] text-slate-300">
                                    Most contractor logins outlive the contract. With just-in-time access, the window opens for one project and closes by itself, so there is nothing to remember to switch off.
                                </p>
                            </div>
                            <div className="min-w-0" data-aos="fade-up" data-aos-delay="80">
                                <ContractWindow />
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* ─── AUDIT EVIDENCE ──────────────────────────────────────── */}
            <section id="sh-evidence" className={sectionLine}>
                <div className="container-xl op-sec">
                    <Heading title="Evidence your clients can check">
                        <p className="text-[1.0625rem]">Hand your client a clear record of who accessed their systems, what was approved, and what each person and AI agent did.</p>
                    </Heading>
                    <ul className="op-body grid gap-4 md:grid-cols-3">
                        <li className="aip-card flex min-w-0 flex-col rounded-3xl border p-6 lg:p-7" data-aos="fade-up">
                            <span className="icon-wrapper">
                                <Vault className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <h3 className="op-card-title mt-5">Vaulted credentials</h3>
                            <p className="op-card-text mt-2">An isolated vault with a three-level key hierarchy and automatic rotation.</p>
                            <div className="mt-auto flex items-center gap-2 pt-6" aria-hidden="true">
                                {["KEK", "DEK", "SEK"].map((k, i) => (
                                    <span key={k} className="flex items-center gap-2">
                                        <span className="rounded-lg border border-[#00B8DB]/30 bg-[#00B8DB]/[0.07] px-2.5 py-1 font-mono text-[0.75rem] font-semibold text-[#00667A] dark:text-[#7FE3F2]">{k}</span>
                                        {i < 2 && <span className="h-px w-3 bg-slate-300 dark:bg-white/20" />}
                                    </span>
                                ))}
                                <span className="ml-auto text-[0.75rem] font-semibold text-slate-500">3 levels</span>
                            </div>
                        </li>
                        <li className="aip-card flex min-w-0 flex-col rounded-3xl border p-6 lg:p-7" data-aos="fade-up" data-aos-delay="70">
                            <span className="icon-wrapper">
                                <Link2 className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <h3 className="op-card-title mt-5">Tamper-evident audit trail</h3>
                            <p className="op-card-text mt-2">Events are hash-chained with HMAC-SHA256 and re-verified every 5 minutes, so the record can be trusted.</p>
                            <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-6 font-mono text-[0.75rem] text-slate-500 dark:text-slate-400" aria-hidden="true">
                                {["a41f", "7c2e", "09bd", "e5a3"].map((h, i) => (
                                    <span key={h} className="flex items-center gap-1.5">
                                        <span className="rounded-md bg-slate-900/[0.05] px-2 py-1 dark:bg-white/[0.06]">{h}</span>
                                        {i < 3 && <span>→</span>}
                                    </span>
                                ))}
                                <span className="ml-auto font-sans text-[0.6875rem]">Illustrative</span>
                            </div>
                        </li>
                        <li className="aip-card flex min-w-0 flex-col rounded-3xl border p-6 lg:p-7" data-aos="fade-up" data-aos-delay="140">
                            <span className="icon-wrapper">
                                <FileCheck2 className="w-5 h-5" aria-hidden="true" />
                            </span>
                            <h3 className="op-card-title mt-5">Ready for auditors</h3>
                            <p className="op-card-text mt-2">20 report types mapped to 42 controls across six frameworks, exported as signed CSV or PDF.</p>
                            <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-label="Frameworks the reports map to">
                                {FRAMEWORKS.map((f) => (
                                    <li key={f} className="rounded-full border border-slate-900/[0.08] bg-slate-50 px-2.5 py-1 text-[0.75rem] font-semibold text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300">
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    </ul>
                    <p className="mt-8 flex items-start gap-2 text-[0.9375rem] leading-relaxed text-slate-600 dark:text-slate-400" data-aos="fade-up">
                        <Fingerprint className="mt-0.5 h-4 w-4 shrink-0 op-link" aria-hidden="true" />
                        <span>
                            These are the kinds of checks clients and auditors ask for. See the full list in{" "}
                            <Link href="/privileged-access-audit-compliance" className="font-semibold op-link hover:underline">
                                privileged access audit and compliance
                            </Link>
                            .
                        </span>
                    </p>
                    <p className="mt-3 text-[0.8125rem] text-slate-500">
                        Framework names show which standards the reports map to. Their use does not imply endorsement or certification.
                    </p>
                </div>
            </section>

            {/* ─── INTEGRATIONS ────────────────────────────────────────── */}
            <section id="sh-stack" className={cn(mutedBand, sectionLine)}>
                <div className="container-xl op-sec">
                    <Heading title="Works with your dev stack">
                        <p className="text-[1.0625rem]">OmniPriv sits in front of the systems your team already uses for client work.</p>
                    </Heading>
                    <div className="op-body grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {STACK.map((g, i) => (
                            <div key={g.group} className="aip-card min-w-0 rounded-3xl border p-6" data-aos="fade-up" data-aos-delay={String(i * 60)}>
                                <h3 className="font-mono text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-[#00667A] dark:text-[#7FE3F2]">{g.group}</h3>
                                <ul className="mt-5 space-y-3">
                                    {g.items.map((it) => (
                                        <li key={it.name} className="flex items-center gap-3">
                                            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-900/[0.06] bg-white dark:border-white/[0.08] dark:bg-white/[0.9]">
                                                {it.logo ? (
                                                    <Image src={it.logo} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                                                ) : (
                                                    <Code2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
                                                )}
                                            </span>
                                            <span className="text-[0.9375rem] font-medium text-slate-700 dark:text-slate-200">{it.name}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <p className="mt-6 text-[0.8125rem] text-slate-500">All product names, logos and brands are property of their respective owners.</p>
                </div>
            </section>

            <FaqSplit id="sh-faq" title="Frequently Asked Questions" items={faqs} />

            <ClosingBand
                title="See how OmniPriv fits your software house"
                body={["Book a walkthrough with our team and we will show you your own client setup under OmniPriv."]}
                primary={{ href: "/demo", label: "Request a Demo" }}
                secondary={{ href: "/platform", label: "Explore Platform" }}
            />
        </div>
    );
}
