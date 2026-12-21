"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
    Ban,
    Bot,
    Check,
    Clock,
    Cloud,
    Code2,
    Database,
    FileCheck2,
    GitBranch,
    GitPullRequest,
    KeyRound,
    Lock,
    Server,
    ShieldCheck,
    UserCheck,
    Users,
    Video,
    Briefcase,
} from "lucide-react";

/*
 * Illustrations for /solutions/pam-for-software-houses.
 * Workspaces, agents, repos and counts are illustrative sample data.
 */

const ease = [0.23, 1, 0.32, 1] as const;

function useLoop(steps: number, ms: number, amount = 0.4) {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const seen = useInView(ref, { amount });
    const [i, setI] = useState(0);
    useEffect(() => {
        if (reduce || !seen) return;
        const t = window.setInterval(() => setI((v) => (v + 1) % steps), ms);
        return () => window.clearInterval(t);
    }, [seen, reduce, steps, ms]);
    return { ref, i: reduce ? steps - 1 : i, reduce: !!reduce };
}

/* ─── Hero: today's client access, with one push to main waiting for a lead ─── */
export function SoftwareHero() {
    const { ref, i, reduce } = useLoop(4, 1800, 0.3);
    const decided = i >= 2;
    return (
        <div
            ref={ref}
            className="aip-console relative overflow-hidden"
            role="img"
            aria-label="Illustration: OmniPriv's client access view across 12 client workspaces shows 48 live sessions, 6 AI agents and 3 pending approvals. An AI agent's push to main on a client payments repo waits for the lead developer, opening a pull request is allowed, and reading production secrets is blocked."
        >
            <div className="flex items-center gap-2 px-4 h-11 border-b border-white/[0.08]">
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span className="ml-3 text-[0.75rem] font-mono text-slate-400 truncate">app.omnipriv.com/access/requests</span>
                <span className="ml-auto shrink-0 text-[0.6875rem] font-mono text-slate-500">illustrative</span>
            </div>
            <div className="p-4 sm:p-5" aria-hidden="true">
                <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                        <p className="text-[0.875rem] font-semibold text-white">Client access today</p>
                        <p className="text-[0.6875rem] text-slate-500">Across 12 client workspaces</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-400/10 px-2 py-1 text-[0.625rem] font-semibold text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
                        Live
                    </span>
                </div>
                <dl className="mt-4 grid grid-cols-3 gap-2">
                    {[
                        { v: "48", k: "Sessions" },
                        { v: "6", k: "AI agents" },
                        { v: decided ? "2" : "3", k: "Pending" },
                    ].map((s) => (
                        <div key={s.k} className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
                            <dd className="font-display text-[1.375rem] font-bold leading-none tabular-nums text-white">{s.v}</dd>
                            <dt className="mt-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-slate-500">{s.k}</dt>
                        </div>
                    ))}
                </dl>

                <div className="mt-4 rounded-xl border border-white/[0.08] bg-white/[0.02] px-3.5 py-2.5 flex items-center gap-2.5">
                    <GitPullRequest className="w-4 h-4 shrink-0 text-[#7FE3F2]" />
                    <span className="truncate text-[0.75rem] text-slate-200">Open a pull request</span>
                    <span className="ml-auto shrink-0 rounded-md bg-[#00B8DB]/15 px-2 py-0.5 text-[0.625rem] font-semibold text-[#7FE3F2]">Allowed</span>
                </div>

                <div className={`mt-2 rounded-xl border px-3.5 py-3 transition-colors duration-300 ${decided ? "border-emerald-400/35 bg-emerald-400/[0.06]" : "border-amber-400/40 bg-amber-400/[0.07]"}`}>
                    <div className="flex items-center gap-2.5">
                        <GitBranch className={`w-4 h-4 shrink-0 ${decided ? "text-emerald-300" : "text-amber-200"}`} />
                        <span className={`text-[0.75rem] font-semibold ${decided ? "text-emerald-300" : "text-amber-200"}`}>{decided ? "Approved by the lead developer" : "Approval required"}</span>
                        <span className="ml-auto shrink-0 font-mono text-[0.625rem] text-slate-400">Rule: main is protected</span>
                    </div>
                    <p className="mt-2 text-[0.75rem] text-slate-300">
                        <span className="font-mono text-white">ai-agent-03</span> wants to push to <span className="font-mono text-white">main</span> on{" "}
                        <span className="font-mono text-white">acme/payments-api</span>.
                    </p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[0.6875rem] text-slate-500">
                        <Video className="w-3 h-3" /> Session recorded and linked to the request
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                        <motion.span
                            initial={false}
                            animate={{ scale: i === 1 && !reduce ? 0.96 : 1 }}
                            transition={{ duration: 0.18, ease }}
                            className={`inline-flex h-7 items-center rounded-md px-3 text-[0.6875rem] font-semibold ${decided ? "bg-emerald-400/20 text-emerald-200" : "bg-[#00B8DB] text-[#03121C]"}`}
                        >
                            {decided ? <><Check className="mr-1 w-3 h-3" strokeWidth={3} /> Approved</> : "Approve"}
                        </motion.span>
                        {!decided && <span className="inline-flex h-7 items-center rounded-md border border-white/[0.12] px-3 text-[0.6875rem] font-semibold text-slate-300">Deny</span>}
                        <span className="ml-auto truncate text-[0.625rem] text-slate-500">{decided ? "Push recorded and linked" : "Waiting for the lead developer"}</span>
                    </div>
                </div>

                <div className="mt-2 rounded-xl border border-rose-400/35 bg-rose-500/[0.07] px-3.5 py-2.5 flex items-center gap-2.5">
                    <KeyRound className="w-4 h-4 shrink-0 text-rose-300" />
                    <span className="truncate text-[0.75rem] text-slate-200">Read production secrets</span>
                    <span className="ml-auto shrink-0 inline-flex items-center gap-1 rounded-md bg-rose-500/15 px-2 py-0.5 text-[0.625rem] font-semibold text-rose-300">
                        <Ban className="w-3 h-3" /> Blocked
                    </span>
                </div>
            </div>
            <div className="flex items-center justify-between gap-3 px-4 h-10 border-t border-white/[0.08] text-[0.6875rem] text-slate-500">
                <span className="truncate">Illustrative sample data</span>
                <span className="font-mono shrink-0">acme · 12 workspaces</span>
            </div>
        </div>
    );
}

/* ─── How it works: who asks → one gate → client systems ─── */
const WHO = [
    { t: "Developers", d: "In-house engineers and team leads", i: Users },
    { t: "Contractors", d: "Freelancers and outsourced teams", i: Briefcase },
    { t: "AI coding agents", d: "Copilots, agents and automated scripts", i: Bot },
];
const GATE = [
    { n: "1", t: "Check", d: "Who, what, which client", i: UserCheck },
    { n: "2", t: "Approve", d: "Risky actions need a yes", i: ShieldCheck },
    { n: "3", t: "Record", d: "Every session, on the record", i: Video },
];
const TARGETS = [
    { t: "Client repos", d: "GitHub and GitLab", i: Code2 },
    { t: "Servers", d: "Linux and Windows", i: Server },
    { t: "Databases", d: "PostgreSQL, MySQL, Redis", i: Database },
    { t: "Cloud consoles", d: "AWS, Azure, Google Cloud", i: Cloud },
];
export function AccessFlow() {
    const { ref, i, reduce } = useLoop(GATE.length, 1500, 0.35);
    return (
        <div
            ref={ref}
            className="relative grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-6"
            role="img"
            aria-label="Diagram: developers, contractors and AI coding agents all reach client repos, servers, databases and cloud consoles only through the OmniPriv control plane, which checks who is asking, requires approval for risky actions and records every session"
        >
            <ul className="space-y-2.5" aria-hidden="true">
                {WHO.map((w) => (
                    <li key={w.t} className="aip-card flex items-center gap-3 rounded-2xl border p-3.5">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00B8DB]/10 text-[#00667A] dark:text-[#7FE3F2]">
                            <w.i className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                            <span className="block text-[0.9375rem] font-semibold text-[#0A1628] dark:text-white">{w.t}</span>
                            <span className="block truncate text-[0.8125rem] text-slate-500 dark:text-slate-400">{w.d}</span>
                        </span>
                    </li>
                ))}
            </ul>

            <div className="relative" aria-hidden="true">
                <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_50%,rgba(0,184,219,0.16),transparent_70%)]" />
                <div className="aip-console relative overflow-hidden">
                    <div className="flex items-center gap-2 px-4 h-11 border-b border-white/[0.08]">
                        <Lock className="w-4 h-4 text-[#7FE3F2]" />
                        <span className="text-[0.75rem] font-mono text-slate-400 truncate">Control plane</span>
                        <span className="ml-auto text-[0.6875rem] font-mono text-slate-500">one gate for every request</span>
                    </div>
                    <ol className="space-y-2 p-4">
                        {GATE.map((g, k) => {
                            const on = reduce || k === i;
                            return (
                                <li
                                    key={g.t}
                                    className={`flex items-center gap-3 rounded-xl border px-3 py-3 transition-colors duration-300 ${on ? "border-[#00B8DB]/45 bg-[#00B8DB]/[0.08]" : "border-white/[0.07] bg-white/[0.02]"}`}
                                >
                                    <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-[0.75rem] font-bold transition-colors duration-300 ${on ? "bg-[#00B8DB] text-[#03121C]" : "bg-white/[0.06] text-slate-400"}`}>
                                        {g.n}
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block text-[0.875rem] font-semibold text-white">{g.t}</span>
                                        <span className="block truncate text-[0.75rem] text-slate-400">{g.d}</span>
                                    </span>
                                    <g.i className={`ml-auto h-4 w-4 shrink-0 ${on ? "text-[#7FE3F2]" : "text-slate-600"}`} />
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>

            <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-1" aria-hidden="true">
                {TARGETS.map((t) => (
                    <li key={t.t} className="aip-card flex min-w-0 items-center gap-3 rounded-2xl border p-3.5">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900/[0.05] text-slate-700 dark:bg-white/[0.06] dark:text-slate-200">
                            <t.i className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                            <span className="block text-[0.9375rem] font-semibold text-[#0A1628] dark:text-white">{t.t}</span>
                            <span className="block truncate text-[0.8125rem] text-slate-500 dark:text-slate-400">{t.d}</span>
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

/* ─── Every decision, on the record ─── */
const DECISIONS = [
    { a: "Open a pull request", d: "Normal work, no friction", s: "Allowed", tone: "ok", i: GitPullRequest },
    { a: "Push to main", d: "Protected branch, a lead developer decides", s: "Needs approval", tone: "hold", i: GitBranch },
    { a: "Read production secrets", d: "Not available to this person or agent", s: "Blocked", tone: "no", i: KeyRound },
    { a: "Every action, by anyone", d: "Session recorded and searchable", s: "Recorded", tone: "rec", i: Video },
] as const;
export function DecisionLog() {
    const tone = {
        ok: "bg-[#00B8DB]/15 text-[#7FE3F2]",
        hold: "bg-amber-400/15 text-amber-200",
        no: "bg-rose-500/15 text-rose-300",
        rec: "bg-white/[0.08] text-slate-200",
    } as const;
    return (
        <div className="aip-console overflow-hidden">
            <div className="flex items-center gap-2 px-4 h-11 border-b border-white/[0.08]">
                <FileCheck2 className="w-4 h-4 text-[#7FE3F2]" aria-hidden="true" />
                <span className="text-[0.75rem] font-mono text-slate-400 truncate">Every decision, on the record</span>
                <span className="ml-auto shrink-0 text-[0.6875rem] font-mono text-slate-500">illustrative</span>
            </div>
            <ul className="divide-y divide-white/[0.06]">
                {DECISIONS.map((d) => (
                    <li key={d.a} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3.5">
                        <d.i className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        <span className="min-w-0">
                            <span className="block truncate text-[0.875rem] font-semibold text-white">{d.a}</span>
                            <span className="block truncate text-[0.75rem] text-slate-400">{d.d}</span>
                        </span>
                        <span className={`shrink-0 rounded-md px-2 py-1 text-[0.6875rem] font-semibold ${tone[d.tone]}`}>{d.s}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

/* ─── Access should end when the job ends: two timelines ─── */
export function ContractWindow() {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const seen = useInView(ref, { amount: 0.4, once: true });
    const show = reduce || seen;
    return (
        <div
            ref={ref}
            className="aip-console overflow-hidden"
            role="img"
            aria-label="Illustration: with shared logins, a contractor's access stays open long after the contract ends; with OmniPriv, access covers one project for a set time and closes automatically when the contract ends"
        >
            <div className="flex items-center gap-2 px-4 h-11 border-b border-white/[0.08]">
                <Clock className="w-4 h-4 text-[#7FE3F2]" aria-hidden="true" />
                <span className="text-[0.75rem] font-mono text-slate-400 truncate">contractor access · one client project</span>
                <span className="ml-auto shrink-0 text-[0.6875rem] font-mono text-slate-500">illustrative</span>
            </div>
            <div className="space-y-6 p-5 sm:p-6" aria-hidden="true">
                <div className="relative grid grid-cols-[1fr_1fr_1fr] text-[0.6875rem] font-semibold text-slate-500">
                    <span>Contract starts</span>
                    <span className="text-center">Contract ends</span>
                    <span className="text-right">Months later</span>
                </div>

                <div>
                    <div className="mb-2 flex items-center justify-between text-[0.8125rem]">
                        <span className="font-semibold text-white">Shared logins</span>
                        <span className="text-rose-300">Access stays open after the contract ends</span>
                    </div>
                    <div className="relative h-3 rounded-full bg-white/[0.05]">
                        <motion.span
                            className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-gradient-to-r from-rose-400/70 to-rose-500/40"
                            initial={false}
                            animate={{ scaleX: show ? 1 : 0 }}
                            transition={{ duration: reduce ? 0 : 1.4, ease }}
                        />
                        <span className="absolute -top-1 left-1/2 h-5 w-px bg-white/30" />
                    </div>
                </div>

                <div>
                    <div className="mb-2 flex items-center justify-between text-[0.8125rem]">
                        <span className="font-semibold text-white">With OmniPriv</span>
                        <span className="text-[#7FE3F2]">One project, set time</span>
                    </div>
                    <div className="relative h-3 rounded-full bg-white/[0.05]">
                        <motion.span
                            className="absolute inset-y-0 left-0 w-1/2 origin-left rounded-full bg-[#00B8DB]"
                            initial={false}
                            animate={{ scaleX: show ? 1 : 0 }}
                            transition={{ duration: reduce ? 0 : 0.9, ease, delay: reduce ? 0 : 0.3 }}
                        />
                        <span className="absolute -top-1 left-1/2 h-5 w-px bg-white/30" />
                    </div>
                    <motion.p
                        className="mt-3 flex items-center justify-center gap-1.5 text-[0.75rem] font-semibold text-emerald-300"
                        initial={false}
                        animate={{ opacity: show ? 1 : 0 }}
                        transition={{ duration: 0.3, delay: reduce ? 0 : 1.2 }}
                    >
                        <Lock className="h-3.5 w-3.5" /> Closed automatically
                    </motion.p>
                </div>
            </div>
            <div className="flex items-center justify-between gap-3 px-4 h-10 border-t border-white/[0.08] text-[0.6875rem] text-slate-500">
                <span className="truncate">Nothing to remember to switch off</span>
                <span className="font-mono shrink-0">illustrative</span>
            </div>
        </div>
    );
}
