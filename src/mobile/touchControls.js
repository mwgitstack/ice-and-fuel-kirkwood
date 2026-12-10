/**
 * Native-feeling multi-touch virtual controls for Last Call at Ice & Fuel.
 *
 * Exports:
 *  - isTouchDevice(): boolean
 *  - class TouchControls
 *      constructor({ onPunch, onShove, onDodge, onInteract, onCameraDrag, onFirstTouch })
 *      getMoveVector() -> { x: number, z: number }   // -1..1 (x: left-/right+, z: up-/down+)
 *      setVisible(bool)
 *      setHasBat(bool)
 *      setDazedNearby(bool)
 *      setGrabbing(bool)
 *      setContextAction(labelOrNull)
 *      isTouchActive() -> boolean
 *      setForceShow(bool)
 *      destroy()
 */

export function isTouchDevice() {
  if (typeof window === 'undefined') return false;
  const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  const hasTouch = 'ontouchstart' in window || (navigator.maxTouchPoints || 0) > 0;
  const narrow = window.innerWidth <= 900;
  return Boolean(coarse || hasTouch || narrow);
}

function pickActionIcon(label) {
  const upper = String(label || '').toUpperCase();
  if (upper.includes('PINT') || upper.includes('DRINK') || upper.includes('BEER') || upper.includes('COLD')) {
    return '🍺';
  }
  if (upper.includes('BAT')) return '🏏';
  if (upper.includes('SURF')) return '🏄';
  if (upper.includes('BAR') || upper.includes('SLIDE')) return '🍻';
  if (upper.includes('POOL') || upper.includes('TABLE')) return '🎱';
  if (upper.includes('JUKE')) return '🎵';
  if (upper.includes('THROW') || upper.includes('SLAM') || upper.includes('TAKEDOWN')) return '💥';
  return '⚡';
}

function triggerHaptic(pattern = 12) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore on browsers without vibration support (e.g. iOS Safari)
  }
}

export class TouchControls {
  constructor({
    onPunch = null,
    onShove = null,
    onDodge = null,
    onInteract = null,
    onCameraDrag = null,
    onFirstTouch = null,
  } = {}) {
    this.callbacks = {
      onPunch,
      onShove,
      onDodge,
      onInteract,
      onCameraDrag,
      onFirstTouch,
    };

    this.visible = false;
    this.forceShow = false;
    this.firstTouchFired = false;

    // Move thumbstick state
    this.stickPointerId = null;
    this.stickCenterX = 0;
    this.stickCenterY = 0;
    this.stickMaxRadius = 52;
    this.stickDeadzone = 0.14;
    this.moveVec = { x: 0, z: 0 };

    // Camera drag state
    this.camPointerId = null;
    this.camLastX = 0;

    // Dynamic button states
    this.hasBat = false;
    this.knockedDown = false;
    this.dazedNearby = false;
    this.isGrabbing = false;
    this.contextLabel = null;

    this._listeners = [];
    this._mediaQuery = null;

    this._mountDOM();
    this._bindEvents();
    this._updateDeviceClass();
    this._syncVisibility();
  }

  // --------------------------------------------------------------------------
  // Public API
  // --------------------------------------------------------------------------

  getMoveVector() {
    if (!this.visible) return { x: 0, z: 0 };
    return { x: this.moveVec.x, z: this.moveVec.z };
  }

  isTouchActive() {
    return this.forceShow || isTouchDevice();
  }

  setForceShow(enabled) {
    this.forceShow = Boolean(enabled);
    this._updateDeviceClass();
    this._syncVisibility();
  }

  setVisible(visible) {
    this.visible = Boolean(visible);
    if (!this.visible) {
      this._resetAllInputs();
    }
    this._syncVisibility();
  }

  setHasBat(hasBat) {
    const next = Boolean(hasBat);
    if (next === this.hasBat) return;
    this.hasBat = next;
    this._refreshPunchButton();
  }

  setKnockedDown(isKnockedDown) {
    const next = Boolean(isKnockedDown);
    if (next === this.knockedDown) return;
    this.knockedDown = next;
    this._refreshPunchButton();
  }

  _refreshPunchButton() {
    this.btnPunch.classList.toggle('tc-get-up', this.knockedDown);
    this.btnPunch.classList.toggle('tc-has-bat', !this.knockedDown && this.hasBat);
    if (this.knockedDown) {
      this.punchIconEl.textContent = '⬆️';
      this.punchLabelEl.textContent = 'GET UP!';
    } else if (this.hasBat) {
      this.punchIconEl.textContent = '🏏';
      this.punchLabelEl.textContent = 'BAT';
    } else {
      this.punchIconEl.textContent = '🥊';
      this.punchLabelEl.textContent = 'PUNCH';
    }
  }

  setDazedNearby(isDazed) {
    const next = Boolean(isDazed);
    if (next === this.dazedNearby) return;
    this.dazedNearby = next;
    this._refreshShoveButton();
  }

  setGrabbing(isGrabbing) {
    const next = Boolean(isGrabbing);
    if (next === this.isGrabbing) return;
    this.isGrabbing = next;
    this._refreshShoveButton();
  }

  setContextAction(labelOrNull) {
    const normalized = labelOrNull ? String(labelOrNull).trim() : null;
    if (normalized === this.contextLabel) return;
    this.contextLabel = normalized;

    if (normalized) {
      this.interactIconEl.textContent = pickActionIcon(normalized);
      this.interactLabelEl.textContent = normalized;
      this.btnInteract.classList.add('tc-context-active');
      this.btnInteract.classList.remove('tc-context-hidden');
      this.btnInteract.setAttribute('aria-hidden', 'false');
    } else {
      this.btnInteract.classList.remove('tc-context-active');
      this.btnInteract.classList.add('tc-context-hidden');
      this.btnInteract.setAttribute('aria-hidden', 'true');
    }
  }

  destroy() {
    this._resetAllInputs();
    for (const { target, type, handler, options } of this._listeners) {
      target.removeEventListener(type, handler, options);
    }
    this._listeners = [];
    if (this.root && this.root.parentNode) {
      this.root.parentNode.removeChild(this.root);
    }
  }

  // --------------------------------------------------------------------------
  // DOM Setup
  // --------------------------------------------------------------------------

  _mountDOM() {
    const existing = document.getElementById('touch-controls');
    if (existing) existing.remove();

    const root = document.createElement('div');
    root.id = 'touch-controls';
    root.className = 'touch-controls hidden';
    root.setAttribute('aria-label', 'Touch Controls');

    // Top/open-canvas horizontal swipe zone for camera rotation
    const camZone = document.createElement('div');
    camZone.className = 'tc-cam-zone';
    camZone.setAttribute('aria-hidden', 'true');
    root.appendChild(camZone);

    // Left floating thumbstick capture zone
    const moveZone = document.createElement('div');
    moveZone.className = 'tc-move-zone';

    const stickBase = document.createElement('div');
    stickBase.className = 'tc-stick-base';

    const stickRing = document.createElement('div');
    stickRing.className = 'tc-stick-ring';
    stickBase.appendChild(stickRing);

    const stickPuck = document.createElement('div');
    stickPuck.className = 'tc-stick-puck';
    stickBase.appendChild(stickPuck);

    const stickHint = document.createElement('span');
    stickHint.className = 'tc-stick-hint';
    stickHint.textContent = 'MOVE';
    stickBase.appendChild(stickHint);

    moveZone.appendChild(stickBase);
    root.appendChild(moveZone);

    // Right ergonomic arcade button cluster
    const actionPad = document.createElement('div');
    actionPad.className = 'tc-action-pad';

    // Dynamic contextual F-Action button (sits cleanly above the punch cluster)
    const btnInteract = document.createElement('button');
    btnInteract.type = 'button';
    btnInteract.className = 'tc-btn tc-btn-interact tc-context-hidden';
    btnInteract.setAttribute('aria-hidden', 'true');
    btnInteract.innerHTML = `
      <span class="tc-key-pill">F</span>
      <span class="tc-btn-icon">⚡</span>
      <span class="tc-btn-label">ACTION</span>
    `;
    actionPad.appendChild(btnInteract);

    // Lower arcade arc: SHOVE, DODGE, and primary PUNCH/BAT
    const arcadeCluster = document.createElement('div');
    arcadeCluster.className = 'tc-arcade-cluster';

    const btnShove = document.createElement('button');
    btnShove.type = 'button';
    btnShove.className = 'tc-btn tc-btn-shove';
    btnShove.setAttribute('aria-label', 'Shove or Grab');
    btnShove.innerHTML = `
      <span class="tc-btn-icon">✋</span>
      <span class="tc-btn-label">SHOVE</span>
    `;

    const btnDodge = document.createElement('button');
    btnDodge.type = 'button';
    btnDodge.className = 'tc-btn tc-btn-dodge';
    btnDodge.setAttribute('aria-label', 'Dodge');
    btnDodge.innerHTML = `
      <span class="tc-btn-icon">💨</span>
      <span class="tc-btn-label">DODGE</span>
    `;

    const btnPunch = document.createElement('button');
    btnPunch.type = 'button';
    btnPunch.className = 'tc-btn tc-btn-punch';
    btnPunch.setAttribute('aria-label', 'Punch');
    btnPunch.innerHTML = `
      <span class="tc-btn-icon">🥊</span>
      <span class="tc-btn-label">PUNCH</span>
    `;

    arcadeCluster.appendChild(btnShove);
    arcadeCluster.appendChild(btnDodge);
    arcadeCluster.appendChild(btnPunch);
    actionPad.appendChild(arcadeCluster);
    root.appendChild(actionPad);

    const mountTarget = document.getElementById('app') || document.body;
    mountTarget.appendChild(root);

    this.root = root;
    this.camZone = camZone;
    this.moveZone = moveZone;
    this.stickBase = stickBase;
    this.stickPuck = stickPuck;
    this.btnInteract = btnInteract;
    this.interactIconEl = btnInteract.querySelector('.tc-btn-icon');
    this.interactLabelEl = btnInteract.querySelector('.tc-btn-label');
    this.btnShove = btnShove;
    this.shoveIconEl = btnShove.querySelector('.tc-btn-icon');
    this.shoveLabelEl = btnShove.querySelector('.tc-btn-label');
    this.btnDodge = btnDodge;
    this.btnPunch = btnPunch;
    this.punchIconEl = btnPunch.querySelector('.tc-btn-icon');
    this.punchLabelEl = btnPunch.querySelector('.tc-btn-label');
  }

  // --------------------------------------------------------------------------
  // Event Binding
  // --------------------------------------------------------------------------

  _on(target, type, handler, options) {
    target.addEventListener(type, handler, options);
    this._listeners.push({ target, type, handler, options });
  }

  _bindEvents() {
    // Prevent iOS Safari pinch-zoom, pull-to-refresh, and context callouts during play
    this._on(
      this.root,
      'touchmove',
      (e) => {
        e.preventDefault();
      },
      { passive: false }
    );

    this._on(this.root, 'contextmenu', (e) => e.preventDefault());

    const blockGesture = (e) => {
      if (this.visible) e.preventDefault();
    };
    this._on(document, 'gesturestart', blockGesture, { passive: false });
    this._on(document, 'gesturechange', blockGesture, { passive: false });

    // Prevent double-tap zoom on touch controls
    let lastTapEnd = 0;
    this._on(
      this.root,
      'touchend',
      (e) => {
        const now = Date.now();
        if (now - lastTapEnd < 300) {
          e.preventDefault();
        }
        lastTapEnd = now;
      },
      { passive: false }
    );

    // Floating Left Thumbstick (multi-touch via Pointer Events)
    this._on(this.moveZone, 'pointerdown', (e) => this._onStickDown(e));
    this._on(this.moveZone, 'pointermove', (e) => this._onStickMove(e));
    this._on(this.moveZone, 'pointerup', (e) => this._onStickUp(e));
    this._on(this.moveZone, 'pointercancel', (e) => this._onStickUp(e));
    this._on(this.moveZone, 'lostpointercapture', (e) => this._onStickUp(e));

    // Top/Open Canvas Camera Swipe
    this._on(this.camZone, 'pointerdown', (e) => this._onCamDown(e));
    this._on(this.camZone, 'pointermove', (e) => this._onCamMove(e));
    this._on(this.camZone, 'pointerup', (e) => this._onCamUp(e));
    this._on(this.camZone, 'pointercancel', (e) => this._onCamUp(e));
    this._on(this.camZone, 'lostpointercapture', (e) => this._onCamUp(e));

    // Arcade Buttons (instant response on pointerdown)
    this._bindActionButton(this.btnPunch, () => {
      triggerHaptic(this.hasBat ? 18 : 12);
      this.callbacks.onPunch?.();
    });

    this._bindActionButton(this.btnShove, () => {
      triggerHaptic(this.isGrabbing ? 20 : 15);
      this.callbacks.onShove?.();
    });

    this._bindActionButton(this.btnDodge, () => {
      triggerHaptic(10);
      this.callbacks.onDodge?.();
    });

    this._bindActionButton(this.btnInteract, () => {
      if (!this.contextLabel) return;
      triggerHaptic([14, 24, 18]);
      this.callbacks.onInteract?.();
    });

    // Responsive detection on resize / orientation change
    const onResize = () => {
      this._updateDeviceClass();
      this._syncVisibility();
      if (this.stickPointerId !== null) {
        this._resetStick();
      }
    };
    this._on(window, 'resize', onResize);
    this._on(window, 'orientationchange', onResize);
    this._on(window, 'blur', () => this._resetAllInputs());

    if (typeof window.matchMedia === 'function') {
      this._mediaQuery = window.matchMedia('(pointer: coarse)');
      if (typeof this._mediaQuery.addEventListener === 'function') {
        this._on(this._mediaQuery, 'change', onResize);
      }
    }
  }

  _bindActionButton(btn, onPress) {
    let activePointer = null;

    this._on(btn, 'pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this._notifyFirstTouch();

      activePointer = e.pointerId;
      try {
        btn.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if capture is unavailable
      }
      btn.classList.add('pressed');
      onPress();
    });

    const release = (e) => {
      if (activePointer !== null && e.pointerId !== activePointer) return;
      activePointer = null;
      btn.classList.remove('pressed');
    };

    this._on(btn, 'pointerup', release);
    this._on(btn, 'pointercancel', release);
    this._on(btn, 'lostpointercapture', release);
  }

  _notifyFirstTouch() {
    if (!this.firstTouchFired) {
      this.firstTouchFired = true;
      this.callbacks.onFirstTouch?.();
    }
  }

  // --------------------------------------------------------------------------
  // Floating Thumbstick Logic
  // --------------------------------------------------------------------------

  _onStickDown(e) {
    if (this.stickPointerId !== null) return;
    e.preventDefault();
    this._notifyFirstTouch();

    this.stickPointerId = e.pointerId;
    try {
      this.moveZone.setPointerCapture(e.pointerId);
    } catch {
      // Ignore
    }

    const rect = this.moveZone.getBoundingClientRect();
    const baseRadius = Math.max(46, Math.min(62, (this.stickBase.offsetWidth || 116) * 0.5));
    this.stickMaxRadius = Math.round(baseRadius * 0.88);

    // Anchor floating stick right under the player's thumb (clamped cleanly inside moveZone)
    const pad = baseRadius + 8;
    const localX = Math.max(pad, Math.min(rect.width - pad, e.clientX - rect.left));
    const localY = Math.max(pad, Math.min(rect.height - pad, e.clientY - rect.top));

    this.stickCenterX = rect.left + localX;
    this.stickCenterY = rect.top + localY;

    this.stickBase.style.left = `${localX}px`;
    this.stickBase.style.top = `${localY}px`;
    this.stickBase.classList.add('floating', 'active');

    this._updateStickPosition(e.clientX, e.clientY);
  }

  _onStickMove(e) {
    if (e.pointerId !== this.stickPointerId) return;
    e.preventDefault();
    this._updateStickPosition(e.clientX, e.clientY);
  }

  _onStickUp(e) {
    if (this.stickPointerId === null) return;
    if (e && e.pointerId !== undefined && e.pointerId !== this.stickPointerId) return;
    this._resetStick();
  }

  _updateStickPosition(clientX, clientY) {
    const rawDx = clientX - this.stickCenterX;
    const rawDy = clientY - this.stickCenterY;
    const dist = Math.hypot(rawDx, rawDy);
    const maxR = this.stickMaxRadius;

    const clampedDist = Math.min(dist, maxR);
    const angle = dist > 0.001 ? Math.atan2(rawDy, rawDx) : 0;
    const puckX = Math.cos(angle) * clampedDist;
    const puckY = Math.sin(angle) * clampedDist;

    this.stickPuck.style.transform = `translate3d(${puckX.toFixed(1)}px, ${puckY.toFixed(1)}px, 0)`;

    const normMag = clampedDist / maxR;
    if (normMag <= this.stickDeadzone) {
      this.moveVec.x = 0;
      this.moveVec.z = 0;
    } else {
      // Smoothly remap (deadzone..1) -> (0..1) so movement has zero sudden jump
      const scaled = (normMag - this.stickDeadzone) / (1 - this.stickDeadzone);
      this.moveVec.x = Math.cos(angle) * scaled;
      this.moveVec.z = Math.sin(angle) * scaled;
    }
  }

  _resetStick() {
    this.stickPointerId = null;
    this.moveVec.x = 0;
    this.moveVec.z = 0;
    this.stickPuck.style.transform = 'translate3d(0px, 0px, 0px)';
    this.stickBase.classList.remove('active', 'floating');
    this.stickBase.style.left = '';
    this.stickBase.style.top = '';
  }

  // --------------------------------------------------------------------------
  // Camera Swipe Logic
  // --------------------------------------------------------------------------

  _onCamDown(e) {
    if (this.camPointerId !== null) return;
    e.preventDefault();
    this._notifyFirstTouch();

    this.camPointerId = e.pointerId;
    this.camLastX = e.clientX;
    try {
      this.camZone.setPointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  }

  _onCamMove(e) {
    if (e.pointerId !== this.camPointerId) return;
    e.preventDefault();
    const dx = e.clientX - this.camLastX;
    this.camLastX = e.clientX;
    if (Math.abs(dx) > 0.25) {
      this.callbacks.onCameraDrag?.(dx);
    }
  }

  _onCamUp(e) {
    if (this.camPointerId === null) return;
    if (e && e.pointerId !== undefined && e.pointerId !== this.camPointerId) return;
    this.camPointerId = null;
  }

  // --------------------------------------------------------------------------
  // State Helpers
  // --------------------------------------------------------------------------

  _refreshShoveButton() {
    this.btnShove.classList.remove('tc-pulse-grab', 'tc-pulse-throw');

    if (this.isGrabbing) {
      this.btnShove.classList.add('tc-pulse-throw');
      this.shoveIconEl.textContent = '💥';
      this.shoveLabelEl.textContent = 'THROW!';
    } else if (this.dazedNearby) {
      this.btnShove.classList.add('tc-pulse-grab');
      this.shoveIconEl.textContent = '🤼';
      this.shoveLabelEl.textContent = 'GRAB!';
    } else {
      this.shoveIconEl.textContent = '✋';
      this.shoveLabelEl.textContent = 'SHOVE';
    }
  }

  _resetAllInputs() {
    this._resetStick();
    this.camPointerId = null;
    this.btnPunch.classList.remove('pressed');
    this.btnShove.classList.remove('pressed');
    this.btnDodge.classList.remove('pressed');
    this.btnInteract.classList.remove('pressed');
  }

  _updateDeviceClass() {
    if (typeof document === 'undefined') return;
    const active = this.isTouchActive();
    document.documentElement.classList.toggle('is-touch-device', active);
  }

  _syncVisibility() {
    const show = this.visible && this.isTouchActive();
    this.root.classList.toggle('hidden', !show);
  }
}
