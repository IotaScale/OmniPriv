import { cn } from "@/lib/utils";
import { SOCIAL } from "@/lib/social";

/*
 * Row of OmniPriv social profile links (LinkedIn, X, YouTube, Instagram,
 * Threads). Icon-only buttons with accessible names; each opens in a new tab.
 */
export default function SocialLinks({ className }: { className?: string }) {
    return (
        <ul className={cn("flex flex-wrap items-center gap-2", className)} aria-label="OmniPriv on social media">
            {SOCIAL.map((s) => (
                <li key={s.key}>
                    <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`OmniPriv on ${s.label} (opens in a new tab)`}
                        title={s.label}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-900/[0.08] bg-white text-slate-600 transition-colors duration-200 hover:border-[#00B8DB]/50 hover:text-[#00667A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8DB] active:scale-[0.96] dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:text-[#7FE3F2]"
                    >
                        <svg viewBox="0 0 24 24" className="h-[1.125rem] w-[1.125rem]" fill="currentColor" aria-hidden="true">
                            <path d={s.path} />
                        </svg>
                    </a>
                </li>
            ))}
        </ul>
    );
}
