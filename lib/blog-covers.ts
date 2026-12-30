/**
 * Cover art for blog posts.
 *
 * Kept out of lib/blog-data.ts deliberately, that file is 2,284 lines of
 * article content, and covers are presentational metadata that changes on a
 * different schedule.
 *
 * Every entry is an Unsplash photo under the free Unsplash License. The
 * premium (Unsplash+) library uses a `plus.unsplash.com/premium_photo-…`
 * host and is NOT free to use, so each id here was verified individually by
 * following `unsplash.com/photos/<slug>/download` and reading the redirect
 * target, the free library redirects to `images.unsplash.com/photo-…` while
 * premium resolves elsewhere. Several rejections during that sweep were
 * premium, including the obvious-looking "bank vault" and "Riyadh Kingdom
 * Tower" candidates.
 *
 * Covers were re-picked in December 2026 so each one matches its article's
 * topic (vault, keys, hourglass for JIT, hospital for HIPAA and so on).
 *
 * Host is `images.unsplash.com`, which is already allowed in
 * next.config.js `images.remotePatterns`.
 */

export interface BlogCover {
    src: string;
    alt: string;
}

const url = (id: string) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`;

export const blogCovers: Record<string, BlogCover> = {
    "modern-pam-privileged-access-management-tools-for-ai-agents-2027": {
        src: url("photo-1694903089438-bf28d4697d9a"),
        alt: "Robot hand and human hand reaching toward the letters AI",
    },
    "ai-pam-solutions": {
        src: url("photo-1677442135703-1787eea5ce01"),
        alt: "Circuit board with a glowing brain outline, representing AI",
    },
    "privileged-access-management-solutions-guide-2026": {
        src: url("photo-1582139329536-e7284fece509"),
        alt: "Heavy steel vault door with a circular locking wheel",
    },
    "what-is-privileged-access-management": {
        src: url("photo-1584985429926-08867327d3a6"),
        alt: "Old black skeleton key on a plain background",
    },
    "complete-pam-guide-2026": {
        src: url("photo-1695668548342-c0c1ad479aee"),
        alt: "Rack of servers in a server room",
    },
    "privileged-account-breaches-2025": {
        src: url("photo-1760199789455-49098afd02f0"),
        alt: "Hooded attacker working across several computer screens",
    },
    "meridian-bank-case-study": {
        src: url("photo-1601597111158-2fceff292cdc"),
        alt: "Person pressing a button on an ATM keypad",
    },
    "jit-access-guide": {
        src: url("photo-1518281361980-b26bfd556770"),
        alt: "Hourglass with sand running through it",
    },
    "hipaa-pam-guide": {
        src: url("photo-1666214277657-e60f05c40b04"),
        alt: "Two clinicians reviewing patient scans on computer monitors",
    },
    "cicd-privileged-access": {
        src: url("photo-1498050108023-c5249f4df085"),
        alt: "Laptop showing lines of code on a developer's desk",
    },
    "omnipriv-4-release": {
        src: url("photo-1551288049-bebda4e38f71"),
        alt: "Analytics charts on a laptop screen",
    },
    "ssh-key-management": {
        src: url("photo-1629654297299-c8506221ca97"),
        alt: "Command line prompt with a sudo command typed",
    },
    "pam-business-case": {
        src: url("photo-1542744173-8e7e53415bb0"),
        alt: "Presenter speaking to colleagues around a meeting table",
    },
    "soc2-pam-audit": {
        src: url("photo-1554224155-6726b3ff858f"),
        alt: "Person reviewing printed documents with a pen and calculator",
    },
    "zero-trust-pam-guide": {
        src: url("photo-1754494977436-a5c202306fe4"),
        alt: "Access card reader beside a secured door",
    },
    "stale-privilege-accounts": {
        src: url("photo-1785413872621-bfd6377f671c"),
        alt: "Rows of old rusty keys hanging on a wall",
    },
    "privileged-access-management-best-practices-2026": {
        src: url("photo-1754548930574-6a995e5eb5a7"),
        alt: "Hand ticking off items on a checklist",
    },
    "pam-solution-features": {
        src: url("photo-1782945217386-300f33f22069"),
        alt: "Blue-lit control room lined with consoles",
    },
    "bank-case-study": {
        src: url("photo-1486406146926-c627a92ad1ab"),
        alt: "Low-angle view of high-rise office towers",
    },
    "privileged-access-management-use-cases": {
        src: url("photo-1758762641372-e3b52bf061d4"),
        alt: "Engineers working at computers in an open office",
    },
    "pam-as-a-service": {
        src: url("photo-1667984390538-3dea7a3fe33d"),
        alt: "3D illustration of a cloud connected to computing nodes",
    },
    "privileged-access-management-pam-solution": {
        src: url("photo-1762163516269-3c143e04175c"),
        alt: "Server rack with rows of green status lights",
    },
    "best-pam-solutions-enterprises-2026": {
        src: url("photo-1614064641938-3bbee52942c7"),
        alt: "Red padlock resting on a computer keyboard",
    },
    "pim-vs-pam-key-differences": {
        src: url("photo-1769029269011-b32f787c288c"),
        alt: "Person holding up a blank ID badge",
    },
    "importance-of-privileged-access-management-for-cybersecurity": {
        src: url("photo-1549605659-32d82da3a059"),
        alt: "Person in silhouette in front of monitors full of code",
    },
    "one-identity-privileged-access-management": {
        src: url("photo-1585079374502-415f8516dcc3"),
        alt: "Glowing fingerprint on a biometric scanner",
    },
    "pam-solution-saudi-arabia": {
        src: url("photo-1694018359679-49465b4c0d61"),
        alt: "Kingdom Centre tower in Riyadh against an orange sky",
    },
    "zero-trust-saudi-arabia-pam-jit-access": {
        src: url("photo-1663900108404-a05e8bf82cda"),
        alt: "City skyline lit up at night",
    },
};

/** Cover for a post, or `undefined` if none is mapped yet. */
export function getCover(slug: string): BlogCover | undefined {
    return blogCovers[slug];
}
