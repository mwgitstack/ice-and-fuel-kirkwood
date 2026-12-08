/**
 * Combat Juice, Mobile Haptics, Combo Ranks & Banter Helpers
 * Pure, dependency-free helpers ready to wire directly into main.js.
 */

const HAPTIC_PATTERNS = {
  light: 14,
  heavy: [24, 18, 42],
  bat: [32, 16, 56],
  ko: [45, 25, 35, 25, 92],
  dodge: 10,
  chug: [20, 60, 20, 60, 20, 60, 50],
  shove: [18, 12, 22],
  milestone: [16, 20, 28],
  tap: 8,
};

/**
 * Safely trigger mobile haptic vibration via navigator.vibrate.
 * Gracefully no-ops on iOS Safari, desktop browsers, or restricted contexts.
 * @param {'light' | 'heavy' | 'bat' | 'ko' | 'dodge' | 'chug' | 'shove' | 'milestone' | 'tap'} kind
 * @returns {boolean} true if vibration was triggered, false if unsupported/no-op
 */
export function triggerHaptic(kind = 'light') {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') {
    return false;
  }
  const pattern = HAPTIC_PATTERNS[kind] ?? HAPTIC_PATTERNS.light;
  try {
    return Boolean(navigator.vibrate(pattern));
  } catch {
    return false;
  }
}

export const COMBO_MILESTONES = [3, 5, 8, 12];

/**
 * Returns true when `combo` lands on a rank-up milestone (3, 5, 8, 12, or every +4 past 12).
 * Useful for firing `sound.playComboMilestone(combo)` + `triggerHaptic('milestone')`.
 * @param {number} combo
 * @returns {boolean}
 */
export function isComboMilestone(combo) {
  if (!Number.isFinite(combo) || combo < 3) return false;
  if (COMBO_MILESTONES.includes(combo)) return true;
  return combo > 12 && (combo - 12) % 4 === 0;
}

/**
 * Map a live combo count to a stylized Kirkwood dive-bar rank tier.
 * Returns `null` below 3 hits so the HUD keeps the callout clean until a streak starts.
 * @param {number} combo
 * @returns {{ label: string, color: string } | null}
 */
export function getComboRank(combo) {
  if (!Number.isFinite(combo) || combo < 3) return null;
  if (combo >= 12) return { label: 'ICE & FUEL LEGEND!', color: '#ff5e3a' };
  if (combo >= 8) return { label: 'BAR CLEARING!', color: '#ffae33' };
  if (combo >= 5) return { label: 'KIRKWOOD HEAT', color: '#52d1ff' };
  return { label: 'WARMING UP', color: '#ffd966' };
}

const lastPickedIndex = new WeakMap();

/**
 * Safely pick a random banter line from a list without repeating the same line back-to-back.
 * @param {string[] | null | undefined} list
 * @param {string} fallback
 * @returns {string}
 */
export function pickRandomLine(list, fallback = '') {
  if (!Array.isArray(list) || list.length === 0) {
    return fallback;
  }
  if (list.length === 1) {
    return list[0] ?? fallback;
  }

  const prev = lastPickedIndex.get(list);
  let idx = Math.floor(Math.random() * list.length);
  if (idx === prev) {
    idx = (idx + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
  }
  lastPickedIndex.set(list, idx);
  return list[idx] ?? fallback;
}
