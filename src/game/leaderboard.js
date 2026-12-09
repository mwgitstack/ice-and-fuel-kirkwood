import { FIREBASE_DB_URL } from '../config/liveConfig.js';

const LOCAL_SCORES_KEY = 'ice_and_fuel_high_scores_v2';
const LAST_INITIALS_KEY = 'ice_and_fuel_last_initials_v1';
const PRESENCE_TTL_MS = 45000;
const HEARTBEAT_MS = 18000;

export function sanitizeInitials(raw, fallback = 'WAL') {
  const cleaned = String(raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 3);
  return cleaned || String(fallback || 'WAL').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3) || 'WAL';
}

export function loadSavedInitials(fallback = 'WAL') {
  try {
    const saved = localStorage.getItem(LAST_INITIALS_KEY);
    if (saved) return sanitizeInitials(saved, fallback);
  } catch {
    // ignore
  }
  return sanitizeInitials(fallback, 'WAL');
}

export function saveLastInitials(initials) {
  try {
    localStorage.setItem(LAST_INITIALS_KEY, sanitizeInitials(initials));
  } catch {
    // ignore
  }
}

function cleanBaseUrl(url) {
  return (url || '').trim().replace(/\/+$/, '');
}

function makeSessionId() {
  return `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export class LiveBoardClient {
  constructor() {
    this.dbUrl = cleanBaseUrl(FIREBASE_DB_URL);
    this.isGlobal = Boolean(this.dbUrl);
    this.sessionId = makeSessionId();
    this.onlineCount = 1;
    this.scores = this._loadLocalScores();
    this.listeners = new Set();
    this._timer = null;
    this._currentFighter = 'WALLA';
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => this.listeners.delete(fn);
  }

  getSnapshot() {
    return {
      isGlobal: this.isGlobal,
      onlineCount: this.onlineCount,
      scores: this.scores,
    };
  }

  _emit() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  _loadLocalScores() {
    try {
      const raw = localStorage.getItem(LOCAL_SCORES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  _saveLocalScores(list) {
    try {
      localStorage.setItem(LOCAL_SCORES_KEY, JSON.stringify(list.slice(0, 12)));
    } catch {
      // ignore storage quota
    }
  }

  _sortScores(list) {
    return [...list]
      .sort(
        (a, b) =>
          (b.score ?? b.barTab ?? 0) - (a.score ?? a.barTab ?? 0) ||
          (b.maxCombo || 0) - (a.maxCombo || 0)
      )
      .slice(0, 10);
  }

  startPresence(fighterName = 'WALLA') {
    this._currentFighter = fighterName;
    if (!this.isGlobal) {
      this.onlineCount = 1;
      this._emit();
      return;
    }

    const pingAndPoll = async () => {
      try {
        await fetch(`${this.dbUrl}/presence/${this.sessionId}.json`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ts: Date.now(), fighter: this._currentFighter }),
        });

        const res = await fetch(`${this.dbUrl}/presence.json`);
        if (res.ok) {
          const data = await res.json();
          const now = Date.now();
          let active = 0;
          if (data && typeof data === 'object') {
            for (const val of Object.values(data)) {
              if (val && typeof val.ts === 'number' && now - val.ts < PRESENCE_TTL_MS) {
                active += 1;
              }
            }
          }
          this.onlineCount = Math.max(1, active);
        }
      } catch {
        // Keep last known count on transient network hiccup
      }
      await this.refreshScores();
    };

    pingAndPoll();
    if (this._timer) clearInterval(this._timer);
    this._timer = setInterval(pingAndPoll, HEARTBEAT_MS);

    window.addEventListener('beforeunload', () => {
      try {
        fetch(`${this.dbUrl}/presence/${this.sessionId}.json`, {
          method: 'DELETE',
          keepalive: true,
        });
      } catch {
        // ignore
      }
    });
  }

  setFighter(fighterName) {
    this._currentFighter = fighterName || 'WALLA';
  }

  async refreshScores() {
    if (!this.isGlobal) {
      this.scores = this._sortScores(this._loadLocalScores());
      this._emit();
      return this.scores;
    }
    try {
      const res = await fetch(`${this.dbUrl}/scores.json`);
      if (res.ok) {
        const data = await res.json();
        const list = data && typeof data === 'object' ? Object.values(data) : [];
        this.scores = this._sortScores(list);
      }
    } catch {
      // fall back to existing
    }
    this._emit();
    return this.scores;
  }

  async submitScore({ initials, fighter, score, barTab, maxCombo, takedownCount, level = 1, won }) {
    const cleanInit = sanitizeInitials(initials, fighter || 'WAL');
    saveLastInitials(cleanInit);
    const totalScore = Math.max(0, Math.round(Number(score ?? barTab) || 0));
    const entry = {
      initials: cleanInit,
      fighter: String(fighter || 'WALLA').slice(0, 18),
      score: totalScore,
      barTab: Math.max(0, Math.round(Number(barTab) || 0)),
      maxCombo: Number(maxCombo) || 0,
      takedownCount: Number(takedownCount) || 0,
      level: Number(level) || 1,
      won: Boolean(won),
      ts: Date.now(),
    };

    // Always update local board immediately for instant UX
    const mergedLocal = this._sortScores([...this._loadLocalScores(), entry]);
    this._saveLocalScores(mergedLocal);

    if (this.isGlobal) {
      try {
        await fetch(`${this.dbUrl}/scores.json`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry),
        });
        await this.refreshScores();
        return entry;
      } catch {
        // fallback to local
      }
    }

    this.scores = mergedLocal;
    this._emit();
    return entry;
  }
}

export function renderLeaderboardRows(containerEl, scores, isGlobal, highlightTs = null) {
  if (!containerEl) return;
  if (!scores || scores.length === 0) {
    containerEl.innerHTML = `<div class="lb-empty">No arcade high scores yet — enter your initials after a brawl to claim #1!</div>`;
    return;
  }

  containerEl.innerHTML = scores
    .slice(0, 8)
    .map((s, idx) => {
      const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
      const initials = sanitizeInitials(s.initials || s.fighter || 'PLY');
      const pts = s.score ?? s.barTab ?? 0;
      const lvlTag = s.won && (s.level || 1) >= 2 ? '👑 BOSS KO' : `LVL ${s.level || 1}`;
      const isNew = highlightTs && s.ts === highlightTs;
      return `
        <div class="lb-row ${idx === 0 ? 'top1' : ''} ${isNew ? 'just-saved' : ''}">
          <span class="lb-rank">${medal}</span>
          <span class="lb-initials">${initials}</span>
          <span class="lb-fighter">${s.fighter} <span class="lb-meta">· ${lvlTag} · ${s.maxCombo}x</span></span>
          <span class="lb-tab">${pts} PTS</span>
        </div>
      `;
    })
    .join('');

  const modeBadge = containerEl.parentElement?.querySelector('.lb-mode-badge');
  if (modeBadge) {
    modeBadge.textContent = isGlobal ? 'LIVE GLOBAL' : 'LOCAL BOARD';
  }
}
