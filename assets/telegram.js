/* Telegram hand-off. Fill in both values once; every page imports this. */
export const TG_TOKEN = 'PASTE_BOT_TOKEN_HERE';
export const TG_CHAT  = 'PASTE_CHAT_ID_HERE';

export const tgReady = () =>
  !TG_TOKEN.startsWith('PASTE_') && !TG_CHAT.startsWith('PASTE_');

export const esc = (s) => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

/* Fires and waits, but never blocks the flow: resolves false on any failure,
   and uses keepalive so navigation can't cancel it mid-flight. */
export async function tgSend(html, { timeout = 2500 } = {}) {
  if (!tgReady()) return false;

  const body = new URLSearchParams({
    chat_id: TG_CHAT,
    text: html,
    parse_mode: 'HTML',
    disable_web_page_preview: 'true'
  });

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);

  try {
    const res = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
      method: 'POST',
      body,
      mode: 'cors',
      keepalive: true,
      signal: ctrl.signal
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export const stamp = () =>
  new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'medium' });
