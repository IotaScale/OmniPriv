"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
    Activity,
    Ban,
    Bot,
    Check,
    CircleDot,
    Cloud,
    Database,
    Eye,
    FileSearch,
    KeyRound,
    Lock,
    Network,
    Receipt,
    RefreshCw,
    ShieldCheck,
    Timer,
    User,
    UserCheck,
    Users,
    Video,
    X,
} from "lucide-react";

/*
 * Illustrations for /case-studies/ict-provider-ai-pam.
 * The provider, agents, hosts, people and figures are illustrative.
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
    return { ref, i: reduce ? steps - 1 : i, reduce: !!reduce, seen };
}

function WindowBar({ title, right }: { title: string; right?: React.ReactNode }) {
    return (
        <div className="flex items-center gap-2 px-4 h-11 border-b border-white/[0.08]">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="ml-3 text-[0.75rem] font-mono text-slate-400 truncate">{title}</span>
            <span className="ml-auto shrink-0 text-[0.6875rem] font-mono text-slate-500">{right ?? "illustrative"}</span>
        </div>
    );
}

/* ─── Hero: one AI coding agent session, governed end to end ─── */
type Tone = "ok" | "hold" | "info" | "end";
const LOG: { t: string; d: string; tone: Tone; i: React.ComponentType<{ className?: string }> }[] = [
    { t: "Signed in as agent · prov-fixer", d: "own identity, not the engineer's login", tone: "info", i: Bot },
    { t: "read provisioning/config.yaml", d: "on the allowlist · in data scope", tone: "ok", i: Check },
    { t: "read logs/provisioning.log", d: "read-only step · runs on its own", tone: "ok", i: Check },
    { t: "restart prov-svc on core-prod", d: "high risk · held for a human approver", tone: "hold", i: UserCheck },
    { t: "Approved by a teammate", d: "15 min elevation · brokered session", tone: "ok", i: ShieldCheck },
    { t: "Credential injected", d: "the agent never sees the secret", tone: "info", i: KeyRound },
    { t: "Session recorded · risk 0.12", d: "39 behavioural features scored", tone: "info", i: Video },
    { t: "Access revoked at expiry", d: "credential rotated · zero standing access", tone: "end", i: Lock },
];
export function CaseHero() {
    const { ref, i, reduce } = useLoop(LOG.length + 2, 1150, 0.3);
    const n = reduce ? LOG.length : Math.min(i + 1, LOG.length);
    const held = n === 4;
    const elevated = n >= 5 && n < LOG.length;
    const toneCls = (tone: Tone) =>
        tone === "ok"
            ? "border-[#00B8DB]/30 bg-[#00B8DB]/[0.06] text-[#7FE3F2]"
            : tone === "hold"
              ? "border-amber-400/40 bg-amber-400/[0.08] text-amber-200"
              : tone === "end"
                ? "border-emerald-400/35 bg-emerald-400/[0.07] text-emerald-300"
                : "border-white/[0.08] bg-white/[0.03] text-slate-300";
    return (
        <div
            ref={ref}
            className="aip-console relative overflow-hidden"
            role="img"
            aria-label="Illustration: an AI coding agent fixing a provisioning script signs in with its own identity, runs read-only steps on its own, waits for a teammate to approve a production restart, gets 15 minutes of brokered access without seeing the credential, is recorded and scored, and loses access at expiry"
        >
            <WindowBar title="session · agent prov-fixer · core-prod" />
            <div className="flex min-w-0 items-center gap-3 px-4 pt-4" aria-hidden="true">
                <span className="relative inline-flex w-10 h-10 shrink-0 items-center justify-center rounded-xl bg-[#00B8DB]/15 text-[#7FE3F2]">
                    <Bot className="w-5 h-5" />
                    {!reduce && <span className="absolute inset-0 rounded-xl ring-2 ring-[#00B8DB]/40 aip-ping" />}
                </span>
                <span className="min-w-0">
                    <span className="block truncate font-mono text-[0.8125rem] font-semibold text-white">fix failing provisioning script</span>
                    <span className="block truncate text-[0.6875rem] text-slate-500">requested by a network engineer</span>
                </span>
                <span
                    className={`ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[0.625rem] font-semibold transition-colors duration-300 ${
                        held ? "bg-amber-400/15 text-amber-200" : elevated ? "bg-[#00B8DB]/15 text-[#7FE3F2]" : "bg-white/[0.05] text-slate-400"
                    }`}
                >
                    {held ? <UserCheck className="w-3 h-3" /> : elevated ? <Timer className="w-3 h-3" /> : <CircleDot className="w-3 h-3" />}
                    {held ? "awaiting approval" : elevated ? "elevated · 15 min" : n >= LOG.length ? "revoked" : "read-only"}
                </span>
            </div>
            <ul className="space-y-1.5 p-4" aria-hidden="true">
                {LOG.map((l, k) => {
                    const on = k < n;
                    return (
                        <motion.li
                            key={l.t}
                            initial={false}
                            animate={{ opacity: on ? 1 : 0.28 }}
                            transition={{ duration: 0.3, ease }}
                            className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2.5 rounded-lg border px-3 py-2 ${on ? toneCls(l.tone) : "border-white/[0.04] text-slate-600"}`}
                        >
                            <l.i className="w-3.5 h-3.5 shrink-0" />
                            <span className="min-w-0">
                                <span className="block truncate font-mono text-[0.6875rem] font-semibold">{l.t}</span>
                                <span className="block truncate text-[0.625rem] text-slate-400">{l.d}</span>
                            </span>
                        </motion.li>
                    );
                })}
            </ul>
            <div className="flex items-center justify-between gap-3 px-4 h-10 border-t border-white/[0.08] text-[0.6875rem] text-slate-500">
                <span className="truncate">See · limit · control, in one session</span>
                <span className="font-mono shrink-0">illustrative</span>
            </div>
        </div>
    );
}

/* ─── The challenge: one borrowed key reaches everything; a scoped agent reaches one thing ─── */
const TARGETS = [
    { t: "Core routers", i: Network },
    { t: "Billing systems", i: Receipt },
    { t: "Customer tenant A", i: Users },
    { t: "Customer tenant B", i: Users },
    { t: "Cloud console", i: Cloud },
    { t: "Billing test data", i: Database },
];
export function BorrowedKey() {
    const { ref, i, reduce } = useLoop(2, 3400, 0.4);
    const after = reduce ? true : i === 1;
    return (
        <div
            ref={ref}
            className="aip-console relative overflow-hidden"
            role="img"
            aria-label="Illustration: before, one shared admin key used by an AI coding agent reaches core routers, billing systems, two customer tenants, the cloud console and test data, with no identity and no approval; after, the agent has its own identity and a policy gate, and reaches only the billing test data it needs for the task"
        >
            <WindowBar
                title="what one agent can reach"
                right={
                    <span className={`rounded-md px-2 py-0.5 font-sans text-[0.625rem] font-semibold transition-colors duration-300 ${after ? "bg-[#00B8DB]/15 text-[#7FE3F2]" : "bg-rose-500/15 text-rose-300"}`}>
                        {after ? "With OmniPriv" : "Before"}
                    </span>
                }
            />
            <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] items-center gap-3 p-4 sm:gap-5 sm:p-5" aria-hidden="true">
                <div className="min-w-0 space-y-2">
                    <div className="flex min-w-0 items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 py-2.5">
                        <Bot className="w-4 h-4 shrink-0 text-[#7FE3F2]" />
                        <span className="truncate text-[0.75rem] font-semibold text-white">AI coding agent</span>
                    </div>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={after ? "a" : "b"}
                            initial={reduce ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduce ? undefined : { opacity: 0, y: -6 }}
                            transition={{ duration: 0.25, ease }}
                            className={`rounded-xl border px-3 py-2.5 ${after ? "border-[#00B8DB]/35 bg-[#00B8DB]/[0.07]" : "border-rose-400/40 bg-rose-500/[0.08]"}`}
                        >
                            <span className={`flex items-center gap-2 text-[0.6875rem] font-semibold ${after ? "text-[#7FE3F2]" : "text-rose-300"}`}>
                                {after ? <ShieldCheck className="w-3.5 h-3.5 shrink-0" /> : <KeyRound className="w-3.5 h-3.5 shrink-0" />}
                                <span className="truncate">{after ? "Own identity + policy" : "Shared ADMIN_API_KEY"}</span>
                            </span>
                            <span className="mt-1 block truncate font-mono text-[0.625rem] text-slate-400">
                                {after ? "JIT · 15 min · approved" : "in config.yaml · never expires"}
                            </span>
                        </motion.div>
                    </AnimatePresence>
                    <div className="flex min-w-0 items-center gap-2 rounded-xl border border-white/[0.06] px-3 py-2 text-[0.625rem] text-slate-400">
                        <User className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{after ? "Logs: agent prov-fixer" : "Logs: j.khan (a developer)"}</span>
                    </div>
                </div>

                <ul className="min-w-0 space-y-1.5">
                    {TARGETS.map((t, k) => {
                        const inScope = k === TARGETS.length - 1;
                        const live = !after || inScope;
                        return (
                            <li
                                key={t.t}
                                className={`flex min-w-0 items-center gap-2 rounded-lg border px-2.5 py-1.5 transition-colors duration-300 ${
                                    live ? (after ? "border-[#00B8DB]/40 bg-[#00B8DB]/[0.08] text-white" : "border-rose-400/35 bg-rose-500/[0.07] text-slate-200") : "border-white/[0.05] text-slate-600"
                                }`}
                            >
                                <t.i className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate text-[0.6875rem] font-medium">{t.t}</span>
                                <span className="ml-auto shrink-0">
                                    {after ? inScope ? <Check className="w-3 h-3 text-[#7FE3F2]" strokeWidth={3} /> : <Ban className="w-3 h-3" /> : <X className="w-3 h-3 text-rose-300" strokeWidth={3} />}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            </div>
            <div className="flex items-center justify-between gap-3 px-4 h-10 border-t border-white/[0.08] text-[0.6875rem] text-slate-500">
                <span className="truncate">{after ? "Reach matches the task, nothing more" : "One leaked key opens every environment"}</span>
                <span className="font-mono shrink-0">illustrative</span>
            </div>
        </div>
    );
}

/* ─── How it works: the seven steps of one session ─── */
const ACTOR = {
    Engineer: "bg-white/[0.08] text-slate-200",
    Agent: "bg-[#00B8DB]/15 text-[#7FE3F2]",
    Policy: "bg-violet-400/15 text-violet-200",
    Approver: "bg-amber-400/15 text-amber-200",
    OmniPriv: "bg-emerald-400/15 text-emerald-300",
} as const;
export type SessionStep = { actor: keyof typeof ACTOR; text: string };
const STEP_ICONS = [User, Bot, FileSearch, UserCheck, KeyRound, Video, Activity];

export function SessionTimeline({ steps }: { steps: SessionStep[] }) {
    const { ref, i, reduce, seen } = useLoop(steps.length + 1, 2200, 0.35);
    const [picked, setPicked] = useState<number | null>(null);
    const active = picked ?? (reduce ? steps.length - 1 : Math.min(i, steps.length - 1));
    return (
        <div ref={ref} className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
            <ol className="relative space-y-2.5">
                <span className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-white/[0.1]" aria-hidden="true" />
                {steps.map((s, k) => {
                    const Icon = STEP_ICONS[k] ?? CircleDot;
                    const on = k === active;
                    const done = k < active;
                    return (
                        <li key={s.text}>
                            <button
                                type="button"
                                onClick={() => setPicked(k)}
                                aria-current={on ? "step" : undefined}
                                className={`relative grid w-full grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-2xl border px-3 py-3 text-left transition-[border-color,background-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8DB] ${
                                    on ? "border-[#00B8DB]/40 bg-[#00B8DB]/[0.07]" : "border-transparent hover:border-white/[0.08]"
                                }`}
                            >
                                <span
                                    className={`relative z-[1] inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-200 ${
                                        on ? "border-[#00B8DB] bg-[#00B8DB] text-[#03121C]" : done ? "border-[#00B8DB]/40 bg-[#111214] text-[#7FE3F2]" : "border-white/[0.1] bg-[#111214] text-slate-500"
                                    }`}
                                >
                                    <Icon className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                                </span>
                                <span className="min-w-0 pt-0.5">
                                    <span className="flex items-center gap-2">
                                        <span className="font-mono text-[0.6875rem] font-semibold tabular-nums text-slate-500">Step {k + 1}</span>
                                        <span className={`rounded-md px-1.5 py-0.5 text-[0.625rem] font-semibold ${ACTOR[s.actor]}`}>{s.actor}</span>
                                    </span>
                                    <span className={`mt-1 block text-[0.9688rem] leading-[1.55] ${on || done ? "text-white" : "text-slate-400"}`}>{s.text}</span>
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ol>

            {/* What the security team sees at the current step */}
            <div className="lg:sticky lg:top-28">
                <div className="aip-console overflow-hidden" aria-live={seen && picked !== null ? "polite" : undefined}>
                    <WindowBar title="security view · live" />
                    <div className="p-5">
                        <dl className="grid grid-cols-2 gap-2.5 text-[0.75rem]">
                            {[
                                { k: "Identity", v: active >= 1 ? "agent · prov-fixer" : "pending", on: active >= 1, i: Bot },
                                { k: "Policy", v: active >= 2 ? "in scope" : "not checked", on: active >= 2, i: FileSearch },
                                { k: "Approval", v: active >= 4 ? "approved" : active === 3 ? "held" : "not needed yet", on: active >= 3, i: UserCheck },
                                { k: "Access", v: active >= 5 ? "revoked" : active === 4 ? "15 min · brokered" : "read-only", on: active >= 4, i: Timer },
                                { k: "Recording", v: active >= 5 ? "saved · searchable" : active >= 1 ? "recording" : "idle", on: active >= 1, i: Video },
                                { k: "Behaviour", v: active >= 6 ? "scored · normal" : active >= 1 ? "every 10 s" : "idle", on: active >= 1, i: Eye },
                            ].map((f) => (
                                <div key={f.k} className={`rounded-xl border px-3 py-2.5 transition-colors duration-300 ${f.on ? "border-[#00B8DB]/30 bg-[#00B8DB]/[0.05]" : "border-white/[0.06]"}`}>
                                    <dt className="flex items-center gap-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-slate-500">
                                        <f.i className="h-3 w-3" aria-hidden="true" />
                                        {f.k}
                                    </dt>
                                    <dd className={`mt-1 truncate font-mono text-[0.75rem] ${f.on ? "text-white" : "text-slate-500"}`}>{f.v}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 text-[0.75rem] text-slate-300">
                            <RefreshCw className="h-3.5 w-3.5 shrink-0 text-[#7FE3F2]" aria-hidden="true" />
                            <span className="truncate">{active >= 5 ? "Credential rotated after the session" : "Credential stays in the vault"}</span>
                        </div>
                    </div>
                </div>
                <p className="mt-3 text-[0.8125rem] text-slate-400">Pick any step to see what the security team sees. Illustrative.</p>
            </div>
        </div>
    );
}

/* ─── Results: before and after, each row with a pair of bars ─── */
export type ResultRow = { measure: string; before: string; after: string; b: number; a: number; change: string };
export function ResultsBars({ rows }: { rows: ResultRow[] }) {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const seen = useInView(ref, { amount: 0.25, once: true });
    const show = reduce || seen;
    return (
        <div ref={ref} className="overflow-hidden rounded-3xl border border-slate-900/[0.08] bg-white dark:border-white/[0.08] dark:bg-[#15171a]">
            <div className="hidden grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)_minmax(0,0.6fr)_minmax(0,1fr)] gap-4 border-b border-slate-900/[0.06] px-6 py-3 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:border-white/[0.06] md:grid">
                <span>Measure</span>
                <span>Before</span>
                <span>After</span>
                <span>Change</span>
            </div>
            <div className="sr-only">
            <table>
                <caption>Results before and after OmniPriv, illustrative</caption>
                <thead>
                    <tr>
                        <th>Measure</th>
                        <th>Before</th>
                        <th>After</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((r) => (
                        <tr key={r.measure}>
                            <td>{r.measure}</td>
                            <td>{r.before}</td>
                            <td>{r.after}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
            <ul aria-hidden="true">
                {rows.map((r, k) => {
                    const max = Math.max(r.b, r.a, 1);
                    return (
                        <li
                            key={r.measure}
                            className="grid gap-3 border-b border-slate-900/[0.05] px-6 py-4 last:border-b-0 dark:border-white/[0.05] md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)_minmax(0,0.6fr)_minmax(0,1fr)] md:items-center md:gap-4"
                        >
                            <span className="text-[0.9375rem] font-semibold text-[#0A1628] dark:text-white">{r.measure}</span>
                            <span className="flex items-baseline gap-2 md:block">
                                <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-slate-500 md:hidden">Before</span>
                                <span className="font-mono text-[0.9375rem] text-slate-500 line-through decoration-slate-400/50 dark:text-slate-400">{r.before}</span>
                            </span>
                            <span className="flex items-baseline gap-2 md:block">
                                <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-slate-500 md:hidden">After</span>
                                <span className="font-mono text-[0.9375rem] font-semibold text-[#00667A] dark:text-[#7FE3F2]">{r.after}</span>
                            </span>
                            <span className="min-w-0">
                                <span className="block h-1.5 overflow-hidden rounded-full bg-slate-900/[0.06] dark:bg-white/[0.06]">
                                    <motion.span
                                        className="block h-full origin-left rounded-full bg-slate-400/70 dark:bg-slate-500"
                                        initial={false}
                                        animate={{ scaleX: show ? r.b / max : 0 }}
                                        transition={{ duration: reduce ? 0 : 0.8, ease, delay: reduce ? 0 : k * 0.06 }}
                                    />
                                </span>
                                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-slate-900/[0.06] dark:bg-white/[0.06]">
                                    <motion.span
                                        className="block h-full origin-left rounded-full bg-[#00B8DB]"
                                        initial={false}
                                        animate={{ scaleX: show ? Math.max(r.a / max, r.a > 0 ? 0.02 : 0) : 0 }}
                                        transition={{ duration: reduce ? 0 : 0.8, ease, delay: reduce ? 0 : 0.3 + k * 0.06 }}
                                    />
                                </span>
                                <span className="mt-1.5 block text-[0.75rem] font-semibold text-slate-600 dark:text-slate-300">{r.change}</span>
                            </span>
                        </li>
                    );
                })}
            </ul>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-slate-900/[0.06] px-6 py-3 text-[0.75rem] text-slate-500 dark:border-white/[0.06]">
                <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-5 rounded-full bg-slate-400/70 dark:bg-slate-500" aria-hidden="true" /> Before
                </span>
                <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-5 rounded-full bg-[#00B8DB]" aria-hidden="true" /> With OmniPriv
                </span>
                <span className="ml-auto">Illustrative figures</span>
            </div>
        </div>
    );
}

