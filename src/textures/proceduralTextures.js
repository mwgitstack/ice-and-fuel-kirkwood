import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function finalizeTexture(canvas, repeatX = 1, repeatY = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** Scuffed dark oak tavern hardwood floor */
export function createWoodFloorTextures() {
  const w = 512;
  const h = 512;
  const colorC = makeCanvas(w, h);
  const ctx = colorC.getContext('2d');
  const roughC = makeCanvas(w, h);
  const rctx = roughC.getContext('2d');

  ctx.fillStyle = '#2d1c12';
  ctx.fillRect(0, 0, w, h);
  rctx.fillStyle = '#777';
  rctx.fillRect(0, 0, w, h);

  const planks = 8;
  const ph = h / planks;
  for (let i = 0; i < planks; i++) {
    const y = i * ph;
    const tone = 38 + ((i * 19) % 20);
    ctx.fillStyle = `rgb(${tone + 26}, ${tone + 6}, ${tone - 8})`;
    ctx.fillRect(0, y + 1, w, ph - 2);

    // Subtle wood grain
    for (let g = 0; g < 18; g++) {
      const gy = y + Math.random() * ph;
      ctx.strokeStyle = `rgba(18, 10, 5, ${0.08 + Math.random() * 0.14})`;
      ctx.lineWidth = 1 + Math.random() * 1.6;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(w * 0.3, gy + (Math.random() - 0.5) * 6, w * 0.7, gy + (Math.random() - 0.5) * 6, w, gy);
      ctx.stroke();
    }

    // Plank seam
    ctx.fillStyle = 'rgba(10, 5, 3, 0.75)';
    ctx.fillRect(0, y, w, 2);
    const splitX = ((i * 173 + 91) % (w - 80)) + 40;
    ctx.fillRect(splitX, y, 2, ph);

    // Roughness variation (polished sheen with scuffs)
    const rVal = 85 + ((i * 23) % 45);
    rctx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
    rctx.fillRect(0, y + 1, w, ph - 2);
  }

  // Bar scuffs, warm varnish streaks & subtle spilled-beer glossy sheen patches
  for (let s = 0; s < 44; s++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const rad = 10 + Math.random() * 28;
    const isSpillGloss = s % 3 === 0;
    ctx.fillStyle = isSpillGloss ? 'rgba(95, 55, 22, 0.14)' : 'rgba(20, 12, 8, 0.11)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();

    // Low roughness (dark gray) = warm glossy varnish / damp spill catching pendant & neon lights
    rctx.fillStyle = isSpillGloss ? 'rgba(24,24,24,0.52)' : 'rgba(165,165,165,0.22)';
    rctx.beginPath();
    rctx.arc(x, y, rad, 0, Math.PI * 2);
    rctx.fill();
  }

  // Polished hardwood traffic-lane varnish highlight bands along the planks
  for (let v = 0; v < 5; v++) {
    const vy = (v + 0.5) * (h / 5);
    const vGrad = rctx.createLinearGradient(0, vy - 18, 0, vy + 18);
    vGrad.addColorStop(0, 'rgba(42,42,42,0)');
    vGrad.addColorStop(0.5, 'rgba(32,32,32,0.34)');
    vGrad.addColorStop(1, 'rgba(42,42,42,0)');
    rctx.fillStyle = vGrad;
    rctx.fillRect(0, vy - 18, w, 36);
  }

  return {
    map: finalizeTexture(colorC, 4, 4, true),
    roughnessMap: finalizeTexture(roughC, 4, 4, false),
  };
}

/** Honey-oak vertical beadboard wainscoting (Ice & Fuel dining room lower walls) */
export function createWainscotingTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#8b572a';
  ctx.fillRect(0, 0, 512, 256);

  const boards = 16;
  const bw = 512 / boards;
  for (let i = 0; i < boards; i++) {
    const x = i * bw;
    const shade = ((i * 13) % 18) - 9;
    ctx.fillStyle = `rgb(${142 + shade}, ${88 + Math.round(shade * 0.6)}, ${42 + Math.round(shade * 0.4)})`;
    ctx.fillRect(x + 1, 0, bw - 2, 256);

    // Vertical wood grain streaks
    for (let g = 0; g < 6; g++) {
      ctx.fillStyle = 'rgba(60, 30, 10, 0.12)';
      ctx.fillRect(x + 3 + Math.random() * (bw - 6), 0, 1.5, 256);
    }

    // Groove shadow
    ctx.fillStyle = 'rgba(35, 16, 6, 0.72)';
    ctx.fillRect(x, 0, 2, 256);
    ctx.fillStyle = 'rgba(220, 165, 100, 0.18)';
    ctx.fillRect(x + 2, 0, 1.5, 256);
  }

  // Top chair rail highlight & bottom baseboard
  ctx.fillStyle = '#6c3f1c';
  ctx.fillRect(0, 0, 512, 16);
  ctx.fillStyle = '#532f14';
  ctx.fillRect(0, 236, 512, 20);

  return finalizeTexture(c, 5, 1, true);
}

/** Painted pub plaster wall (Crimson for dining room, Slate-Teal for bar area) */
export function createWallTexture(baseHex, accentHex) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 450; i++) {
    ctx.fillStyle = i % 2 === 0 ? accentHex : 'rgba(0,0,0,0.06)';
    ctx.globalAlpha = 0.08 + Math.random() * 0.08;
    ctx.beginPath();
    ctx.arc(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 18, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 3, 2, true);
}

/** Matte black acoustic-tile pub ceiling */
export function createCeilingTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#15171b';
  ctx.fillRect(0, 0, 256, 256);

  // Grid tiles
  ctx.strokeStyle = '#0c0d10';
  ctx.lineWidth = 4;
  for (let x = 0; x <= 256; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  for (let y = 0; y <= 256; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  // Subtle speckle
  for (let i = 0; i < 300; i++) {
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  return finalizeTexture(c, 6, 4, true);
}

/** Glossy varnished dark oak bar countertop */
export function createBarTopTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#5a3319');
  grad.addColorStop(0.5, '#6e3f1f');
  grad.addColorStop(1, '#482712');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  for (let i = 0; i < 65; i++) {
    ctx.strokeStyle = `rgba(30, 14, 5, ${0.12 + Math.random() * 0.16})`;
    ctx.lineWidth = 1 + Math.random() * 2;
    const y = Math.random() * 256;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + (Math.random() - 0.5) * 14, 340, y + (Math.random() - 0.5) * 14, 512, y);
    ctx.stroke();
  }

  // Subtle glass ring marks
  for (let r = 0; r < 10; r++) {
    ctx.strokeStyle = 'rgba(255, 225, 180, 0.08)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(40 + Math.random() * 430, 40 + Math.random() * 170, 14 + Math.random() * 6, 0, Math.PI * 2);
    ctx.stroke();
  }
  return finalizeTexture(c, 2, 1, true);
}

/** Dark teal/charcoal speckled laminate dining table (just like the Yelp photos!) */
export function createTableTopTexture(isTeal = true) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = isTeal ? '#2c4c4f' : '#2f3337';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 650; i++) {
    ctx.fillStyle =
      i % 3 === 0 ? 'rgba(220,235,235,0.16)' : i % 3 === 1 ? 'rgba(10,15,18,0.28)' : 'rgba(130,180,185,0.12)';
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 2, 2 + Math.random() * 2);
  }
  // Thin black rubber edge border
  ctx.strokeStyle = '#141517';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 246, 246);

  return finalizeTexture(c, 1, 1, true);
}

/** Vintage "KIRKWOOD ICE & FUEL CO." back-bar etched mirror & emblem sign */
export function createIceAndFuelSignTexture() {
  const c = makeCanvas(512, 220);
  const ctx = c.getContext('2d');

  // Smoked mirror backing
  const grad = ctx.createLinearGradient(0, 0, 512, 220);
  grad.addColorStop(0, '#141b22');
  grad.addColorStop(0.5, '#212d38');
  grad.addColorStop(1, '#121820');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 220);

  // Brass frame border
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 496, 204);
  ctx.strokeStyle = '#f5d27a';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, 476, 184);

  // Header
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5d27a';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.fillText('KIRKWOOD, MISSOURI · 215 N KIRKWOOD RD', 256, 56);

  // Icy-blue "ICE" + golden "&" + fiery-orange "FUEL" emblem!
  const iceGrad = ctx.createLinearGradient(0, 74, 0, 140);
  iceGrad.addColorStop(0, '#eefcff');
  iceGrad.addColorStop(0.55, '#78dbff');
  iceGrad.addColorStop(1, '#2684cc');
  ctx.fillStyle = iceGrad;
  ctx.font = '900 66px Impact, sans-serif';
  ctx.shadowColor = 'rgba(110, 215, 255, 0.85)';
  ctx.shadowBlur = 16;
  ctx.fillText('ICE', 132, 134);

  ctx.fillStyle = '#f5b942';
  ctx.font = 'italic 900 46px Georgia, serif';
  ctx.shadowColor = 'rgba(245, 185, 66, 0.75)';
  ctx.shadowBlur = 12;
  ctx.fillText('&', 226, 130);

  const fuelGrad = ctx.createLinearGradient(0, 74, 0, 140);
  fuelGrad.addColorStop(0, '#ffe87a');
  fuelGrad.addColorStop(0.55, '#ff8a26');
  fuelGrad.addColorStop(1, '#d62820');
  ctx.fillStyle = fuelGrad;
  ctx.font = '900 66px Impact, sans-serif';
  ctx.shadowColor = 'rgba(255, 120, 40, 0.85)';
  ctx.shadowBlur = 16;
  ctx.fillText('FUEL', 354, 134);

  ctx.shadowBlur = 0;
  ctx.fillStyle = '#f5d27a';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('CO. · COLD BEER · BURGERS · GOOD TIMES', 256, 178);

  return finalizeTexture(c, 1, 1, true);
}

/** Glowing Neon Beer Sign generator */
export function createNeonSignTexture(title, subtitle, primaryColor, secondaryColor) {
  const c = makeCanvas(384, 192);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#090a0e';
  ctx.fillRect(0, 0, 384, 192);

  // Outer neon border
  ctx.strokeStyle = secondaryColor;
  ctx.lineWidth = 6;
  ctx.shadowColor = secondaryColor;
  ctx.shadowBlur = 18;
  ctx.strokeRect(16, 16, 352, 160);

  // Main script text
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = primaryColor;
  ctx.shadowColor = primaryColor;
  ctx.shadowBlur = 22;
  ctx.font = 'italic 900 52px Georgia, serif';
  ctx.fillText(title, 192, 102);
  ctx.lineWidth = 2;
  ctx.strokeText(title, 192, 102);

  ctx.shadowColor = secondaryColor;
  ctx.shadowBlur = 14;
  ctx.fillStyle = secondaryColor;
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(subtitle, 192, 146);

  return finalizeTexture(c, 1, 1, true);
}

/** Iconic tall yellow "SOL" surfboard standing in the red dining corner of Ice & Fuel */
export function createSurfboardTexture() {
  const c = makeCanvas(256, 512);
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 256, 512);
  grad.addColorStop(0, '#ffe14d');
  grad.addColorStop(0.5, '#f4bc24');
  grad.addColorStop(1, '#e89b14');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  // Red center racing stripe
  ctx.fillStyle = '#c82820';
  ctx.fillRect(114, 0, 28, 512);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(108, 0, 6, 512);
  ctx.fillRect(142, 0, 6, 512);

  // Sunburst medallion
  ctx.save();
  ctx.translate(128, 190);
  ctx.fillStyle = '#d92b24';
  ctx.beginPath();
  ctx.arc(0, 0, 70, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff5c0';
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.fillStyle = '#fff8d4';
  ctx.font = '900 58px Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SOL', 0, 4);
  ctx.restore();

  return finalizeTexture(c, 1, 1, true);
}

/** Bar Specials Chalkboard */
export function createChalkboardTexture() {
  const c = makeCanvas(384, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#181c1a';
  ctx.fillRect(0, 0, 384, 256);

  // Dusty chalk smudge
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  for (let i = 0; i < 40; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * 384, Math.random() * 256, 15 + Math.random() * 30, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = '#6c4524';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 370, 242);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8d36b';
  ctx.font = 'bold 26px "Comic Sans MS", cursive, sans-serif';
  ctx.fillText('~ ICE & FUEL SPECIALS ~', 192, 52);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#ebeae2';
  ctx.font = '20px "Comic Sans MS", cursive, sans-serif';
  ctx.fillText('• HOT WINGS (12) ........ $12', 36, 98);
  ctx.fillText('• TOASTED RAVS .......... $8', 36, 132);
  ctx.fillText('• BUSCH LIGHT PINT ...... $3.50', 36, 166);
  ctx.fillText('• KIRKWOOD BURGER ....... $11', 36, 200);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff8b73';
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText('LAST CALL 1:30 AM — SETTLE YOUR TAB!', 192, 232);

  return finalizeTexture(c, 1, 1, true);
}

/** Internal helper to paint a single live frame of St. Louis sports TV */
function drawSportsTVFrame(ctx, variant, t) {
  const W = 384;
  const H = 216;
  const liveBlink = Math.sin(t * 5.2) > -0.15;

  if (variant === 'hockey') {
    // Upper arena stands + ice sheet
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0a1936');
    g.addColorStop(0.28, '#173466');
    g.addColorStop(0.32, '#e4eff8');
    g.addColorStop(1, '#b6d3ec');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Subtle crowd flicker dots in stands
    for (let i = 0; i < 24; i++) {
      const cx = (i * 17 + 8) % W;
      const cy = 48 + ((i * 7) % 16);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,212,72,0.45)' : i % 3 === 1 ? 'rgba(255,255,255,0.3)' : 'rgba(40,120,255,0.4)';
      ctx.fillRect(cx, cy, 4, 4);
    }

    // Dasher board yellow kickplate
    ctx.fillStyle = '#e5b82e';
    ctx.fillRect(0, 68, W, 5);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 62, W, 6);

    // Red center line & blue zones
    ctx.strokeStyle = '#c82828';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(192, 73);
    ctx.lineTo(192, H);
    ctx.stroke();

    ctx.strokeStyle = '#1a4ea8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(106, 73);
    ctx.lineTo(106, H);
    ctx.moveTo(278, 73);
    ctx.lineTo(278, H);
    ctx.stroke();

    // Center faceoff circle + goal creases
    ctx.strokeStyle = 'rgba(26, 78, 168, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(192, 142, 34, 20, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(120, 190, 245, 0.7)';
    ctx.strokeStyle = '#c82828';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(28, 142, 18, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(356, 142, 18, Math.PI / 2, Math.PI * 1.5);
    ctx.fill();
    ctx.stroke();

    // Moving puck + subtle streak
    const puckX = 192 + Math.sin(t * 1.55) * 126 + Math.cos(t * 3.1) * 18;
    const puckY = 142 + Math.cos(t * 2.15) * 42;
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(puckX - Math.cos(t * 1.55) * 18, puckY + Math.sin(t * 2.15) * 10);
    ctx.lineTo(puckX, puckY);
    ctx.stroke();

    // Animated Blues (navy/gold) & Hawks (red/white) skaters chasing play
    for (let i = 0; i < 8; i++) {
      const isBlues = i < 4;
      const lane = i % 4;
      const phase = t * (0.9 + lane * 0.22) + i * 1.35;
      const sx = 64 + ((lane * 84 + Math.sin(phase) * 46 + (isBlues ? 0 : 28)) % 268);
      const sy = 104 + lane * 24 + Math.cos(phase * 1.3) * 14;

      // Ice shadow
      ctx.fillStyle = 'rgba(20, 45, 80, 0.25)';
      ctx.beginPath();
      ctx.ellipse(sx, sy + 5, 7, 3, 0, 0, Math.PI * 2);
      ctx.fill();

      // Jersey body
      ctx.fillStyle = isBlues ? '#003087' : '#d62828';
      ctx.beginPath();
      ctx.arc(sx, sy, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isBlues ? '#fcb514' : '#ffffff';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    // Puck dot on top
    ctx.fillStyle = '#111111';
    ctx.beginPath();
    ctx.arc(puckX, puckY, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Live Broadcast Scorebug
    ctx.fillStyle = 'rgba(8, 12, 22, 0.92)';
    ctx.fillRect(12, 12, 232, 32);
    ctx.fillStyle = '#003087';
    ctx.fillRect(12, 12, 6, 32);
    ctx.fillStyle = '#fcb514';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'left';
    const secs = 59 - (Math.floor(t) % 60);
    const clockStr = `04:${secs < 10 ? '0' : ''}${secs}`;
    ctx.fillText(`STL 4 - 2 CHI  3RD ${clockStr}`, 24, 33);

    // Blinking LIVE indicator
    ctx.fillStyle = 'rgba(8, 12, 22, 0.9)';
    ctx.fillRect(W - 68, 12, 56, 24);
    ctx.fillStyle = liveBlink ? '#ff3333' : '#661818';
    ctx.beginPath();
    ctx.arc(W - 56, 24, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('LIVE', W - 46, 28);
  } else {
    // Cardinals night game at Busch Stadium
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0a1428');
    g.addColorStop(0.36, '#183258');
    g.addColorStop(0.38, '#287535');
    g.addColorStop(1, '#1a4f23');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Stadium floodlight glow halos
    for (const lx of [76, 192, 308]) {
      const lg = ctx.createRadialGradient(lx, 36, 2, lx, 36, 36);
      lg.addColorStop(0, 'rgba(255, 250, 220, 0.55)');
      lg.addColorStop(1, 'rgba(255, 250, 220, 0)');
      ctx.fillStyle = lg;
      ctx.fillRect(lx - 36, 0, 72, 72);
    }

    // Outfield wall + mowed grass stripes
    ctx.fillStyle = '#15441e';
    for (let x = 0; x < W; x += 36) {
      ctx.fillRect(x, 82, 18, H - 82);
    }
    ctx.fillStyle = '#0d2e17';
    ctx.fillRect(0, 74, W, 10);
    ctx.fillStyle = '#f2c94c';
    ctx.fillRect(0, 73, W, 2);

    // Infield dirt diamond + bases
    ctx.fillStyle = '#b48752';
    ctx.beginPath();
    ctx.moveTo(192, 104);
    ctx.lineTo(274, 152);
    ctx.lineTo(192, 200);
    ctx.lineTo(110, 152);
    ctx.closePath();
    ctx.fill();

    // Inner grass
    ctx.fillStyle = '#256e32';
    ctx.beginPath();
    ctx.moveTo(192, 118);
    ctx.lineTo(250, 152);
    ctx.lineTo(192, 186);
    ctx.lineTo(134, 152);
    ctx.closePath();
    ctx.fill();

    // Pitcher's mound & white base plates
    ctx.fillStyle = '#b48752';
    ctx.beginPath();
    ctx.arc(192, 152, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    for (const [bx, by] of [[192, 107], [268, 152], [116, 152], [192, 196]]) {
      ctx.fillRect(bx - 3.5, by - 3.5, 7, 7);
    }

    // Animated pitch cycle (0..3.2s): windup -> pitch to home -> crack & flyball!
    const cycle = t % 3.2;
    const pitcherY = 152 + (cycle < 0.6 ? Math.sin(cycle * 10) * 2.5 : 0);
    // Pitcher (Cardinals red) & Batter
    ctx.fillStyle = '#d62828';
    ctx.beginPath();
    ctx.arc(192, pitcherY, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(182, 196, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Fielders gently shifting
    ctx.fillStyle = '#1b4799';
    for (const [fx, fy, ph] of [[126, 126, 0], [258, 126, 1.5], [192, 92, 2.4]]) {
      ctx.beginPath();
      ctx.arc(fx + Math.sin(t * 1.4 + ph) * 6, fy, 4.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ball trajectory!
    if (cycle >= 0.6 && cycle < 1.3) {
      const p = (cycle - 0.6) / 0.7;
      const ballY = 152 + p * 44;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(192, ballY, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (cycle >= 1.3 && cycle < 2.4) {
      const p = (cycle - 1.3) / 1.1;
      const ballX = 192 + p * 78;
      const ballY = 196 - p * 98 - Math.sin(p * Math.PI) * 24;
      ctx.strokeStyle = 'rgba(255,255,210,0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(192, 196);
      ctx.lineTo(ballX, ballY);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ballX, ballY, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Runner dashing toward 1st base!
      const rx = 192 + p * 74;
      const ry = 196 - p * 44;
      ctx.fillStyle = '#ff3b3b';
      ctx.beginPath();
      ctx.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Scorebug with live base-runner diamond
    ctx.fillStyle = 'rgba(10, 10, 18, 0.92)';
    ctx.fillRect(12, 12, 240, 32);
    ctx.fillStyle = '#c81d25';
    ctx.fillRect(12, 12, 6, 32);
    ctx.fillStyle = '#ff6b6b';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('STL 6 - 3 CHC  BOT 8', 24, 33);

    // Base runner mini-diamond on scorebug
    const runnerOnFirst = cycle >= 1.8;
    ctx.fillStyle = runnerOnFirst ? '#ffd447' : '#4a5568';
    ctx.fillRect(236, 24, 6, 6);
    ctx.fillStyle = '#ffd447';
    ctx.fillRect(228, 17, 6, 6);
    ctx.fillStyle = '#4a5568';
    ctx.fillRect(220, 24, 6, 6);

    // Blinking LIVE badge
    ctx.fillStyle = 'rgba(10, 10, 18, 0.9)';
    ctx.fillRect(W - 68, 12, 56, 24);
    ctx.fillStyle = liveBlink ? '#ff3333' : '#661818';
    ctx.beginPath();
    ctx.arc(W - 56, 24, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('LIVE', W - 46, 28);
  }

  // Subtle scanlines & screen gloss diagonal
  ctx.fillStyle = 'rgba(255,255,255,0.045)';
  for (let y = 0; y < H; y += 4) ctx.fillRect(0, y, W, 1);
}

/** Static Sports TV Screen (kept for backwards compatibility) */
export function createSportsTVTexture(variant = 'hockey') {
  const c = makeCanvas(384, 216);
  const ctx = c.getContext('2d');
  drawSportsTVFrame(ctx, variant, 0.8);
  return finalizeTexture(c, 1, 1, true);
}

/** Live-Animated Sports TV Texture Controller (throttled ~10 FPS for mobile 60 FPS!) */
export function createAnimatedSportsTV(variant = 'hockey') {
  const c = makeCanvas(384, 216);
  const ctx = c.getContext('2d');
  drawSportsTVFrame(ctx, variant, 0);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;

  let lastDraw = -1;
  return {
    texture,
    update(elapsed) {
      if (elapsed - lastDraw < 0.095) return;
      lastDraw = elapsed;
      drawSportsTVFrame(ctx, variant, elapsed);
      texture.needsUpdate = true;
    },
  };
}

/** Volumetric-style warm light haze gradient texture for pendant lamp cones */
export function createLightConeTexture() {
  const c = makeCanvas(128, 256);
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, 'rgba(255, 226, 156, 0.55)');
  grad.addColorStop(0.28, 'rgba(255, 200, 108, 0.24)');
  grad.addColorStop(0.7, 'rgba(255, 178, 72, 0.07)');
  grad.addColorStop(1.0, 'rgba(255, 165, 55, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 256);

  // Subtle vertical light shafts inside the cone
  for (let i = 0; i < 6; i++) {
    const x = 14 + i * 20;
    const rg = ctx.createLinearGradient(0, 0, 0, 220);
    rg.addColorStop(0, 'rgba(255, 240, 195, 0.16)');
    rg.addColorStop(1, 'rgba(255, 220, 150, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(x, 0, 7, 220);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Soft radial glow sprite for floating tavern dust motes & subtle halos */
export function createSoftGlowTexture() {
  const c = makeCanvas(64, 64);
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  grad.addColorStop(0.0, 'rgba(255, 250, 232, 1)');
  grad.addColorStop(0.35, 'rgba(255, 220, 145, 0.65)');
  grad.addColorStop(0.75, 'rgba(255, 185, 85, 0.16)');
  grad.addColorStop(1.0, 'rgba(255, 165, 60, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Illuminated crimson/amber "LAST CALL" dive-bar wall sign */
export function createLastCallSignTexture() {
  const c = makeCanvas(384, 160);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#12080a';
  ctx.fillRect(0, 0, 384, 160);

  // Warm inner radial back-glow
  const bg = ctx.createRadialGradient(192, 80, 16, 192, 80, 185);
  bg.addColorStop(0, 'rgba(255, 72, 36, 0.34)');
  bg.addColorStop(1, 'rgba(20, 6, 8, 0.95)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 384, 160);

  // Double neon tube border
  ctx.strokeStyle = '#ff3b2f';
  ctx.lineWidth = 6;
  ctx.shadowColor = '#ff3b2f';
  ctx.shadowBlur = 18;
  ctx.strokeRect(12, 12, 360, 136);

  ctx.strokeStyle = '#ffb84d';
  ctx.lineWidth = 2.5;
  ctx.shadowColor = '#ffb84d';
  ctx.shadowBlur = 10;
  ctx.strokeRect(22, 22, 340, 116);

  // Main "LAST CALL" lettering
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff5e6';
  ctx.strokeStyle = '#ff3b2f';
  ctx.shadowColor = '#ff4422';
  ctx.shadowBlur = 22;
  ctx.font = '900 54px Impact, "Arial Black", sans-serif';
  ctx.fillText('LAST CALL', 192, 92);
  ctx.lineWidth = 2;
  ctx.strokeText('LAST CALL', 192, 92);

  // Subtitle
  ctx.shadowColor = '#ffae38';
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText('1:30 AM · SETTLE YOUR TAB', 192, 124);

  return finalizeTexture(c, 1, 1, true);
}

/** St. Louis Cardinals / Blues / Kirkwood Vintage Felt Wall Pennants */
export function createPennantTexture(team = 'cardinals') {
  const c = makeCanvas(384, 160);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 384, 160);

  const palettes = {
    cardinals: { main: '#b81d24', stripe: '#f7f3e8', accent: '#f2c138', title: 'ST. LOUIS', sub: 'BASEBALL · STL' },
    blues: { main: '#003580', stripe: '#fcb514', accent: '#ffffff', title: 'ST. LOUIS', sub: 'HOCKEY · BLUES' },
    kirkwood: { main: '#1e4d4f', stripe: '#f2b84b', accent: '#fff4d6', title: 'KIRKWOOD', sub: 'ICE & FUEL CO.' },
  };
  const pal = palettes[team] || palettes.cardinals;

  // Triangular felt pennant silhouette
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(18, 14);
  ctx.lineTo(368, 80);
  ctx.lineTo(18, 146);
  ctx.closePath();
  ctx.fillStyle = pal.main;
  ctx.fill();

  // Clip interior for felt grain & trim
  ctx.clip();
  ctx.fillStyle = pal.stripe;
  ctx.fillRect(18, 14, 24, 132);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  for (let i = 0; i < 160; i += 4) ctx.fillRect(0, i, 384, 1);

  // Border outline
  ctx.strokeStyle = pal.stripe;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(18, 14);
  ctx.lineTo(368, 80);
  ctx.lineTo(18, 146);
  ctx.closePath();
  ctx.stroke();

  // Team text
  ctx.textAlign = 'left';
  ctx.fillStyle = pal.accent;
  ctx.font = '900 34px Impact, "Arial Black", sans-serif';
  ctx.fillText(pal.title, 54, 82);
  ctx.fillStyle = pal.stripe;
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(pal.sub, 56, 106);
  ctx.restore();

  // Left tie-strings
  ctx.fillStyle = pal.stripe;
  ctx.fillRect(6, 26, 12, 8);
  ctx.fillRect(6, 126, 12, 8);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/** Framed dive-bar memorabilia prints (Busch Stadium, Kirkwood Station, Blues Jersey, Wing Night) */
export function createMemorabiliaFrameTexture(variant = 'busch') {
  const c = makeCanvas(256, 320);
  const ctx = c.getContext('2d');

  // Dark walnut frame & cream mat
  ctx.fillStyle = '#2d1a0f';
  ctx.fillRect(0, 0, 256, 320);
  ctx.strokeStyle = '#6e4526';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 236, 300);

  ctx.fillStyle = '#e7ddc8';
  ctx.fillRect(18, 18, 220, 284);

  if (variant === 'busch') {
    // Vintage Busch Stadium night art + Gateway Arch silhouette
    const sky = ctx.createLinearGradient(0, 30, 0, 210);
    sky.addColorStop(0, '#101d3b');
    sky.addColorStop(1, '#4a2335');
    ctx.fillStyle = sky;
    ctx.fillRect(30, 32, 196, 200);

    // Gateway Arch silhouette!
    ctx.strokeStyle = '#e8edf5';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(86, 174);
    ctx.quadraticCurveTo(128, 36, 170, 174);
    ctx.stroke();

    // Stadium green & red banner
    ctx.fillStyle = '#246b34';
    ctx.fillRect(30, 174, 196, 58);
    ctx.fillStyle = '#c81d25';
    ctx.fillRect(30, 232, 196, 54);
    ctx.fillStyle = '#fff8e6';
    ctx.textAlign = 'center';
    ctx.font = '900 22px Impact, sans-serif';
    ctx.fillText('ST. LOUIS NIGHTS', 128, 258);
    ctx.font = 'bold 12px sans-serif';
    ctx.fillStyle = '#ffd166';
    ctx.fillText('WORLD CHAMPS MEMORABILIA', 128, 276);
  } else if (variant === 'kirkwood_train') {
    // Sepia historic Kirkwood Train Station photo
    ctx.fillStyle = '#b99d7a';
    ctx.fillRect(30, 32, 196, 200);
    ctx.fillStyle = '#6b4f35';
    ctx.fillRect(30, 152, 196, 80);
    // Depot roofline & turret
    ctx.fillStyle = '#473321';
    ctx.beginPath();
    ctx.moveTo(46, 152);
    ctx.lineTo(128, 92);
    ctx.lineTo(210, 152);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(66, 134, 124, 58);
    // Warm station windows
    ctx.fillStyle = '#f2cb77';
    for (const wx of [82, 114, 146]) ctx.fillRect(wx, 150, 16, 22);

    ctx.fillStyle = '#2c1e14';
    ctx.textAlign = 'center';
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText('KIRKWOOD, MO', 128, 258);
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('215 N. Kirkwood Rd · Est. 1995', 128, 278);
  } else if (variant === 'hockey_jersey') {
    // Framed Blues #91 jersey shadowbox
    ctx.fillStyle = '#121822';
    ctx.fillRect(28, 30, 200, 260);
    ctx.fillStyle = '#003580';
    ctx.fillRect(66, 62, 124, 178);
    // Sleeves
    ctx.fillRect(42, 62, 32, 92);
    ctx.fillRect(182, 62, 32, 92);
    // Gold & white stripes
    ctx.fillStyle = '#fcb514';
    ctx.fillRect(66, 212, 124, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(66, 226, 124, 8);
    // Number 91
    ctx.fillStyle = '#fcb514';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.textAlign = 'center';
    ctx.font = '900 68px Impact, sans-serif';
    ctx.fillText('91', 128, 166);
    ctx.strokeText('91', 128, 166);
    ctx.fillStyle = '#d4af37';
    ctx.fillRect(76, 254, 104, 22);
    ctx.fillStyle = '#1a140d';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('STL BLUES LEGEND', 128, 269);
  } else {
    // Retro Cold Beer & Hot Wings tavern poster
    ctx.fillStyle = '#261812';
    ctx.fillRect(30, 32, 196, 254);
    ctx.strokeStyle = '#e6a838';
    ctx.lineWidth = 3;
    ctx.strokeRect(38, 40, 180, 238);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2c14e';
    ctx.font = '900 28px Impact, sans-serif';
    ctx.fillText('COLD BEER', 128, 92);
    ctx.fillStyle = '#e85d35';
    ctx.font = '900 32px Impact, sans-serif';
    ctx.fillText('HOT WINGS', 128, 134);
    // Mug icon
    ctx.fillStyle = '#f4b63c';
    ctx.fillRect(102, 158, 52, 62);
    ctx.fillStyle = '#fff8e6';
    ctx.fillRect(98, 148, 60, 16);
    ctx.fillStyle = '#d9ccb2';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('KIRKWOOD ICE & FUEL', 128, 258);
  }

  return finalizeTexture(c, 1, 1, true);
}

/** Round cardboard pub coaster texture */
export function createCoasterTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e4d5b7';
  ctx.beginPath();
  ctx.arc(64, 64, 62, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#9e2a2e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(64, 64, 52, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#1e4d4f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(64, 64, 42, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#2b1e16';
  ctx.font = '900 18px Impact, sans-serif';
  ctx.fillText('ICE & FUEL', 64, 60);
  ctx.font = 'bold 11px sans-serif';
  ctx.fillStyle = '#7d1e22';
  ctx.fillText('KIRKWOOD', 64, 78);

  return finalizeTexture(c, 1, 1, true);
}

/** Red-and-white checkered deli liner paper for hot wing baskets */
export function createCheckeredLinerTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#faf5ea';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#cc2c2c';
  const sz = 16;
  for (let y = 0; y < 128; y += sz) {
    for (let x = 0; x < 128; x += sz) {
      if (((x + y) / sz) % 2 === 0) {
        ctx.fillRect(x, y, sz, sz);
      }
    }
  }
  return finalizeTexture(c, 2, 2, true);
}

/** Dartboard Texture */
export function createDartboardTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(128, 128, 126, 0, Math.PI * 2);
  ctx.fill();

  const slices = 20;
  for (let i = 0; i < slices; i++) {
    const a0 = (i / slices) * Math.PI * 2;
    const a1 = ((i + 1) / slices) * Math.PI * 2;

    // Outer double ring
    ctx.fillStyle = i % 2 === 0 ? '#cc2b24' : '#1b7a38';
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.arc(128, 128, 104, a0, a1);
    ctx.closePath();
    ctx.fill();

    // Main pie
    ctx.fillStyle = i % 2 === 0 ? '#181818' : '#e8dec6';
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.arc(128, 128, 94, a0, a1);
    ctx.closePath();
    ctx.fill();

    // Triple ring
    ctx.fillStyle = i % 2 === 0 ? '#cc2b24' : '#1b7a38';
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.arc(128, 128, 64, a0, a1);
    ctx.closePath();
    ctx.fill();

    // Inner pie
    ctx.fillStyle = i % 2 === 0 ? '#181818' : '#e8dec6';
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.arc(128, 128, 56, a0, a1);
    ctx.closePath();
    ctx.fill();
  }

  // Bullseye
  ctx.fillStyle = '#1b7a38';
  ctx.beginPath();
  ctx.arc(128, 128, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cc2b24';
  ctx.beginPath();
  ctx.arc(128, 128, 7, 0, Math.PI * 2);
  ctx.fill();

  return finalizeTexture(c, 1, 1, true);
}

/** Procedural plaid button-up shirt texture (e.g. Peps's olive-green plaid!) */
export function createPlaidShirtTexture(baseHex = '#566847', darkHex = '#2e3a26', lightHex = '#7a8c67') {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Horizontal & vertical dark bands
  ctx.fillStyle = darkHex;
  ctx.globalAlpha = 0.45;
  for (let i = 0; i < 256; i += 48) {
    ctx.fillRect(i, 0, 14, 256);
    ctx.fillRect(0, i, 256, 14);
  }

  // Thin crisp light accent lines
  ctx.fillStyle = lightHex;
  ctx.globalAlpha = 0.42;
  for (let i = 20; i < 256; i += 48) {
    ctx.fillRect(i, 0, 3, 256);
    ctx.fillRect(0, i, 256, 3);
  }
  ctx.globalAlpha = 1;

  // Subtle woven fabric grain
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  for (let y = 0; y < 256; y += 4) ctx.fillRect(0, y, 256, 1);

  return finalizeTexture(c, 2, 2, true);
}

/** Graphic athletic tank/tee texture (e.g. Frey's iconic white WISCONSIN tank top!) */
export function createGraphicShirtTexture(baseHex = '#f2f0ea', text = 'WISCONSIN', textHex = '#b31b24') {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle cotton fabric shading
  ctx.fillStyle = 'rgba(0,0,0,0.035)';
  for (let y = 0; y < 256; y += 4) ctx.fillRect(0, y, 512, 1);

  // Cylinder UV wraps u=0..1 around the torso with +Z front centered around u=0.25 or u=0.5 depending on cylinder seam;
  // draw bold arched collegiate lettering cleanly across the front center (x = 128 and x = 256 -> CylinderGeometry +Z is at u = 0.0 / 1.0 or 0.5; let's check: CylinderGeometry theta=0 is +Z, so u=0 and u=1 is +Z, wait: in Three.js CylinderGeometry sin(theta)=x, cos(theta)=z, so theta=0 -> +Z -> u=0! Let's place front text at u=0 wrap AND u=0.5 back? No, let's check!)
  // Actually we can rotate the chest cylinder UV or draw at u=0 (x=0 / x=512) cleanly! Let's wrap-draw centered on x=0/512 so +Z chest always displays it dead-center!
  const drawArchedText = (centerX) => {
    ctx.save();
    ctx.translate(centerX, 118);
    ctx.fillStyle = textHex;
    ctx.font = '900 38px Impact, "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const chars = text.split('');
    const spread = 0.085;
    const mid = (chars.length - 1) / 2;
    chars.forEach((ch, idx) => {
      const offset = idx - mid;
      const angle = offset * spread;
      const x = offset * 21;
      const y = offset * offset * 1.45;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    });
    ctx.restore();
  };

  // Three.js CylinderGeometry seam (u=0 / u=1) sits at +Z front! Drawing at both 0 and 512 wraps seamlessly across +Z!
  drawArchedText(0);
  drawArchedText(512);

  return finalizeTexture(c, 1, 1, true);
}

/** Dag's iconic black "Yasss" rainbow laser-sunburst graphic t-shirt! */
export function createYasssShirtTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#18191d';
  ctx.fillRect(0, 0, 512, 256);

  const drawGraphic = (cx) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - 56, 52, 112, 146);
    ctx.clip();

    // Psychedelic lime/gold/orange/pink starburst rays
    const bg = ctx.createRadialGradient(cx, 112, 8, cx, 112, 88);
    bg.addColorStop(0, '#ffe85c');
    bg.addColorStop(0.45, '#8ee036');
    bg.addColorStop(0.8, '#e86f2c');
    bg.addColorStop(1, '#542640');
    ctx.fillStyle = bg;
    ctx.fillRect(cx - 56, 52, 112, 146);

    const rayColors = ['#fff480', '#7dff40', '#ff6e3a', '#ff5cc8'];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx.strokeStyle = rayColors[i % rayColors.length];
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, 112);
      ctx.lineTo(cx + Math.cos(a) * 95, 112 + Math.sin(a) * 95);
      ctx.stroke();
    }

    // Silhouette figure in center of graphic
    ctx.fillStyle = '#334d6e';
    ctx.beginPath();
    ctx.arc(cx, 110, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7e9bb0';
    ctx.beginPath();
    ctx.ellipse(cx - 4, 152, 34, 28, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Cursive white "Yasss" script at bottom of graphic!
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0,0,0,0.85)';
    ctx.shadowBlur = 6;
    ctx.font = 'italic bold 26px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Yasss', cx, 185);
    ctx.restore();
  };

  // Wrap-centered on CylinderGeometry +Z front seam (x=0 and x=512)
  drawGraphic(0);
  drawGraphic(512);

  return finalizeTexture(c, 1, 1, true);
}

/** Jay's throwback heather-grey crewneck sweatshirt with navy "TOUR" oval emblem! */
export function createTourCrewneckTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#758291';
  ctx.fillRect(0, 0, 512, 256);

  // Subtle heather fleece speckle
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(20,28,38,0.08)';
    ctx.fillRect((i * 73) % 512, (i * 41) % 256, 3, 2);
  }

  const drawEmblem = (cx) => {
    ctx.save();
    // Navy oval
    ctx.fillStyle = '#24354f';
    ctx.beginPath();
    ctx.ellipse(cx, 128, 74, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Crisp white athletic swoosh arc
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(cx - 28, 120);
    ctx.quadraticCurveTo(cx - 6, 134, cx + 34, 102);
    ctx.quadraticCurveTo(cx - 2, 122, cx - 22, 113);
    ctx.closePath();
    ctx.fill();

    // Spaced "T O U R" text
    ctx.fillStyle = '#eef3fa';
    ctx.font = '900 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('T  O  U  R', cx, 154);
    ctx.restore();
  };

  drawEmblem(0);
  drawEmblem(512);

  return finalizeTexture(c, 1, 1, true);
}

/** Brad's classic St. Louis Rams royal-blue & gold #28 football jersey! */
export function createRamsJerseyTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');

  // Classic STL Rams Royal Blue mesh base
  ctx.fillStyle = '#003594';
  ctx.fillRect(0, 0, 512, 256);

  // Subtle football jersey mesh dots
  ctx.fillStyle = 'rgba(0, 20, 65, 0.25)';
  for (let y = 0; y < 256; y += 6) {
    for (let x = (y % 12 === 0 ? 0 : 3); x < 512; x += 6) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // Gold & white V-neck collar trim at top + gold Rams side horn stripes
  ctx.fillStyle = '#ffd100';
  ctx.fillRect(0, 0, 512, 16);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 16, 512, 5);

  // Gold athletic shoulder/side panels
  ctx.fillStyle = '#ffd100';
  ctx.fillRect(114, 22, 26, 234);
  ctx.fillRect(372, 22, 26, 234);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(110, 22, 4, 234);
  ctx.fillRect(140, 22, 4, 234);
  ctx.fillRect(368, 22, 4, 234);
  ctx.fillRect(398, 22, 4, 234);

  const drawJerseyFrontBack = (cx, showWordmark = true) => {
    ctx.save();
    ctx.textAlign = 'center';
    if (showWordmark) {
      ctx.fillStyle = '#ffd100';
      ctx.font = '900 22px Impact, sans-serif';
      ctx.fillText('RAMS', cx, 62);
    }
    // Bold Marshall Faulk #28 jersey numbers with crisp gold outline!
    ctx.font = '900 94px Impact, "Arial Black", sans-serif';
    ctx.lineWidth = 7;
    ctx.strokeStyle = '#ffd100';
    ctx.strokeText('28', cx, 168);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('28', cx, 168);
    ctx.restore();
  };

  // Front sits on u=0 / u=1 seam (0 and 512); back sits at u=0.5 (256)!
  drawJerseyFrontBack(0, true);
  drawJerseyFrontBack(512, true);
  drawJerseyFrontBack(256, false);

  return finalizeTexture(c, 1, 1, true);
}

/** Poss's grey athletic quarter-zip + black Salomon trail-running hydration vest! */
export function createRunningVestTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');

  // Heather-grey athletic quarter-zip base
  ctx.fillStyle = '#6c747c';
  ctx.fillRect(0, 0, 512, 256);

  // Subtle athletic fabric heather texture
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  for (let y = 0; y < 256; y += 4) {
    for (let x = (y % 8 === 0 ? 0 : 2); x < 512; x += 6) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // Dark collar & center quarter-zip seam (front sits at x=0 / x=512)
  ctx.fillStyle = '#484f57';
  ctx.fillRect(0, 0, 512, 16);
  ctx.fillStyle = '#25282c';
  ctx.fillRect(0, 16, 4, 92);
  ctx.fillRect(508, 16, 4, 92);

  // Black Salomon hydration vest straps on front left/right (flanking u=0/1 seam)
  const drawFrontStrap = (sx, isLeftSide) => {
    ctx.fillStyle = '#1d2025';
    ctx.fillRect(sx, 0, 54, 244);
    // Mesh pocket shading
    ctx.fillStyle = '#2b2f36';
    ctx.fillRect(sx + 6, 86, 42, 92);
    // Crisp white/silver bungee cord lacing & flask cap accent
    ctx.strokeStyle = '#9aa4b0';
    ctx.lineWidth = 2;
    ctx.strokeRect(sx + 8, 92, 38, 78);
    // White Salomon chest emblem
    if (isLeftSide) {
      ctx.fillStyle = '#eef2f6';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SALOMON', sx + 27, 64);
    }
  };
  drawFrontStrap(24, false);
  drawFrontStrap(434, true);

  // Horizontal elastic chest sternum bungee straps across the front center
  ctx.fillStyle = '#252930';
  ctx.fillRect(0, 96, 26, 6);
  ctx.fillRect(486, 96, 26, 6);
  ctx.fillRect(0, 146, 26, 6);
  ctx.fillRect(486, 146, 26, 6);

  // Back of hydration pack (centered at u=0.5 -> x=256)
  ctx.fillStyle = '#1d2025';
  ctx.fillRect(192, 16, 128, 220);
  ctx.fillStyle = '#2d323a';
  ctx.fillRect(204, 34, 104, 174);
  ctx.strokeStyle = '#9aa4b0';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(212, 54);
  ctx.lineTo(300, 104);
  ctx.lineTo(212, 154);
  ctx.lineTo(300, 194);
  ctx.stroke();

  return finalizeTexture(c, 1, 1, true);
}

/** Walla's heather charcoal-navy quarter-zip, orange-white striped collar, 1897 crest & hanging shades! */
export function createWallaQuarterZipTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');

  // Heather charcoal-navy quarter-zip knit base
  ctx.fillStyle = '#38414d';
  ctx.fillRect(0, 0, 512, 256);

  // Subtle knit heather texture
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  for (let y = 0; y < 256; y += 4) {
    for (let x = (y % 8 === 0 ? 0 : 2); x < 512; x += 6) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // Dark inner collar lining at top
  ctx.fillStyle = '#252c36';
  ctx.fillRect(0, 0, 512, 18);

  // Helper to draw front details wrapping around the u=0 / u=1 seam (center front at x=0 and x=512)
  const drawFront = (cx) => {
    ctx.save();
    // Orange-and-white striped button-up V-neck peeking out of the quarter-zip!
    ctx.beginPath();
    ctx.moveTo(cx - 46, 0);
    ctx.lineTo(cx + 46, 0);
    ctx.lineTo(cx, 88);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#f8f5ef';
    ctx.fillRect(cx - 50, 0, 100, 92);
    ctx.fillStyle = '#e88b2e';
    for (let sx = -52; sx <= 52; sx += 11) {
      ctx.fillRect(cx + sx, 0, 4.5, 92);
    }
    ctx.restore();

    // Crisp quarter-zip lapel borders & metal zip seam
    ctx.strokeStyle = '#1f252e';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 46, 0);
    ctx.lineTo(cx, 88);
    ctx.lineTo(cx + 46, 0);
    ctx.stroke();
    ctx.fillStyle = '#1f252e';
    ctx.fillRect(cx - 3, 84, 6, 48);

    // Black Wayfarer sunglasses hanging neatly from the quarter-zip V-neck!
    ctx.fillStyle = '#111317';
    ctx.beginPath();
    ctx.roundRect(cx - 16, 74, 24, 34, 6);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(cx - 14, 114, 22, 32, 6);
    ctx.fill();
    // Subtle lens sheen
    ctx.fillStyle = '#2b323d';
    ctx.beginPath();
    ctx.roundRect(cx - 12, 79, 16, 24, 4);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(cx - 10, 119, 14, 22, 4);
    ctx.fill();
    // Sunglasses bridge & temple arm
    ctx.fillStyle = '#111317';
    ctx.fillRect(cx - 8, 106, 8, 10);
    ctx.fillRect(cx + 4, 72, 6, 76);

    // Crisp white/navy "1897" shield crest on left chest!
    const crestX = cx + 62;
    const crestY = 104;
    ctx.fillStyle = '#1e2736';
    ctx.strokeStyle = '#eef2f6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(crestX - 16, crestY - 18);
    ctx.lineTo(crestX + 16, crestY - 18);
    ctx.lineTo(crestX + 14, crestY + 6);
    ctx.lineTo(crestX, crestY + 20);
    ctx.lineTo(crestX - 14, crestY + 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('1897', crestX, crestY + 3);
    ctx.restore();
  };

  drawFront(0);
  drawFront(512);

  return finalizeTexture(c, 1, 1, true);
}

/** Kirkwood PD dark navy police officer uniform with shiny gold shield badge, pocket flaps & black tie! */
export function createPoliceUniformTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');

  // Crisp dark navy Kirkwood PD uniform shirt
  ctx.fillStyle = '#18243d';
  ctx.fillRect(0, 0, 512, 256);

  // Subtle shoulder epaulets & uniform tailoring lines
  ctx.fillStyle = '#10182b';
  ctx.fillRect(0, 0, 512, 22);
  ctx.fillRect(0, 232, 512, 24);

  const drawFront = (cx) => {
    ctx.save();
    // Black uniform tie + silver tie bar down center front
    ctx.fillStyle = '#0c0e14';
    ctx.beginPath();
    ctx.moveTo(cx - 12, 16);
    ctx.lineTo(cx + 12, 16);
    ctx.lineTo(cx + 16, 178);
    ctx.lineTo(cx, 204);
    ctx.lineTo(cx - 16, 178);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d4dbe4';
    ctx.fillRect(cx - 14, 118, 28, 5);

    // Chest pockets
    ctx.strokeStyle = '#2c3d63';
    ctx.lineWidth = 3;
    ctx.strokeRect(cx - 84, 88, 52, 54);
    ctx.strokeRect(cx + 32, 88, 52, 54);

    // Shiny gold Kirkwood PD badge on left chest!
    const bx = cx + 58;
    const by = 66;
    ctx.fillStyle = '#ffd24c';
    ctx.strokeStyle = '#9c6e14';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(bx - 16, by - 14);
    ctx.lineTo(bx + 16, by - 14);
    ctx.lineTo(bx + 14, by + 6);
    ctx.lineTo(bx, by + 18);
    ctx.lineTo(bx - 14, by + 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Brass nametag on right chest
    ctx.fillStyle = '#ffd24c';
    ctx.fillRect(cx - 76, 72, 36, 10);
    ctx.restore();
  };

  drawFront(0);
  drawFront(512);

  // Back bold gold "KIRKWOOD PD" lettering (u=0.5 -> x=256)
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd24c';
  ctx.font = '900 22px Impact, sans-serif';
  ctx.fillText('KIRKWOOD', 256, 98);
  ctx.font = '900 32px Impact, sans-serif';
  ctx.fillText('POLICE', 256, 134);

  return finalizeTexture(c, 1, 1, true);
}

/** Weathered red-painted wood deck planks for Helios Cantina back patio! */
export function createRedDeckTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#7a2520';
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 32;
  for (let row = 0; row < 16; row++) {
    const y = row * plankH;
    const shade = (row % 3 === 0 ? 10 : row % 3 === 1 ? -8 : 3);
    ctx.fillStyle = `rgb(${128 + shade}, ${40 + Math.round(shade * 0.4)}, ${34 + Math.round(shade * 0.3)})`;
    ctx.fillRect(0, y + 1, 512, plankH - 2);

    // Subtle wood grain streaks
    ctx.strokeStyle = 'rgba(42, 10, 8, 0.24)';
    ctx.lineWidth = 1.5;
    for (let g = 0; g < 4; g++) {
      ctx.beginPath();
      ctx.moveTo(0, y + 6 + g * 7);
      ctx.lineTo(512, y + 6 + g * 7 + (g % 2 === 0 ? 2 : -2));
      ctx.stroke();
    }

    // Dark plank gap
    ctx.fillStyle = '#2e0d0a';
    ctx.fillRect(0, y, 512, 2);

    // Staggered deck nail heads
    const seamX = ((row * 137) % 440) + 36;
    ctx.fillStyle = '#3a1410';
    ctx.fillRect(seamX, y, 2, plankH);
  }
  return finalizeTexture(c, 4, 3, true);
}

/** Authentic St. Louis red/brown weathered brick wall texture for Helios Cantina & Kirkwood storefront! */
export function createRedBrickWallTexture(tint = 'red') {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  // Mortar base
  ctx.fillStyle = '#8b8175';
  ctx.fillRect(0, 0, 512, 512);

  const bw = 64;
  const bh = 28;
  const palette =
    tint === 'red'
      ? ['#8e3226', '#7b2920', '#9c3c2e', '#6f261e', '#863529']
      : ['#7d3d2b', '#6d3324', '#8b4733', '#5f2d21', '#783b2a'];

  for (let row = 0; row < 19; row++) {
    const offset = (row % 2) * (bw / 2);
    for (let col = -1; col < 9; col++) {
      const x = col * bw + offset;
      const y = row * bh;
      ctx.fillStyle = palette[(row * 5 + col * 3 + 20) % palette.length];
      ctx.fillRect(x + 3, y + 3, bw - 5, bh - 5);
      // Subtle top highlight / bottom grime
      ctx.fillStyle = 'rgba(255, 220, 195, 0.08)';
      ctx.fillRect(x + 3, y + 3, bw - 5, 4);
      ctx.fillStyle = 'rgba(18, 8, 6, 0.16)';
      ctx.fillRect(x + 3, y + bh - 6, bw - 5, 4);
    }
  }
  return finalizeTexture(c, 3, 2, true);
}

/** Concrete downtown Kirkwood sidewalk tiles with subtle weathered grain! */
export function createSidewalkTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#8c8a84';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concrete aggregate speckle
  for (let i = 0; i < 1400; i++) {
    const x = (i * 73 + (i % 13) * 29) % 512;
    const y = (i * 113 + (i % 17) * 19) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(30,28,25,0.08)';
    ctx.fillRect(x, y, 3, 3);
  }

  // Sidewalk expansion joints
  ctx.strokeStyle = 'rgba(42, 40, 36, 0.55)';
  ctx.lineWidth = 4;
  for (let i = 0; i <= 512; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }
  return finalizeTexture(c, 5, 2, true);
}

/** Crisp icy-blue & silver "BUSCH LIGHT" beer can label for Chud's thrown can! */
export function createBuschLightCanTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');

  // Crisp icy Busch Light silver-blue gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#c8e4f5');
  grad.addColorStop(0.35, '#8ac6eb');
  grad.addColorStop(0.65, '#3b88c9');
  grad.addColorStop(1, '#1c4d8c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Mountain peaks silhouette
  ctx.fillStyle = '#eaf6ff';
  ctx.beginPath();
  ctx.moveTo(0, 145);
  ctx.lineTo(48, 86);
  ctx.lineTo(95, 128);
  ctx.lineTo(148, 72);
  ctx.lineTo(205, 124);
  ctx.lineTo(256, 92);
  ctx.lineTo(256, 150);
  ctx.lineTo(0, 150);
  ctx.closePath();
  ctx.fill();

  // Dark navy band + bold BUSCH LIGHT text
  ctx.fillStyle = '#0e2b59';
  ctx.fillRect(0, 118, 256, 68);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 38px Impact, sans-serif';
  ctx.fillText('BUSCH', 128, 154);
  ctx.fillStyle = '#a8dcff';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('L I G H T', 128, 178);

  return finalizeTexture(c, 1, 1, true);
}

/** Micro-patterned short-sleeve button-up shirt (e.g. VietPete's dark burgundy speckled shirt!) */
export function createSpeckleShirtTexture(baseHex = '#3a1b2c', dotHex = '#d6b8c4', accentHex = '#70344e') {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 420; i++) {
    const x = (i * 53 + (i % 7) * 19) % 256;
    const y = (i * 97 + (i % 11) * 13) % 256;
    ctx.fillStyle = i % 3 === 0 ? dotHex : accentHex;
    ctx.globalAlpha = i % 3 === 0 ? 0.65 : 0.45;
    ctx.beginPath();
    ctx.arc(x, y, i % 4 === 0 ? 2.1 : 1.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  return finalizeTexture(c, 2, 2, true);
}

/**
 * Generates a character face texture (256x256) mapped directly onto our sculpted 3D head.
 * Supports stylized male/female faces AND real buddy photos blended smoothly onto the 3D anatomy!
 */
export function createFaceTexture(buddy, onReady) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const drawStylized = () => {
    const isFemale = buddy.gender === 'female';
    const isEnemy = buddy.role === 'enemy';

    ctx.fillStyle = buddy.skinTone || '#e5b894';
    ctx.fillRect(0, 0, 256, 256);

    // Subtle cheek blush & facial shading
    ctx.fillStyle = isFemale ? 'rgba(215, 95, 100, 0.22)' : 'rgba(180, 90, 70, 0.14)';
    ctx.beginPath();
    ctx.arc(82, 144, 22, 0, Math.PI * 2);
    ctx.arc(174, 144, 22, 0, Math.PI * 2);
    ctx.fill();

    // Aged forehead & laugh/scowl creases for older characters like CHUD!
    if (buddy.elderly) {
      ctx.strokeStyle = 'rgba(110, 68, 48, 0.36)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(86, 56);
      ctx.quadraticCurveTo(128, 50, 170, 56);
      ctx.moveTo(92, 70);
      ctx.quadraticCurveTo(128, 65, 164, 70);
      // Cheek jowl creases
      ctx.moveTo(92, 152);
      ctx.quadraticCurveTo(84, 178, 94, 196);
      ctx.moveTo(164, 152);
      ctx.quadraticCurveTo(172, 178, 162, 196);
      ctx.stroke();
    }

    // Eyebrows
    ctx.strokeStyle = buddy.hairColor || '#2a1f1a';
    ctx.lineWidth = isFemale ? 5 : 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (isFemale) {
      ctx.moveTo(64, 96);
      ctx.quadraticCurveTo(86, 86, 110, 95);
      ctx.moveTo(192, 96);
      ctx.quadraticCurveTo(170, 86, 146, 95);
    } else {
      ctx.moveTo(64, isEnemy ? 92 : 96);
      ctx.lineTo(108, isEnemy ? 102 : 94);
      ctx.moveTo(192, isEnemy ? 92 : 96);
      ctx.lineTo(148, isEnemy ? 102 : 94);
    }
    ctx.stroke();

    // Eyes (supports custom iris color like Peps's blue eyes!)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(88, 118, 15, isFemale ? 11 : 10, 0, 0, Math.PI * 2);
    ctx.ellipse(168, 118, 15, isFemale ? 11 : 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Iris ring
    ctx.fillStyle = buddy.eyeColor || (isFemale ? '#4a2e1b' : '#2c2f38');
    ctx.beginPath();
    ctx.arc(88, 118, 7.6, 0, Math.PI * 2);
    ctx.arc(168, 118, 7.6, 0, Math.PI * 2);
    ctx.fill();

    // Pupil
    ctx.fillStyle = '#111318';
    ctx.beginPath();
    ctx.arc(88, 118, 3.8, 0, Math.PI * 2);
    ctx.arc(168, 118, 3.8, 0, Math.PI * 2);
    ctx.fill();

    // Specular catchlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(91, 115, 2.3, 0, Math.PI * 2);
    ctx.arc(171, 115, 2.3, 0, Math.PI * 2);
    ctx.fill();

    // Upper eyeliner / lashes for female characters
    if (isFemale) {
      ctx.strokeStyle = '#1c120d';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(88, 120, 15, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(168, 120, 15, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
    }

    // Subtle nose contour shading (pairs with 3D sculpted nose!)
    ctx.strokeStyle = 'rgba(90, 50, 30, 0.35)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(128, 118);
    ctx.lineTo(123, 146);
    ctx.lineTo(134, 148);
    ctx.stroke();

    // Beard, crisp chinstrap, or light 5-o'clock stubble
    if (buddy.beard && !isFemale) {
      ctx.fillStyle = buddy.beardColor || buddy.hairColor || '#2a1f1a';
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(56, 154);
      ctx.quadraticCurveTo(64, 232, 128, 236);
      ctx.quadraticCurveTo(192, 232, 200, 154);
      ctx.quadraticCurveTo(165, 168, 128, 164);
      ctx.quadraticCurveTo(91, 168, 56, 154);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (buddy.chinstrap && !isFemale) {
      // Crisp narrow jawline chinstrap beard (Lil Ro!)
      ctx.strokeStyle = buddy.beardColor || buddy.hairColor || '#1e1916';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(58, 142);
      ctx.quadraticCurveTo(68, 220, 128, 224);
      ctx.quadraticCurveTo(188, 220, 198, 142);
      ctx.stroke();
    } else if (buddy.stubble && !isFemale) {
      ctx.fillStyle = buddy.beardColor || buddy.hairColor || '#33251c';
      ctx.globalAlpha = 0.28;
      ctx.beginPath();
      ctx.moveTo(64, 156);
      ctx.quadraticCurveTo(72, 224, 128, 228);
      ctx.quadraticCurveTo(184, 224, 192, 156);
      ctx.quadraticCurveTo(158, 170, 128, 166);
      ctx.quadraticCurveTo(98, 170, 64, 156);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Mouth / Lips / Big Grin
    if (buddy.smile === 'big') {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#5e2c24';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(98, 174);
      ctx.lineTo(158, 174);
      ctx.quadraticCurveTo(154, 198, 128, 200);
      ctx.quadraticCurveTo(102, 198, 98, 174);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.strokeStyle = isFemale ? '#b3434a' : buddy.beard ? '#e0b09a' : '#5e2c24';
      ctx.lineWidth = isFemale ? 7 : 6;
      ctx.beginPath();
      if (isEnemy) {
        ctx.moveTo(100, 184);
        ctx.quadraticCurveTo(128, 174, 156, 186);
      } else if (isFemale) {
        ctx.moveTo(104, 178);
        ctx.quadraticCurveTo(128, 194, 152, 178);
      } else {
        ctx.moveTo(102, 180);
        ctx.quadraticCurveTo(128, 192, 154, 178);
      }
      ctx.stroke();
    }

    // Glasses
    if (buddy.glasses) {
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 5;
      ctx.strokeRect(64, 102, 48, 32);
      ctx.strokeRect(144, 102, 48, 32);
      ctx.beginPath();
      ctx.moveTo(112, 116);
      ctx.lineTo(144, 116);
      ctx.stroke();
    }

    tex.needsUpdate = true;
    if (onReady) onReady(c.toDataURL('image/png'));
  };

  drawStylized();

  if (buddy.photoUrl) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      ctx.fillStyle = buddy.skinTone || '#e5b894';
      ctx.fillRect(0, 0, 256, 256);

      // Tightly frame eyes, nose, cheeks & beard onto our sculpted 3D face vertices
      const minSide = Math.min(img.width, img.height);
      const cropW = minSide * 0.84;
      const cropH = minSide * 0.9;
      const sx = (img.width - cropW) * 0.5;
      const sy = (img.height - cropH) * 0.56;

      // Soft oval feather so sides blend seamlessly into the sculpted 3D head & volumetric hair/beard
      const temp = makeCanvas(256, 256);
      const tctx = temp.getContext('2d');
      tctx.drawImage(img, sx, sy, cropW, cropH, 8, 6, 240, 244);

      tctx.globalCompositeOperation = 'destination-in';
      const mask = tctx.createRadialGradient(128, 126, 70, 128, 128, 120);
      mask.addColorStop(0, 'rgba(0,0,0,1)');
      mask.addColorStop(0.74, 'rgba(0,0,0,1)');
      mask.addColorStop(1, 'rgba(0,0,0,0)');
      tctx.fillStyle = mask;
      tctx.fillRect(0, 0, 256, 256);

      ctx.drawImage(temp, 0, 0);

      tex.needsUpdate = true;
      if (onReady) onReady(c.toDataURL('image/png'));
    };
    img.src = buddy.photoUrl;
  }

  return tex;
}
