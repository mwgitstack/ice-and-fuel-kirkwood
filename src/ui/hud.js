import * as THREE from 'three';

export class HudController {
  constructor() {
    this.hudEl = document.getElementById('hud');
    this.worldUi = document.getElementById('world-ui');
    this.playerNameEl = document.getElementById('player-name');
    this.playerTabEl = document.getElementById('player-tab');
    this.hpSegmentsEl = document.getElementById('player-hp-segments');
    this.tokensEl = document.getElementById('player-tokens');
    this.batBadge = document.getElementById('bat-badge');
    this.batSwingsEl = document.getElementById('bat-swings');
    this.comboBadge = document.getElementById('combo-badge');
    this.comboCount = document.getElementById('combo-count');
    this.comboRankEl = document.getElementById('combo-rank');
    this.timerEl = document.getElementById('match-timer');
    this.brawlCountEl = document.getElementById('brawl-count');
    this.topCenterEl = document.querySelector('.hud-top-center');
    this.toastEl = document.getElementById('toast-banner');
    this.levelBannerEl = document.getElementById('level-banner');
    this.levelBannerEyebrow = document.getElementById('level-banner-eyebrow');
    this.levelBannerTitle = document.getElementById('level-banner-title');
    this.levelBannerSub = document.getElementById('level-banner-sub');
    this._levelBannerTimer = null;

    this.enemyBars = [
      {
        root: document.getElementById('enemy-bar-0'),
        name: document.getElementById('enemy-name-0'),
        status: document.getElementById('enemy-status-0'),
        fill: document.getElementById('enemy-hp-0'),
      },
      {
        root: document.getElementById('enemy-bar-1'),
        name: document.getElementById('enemy-name-1'),
        status: document.getElementById('enemy-status-1'),
        fill: document.getElementById('enemy-hp-1'),
      },
    ];

    this.keyF = document.getElementById('hud-key-f');
    this.btnPunch = document.getElementById('hud-btn-punch');
    this.btnShove = document.getElementById('hud-btn-shove');

    this.dialogueBanner = document.getElementById('dialogue-banner');
    this.dialogueSpeaker = document.getElementById('dialogue-speaker');
    this.dialogueText = document.getElementById('dialogue-text');
    this.dialogueTimer = 0;

    this.actionHint = document.getElementById('action-hint');
    this.actionHintKey = document.getElementById('action-hint-key');
    this.actionHintText = document.getElementById('action-hint-text');

    this.hitFlashEl = document.getElementById('hit-flash');
    this.blackoutEl = document.getElementById('blackout-overlay');
    this.transitionCurtainEl = document.getElementById('transition-curtain');
    this.transitionEyebrowEl = document.getElementById('transition-eyebrow');
    this.transitionTitleEl = document.getElementById('transition-title');
    this._lastTransitionAlpha = -1;

    // Build 10 segmented HP ticks + 3 golden beer tokens
    this.hpSegs = [];
    for (let i = 0; i < 10; i++) {
      const seg = document.createElement('div');
      seg.className = 'hp-seg filled';
      this.hpSegmentsEl.appendChild(seg);
      this.hpSegs.push(seg);
    }

    this.tokenEls = [];
    for (let i = 0; i < 3; i++) {
      const coin = document.createElement('div');
      coin.className = 'token-coin';
      this.tokensEl.appendChild(coin);
      this.tokenEls.push(coin);
    }

    // Active floating world prompt element
    this.promptEl = document.createElement('div');
    this.promptEl.className = 'world-prompt hidden';
    this.promptEl.innerHTML = `<div class="world-reticle"></div><div class="world-tag"><span class="k">F</span><span class="lbl">BAR SLIDE</span></div>`;
    this.worldUi.appendChild(this.promptEl);

    this._projVec = new THREE.Vector3();
    this._headVec = new THREE.Vector3();
    this.nameplates = new Map();
    this.onPromptClick = null;
    this._lastCombo = 0;
    this._toastHideTimer = null;
    this._toastRemoveTimer = null;

    const handlePromptTap = (e) => {
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
      if (this.onPromptClick) this.onPromptClick();
    };
    this.promptEl.addEventListener('mousedown', handlePromptTap);
    this.promptEl.addEventListener('touchstart', handlePromptTap, { passive: false });
  }

  setVisible(visible) {
    this.hudEl.classList.toggle('hidden', !visible);
    if (!visible) {
      this.promptEl.classList.add('hidden');
      for (const np of this.nameplates.values()) {
        np.el.classList.add('hidden');
        np.hidden = true;
      }
    }
  }

  showToast(msg, duration = 2600) {
    if (!this.toastEl || !msg) return;
    if (this._toastHideTimer) clearTimeout(this._toastHideTimer);
    if (this._toastRemoveTimer) clearTimeout(this._toastRemoveTimer);

    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    // Force reflow so rapid consecutive toasts animate cleanly
    void this.toastEl.offsetWidth;
    this.toastEl.classList.add('show');

    this._toastHideTimer = setTimeout(() => {
      this.toastEl.classList.remove('show');
      this._toastRemoveTimer = setTimeout(() => {
        this.toastEl.classList.add('hidden');
      }, 220);
    }, duration);
  }

  showLevelBanner(eyebrow, title, subtitle, duration = 2800, theme = 'boss') {
    if (!this.levelBannerEl) return;
    if (this._levelBannerTimer) clearTimeout(this._levelBannerTimer);
    if (this.levelBannerEyebrow) this.levelBannerEyebrow.textContent = eyebrow;
    if (this.levelBannerTitle) this.levelBannerTitle.textContent = title;
    if (this.levelBannerSub) this.levelBannerSub.textContent = subtitle;
    this.levelBannerEl.classList.toggle('level-1', theme === 'level1');
    this.levelBannerEl.classList.toggle('level-2', theme === 'level2');
    this.levelBannerEl.classList.add('hidden');
    void this.levelBannerEl.offsetWidth;
    this.levelBannerEl.classList.remove('hidden');
    this._levelBannerTimer = setTimeout(() => {
      this.levelBannerEl.classList.add('hidden');
    }, duration);
  }

  updateNameplates(allCharacters, activeEnemies, camera, visible) {
    if (!visible) {
      for (const np of this.nameplates.values()) np.el.classList.add('hidden');
      return;
    }

    const isCompactMobile = window.innerWidth <= 760;
    const playerChar = allCharacters.find((c) => c.profile.role === 'player');

    // On mobile phones, keep the screen super clean:
    // Show player, active standing fighters, and only the 2 closest bystanders within 3.2m (plus Korie when close to bar).
    let nearbyBystanderIds = null;
    if (isCompactMobile && playerChar) {
      const scored = [];
      for (const ch of allCharacters) {
        if (ch === playerChar || activeEnemies.includes(ch) || ch.state === 'ko') continue;
        const d = playerChar.position.distanceTo(ch.position);
        if (d < 3.2) scored.push({ id: ch.profile.id, d });
      }
      scored.sort((a, b) => a.d - b.d);
      nearbyBystanderIds = new Set(scored.slice(0, 2).map((s) => s.id));
    }

    for (const ch of allCharacters) {
      let entry = this.nameplates.get(ch.profile.id);
      if (!entry) {
        const el = document.createElement('div');
        el.className = 'world-nameplate';
        el.innerHTML = `<div class="nameplate-pill"></div><div class="nameplate-hp hidden"><div class="nameplate-hp-fill"></div></div>`;
        this.worldUi.appendChild(el);
        entry = {
          el,
          pill: el.querySelector('.nameplate-pill'),
          hpWrap: el.querySelector('.nameplate-hp'),
          hpFill: el.querySelector('.nameplate-hp-fill'),
          lastClass: '',
          lastText: '',
          lastShowHp: false,
          lastHpPct: -1,
          lastX: -9999,
          lastY: -9999,
          hidden: false,
        };
        this.nameplates.set(ch.profile.id, entry);
      }

      const isActiveEnemy = activeEnemies.includes(ch);
      if (!ch.root.visible) {
        if (!entry.hidden) {
          entry.el.classList.add('hidden');
          entry.hidden = true;
        }
        continue;
      }
      if (isCompactMobile) {
        const keep =
          ch === playerChar ||
          ch.state === 'bar_dance' ||
          (isActiveEnemy && ch.state !== 'ko') ||
          (nearbyBystanderIds && nearbyBystanderIds.has(ch.profile.id));
        if (!keep) {
          if (!entry.hidden) {
            entry.el.classList.add('hidden');
            entry.hidden = true;
          }
          continue;
        }
      }

      ch.getHeadWorldPosition(this._headVec);
      // Slight extra lift so nameplate never covers top of hair/hat
      this._headVec.y += 0.1;
      const p = this._project(this._headVec, camera);

      const onScreen = p.visible && p.x > -60 && p.x < window.innerWidth + 60 && p.y > -40 && p.y < window.innerHeight + 40;
      if (!onScreen) {
        if (!entry.hidden) {
          entry.el.classList.add('hidden');
          entry.hidden = true;
        }
        continue;
      }

      const roleClass =
        ch.profile.role === 'player'
          ? 'role-player'
          : ch.profile.role === 'bartender'
          ? 'role-bartender'
          : isActiveEnemy
          ? `role-enemy ${ch.profile.accent === 'blue' ? 'accent-blue' : ''}`
          : 'role-regular';

      const nextClass = `world-nameplate ${roleClass} ${ch.state === 'ko' ? 'ko' : ''}`;
      if (entry.lastClass !== nextClass || entry.hidden) {
        entry.el.className = nextClass;
        entry.lastClass = nextClass;
        entry.hidden = false;
      }

      const rx = Math.round(p.x * 2) * 0.5;
      const ry = Math.round(p.y * 2) * 0.5;
      if (rx !== entry.lastX || ry !== entry.lastY) {
        entry.el.style.left = `${rx}px`;
        entry.el.style.top = `${ry}px`;
        entry.lastX = rx;
        entry.lastY = ry;
      }

      const nextText =
        ch.state === 'ko'
          ? `${ch.profile.name} · KO`
          : ch.state === 'bar_dance'
            ? `💃 ${ch.profile.name}`
            : ch.profile.name;
      if (entry.lastText !== nextText) {
        entry.pill.textContent = nextText;
        entry.lastText = nextText;
      }

      // Show compact mini HP bar above active fighters or any NPC that has taken damage
      const showHp =
        ch.profile.role !== 'player' &&
        ch.profile.role !== 'bartender' &&
        ch.state !== 'ko' &&
        (isActiveEnemy || ch.hp < ch.maxHp);

      if (entry.lastShowHp !== showHp) {
        entry.hpWrap.classList.toggle('hidden', !showHp);
        entry.lastShowHp = showHp;
      }
      if (showHp) {
        const hpPct = Math.round(Math.max(0, (ch.hp / ch.maxHp) * 100));
        if (entry.lastHpPct !== hpPct) {
          entry.hpFill.style.width = `${hpPct}%`;
          entry.lastHpPct = hpPct;
        }
      }
    }
  }

  updateFairyNameplate(skylar, camera, visible) {
    let entry = this.nameplates.get('skylar_starboi');
    if (!entry) {
      const el = document.createElement('div');
      el.className = 'world-nameplate role-fairy hidden';
      el.innerHTML = `<div class="nameplate-pill">✨ SKYLAR THE STARBOI ✨</div>`;
      this.worldUi.appendChild(el);
      entry = { el };
      this.nameplates.set('skylar_starboi', entry);
    }

    if (!visible || !skylar || !skylar.active) {
      entry.el.classList.add('hidden');
      return;
    }

    skylar.getHeadWorldPosition(this._headVec);
    const p = this._project(this._headVec, camera);
    const onScreen = p.visible && p.x > -100 && p.x < window.innerWidth + 100 && p.y > -40 && p.y < window.innerHeight + 40;
    if (!onScreen) {
      entry.el.classList.add('hidden');
      return;
    }

    entry.el.classList.remove('hidden');
    entry.el.style.left = `${p.x}px`;
    entry.el.style.top = `${p.y}px`;
  }

  setBlackout(alpha) {
    this.blackoutEl.style.opacity = String(alpha);
  }

  setTransitionCurtain(alpha, eyebrow = null, title = null) {
    if (!this.transitionCurtainEl) return;
    const clamped = Math.max(0, Math.min(1, alpha));
    if (eyebrow !== null && this.transitionEyebrowEl) {
      this.transitionEyebrowEl.textContent = eyebrow;
    }
    if (title !== null && this.transitionTitleEl) {
      this.transitionTitleEl.textContent = title;
    }
    const rounded = Math.round(clamped * 100) / 100;
    if (this._lastTransitionAlpha !== rounded) {
      this.transitionCurtainEl.style.opacity = String(rounded);
      this._lastTransitionAlpha = rounded;
    }
  }

  flashHit(isPlayerDamage = false) {
    this.hitFlashEl.style.background = isPlayerDamage
      ? 'radial-gradient(circle at center, rgba(255, 70, 50, 0.2), rgba(220, 30, 25, 0.55))'
      : 'radial-gradient(circle at center, rgba(255, 220, 120, 0.16), rgba(245, 165, 40, 0.22))';
    this.hitFlashEl.style.opacity = '1';
    setTimeout(() => {
      this.hitFlashEl.style.opacity = '0';
    }, 95);
  }

  pulseButton(which) {
    const el = which === 'punch' ? this.btnPunch : this.btnShove;
    if (!el) return;
    el.classList.add('active');
    setTimeout(() => el.classList.remove('active'), 130);
  }

  showDialogue(speaker, text, duration = 3.2) {
    this.dialogueSpeaker.textContent = speaker;
    this.dialogueText.textContent = `"${text}"`;
    this.dialogueBanner.classList.remove('hidden');
    this.dialogueTimer = duration;
  }

  setHint(keyLabel, text) {
    if (!text) {
      this.actionHint.classList.add('hidden');
      return;
    }
    this.actionHintKey.textContent = keyLabel;
    this.actionHintText.textContent = text;
    this.actionHint.classList.remove('hidden');
  }

  spawnFloatingNumber(worldPos, text, camera, variant = '') {
    const p = this._project(worldPos, camera);
    if (!p.visible) return;
    const el = document.createElement('div');
    el.className = `world-damage ${variant}`;
    el.textContent = text;
    el.style.left = `${p.x}px`;
    el.style.top = `${p.y}px`;
    this.worldUi.appendChild(el);
    setTimeout(() => el.remove(), 760);
  }

  updateWorldPrompt(worldPos, keyChar, label, camera) {
    if (!worldPos) {
      this.promptEl.classList.add('hidden');
      if (this.keyF) this.keyF.classList.remove('ready');
      return;
    }
    const p = this._project(worldPos, camera);
    if (!p.visible) {
      this.promptEl.classList.add('hidden');
      return;
    }
    this.promptEl.classList.remove('hidden');
    this.promptEl.style.left = `${p.x}px`;
    this.promptEl.style.top = `${p.y}px`;
    this.promptEl.querySelector('.k').textContent = keyChar;
    this.promptEl.querySelector('.lbl').textContent = label;
    if (this.keyF) this.keyF.classList.add('ready');
  }

  _project(worldPos, camera) {
    this._projVec.copy(worldPos).project(camera);
    const visible = this._projVec.z < 1;
    return {
      visible,
      x: (this._projVec.x * 0.5 + 0.5) * window.innerWidth,
      y: (-this._projVec.y * 0.5 + 0.5) * window.innerHeight,
    };
  }

  update(dt, state) {
    if (this.dialogueTimer > 0) {
      this.dialogueTimer -= dt;
      if (this.dialogueTimer <= 0) {
        this.dialogueBanner.classList.add('hidden');
      }
    }

    // Player HUD
    this.playerNameEl.textContent = state.player.profile.name;
    this.playerTabEl.textContent = `${state.score ?? state.barTab ?? 0} PTS`;

    const hpFrac = Math.max(0, state.player.hp / state.player.maxHp);
    const filledSegs = Math.ceil(hpFrac * 10);
    const isLow = hpFrac <= 0.3;
    this.hpSegs.forEach((seg, idx) => {
      seg.classList.toggle('filled', idx < filledSegs);
      seg.classList.toggle('low', isLow && idx < filledSegs);
    });

    this.tokenEls.forEach((coin, idx) => {
      coin.classList.toggle('spent', idx >= state.tokens);
    });

    // Bat Durability OR Throwable Darts Pill (#bat-badge)
    if (this.batBadge) {
      const batSwings = typeof state.batSwingsLeft === 'number' ? state.batSwingsLeft : 0;
      const dartsLeft = typeof state.dartsLeft === 'number' ? state.dartsLeft : 0;
      if (dartsLeft > 0) {
        this.batBadge.classList.remove('hidden');
        this.batBadge.classList.toggle('low', dartsLeft === 1);
        this.batBadge.textContent = `🎯 DARTS · ${dartsLeft}`;
      } else if (batSwings > 0) {
        this.batBadge.classList.remove('hidden');
        this.batBadge.classList.toggle('low', batSwings <= 3);
        this.batBadge.textContent = `🏏 BAT · ${batSwings}`;
      } else {
        this.batBadge.classList.add('hidden');
        this.batBadge.classList.remove('low');
      }
    }

    // Combo Counter + Combo Rank Callout (#combo-rank)
    const combo = state.combo || 0;
    if (combo >= 2) {
      this.comboBadge.classList.remove('hidden');
      this.comboCount.textContent = String(combo);

      if (combo > this._lastCombo) {
        this.comboBadge.classList.remove('pop');
        void this.comboBadge.offsetWidth;
        this.comboBadge.classList.add('pop');
      }

      if (this.comboRankEl) {
        const rank = state.comboRank;
        const rankLabel = typeof rank === 'string' ? rank : rank?.label || '';
        const rankColor = typeof rank === 'object' && rank?.color ? rank.color : '';
        if (rankLabel) {
          this.comboRankEl.textContent = rankLabel;
          this.comboRankEl.style.color = rankColor || '';
          this.comboRankEl.classList.remove('hidden');
        } else {
          this.comboRankEl.classList.add('hidden');
        }
      }
    } else {
      this.comboBadge.classList.add('hidden');
      if (this.comboRankEl) this.comboRankEl.classList.add('hidden');
    }
    this._lastCombo = combo;

    // Match timer (mm:ss)
    const sec = Math.max(0, Math.ceil(state.timer));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    this.timerEl.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;

    // Active Brawl Counter & Level 3 Boss Mode (#brawl-count)
    const lvl = state.level || 1;
    const isBossLevel = lvl >= 3;
    if (this.topCenterEl) {
      this.topCenterEl.classList.toggle('boss-mode', isBossLevel);
    }

    if (this.brawlCountEl) {
      const enemiesList = state.enemies || [];
      const activeCount =
        typeof state.activeCount === 'number'
          ? state.activeCount
          : enemiesList.filter((e) => e && e.state !== 'ko').length;

      if (isBossLevel) {
        this.brawlCountEl.classList.remove('hidden', 'cleared');
        this.brawlCountEl.classList.add('intense');
        this.brawlCountEl.textContent = activeCount > 0 ? 'LVL 3 · BOSS' : 'BOSS DEFEATED';
      } else if (activeCount > 0) {
        this.brawlCountEl.classList.remove('hidden', 'cleared');
        this.brawlCountEl.classList.toggle('intense', activeCount >= 3 || Boolean(state.policeChaos));
        const lvlLabel = lvl === 2 ? 'HELIOS' : 'LVL 1';
        this.brawlCountEl.textContent = state.policeChaos
          ? `🚨 POLICE RAID · ${activeCount}`
          : `${lvlLabel} · ${activeCount} FIGHTING`;
      } else if (enemiesList.length > 0) {
        this.brawlCountEl.classList.remove('hidden', 'intense');
        this.brawlCountEl.classList.add('cleared');
        this.brawlCountEl.textContent = `LVL ${lvl} CLEARED`;
      } else {
        this.brawlCountEl.classList.add('hidden');
      }
    }

    // Enemies (top center bars — switches to giant Boss Bar in Level 2!)
    const enemiesList = state.enemies || [];
    this.enemyBars.forEach((ui, idx) => {
      if (!ui || !ui.root) return;
      const en = enemiesList[idx];
      if (!en || (isBossLevel && idx > 0)) {
        ui.root.classList.add('hidden');
        return;
      }
      ui.root.classList.remove('hidden');
      ui.name.textContent = isBossLevel ? `👑 BOSS · ${en.profile.name}` : en.profile.name;
      const pct = Math.max(0, (en.hp / en.maxHp) * 100);
      ui.fill.style.width = `${pct}%`;
      ui.root.classList.toggle('ko', en.state === 'ko');
      ui.status.textContent = en.state === 'ko' ? 'KO' : en.bossCharging ? 'CHARGE!' : en.isDazed ? 'DAZED!' : '';
    });
  }
}
