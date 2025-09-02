// netlify/functions/webhook-lcv.js
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyx4KA-JYwFxO_IJtc2gIwrztooZQwDJhi1_hNDB56bwVoHZRSeAgXJogar_3Z9Mdrx/exec"; // ← /exec ile bitmeli

export async function handler(event) {
  const body = event.body || "";
  const contentType = event.headers["content-type"] || "application/json";

  try {
    // Kısa timeout’la server-to-server ilet
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), 2000);
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": contentType },
      body,
      signal: ac.signal,
    }).catch(() => {});
    clearTimeout(t);
  } catch {}

  // Netlify’ya her durumda 200 → hook disable olmaz
  return { statusCode: 200, body: JSON.stringify({ ok: true }) };
}
