/*
 * Website live chat (tawk.to, free plan).
 *
 * The IDs come from tawk.to: Administration > Chat Widget. They are public
 * (they appear in every visitor's browser), not secrets. To switch the chat
 * off, set ENABLED to false. To move to another provider, replace
 * components/layout/LiveChat.tsx; nothing else references tawk.to.
 */
export const LIVE_CHAT = {
    ENABLED: true,
    provider: "tawk.to",
    propertyId: "6b2cde9a8331e403d2e65c25",
    widgetId: "1kajkb3qs",
} as const;

export const LIVE_CHAT_SRC = `https://embed.tawk.to/${LIVE_CHAT.propertyId}/${LIVE_CHAT.widgetId}`;
