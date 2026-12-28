// Tells the team on Telegram that a website request arrived. Server-only.
// Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID as secrets in Cloudflare. Without them, nothing is sent.
import { SITE_URL } from "./contact";

/** Returns null when sent, otherwise the reason it was not. Never throws. */
export async function sendTeamAlert(lines: string[]): Promise<string | null> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chat) return "TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set in Cloudflare.";
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text: [...lines, `${SITE_URL}/admin`].join("\n") }),
      // A slow Telegram must not keep the customer waiting.
      signal: AbortSignal.timeout(3000),
    });
    if (res.ok) return null;
    const body = (await res.json().catch(() => ({}))) as { description?: string };
    return `Telegram said: ${body.description ?? res.status}`;
  } catch {
    return "Could not reach Telegram.";
  }
}
