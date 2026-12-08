import { resetRoster, saveRoster } from '../config/roster.js';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Renders a crisp 128x128 avatar preview for any Kirkwood buddy,
 * capturing custom features like blue eyes, sunglasses, glasses, hair/hat, beard, grin, and shirt color
 * — or the buddy's uploaded face photo when present.
 */
function renderBuddyAvatar(buddy, imgEl) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');

  if (buddy.photoUrl) {
    const photo = new Image();
    photo.crossOrigin = 'anonymous';
    photo.onload = () => {
      const side = Math.min(photo.width, photo.height);
      const sx = (photo.width - side) * 0.5;
      const sy = (photo.height - side) * 0.35;
      ctx.drawImage(photo, sx, sy, side, side, 0, 0, 128, 128);
      imgEl.src = c.toDataURL('image/png');
    };
    photo.src = buddy.photoUrl;
    return;
  }

  const isFemale = buddy.gender === 'female';
  const skin = buddy.skinTone || '#e5b894';
  const hair = buddy.hairColor || '#2a1f1a';
  const beardColor = buddy.beardColor || hair;
  const shirt = buddy.shirtColor || '#38465e';
  const hatColor = buddy.hatColor || '#1f232c';

  // Warm tavern radial backdrop
  const bg = ctx.createRadialGradient(64, 48, 8, 64, 64, 84);
  bg.addColorStop(0, '#2c2530');
  bg.addColorStop(1, '#12141c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 128, 128);

  // Back curly hair volume (for female / curly characters)
  if (buddy.hairStyle === 'curly' && buddy.hat === 'none') {
    ctx.fillStyle = hair;
    const puffs = [
      [30, 56, 17],
      [98, 56, 17],
      [27, 74, 15],
      [101, 74, 15],
      [34, 90, 14],
      [94, 90, 14],
    ];
    for (const [px, py, pr] of puffs) {
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Shoulders & shirt
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(64, 124, 46, 26, 0, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = shirt;
  ctx.fill();

  // Subtle shirt pattern hint (plaid or graphic)
  ctx.clip();
  if (buddy.shirtPattern === 'plaid') {
    ctx.strokeStyle = buddy.plaidDark || 'rgba(0,0,0,0.32)';
    ctx.lineWidth = 4;
    for (let x = 20; x <= 112; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 96);
      ctx.lineTo(x, 128);
      ctx.stroke();
    }
    ctx.strokeStyle = buddy.plaidLight || 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(16, 114);
    ctx.lineTo(116, 114);
    ctx.stroke();
  } else if (buddy.shirtPattern === 'speckle') {
    ctx.fillStyle = buddy.speckleDot || '#dbc2cc';
    for (let i = 0; i < 24; i++) {
      const sx = 24 + ((i * 19) % 82);
      const sy = 102 + ((i * 11) % 24);
      ctx.beginPath();
      ctx.arc(sx, sy, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (buddy.shirtPattern === 'graphic' && buddy.graphicColor) {
    ctx.fillStyle = buddy.graphicColor;
    ctx.fillRect(42, 113, 44, 7);
  }
  ctx.restore();

  // Neck
  ctx.fillStyle = skin;
  ctx.fillRect(54, 88, 20, 18);
  ctx.fillStyle = 'rgba(0,0,0,0.14)';
  ctx.beginPath();
  ctx.ellipse(64, 93, 12, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ears
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(34, 62, 6, 9, 0, 0, Math.PI * 2);
  ctx.ellipse(94, 62, 6, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Head oval
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.ellipse(64, 60, 29, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle cheek blush
  ctx.fillStyle = isFemale ? 'rgba(215, 95, 100, 0.22)' : 'rgba(180, 90, 70, 0.12)';
  ctx.beginPath();
  ctx.arc(47, 68, 7, 0, Math.PI * 2);
  ctx.arc(81, 68, 7, 0, Math.PI * 2);
  ctx.fill();

  // Beard or 5-o'clock stubble
  if (buddy.beard && !isFemale) {
    ctx.fillStyle = beardColor;
    ctx.globalAlpha = 0.88;
    ctx.beginPath();
    ctx.moveTo(37, 68);
    ctx.quadraticCurveTo(40, 96, 64, 96);
    ctx.quadraticCurveTo(88, 96, 91, 68);
    ctx.quadraticCurveTo(78, 75, 64, 73);
    ctx.quadraticCurveTo(50, 75, 37, 68);
    ctx.fill();
    ctx.globalAlpha = 1;
  } else if (buddy.stubble && !isFemale) {
    ctx.fillStyle = beardColor;
    ctx.globalAlpha = 0.28;
    ctx.beginPath();
    ctx.moveTo(39, 70);
    ctx.quadraticCurveTo(42, 94, 64, 94);
    ctx.quadraticCurveTo(86, 94, 89, 70);
    ctx.quadraticCurveTo(76, 76, 64, 74);
    ctx.quadraticCurveTo(52, 76, 39, 70);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  // Eyebrows
  ctx.strokeStyle = hair;
  ctx.lineWidth = isFemale ? 2.4 : 3.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(43, 49);
  ctx.quadraticCurveTo(51, 46, 58, 49);
  ctx.moveTo(70, 49);
  ctx.quadraticCurveTo(77, 46, 85, 49);
  ctx.stroke();

  // Eyes (with custom iris color like Peps's blue eyes!)
  const drawEye = (ex) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, 58, 6.2, isFemale ? 4.8 : 4.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = buddy.eyeColor || (isFemale ? '#4a2e1b' : '#2c2f38');
    ctx.beginPath();
    ctx.arc(ex, 58, 3.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#101218';
    ctx.beginPath();
    ctx.arc(ex, 58, 1.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex + 1.2, 56.8, 1.0, 0, Math.PI * 2);
    ctx.fill();

    if (isFemale) {
      ctx.strokeStyle = '#1b110d';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(ex, 59, 6.2, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
    }
  };
  drawEye(51);
  drawEye(77);

  // Subtle nose contour
  ctx.strokeStyle = 'rgba(95, 52, 32, 0.35)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(64, 58);
  ctx.lineTo(62, 68);
  ctx.lineTo(66, 69);
  ctx.stroke();

  // Mouth / Big Grin
  if (buddy.smile === 'big') {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#5e2c24';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(53, 76);
    ctx.lineTo(75, 76);
    ctx.quadraticCurveTo(73, 86, 64, 86);
    ctx.quadraticCurveTo(55, 86, 53, 76);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.strokeStyle = isFemale ? '#b8464d' : buddy.beard ? '#e0b09a' : '#613026';
    ctx.lineWidth = isFemale ? 2.8 : 2.4;
    ctx.beginPath();
    ctx.moveTo(54, 78);
    ctx.quadraticCurveTo(64, 83, 74, 78);
    ctx.stroke();
  }

  // Sunglasses (Frey!) or Glasses (Chip Harness, Kowieski, Gus)
  if (buddy.sunglasses) {
    ctx.fillStyle = '#11131a';
    ctx.strokeStyle = '#07080b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(38, 51, 23, 14, 4);
    ctx.roundRect(67, 51, 23, 14, 4);
    ctx.fill();
    ctx.stroke();
    // Bridge + arms
    ctx.beginPath();
    ctx.moveTo(61, 56);
    ctx.lineTo(67, 56);
    ctx.moveTo(35, 55);
    ctx.lineTo(38, 55);
    ctx.moveTo(90, 55);
    ctx.lineTo(93, 55);
    ctx.stroke();
    // Cool lens reflection sheen
    ctx.strokeStyle = 'rgba(130, 215, 255, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(43, 62);
    ctx.lineTo(50, 54);
    ctx.moveTo(72, 62);
    ctx.lineTo(79, 54);
    ctx.stroke();
  } else if (buddy.glasses) {
    ctx.strokeStyle = '#16161b';
    ctx.lineWidth = 2.4;
    ctx.fillStyle = 'rgba(205, 238, 255, 0.14)';
    ctx.beginPath();
    ctx.roundRect(40, 51, 21, 14, 3);
    ctx.roundRect(67, 51, 21, 14, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(61, 57);
    ctx.lineTo(67, 57);
    ctx.stroke();
  }

  // Hair or Hat on top
  if (buddy.hat === 'beanie') {
    ctx.fillStyle = hatColor;
    ctx.beginPath();
    ctx.ellipse(64, 35, 31, 20, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(33, 32, 62, 11);
    // Ribbed cuff highlight
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(33, 39, 62, 4);
  } else if (buddy.hat === 'cap') {
    ctx.fillStyle = hatColor;
    ctx.beginPath();
    ctx.ellipse(64, 36, 30, 18, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(34, 34, 60, 7);
    // Cap brim
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.ellipse(64, 41, 34, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = hair;
    if (buddy.hairStyle === 'curly') {
      const topCurls = [
        [42, 34, 13],
        [55, 27, 14],
        [69, 27, 14],
        [84, 34, 13],
        [35, 44, 11],
        [93, 44, 11],
      ];
      for (const [cx, cy, cr] of topCurls) {
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (buddy.hairStyle === 'swept' || buddy.hairStyle === 'wavy') {
      ctx.beginPath();
      ctx.moveTo(34, 50);
      ctx.quadraticCurveTo(34, 21, 66, 22);
      ctx.quadraticCurveTo(95, 23, 94, 50);
      ctx.quadraticCurveTo(82, 35, 62, 38);
      ctx.quadraticCurveTo(46, 36, 34, 50);
      ctx.closePath();
      ctx.fill();
      // Subtle highlight wave
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(46, 30);
      ctx.quadraticCurveTo(64, 25, 82, 31);
      ctx.stroke();
    } else {
      // Short hair crop
      ctx.beginPath();
      ctx.ellipse(64, 36, 29, 15, 0, Math.PI, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(35, 46);
      ctx.quadraticCurveTo(50, 32, 64, 34);
      ctx.quadraticCurveTo(78, 32, 93, 46);
      ctx.lineTo(93, 35);
      ctx.lineTo(35, 35);
      ctx.closePath();
      ctx.fill();
    }
  }

  imgEl.src = c.toDataURL('image/png');
}

/**
 * Interactive Buddy Roster & Photo Upload Modal
 * Lets the user choose any Kirkwood buddy to play as, rename buddies, pick shirt/hat styles,
 * and upload real face photos with live preview and instant 3D head texture updates!
 */
export class RosterModal {
  constructor(roster, onUpdate, onSelectPlayable = null) {
    this.roster = roster;
    this.onUpdate = onUpdate;
    this.onSelectPlayable = onSelectPlayable;
    this.selectedPlayableId = roster.find((b) => b.role === 'player')?.id || 'player';

    this.modal = document.getElementById('roster-modal');
    this.grid = document.getElementById('roster-grid');
    this.btnClose = document.getElementById('btn-close-roster');
    this.btnApply = document.getElementById('btn-apply-roster');
    this.btnReset = document.getElementById('btn-reset-roster');

    this.btnClose.addEventListener('click', () => this.close());
    this.btnApply.addEventListener('click', () => this.close());
    this.btnReset.addEventListener('click', () => {
      const fresh = resetRoster();
      this.roster.splice(0, this.roster.length, ...fresh);
      this.selectedPlayableId = this.roster.find((b) => b.role === 'player')?.id || 'player';
      if (this.onSelectPlayable) {
        this.onSelectPlayable(this.selectedPlayableId);
      }
      this.render();
      this.onUpdate(this.roster);
    });
  }

  setSelectedPlayable(buddyId) {
    if (!buddyId) return;
    this.selectedPlayableId = buddyId;
    if (this.isOpen()) {
      this.render();
    }
  }

  getSelectedPlayable() {
    return this.selectedPlayableId;
  }

  open() {
    this.render();
    this.modal.classList.remove('hidden');
  }

  close() {
    saveRoster(this.roster);
    this.onUpdate(this.roster);
    this.modal.classList.add('hidden');
  }

  isOpen() {
    return !this.modal.classList.contains('hidden');
  }

  render() {
    this.grid.innerHTML = '';

    this.roster.forEach((buddy) => {
      const isBartender = buddy.role === 'bartender';
      const isPlayableSelected = !isBartender && buddy.id === this.selectedPlayableId;

      const card = document.createElement('div');
      card.className = `buddy-card${isPlayableSelected ? ' is-playable' : ''}`;
      card.dataset.buddyId = buddy.id;

      const roleClass = isPlayableSelected
        ? 'role-player'
        : buddy.role === 'player'
        ? 'role-player'
        : buddy.role === 'enemy'
        ? 'role-enemy'
        : isBartender
        ? 'role-bartender'
        : 'role-regular';

      const roleLabel = isPlayableSelected
        ? 'You (Playing)'
        : buddy.role === 'player'
        ? 'Kirkwood OG'
        : buddy.role === 'enemy'
        ? 'Rival Buddy'
        : isBartender
        ? 'Bartender'
        : 'Bar Regular';

      const playAsHtml = isBartender
        ? ''
        : `
          <div class="buddy-card-actions">
            <button type="button" class="btn-play-as${isPlayableSelected ? ' active' : ''}" data-play-as="${escapeHtml(buddy.id)}">
              ${isPlayableSelected ? '⭐ Playing As' : '🎮 Play As'}
            </button>
          </div>
        `;

      card.innerHTML = `
        <div class="buddy-card-top">
          <img class="buddy-avatar" alt="${escapeHtml(buddy.name)}" />
          <div style="flex:1; min-width:0;">
            <span class="buddy-role-pill ${roleClass}">${roleLabel}</span>
            <div class="buddy-field">
              <input type="text" maxlength="20" value="${escapeHtml(buddy.name)}" class="input-name" />
            </div>
          </div>
        </div>
        ${buddy.tagline ? `<div class="buddy-tagline" title="${escapeHtml(buddy.tagline)}">${escapeHtml(buddy.tagline)}</div>` : ''}
        <div class="buddy-colors">
          <label>Shirt <input type="color" value="${escapeHtml(buddy.shirtColor)}" class="input-shirt" /></label>
          <label>Hat
            <select class="input-hat" style="background:#1d1f28;color:#fff;border:1px solid rgba(255,255,255,0.2);border-radius:4px;padding:2px 5px;font-size:11px;">
              <option value="none" ${buddy.hat === 'none' ? 'selected' : ''}>None</option>
              <option value="cap" ${buddy.hat === 'cap' ? 'selected' : ''}>Cap</option>
              <option value="beanie" ${buddy.hat === 'beanie' ? 'selected' : ''}>Beanie</option>
            </select>
          </label>
        </div>
        ${playAsHtml}
        <label class="photo-upload-label">
          📷 ${buddy.photoUrl ? 'Change Face Photo' : 'Upload Buddy Photo'}
          <input type="file" accept="image/*" class="input-photo" />
        </label>
      `;

      const imgEl = card.querySelector('.buddy-avatar');
      renderBuddyAvatar(buddy, imgEl);

      const playAsBtn = card.querySelector('.btn-play-as');
      if (playAsBtn) {
        playAsBtn.addEventListener('click', () => {
          this.selectedPlayableId = buddy.id;
          if (this.onSelectPlayable) {
            this.onSelectPlayable(buddy.id);
          }
          this.render();
        });
      }

      card.querySelector('.input-name').addEventListener('input', (e) => {
        buddy.name = e.target.value.toUpperCase() || 'BUDDY';
        this.onUpdate(this.roster);
      });

      card.querySelector('.input-shirt').addEventListener('input', (e) => {
        buddy.shirtColor = e.target.value;
        renderBuddyAvatar(buddy, imgEl);
        this.onUpdate(this.roster);
      });

      card.querySelector('.input-hat').addEventListener('change', (e) => {
        buddy.hat = e.target.value;
        renderBuddyAvatar(buddy, imgEl);
        this.onUpdate(this.roster);
      });

      card.querySelector('.input-photo').addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          // Downscale to crisp 256x256 JPEG so localStorage persists smoothly
          const tmp = new Image();
          tmp.onload = () => {
            const c = document.createElement('canvas');
            c.width = 256;
            c.height = 256;
            const cx = c.getContext('2d');
            const side = Math.min(tmp.width, tmp.height);
            cx.drawImage(tmp, (tmp.width - side) / 2, (tmp.height - side) * 0.35, side, side, 0, 0, 256, 256);
            buddy.photoUrl = c.toDataURL('image/jpeg', 0.85);
            renderBuddyAvatar(buddy, imgEl);
            saveRoster(this.roster);
            this.onUpdate(this.roster);
            card.querySelector('.photo-upload-label').childNodes[0].textContent = '📷 Change Face Photo';
          };
          tmp.src = reader.result;
        };
        reader.readAsDataURL(file);
      });

      this.grid.appendChild(card);
    });
  }
}
