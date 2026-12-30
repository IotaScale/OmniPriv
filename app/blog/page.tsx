import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardCheck, ShieldCheck, Timer } from "lucide-react";

import Spotlight from "@/components/aipam/Spotlight";
import BlogExplorer from "@/components/blog/BlogExplorer";
import BlogNewsletter from "@/components/blog/BlogNewsletter";
import CheckChips from "@/components/pageui/CheckChips";
import { ClosingBand, FaqSplit, Heading, mutedBand, sectionLine } from "@/components/pageui/blocks";
import Prose from "@/components/sections/Prose";
import { getCover } from "@/lib/blog-covers";
import { posts } from "@/lib/blog-data";
import { cn } from "@/lib/utils";
import type { BlogCard, BlogCategory } from "@/components/blog/BlogIndex";
import type { FaqEntry } from "@/components/sections/FaqAccordion";
import type { IconCard } from "@/components/sections/IconCardGrid";
import type { RichText } from "@/lib/rich-text";

/*
 * /blog, the article index. Server component; the search, topic filter and
 * grid live in components/blog/BlogExplorer.tsx and the signup in
 * BlogNewsletter.tsx. Built from the shared page kit (components/pageui) so
 * it matches the redesigned pages.
 *
 * The category list and every figure on the page are derived from the posts
 * themselves rather than hardcoded, so nothing drifts when posts change.
 */

export const metadata: Metadata = {
    title: { absolute: "Blog | OmniPriv Privileged Access Management Solution" },
    description:
        "Best practices, security research, compliance guidance and product updates on privileged access management from the OmniPriv team.",
};

/* Display-only overrides. The stored value stays singular so filtering works. */
const CATEGORY_LABELS: Record<string, string> = {
    "Case Study": "Case Studies",
};

const allEntries = Object.entries(posts);

/* Newest first. */
const byNewest = [...allEntries].sort(
    (a, b) => new Date(b[1].date).getTime() - new Date(a[1].date).getTime(),
);

function toCard(slug: string, post: (typeof posts)[string]): BlogCard {
    return {
        category: post.category,
        title: post.title,
        excerpt: post.excerpt,
        date: post.date,
        readTime: post.readTime,
        author: post.author,
        authorTitle: post.authorTitle,
        href: `/blog/${slug}`,
        tags: post.tags,
        image: getCover(slug),
    };
}


/* Derived from the post data, so a new category in blog-data.ts appears here
   automatically instead of being silently unreachable. */
const counts = new Map<string, number>();
for (const [, post] of allEntries) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
}

const categories: BlogCategory[] = Array.from(counts.entries())
    .map(([value, count]) => ({
        value,
        label: CATEGORY_LABELS[value] ?? value,
        count,
    }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));

/*
 * Hero, from the December 2026 design concept: copy on the left, a collage
 * of the three newest articles (each tile links to its post, cover from
 * lib/blog-covers.ts) with two floating "product" cards on the right.
 */
const hero = {
    eyebrow: "OmniPriv Blog \u00b7 PAM & AI PAM",
    titleLead: "Know which people and AI agents hold the keys,",
    titleAccent: "and what they did with them.",
    lead: "Plain-English guides to PAM and AI PAM: how to vault credentials, give access only when it is needed, record every session and hand auditors the proof. Written for the engineers who run it, the auditors who check it and the people who sign the budget.",
    primary: { href: "#bl-articles", label: "Read the PAM guides" },
    secondary: { href: "/demo", label: "Request a Demo" },
};

const picksSection = {
    title: "Where to start",
    lead: [
        "Four pieces that answer the questions we get asked most often before an evaluation.",
    ] as RichText,
};

const picks: IconCard[] = [
    {
        icon: BookOpen,
        eyebrow: "Start here",
        title: "What Is Privileged Access Management",
        text: "The category from first principles: what privileged access actually is, and why it is treated differently from ordinary user access.",
        href: "/blog/what-is-privileged-access-management",
    },
    {
        icon: Timer,
        eyebrow: "Just-in-time",
        title: "Why JIT Is Replacing Standing Access",
        text: "Standing privilege is the thing most organisations regret. How time-bound access changes the risk profile of an estate.",
        href: "/blog/jit-access-guide",
    },
    {
        icon: ShieldCheck,
        eyebrow: "Zero trust",
        title: "How to Implement Zero-Trust PAM",
        text: "A step-by-step enterprise guide to verifying privileged access regardless of where the request comes from.",
        href: "/blog/zero-trust-pam-guide",
    },
    {
        icon: ClipboardCheck,
        eyebrow: "Compliance",
        title: "SOC 2 Type II and PAM",
        text: "What auditors look for in privileged access controls, and which evidence they expect to be produced rather than reconstructed.",
        href: "/blog/soc2-pam-audit",
    },
];

const closing = {
    title: "Read the deep dives, then test the claims",
    body: [
        "Nothing here needs to be taken on trust. The platform index lists what each module does, and the security page lists the frameworks its controls are mapped to.",
    ],
    kicker: "Explanations, not positioning.",
    primary: { href: "/demo", label: "Request a Demo" },
    secondary: { href: "/security", label: "Security Posture" },
};

const faqs: FaqEntry[] = [
    {
        question: "What does the blog cover?",
        answer:
            "Best practices, security research, compliance guidance, product updates and DevSecOps, across privileged access management generally rather than only our own product. Some articles are general explainers, what PAM is, how just-in-time access works, and others are implementation-level.",
    },
    {
        question: "Who writes the articles?",
        answer:
            "Articles are published under a team byline rather than individual attribution, because they are reviewed and updated by more than one person over their life. If you need to know who specifically authored or reviewed something, email us and we will tell you.",
    },
    {
        question: "How current are the guides?",
        answer:
            "Each card shows the publication date of the version you are reading. We update articles when the underlying guidance changes, including after platform releases, rather than leaving superseded advice live, but a dated guide is always worth checking against the current product documentation before you rely on a specific detail.",
    },
    {
        question: "Can I quote or republish an article?",
        answer:
            "Quoting with attribution and a link back is fine and needs no permission. For republishing an article in full, or translating one, email info@omnipriv.com and we will confirm.",
    },
    {
        question: "Where should I start if I am evaluating PAM?",
        answer:
            "The four pieces above, in order: what privileged access management is, why standing access is being replaced by just-in-time, how zero-trust changes the model, and what an auditor expects to see. After that the platform index is a better use of time than the blog.",
    },
];

/* Every post, newest first, for the explorer. */
const allPosts = byNewest.map(([slug, post]) => toCard(slug, post));

/* The three newest articles, shown as the hero collage. */
const latest = allPosts.slice(0, 3);

export default function BlogPage() {
    return (
        <div className="aip">
            <Spotlight />

            {/* ─── HERO: copy + photo collage ────────────────── */}
            <section id="bl-hero" className={cn("relative overflow-hidden", sectionLine)}>
                <div className="aip-hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[48rem] rounded-full bg-[radial-gradient(closest-side,rgba(0,184,219,0.18),transparent)]" aria-hidden="true" />
                <div className="pointer-events-none absolute -bottom-48 -left-40 h-[28rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(0,102,122,0.10),transparent)]" aria-hidden="true" />
                <div className="container-xl relative pt-14 pb-14 lg:pt-20 lg:pb-20">
                    <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
                        <div className="min-w-0">
                            <span className="inline-flex items-center gap-2.5 rounded-full border border-[#00B8DB]/30 bg-white dark:bg-[#15171a] px-3.5 py-1.5 text-[0.75rem] font-semibold text-[#00667A] dark:text-[#7FE3F2]" data-aos="fade-up">
                                <span className="h-2 w-2 rounded-full bg-[#00B8DB]" aria-hidden="true" />
                                {hero.eyebrow}
                            </span>
                            <h1 className="op-h1 aip-h1 mt-6 !text-[2.375rem] !leading-[1.08] sm:!text-[3rem] xl:!text-[3.5rem] [text-wrap:balance]" data-aos="fade-up" data-aos-delay="60">
                                {hero.titleLead} <span className="text-gradient">{hero.titleAccent}</span>
                            </h1>
                            <p className="mt-6 max-w-[36rem] text-[1.125rem] leading-[1.65] text-slate-600 dark:text-slate-300" data-aos="fade-up" data-aos-delay="120">
                                {hero.lead}
                            </p>
                            <div className="mt-9 flex flex-col sm:flex-row gap-3" data-aos="fade-up" data-aos-delay="180">
                                <Link href={hero.primary.href} className="hp-btn-primary group">
                                    {hero.primary.label}
                                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                                </Link>
                                <Link href={hero.secondary.href} className="hp-btn-secondary">
                                    {hero.secondary.label}
                                </Link>
                            </div>
                            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.875rem] text-slate-500 dark:text-slate-400" data-aos="fade-up" data-aos-delay="220">
                                <li className="inline-flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#00B8DB]" aria-hidden="true" />
                                    <span><b className="font-semibold text-[#0a1628] dark:text-white">{allEntries.length}</b> articles</span>
                                </li>
                                <li className="inline-flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#00B8DB]" aria-hidden="true" />
                                    SOC 2, ISO 27001, NIST, HIPAA, PCI DSS
                                </li>
                                <li className="inline-flex items-center gap-2">
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#00B8DB]" aria-hidden="true" />
                                    New guides every month
                                </li>
                            </ul>
                        </div>

                        {/* latest articles collage */}
                        <div className="relative min-w-0 px-2 pt-5 sm:px-4" data-aos="fade-up" data-aos-delay="120">
                            <ul className="grid grid-cols-[1.25fr_1fr] grid-rows-[12rem_12rem] gap-3 sm:grid-rows-[12.5rem_12.5rem] sm:gap-4" aria-label="Latest articles">
                                {latest.map((p, i) => (
                                    <li key={p.href} className={cn("min-w-0", i === 0 && "row-span-2")}>
                                        <Link href={p.href} className="group relative block h-full overflow-hidden rounded-3xl border border-slate-900/[0.06] dark:border-white/[0.08] bg-[#0b2a3f] shadow-[0_18px_40px_rgba(10,22,40,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8DB] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0b0c0e]">
                                            {p.image && (
                                                <Image src={p.image.src} alt="" fill priority sizes={i === 0 ? "(max-width: 1024px) 55vw, 30vw" : "(max-width: 1024px) 45vw, 22vw"} className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
                                            )}
                                            <span className={cn("absolute inset-0 from-[#0a1628]/90 via-[#0a1628]/45 to-transparent", i === 0 ? "bg-gradient-to-b" : "bg-gradient-to-t")} aria-hidden="true" />
                                            <span className={cn("absolute inset-x-3.5 flex flex-col gap-1.5 sm:inset-x-4", i === 0 ? "top-3.5 sm:top-4" : "bottom-3.5 sm:bottom-4")}>
                                                <span className="text-[0.625rem] font-semibold text-[#7FE3F2] sm:text-[0.6875rem]">
                                                    {i === 0 && <>New &middot; </>}{CATEGORY_LABELS[p.category] ?? p.category}
                                                </span>
                                                <span className={cn("font-bold leading-snug text-white transition-colors group-hover:text-[#7FE3F2]", i === 0 ? "line-clamp-4 text-[0.875rem] sm:text-[1.0625rem]" : "line-clamp-3 text-[0.75rem] sm:text-[0.875rem]")}>
                                                    {p.title}
                                                </span>
                                                <span className="inline-flex items-center gap-1 text-[0.625rem] font-semibold text-white/75 sm:text-[0.6875rem]">
                                                    {p.readTime}
                                                    <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                                                </span>
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            {/* live session pill */}
                            <div className="pointer-events-none absolute right-0 top-0 inline-flex items-center gap-2.5 rounded-full border border-slate-900/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#15171a] px-3.5 py-2 text-[0.8125rem] font-semibold text-[#0a1628] dark:text-white shadow-[0_14px_32px_rgba(10,22,40,0.22)]" aria-hidden="true">
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#E5484D] opacity-60 motion-safe:animate-ping" />
                                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#E5484D]" />
                                </span>
                                Live session &middot; recording
                            </div>

                            {/* access request card */}
                            <div className="pointer-events-none absolute bottom-6 left-0 w-[12rem] rounded-2xl border border-slate-900/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#15171a] p-3 sm:p-4 shadow-[0_14px_32px_rgba(10,22,40,0.22)] sm:-left-4 sm:w-[15.5rem]" aria-hidden="true">
                                <div className="text-[0.6875rem] font-semibold text-[#00667A] dark:text-[#7FE3F2]">Access request</div>
                                <div className="mt-1 whitespace-nowrap text-[0.8125rem] font-bold text-[#0a1628] dark:text-white sm:text-[0.9375rem]">Contractor &rarr; prod-db-02</div>
                                <p className="mt-0.5 text-[0.8125rem] leading-snug text-slate-500 dark:text-slate-400">Approved by security lead &middot; expires in 30 min</p>
                                <div className="mt-2.5 flex gap-1.5">
                                    <span className="rounded-full bg-[#00B8DB]/[0.14] px-2.5 py-0.5 text-[0.75rem] font-semibold text-[#00667A] dark:text-[#7FE3F2]">Approved</span>
                                    <span className="rounded-full bg-[#00B8DB]/[0.14] px-2.5 py-0.5 text-[0.75rem] font-semibold text-[#00667A] dark:text-[#7FE3F2]">Recorded</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── ARTICLES ─────────────────────────────────────── */}
            <section id="bl-articles" className={cn(mutedBand, sectionLine, "scroll-mt-24")}>
                <div className="container-xl op-sec">
                    <Heading title="Every article" className="mb-8">
                        <p>Search the library, or narrow it to one topic.</p>
                    </Heading>
                    <BlogExplorer posts={allPosts} categories={categories} />
                </div>
            </section>

            {/* ─── WHERE TO START: a reading path ───────────────── */}
            <section id="bl-start" className={sectionLine}>
                <div className="container-xl op-sec">
                    <Heading title={picksSection.title}>
                        <Prose segments={picksSection.lead} className="text-[1.0625rem]" />
                    </Heading>
                    <ol className="op-body relative grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                        <span className="hidden xl:block absolute left-[12%] right-[12%] top-[2.1rem] h-px bg-gradient-to-r from-[#00B8DB]/10 via-[#00B8DB]/60 to-[#00B8DB]/10" aria-hidden="true" />
                        {picks.map((p, i) => (
                            <li key={p.title} className="relative min-w-0" data-aos="fade-up" data-aos-delay={String(i * 80)}>
                                <Link href={p.href ?? "/blog"} className="aip-card group flex h-full flex-col rounded-3xl border p-6">
                                    <span className="relative z-10 inline-flex w-11 h-11 items-center justify-center rounded-2xl bg-[#00B8DB] text-[#03121c] shadow-[0_0_0_6px_rgba(0,184,219,0.12)]">
                                        <p.icon className="w-5 h-5" aria-hidden="true" />
                                    </span>
                                    <span className="mt-5 text-[0.75rem] font-semibold op-link">{p.eyebrow}</span>
                                    <h3 className="op-card-title mt-1.5">{p.title}</h3>
                                    <p className="op-card-text mt-2">{p.text}</p>
                                    <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold op-link">
                                        {i === 0 ? "Start reading" : "Read next"}
                                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ol>
                    <div className="mt-8" data-aos="fade-up">
                        <Link href="/platform" className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold op-link group">
                            Browse the platform capabilities instead
                            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ─── NEWSLETTER ─────────────────────────────────────── */}
            <section id="bl-newsletter" className={cn(mutedBand, sectionLine)}>
                <div className="container-xl op-sec">
                    <div className="relative overflow-hidden rounded-[2rem] border border-slate-900/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#15171a] p-8 lg:p-12" data-aos="fade-up">
                        <div className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(0,184,219,0.18),transparent_65%)]" aria-hidden="true" />
                        <div className="relative grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-8 lg:gap-14 items-center">
                            <div className="min-w-0">
                                <h2 className="op-h2">Get PAM insights in your inbox</h2>
                                <p className="mt-4 text-[1.0156rem] leading-[1.7] text-slate-600 dark:text-slate-400">
                                    New articles, plus product updates when a release changes something documented here. No spam, and you can unsubscribe at any time.
                                </p>
                            </div>
                            <div className="min-w-0">
                                <BlogNewsletter />
                                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.8125rem] text-slate-500">
                                    <li>New articles</li>
                                    <li>Release notes that change guidance</li>
                                    <li>Unsubscribe any time</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <ClosingBand
                title={closing.title}
                accent={<CheckChips steps={["Read the deep dives"]} outcome="Test the claims" />}
                lead={closing.kicker}
                body={closing.body}
                primary={closing.primary}
                secondary={closing.secondary}
            />

            <FaqSplit id="bl-faq" title="Frequently Asked Questions" items={faqs} />
        </div>
    );
}
