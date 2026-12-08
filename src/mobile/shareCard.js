/**
 * WhatsApp Share Kit & Clipboard Link Sharing for Last Call at Ice & Fuel.
 *
 * Exports:
 *  - buildShareText({ playerName, won, barTab, maxCombo, takedownCount, url })
 *  - shareToWhatsApp({ playerName, won, barTab, maxCombo, takedownCount, url })
 *  - copyGameLink(url)
 *  - showShareToast(message)
 */

let toastTimer = null;

function isLikelyMobile() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const coarse = typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || coarse;
}

export function showShareToast(message, durationMs = 2800) {
  if (typeof document === 'undefined') return;

  // Prefer the app's #toast-banner if present, otherwise create a lightweight fallback toast
  let el = document.getElementById('toast-banner');
  let isFallback = false;

  if (!el) {
    el = document.getElementById('mobile-share-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'mobile-share-toast';
      el.className = 'mobile-share-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    isFallback = true;
  }

  el.textContent = message;
  el.classList.remove('hidden');
  // Force reflow so CSS opacity/transform transition animates cleanly after removing .hidden
  void el.offsetWidth;
  el.classList.add('show', 'visible');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove('show', 'visible');
    if (!isFallback) {
      el.classList.add('hidden');
    }
  }, durationMs);
}

async function copyTextToClipboard(text) {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy textarea copy (needed on HTTP LAN IPs in Safari/iOS)
  }

  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.left = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    const copied = document.execCommand('copy');
    document.body.removeChild(ta);
    return Boolean(copied);
  } catch {
    return false;
  }
}

export function buildShareText({
  playerName = 'WALLA',
  won = undefined,
  barTab = 0,
  maxCombo = 0,
  takedownCount = 0,
  url,
} = {}) {
  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
  const fighter = String(playerName || 'WALLA').trim().toUpperCase();
  const tab = Math.max(0, Math.round(Number(barTab) || 0));
  const combo = Math.max(0, Math.round(Number(maxCombo) || 0));
  const takedowns = Math.max(0, Math.round(Number(takedownCount) || 0));
  const tdLabel = takedowns === 1 ? '1 takedown' : `${takedowns} takedowns`;

  // Title-screen invite mode (no match result passed)
  if (won === undefined || won === null) {
    return [
      '🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!',
      `🥊 ${fighter} is calling out the crew — grab a cold one & the baseball bat and settle the tab with Peps, Chip Harness & the regulars!`,
      `Play on your phone: ${shareUrl}`,
    ].join('\n');
  }

  if (won) {
    return [
      '🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!',
      `🥊 ${fighter} just cleared the bar — $${tab} tab · ${combo}x combo · ${tdLabel}!`,
      `Think you can survive Peps, Chip Harness & the crew? Play on your phone: ${shareUrl}`,
    ].join('\n');
  }

  return [
    '🍺 LAST CALL AT ICE & FUEL (Kirkwood, MO)!',
    `🤕 ${fighter} got bounced at a $${tab} tab · ${combo}x combo · ${tdLabel} — Peps & Chip Harness still own the bar!`,
    `Think you can settle the tab? Play on your phone: ${shareUrl}`,
  ].join('\n');
}

export async function copyGameLink(url) {
  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
  const ok = await copyTextToClipboard(shareUrl);
  if (ok) {
    showShareToast('🔗 Game link copied — paste it in WhatsApp!');
  } else {
    showShareToast('📋 Copy the link from your browser bar to share!');
  }
  return ok;
}

export async function shareToWhatsApp({
  playerName = 'WALLA',
  won = undefined,
  barTab = 0,
  maxCombo = 0,
  takedownCount = 0,
  url,
  directWhatsApp = false,
} = {}) {
  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');
  const text = buildShareText({
    playerName,
    won,
    barTab,
    maxCombo,
    takedownCount,
    url: shareUrl,
  });

  // 1. Prefer native Web Share API on mobile devices (opens iOS/Android share sheet with WhatsApp)
  if (
    !directWhatsApp &&
    isLikelyMobile() &&
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function'
  ) {
    try {
      await navigator.share({
        title: 'Last Call at Ice & Fuel — Kirkwood 3D Brawler',
        text,
      });
      showShareToast('📲 Shared! Challenge sent to the crew.');
      return { ok: true, method: 'native', text };
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return { ok: false, method: 'cancelled', text };
      }
      // Fall through to wa.me / clipboard if Web Share failed
    }
  }

  // 2. Open WhatsApp directly via wa.me deep link
  const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
  try {
    const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (popup) {
      // Also copy to clipboard silently as a nice backup
      copyTextToClipboard(text);
      showShareToast('📲 Opening WhatsApp — score also copied!');
      return { ok: true, method: 'whatsapp', text };
    }
  } catch {
    // Fall through to clipboard fallback if popups are blocked
  }

  // 3. Automatic clipboard fallback + toast notification
  const copied = await copyTextToClipboard(text);
  if (copied) {
    showShareToast('📋 Challenge copied! Paste it straight into WhatsApp.');
    return { ok: true, method: 'clipboard', text };
  }

  // Last-resort navigation to wa.me in current tab if both popup and clipboard fail
  try {
    window.location.href = waUrl;
    return { ok: true, method: 'whatsapp-redirect', text };
  } catch {
    showShareToast('Could not open share — copy the URL to invite friends!');
    return { ok: false, method: 'none', text };
  }
}
