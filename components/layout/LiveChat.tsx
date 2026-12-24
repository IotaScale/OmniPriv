"use client";

import Script from "next/script";

import { LIVE_CHAT, LIVE_CHAT_SRC } from "@/lib/chat";

/*
 * tawk.to live chat bubble for the public site. Rendered by AppChrome, so it
 * never loads on the partner portal or admin areas.
 *
 * Loaded with strategy "lazyOnload": the script is fetched only after the
 * page has finished loading, so it does not slow the first paint.
 * z-index 45 keeps the bubble above page content but under the site header
 * and the mobile menu (z-50) and under modals.
 */
export default function LiveChat() {
    if (!LIVE_CHAT.ENABLED) return null;

    return (
        <>
            <Script id="tawk-config" strategy="lazyOnload">
                {`window.Tawk_API = window.Tawk_API || {};
window.Tawk_LoadStart = new Date();
window.Tawk_API.customStyle = { zIndex: 45 };`}
            </Script>
            <Script id="tawk-embed" src={LIVE_CHAT_SRC} strategy="lazyOnload" crossOrigin="anonymous" />
        </>
    );
}
