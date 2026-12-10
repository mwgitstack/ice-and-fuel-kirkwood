import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { loadRoster } from './config/roster.js';
import { buildIceAndFuelBar } from './scene/iceAndFuelBar.js';
import { buildHeliosCantina } from './scene/heliosCantina.js';
import { buildKirkwoodStorefront } from './scene/kirkwoodStorefront.js';
import { BarCharacter } from './entities/character.js';
import { SkylarStarboi } from './entities/skylarFairy.js';
import { createBuschLightCanTexture } from './textures/proceduralTextures.js';
import { SoundEngine } from './audio/soundEngine.js';
import { VfxSystem } from './game/vfx.js';
import { triggerHaptic, getComboRank, isComboMilestone, pickRandomLine } from './game/combatJuice.js';
import {
  LiveBoardClient,
  renderLeaderboardRows,
  loadSavedInitials,
  sanitizeInitials,
} from './game/leaderboard.js';
import { HudController } from './ui/hud.js';
import { RosterModal } from './ui/rosterModal.js';
import { TouchControls, isTouchDevice } from './mobile/touchControls.js';
import { shareToWhatsApp } from './mobile/shareCard.js';

// ============================================================================
// RENDERER, SCENE, CAMERA & MOBILE-ADAPTIVE POST-PROCESSING
// ============================================================================
const isMobilePerf = isTouchDevice() || window.innerWidth <= 900;
const canvas = document.getElementById('game-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !isMobilePerf,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobilePerf ? 1.5 : 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.24;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0a0e);
scene.fog = new THREE.FogExp2(0x130e11, 0.028);

// Procedural Warm Tavern + Blue Neon PMREM Environment Map (0ms runtime cost, huge specular upgrade!)
(() => {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x1c1412);
  const addPanel = (color, x, y, z, w, h, ry = 0, rx = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, 0);
    envScene.add(m);
  };
  // Overhead warm amber pendant lights
  addPanel(0xffc96b, -2, 6, -2, 10, 2.5, 0, Math.PI / 2);
  addPanel(0xffb852, 3, 6, 1, 7, 2.2, 0, Math.PI / 2);
  // Cool cyan Ice & Fuel neon glow behind the bar
  addPanel(0x2ad4ff, -2, 2.5, -7, 6.5, 2.4, 0, 0);
  // Warm crimson dining wall & jukebox orange glow
  addPanel(0xa8282c, 7, 2.5, 0, 8, 4, -Math.PI / 2, 0);
  addPanel(0xff8c2e, -7, 2, 1, 4, 3, Math.PI / 2, 0);
  const envRT = pmrem.fromScene(envScene, 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.72;
  pmrem.dispose();
})();

function getTargetFov() {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  if (aspect < 0.78) return 60; // Portrait phone: wide FOV so the whole brawl stays framed!
  if (aspect < 1.1) return 54;
  return 48;
}

const camera = new THREE.PerspectiveCamera(getTargetFov(), window.innerWidth / window.innerHeight, 0.1, 60);
camera.position.set(0.2, 2.75, 5.9);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  isMobilePerf ? 0.28 : 0.34,
  0.55,
  0.78
);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());

// ============================================================================
// BUILD 3 KIRKWOOD ARENAS (LVL 1: ICE & FUEL BAR, LVL 2: HELIOS CANTINA DECK, LVL 3: FRONT STOREFRONT!)
// ============================================================================
const indoorBar = buildIceAndFuelBar(scene);
const heliosDeck = buildHeliosCantina(scene);
const frontStreet = buildKirkwoodStorefront(scene);
let bar = indoorBar;
const policeOverlayEl = document.getElementById('police-overlay');

function switchArena(nextArena, isOutdoorNight = false) {
  indoorBar.root.visible = nextArena === indoorBar;
  heliosDeck.root.visible = nextArena === heliosDeck;
  frontStreet.root.visible = nextArena === frontStreet;
  indoorBar.setPoliceChaos(false);
  bar = nextArena;
  bar.resetProps();
  if (isOutdoorNight) {
    scene.background.setHex(0x090d1a);
    scene.fog.color.setHex(0x0b1020);
    scene.fog.density = 0.02;
  } else {
    scene.background.setHex(0x0b0a0e);
    scene.fog.color.setHex(0x130e11);
    scene.fog.density = 0.028;
  }
}

const skylar = new SkylarStarboi(scene);
const sound = new SoundEngine();
const vfx = new VfxSystem(scene);
const hud = new HudController();
const liveBoard = new LiveBoardClient();
const roster = loadRoster();

// Wire Live Player Count + High Scores Board UI
const lbModal = document.getElementById('leaderboard-modal');
const liveOnlineCountEl = document.getElementById('live-online-count');
const lbModalOnlineEl = document.getElementById('lb-modal-online');
const modalLbRowsEl = document.getElementById('modal-lb-rows');
const endLbRowsEl = document.getElementById('end-lb-rows');
let lastSavedScoreTs = null;

liveBoard.subscribe(({ isGlobal, onlineCount, scores }) => {
  if (liveOnlineCountEl) liveOnlineCountEl.textContent = String(onlineCount);
  if (lbModalOnlineEl) lbModalOnlineEl.textContent = `🟢 ${onlineCount} PLAYING NOW`;
  renderLeaderboardRows(modalLbRowsEl, scores, isGlobal, lastSavedScoreTs);
  renderLeaderboardRows(endLbRowsEl, scores, isGlobal, lastSavedScoreTs);
});
liveBoard.startPresence('WALLA');

document.getElementById('btn-open-leaderboard')?.addEventListener('click', () => {
  sound.playButtonTap();
  liveBoard.refreshScores();
  lbModal?.classList.remove('hidden');
});
document.getElementById('btn-close-leaderboard')?.addEventListener('click', () => {
  lbModal?.classList.add('hidden');
});
document.getElementById('btn-done-leaderboard')?.addEventListener('click', () => {
  lbModal?.classList.add('hidden');
});

// Wire ambient glass shattering across all 3 arenas & smashed jukebox electrical sparks!
const handleGlassShatter = (pos, tintHex) => {
  sound.playGlassCrash();
  vfx.spawnGlassShards(pos, tintHex, 18);
  vfx.spawnBeerSpray(pos, 10);
};
indoorBar.setOnGlassShatter(handleGlassShatter);
heliosDeck.setOnGlassShatter(handleGlassShatter);
frontStreet.setOnGlassShatter(handleGlassShatter);
indoorBar.setOnJukeboxSpark((pos) => {
  vfx.spawnElectricSparks(pos, 10);
  if (Math.random() < 0.45) sound.playElectricZap();
});

// Unlock Web Audio cleanly on first user gesture (crucial for iOS Safari & Android Chrome!)
const unlockAudioOnce = () => sound.unlock();
window.addEventListener('pointerdown', unlockAudioOnce, { passive: true });
window.addEventListener('touchstart', unlockAudioOnce, { passive: true });
window.addEventListener('keydown', unlockAudioOnce, { passive: true });

const characters = {};
for (const profile of roster) {
  characters[profile.id] = new BarCharacter(profile, scene);
}

const bartender = characters.bartender;
const chud = characters.chud;
const emily = characters.emily;
const mulesy = characters.buddy8;
const policeOfficers = ['cop1', 'cop2', 'cop3', 'cop4', 'cop5'].map((id) => characters[id]).filter(Boolean);
const allCharactersList = Object.values(characters);

// Reusable 3D Busch Light Can projectile that CHUD chucks at the player at 30s!
const buschCanTex = createBuschLightCanTexture();
const buschCanGroup = new THREE.Group();
const canBody = new THREE.Mesh(
  new THREE.CylinderGeometry(0.055, 0.055, 0.19, 14),
  new THREE.MeshStandardMaterial({
    map: buschCanTex,
    emissiveMap: buschCanTex,
    emissive: 0x8ad4ff,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.6,
  })
);
buschCanGroup.add(canBody);
const canTop = new THREE.Mesh(
  new THREE.CylinderGeometry(0.052, 0.054, 0.012, 14),
  new THREE.MeshStandardMaterial({ color: 0xdce4ec, roughness: 0.2, metalness: 0.9 })
);
canTop.position.y = 0.098;
buschCanGroup.add(canTop);
buschCanGroup.visible = false;
scene.add(buschCanGroup);

const thrownCan = {
  active: false,
  vel: new THREE.Vector3(),
  life: 0,
};

function launchBuschLightAtPlayer(fromPos) {
  buschCanGroup.position.copy(fromPos);
  buschCanGroup.visible = true;
  const target = player.position.clone().add(new THREE.Vector3(0, 1.25, 0));
  const dx = target.x - fromPos.x;
  const dz = target.z - fromPos.z;
  const dist = Math.max(1.5, Math.hypot(dx, dz));
  const flightTime = Math.min(0.85, Math.max(0.42, dist / 9.5));
  thrownCan.vel.set(dx / flightTime, (target.y - fromPos.y + 0.5 * 9.8 * flightTime * flightTime) / flightTime, dz / flightTime);
  thrownCan.active = true;
  thrownCan.life = 2.0;
}

// Reusable 3D Steel-Tip Pub Dart Projectile Pool (for Grab & Throw Darts AND Dartboard Takedown!)
const dartPool = [];
const dartColors = [0xff3b47, 0xffcf40, 0x38d0ff];
for (let i = 0; i < 6; i++) {
  const dg = new THREE.Group();
  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(0.011, 0.08, 6),
    new THREE.MeshStandardMaterial({ color: 0xe6edf5, roughness: 0.18, metalness: 0.92 })
  );
  tip.rotation.x = Math.PI / 2;
  tip.position.z = 0.12;
  dg.add(tip);
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.011, 0.12, 8),
    new THREE.MeshStandardMaterial({ color: 0xe8c156, roughness: 0.25, metalness: 0.85 })
  );
  barrel.rotation.x = Math.PI / 2;
  barrel.position.z = 0.03;
  dg.add(barrel);
  const fMat = new THREE.MeshStandardMaterial({
    color: dartColors[i % 3],
    emissive: dartColors[i % 3],
    emissiveIntensity: 0.65,
    side: THREE.DoubleSide,
  });
  const finA = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.085), fMat);
  finA.rotation.x = Math.PI / 2;
  finA.position.z = -0.065;
  dg.add(finA);
  const finB = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.085), fMat);
  finB.rotation.set(Math.PI / 2, Math.PI / 2, 0);
  finB.position.z = -0.065;
  dg.add(finB);
  dg.visible = false;
  scene.add(dg);
  dartPool.push({
    mesh: dg,
    vel: new THREE.Vector3(),
    active: false,
    life: 0,
    visualOnly: false,
  });
}

function launchFlyingDart(fromPos, dirVec, speed = 18.5, visualOnly = false) {
  const slot = dartPool.find((d) => !d.active) || dartPool[0];
  slot.active = true;
  slot.life = 1.4;
  slot.visualOnly = visualOnly;
  slot.mesh.visible = true;
  slot.mesh.position.copy(fromPos);
  const norm = dirVec.clone().normalize();
  slot.vel.copy(norm).multiplyScalar(speed);
  slot.mesh.lookAt(fromPos.clone().add(norm));
}

function resetFlyingDarts() {
  for (const d of dartPool) {
    d.active = false;
    d.mesh.visible = false;
  }
}

// Dynamic Play-As-Any-Buddy role assignments!
let selectedPlayableId = 'player';
let player = characters.player;
let coreRivals = [characters.enemy1, characters.enemy2];
let barPatrons = [];
let enemies = [...coreRivals];
const MAX_ACTIVE_FIGHTERS = 4;

// Seat fallback coordinates if default WALLA (who normally stands) becomes an NPC/rival
const FALLBACK_SEATS = [
  [-3.3, -1.03, 0.15],
  [3.6, -2.25, 0.25],
  [-2.1, -1.03, -0.1],
  [5.2, 0.2, -1.2],
];

function assignRolesForPlayable(playableId) {
  if (!characters[playableId] || playableId === 'bartender') playableId = 'player';
  selectedPlayableId = playableId;
  player = characters[playableId];

  // Core rivals are PEPS & CHIP HARNESS; if user plays as one of them, WALLA steps in as rival!
  const rivalIds = ['enemy1', 'enemy2'].map((rid) => (rid === playableId ? 'player' : rid));
  coreRivals = rivalIds.map((rid) => characters[rid]);

  // Everyone else (except bartender and hidden surprise intruder CHUD) is a chilling bar patron!
  barPatrons = allCharactersList.filter(
    (ch) => ch !== player && !coreRivals.includes(ch) && ch !== bartender && !(ch.profile.hiddenUntilTrigger && ch !== player)
  );

  // Sync roles cleanly for HUD coloring & character windup telegraphs
  player.profile.role = 'player';
  coreRivals[0].profile.role = 'enemy';
  coreRivals[0].profile.accent = 'orange';
  coreRivals[1].profile.role = 'enemy';
  coreRivals[1].profile.accent = 'blue';
  barPatrons.forEach((p, idx) => {
    p.profile.role = 'regular';
    p.profile.accent = idx % 2 === 0 ? 'orange' : 'blue';
  });
  bartender.profile.role = 'bartender';

  enemies = [...coreRivals];

  // Sync Title Screen fighter-select chips
  document.querySelectorAll('#fighter-select-strip .fighter-chip').forEach((btn) => {
    const active = btn.dataset.fighterId === playableId;
    btn.classList.toggle('selected', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function positionAmbientBuddies() {
  barPatrons.forEach((patron, idx) => {
    const [sx, sz, facing] = patron.profile.seatPos || FALLBACK_SEATS[idx % FALLBACK_SEATS.length];
    patron.maxHp = patron.profile.maxHp || 75;
    patron.resetForMatch(sx, sz, facing);
    patron.state = patron.profile.seatMode === 'standing' ? 'idle' : 'seated';
    patron.heldPint.visible = patron.state === 'seated';
    patron.provoked = false;
  });

  const [bx, bz, bFacing] = bartender.profile.seatPos || [-2.9, -3.15, 0];
  bartender.maxHp = 999;
  bartender.resetForMatch(bx, bz, bFacing);
  bartender.state = 'bartender';

  // Hide CHUD, EMILY & KIRKWOOD PD COPS until their triggers!
  if (chud && chud !== player) {
    chud.maxHp = chud.profile.maxHp || 90;
    chud.resetForMatch(-6.6, 2.35, 1.3);
    chud.root.visible = false;
  }
  if (emily && emily !== player) {
    emily.maxHp = emily.profile.maxHp || 85;
    emily.resetForMatch(1.15, -1.75, -Math.PI * 0.5);
    emily.root.visible = false;
  }
  policeOfficers.forEach((cop, idx) => {
    if (cop && cop !== player) {
      cop.maxHp = cop.profile.maxHp || 95;
      cop.resetForMatch(-6.6, 2.3 - (idx % 3) * 0.65, 1.3);
      cop.root.visible = false;
    }
  });
  bartender.root.visible = true;
  barPatrons.forEach((p) => {
    p.root.visible = true;
  });
  if (player) player.root.visible = true;
  coreRivals.forEach((r) => {
    r.root.visible = true;
  });
  thrownCan.active = false;
  buschCanGroup.visible = false;
}

// Roster Customizer Modal (with Play-As callback!)
const rosterModal = new RosterModal(
  roster,
  (updatedRoster) => {
    for (const p of updatedRoster) {
      if (characters[p.id]) {
        characters[p.id].applyProfile(p);
      }
    }
    // Sync chip names if user renamed a featured buddy!
    document.querySelectorAll('#fighter-select-strip .fighter-chip').forEach((btn) => {
      const p = updatedRoster.find((x) => x.id === btn.dataset.fighterId);
      if (p) btn.textContent = p.name;
    });
  },
  (chosenId) => {
    sound.playButtonTap();
    assignRolesForPlayable(chosenId);
    hud.showToast(`Playing as ${player.profile.name}!`);
    if (game.phase === 'fighting' || game.phase === 'intro') {
      startMatch();
    } else {
      positionAmbientBuddies();
    }
  }
);

assignRolesForPlayable('player');
rosterModal.setSelectedPlayable('player');
positionAmbientBuddies();

// Pre-compile GPU shaders for all 3 arenas once at boot so switching to Level 2 or Level 3 NEVER stalls!
try {
  indoorBar.root.visible = true;
  heliosDeck.root.visible = true;
  frontStreet.root.visible = true;
  renderer.compile(scene, camera);
} catch {
  // Ignore on software WebGL contexts that skip compile
}
switchArena(indoorBar, false);

// Wire Title Screen Fighter Picker Strip
document.querySelectorAll('#fighter-select-strip .fighter-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    sound.unlock();
    sound.playButtonTap();
    triggerHaptic('tap');
    const id = btn.dataset.fighterId;
    assignRolesForPlayable(id);
    rosterModal.setSelectedPlayable(id);
    liveBoard.setFighter(player.profile.name);
    positionAmbientBuddies();
    hud.showToast(`Selected ${player.profile.name}!`);
  });
});

// ============================================================================
// GAME STATE
// ============================================================================
const game = {
  phase: 'title', // title | intro | blackout | fighting | celebration | victory | defeat
  level: 1,
  levelTransitioning: false,
  levelTransition: null, // { targetLevel, stage: 'linger'|'fadeOut'|'hold'|'fadeIn', timer, eyebrow, title }
  levelIntroPauseTimer: 0,
  level1KOs: 0,
  level1Wave2Spawned: false,
  defeatDelayTimer: 0,
  victoryDelayTimer: 0,
  bathroomDoorCloseTimer: 0,
  bossChar: null,
  timer: 240,
  introTimer: 0,
  blackoutTimer: 0,
  celebrationTimer: 0,
  celebrationWon: false,
  winnerChar: null,
  lightLevel: 1.0,
  score: 0,
  barTab: 20,
  bonuses: [],
  scoreSaved: false,
  lastSavedTs: null,
  tokens: 3,
  combo: 0,
  comboDecay: 0,
  maxCombo: 0,
  takedownCount: 0,
  hitstop: 0,
  slowMoTimer: 0,
  cameraShake: 0,
  camYawOffset: 0,
  grabbedEnemy: null,
  activeTakedown: null,
  activeBarSlide: null,
  pintConsumed: false,
  batSwingsLeft: 0,
  batRespawnTimer: 0,
  dartRespawnTimer: 0,
  fightElapsed: 0,
  nextSkylarTime: 15.0,
  skylarPasses: 0,
  emilyOnBar: false,
  emilyHopTimer: 0,
  emilyHopStart: new THREE.Vector3(),
  chudEntered: false,
  policeChaos: false,
  policeSirenTimer: 0,
  policeShakeTimer: 0,
  copsSpawned: 0,
  bathroomUsed: false,
  bathroomTimer: 0,
  bathroomExitTimer: 0,
  bathroomBuffTimer: 0,
};

function awardBonus(label, pts, worldPos = null, icon = '⭐') {
  game.score += pts;
  game.barTab += Math.round(pts * 0.4);
  game.bonuses.push({ icon, label, pts });
  sound.playCashPickup();
  triggerHaptic('milestone');
  hud.showToast(`${icon} ${label}! +${pts} PTS`, 2600);
  if (worldPos) {
    hud.spawnFloatingNumber(worldPos.clone().add(new THREE.Vector3(0, 0.35, 0)), `+${pts} ${label}!`, camera, 'heal');
  }
}

// ============================================================================
// MOBILE TOUCH CONTROLS + KEYBOARD / MOUSE INPUT
// ============================================================================
const touchControls = new TouchControls({
  onPunch: () => {
    if (!rosterModal.isOpen() && (game.phase === 'intro' || game.phase === 'fighting')) {
      triggerPunch();
    }
  },
  onShove: () => {
    if (!rosterModal.isOpen() && (game.phase === 'intro' || game.phase === 'fighting')) {
      triggerShoveOrGrab();
    }
  },
  onDodge: () => {
    if (!rosterModal.isOpen() && (game.phase === 'intro' || game.phase === 'fighting')) {
      triggerDodge();
    }
  },
  onInteract: () => {
    if (!rosterModal.isOpen() && (game.phase === 'intro' || game.phase === 'fighting')) {
      triggerInteractOrTakedown();
    }
  },
  onCameraDrag: (dx) => {
    if (game.phase === 'intro' || game.phase === 'fighting') {
      game.camYawOffset = THREE.MathUtils.clamp(game.camYawOffset - dx * 0.0045, -0.55, 0.55);
    }
  },
  onFirstTouch: () => sound.unlock(),
});

const keys = {};
let isDraggingCam = false;
let lastMouseX = 0;

window.addEventListener('keydown', (e) => {
  const code = e.code;
  keys[code] = true;

  if (rosterModal.isOpen()) return;
  if (game.phase !== 'intro' && game.phase !== 'fighting') return;

  if (code === 'KeyJ') triggerPunch();
  if (code === 'KeyK') triggerShoveOrGrab();
  if (code === 'KeyF' || code === 'KeyE') triggerInteractOrTakedown();
  if (code === 'Space' || code === 'ShiftLeft') {
    e.preventDefault();
    triggerDodge();
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

function clearAllKeys() {
  for (const k of Object.keys(keys)) keys[k] = false;
  isDraggingCam = false;
}
window.addEventListener('blur', clearAllKeys);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) clearAllKeys();
});

canvas.addEventListener('mousedown', (e) => {
  if (rosterModal.isOpen()) return;
  if (game.phase !== 'intro' && game.phase !== 'fighting') return;

  if (e.button === 0) {
    triggerPunch();
  } else if (e.button === 2) {
    triggerShoveOrGrab();
  } else if (e.button === 1) {
    isDraggingCam = true;
    lastMouseX = e.clientX;
  }
});

canvas.addEventListener('mousemove', (e) => {
  if (isDraggingCam) {
    const dx = e.clientX - lastMouseX;
    lastMouseX = e.clientX;
    game.camYawOffset = THREE.MathUtils.clamp(game.camYawOffset - dx * 0.005, -0.55, 0.55);
  }
});

window.addEventListener('mouseup', () => {
  isDraggingCam = false;
});

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

hud.onPromptClick = () => {
  if (game.phase === 'intro' || game.phase === 'fighting') {
    triggerInteractOrTakedown();
  }
};

// UI Buttons & WhatsApp Sharing
const titleScreen = document.getElementById('title-screen');
const endScreen = document.getElementById('end-screen');

document.getElementById('btn-play')?.addEventListener('click', () => {
  sound.unlock();
  sound.playButtonTap();
  triggerHaptic('tap');
  startMatch();
});
document.getElementById('btn-rematch')?.addEventListener('click', () => {
  sound.unlock();
  sound.playButtonTap();
  triggerHaptic('tap');
  startMatch();
});
document.getElementById('btn-restart-ingame')?.addEventListener('click', () => {
  sound.playButtonTap();
  startMatch();
});

document.getElementById('btn-open-roster')?.addEventListener('click', () => {
  sound.playButtonTap();
  rosterModal.open();
});
document.getElementById('btn-roster-ingame')?.addEventListener('click', () => {
  sound.playButtonTap();
  rosterModal.open();
});
document.getElementById('btn-end-roster')?.addEventListener('click', () => {
  sound.playButtonTap();
  rosterModal.open();
});

document.getElementById('btn-share-title')?.addEventListener('click', async () => {
  sound.unlock();
  sound.playButtonTap();
  triggerHaptic('tap');
  await shareToWhatsApp({ playerName: player.profile.name, directWhatsApp: !isTouchDevice() });
});

document.getElementById('btn-share-whatsapp')?.addEventListener('click', async () => {
  sound.unlock();
  sound.playButtonTap();
  triggerHaptic('tap');
  await shareToWhatsApp({
    playerName: player.profile.name,
    won: game.celebrationWon,
    score: game.score,
    barTab: game.barTab,
    maxCombo: game.maxCombo,
    takedownCount: game.takedownCount,
    level: game.level,
    directWhatsApp: !isTouchDevice(),
  });
});

// Wire Retro Arcade 3-Letter Initials High Score Entry!
const initialsInputEl = document.getElementById('initials-input');
const btnSaveScoreEl = document.getElementById('btn-save-score');
const initialsSavedMsgEl = document.getElementById('initials-saved-msg');

async function handleSaveArcadeScore() {
  if (game.scoreSaved) return;
  const clean = sanitizeInitials(initialsInputEl?.value, player.profile.name.slice(0, 3));
  if (initialsInputEl) initialsInputEl.value = clean;
  game.scoreSaved = true;
  if (btnSaveScoreEl) btnSaveScoreEl.disabled = true;
  if (initialsInputEl) initialsInputEl.disabled = true;

  const entry = await liveBoard.submitScore({
    initials: clean,
    fighter: player.profile.name,
    score: game.score,
    barTab: game.barTab,
    maxCombo: game.maxCombo,
    takedownCount: game.takedownCount,
    level: game.level,
    won: game.celebrationWon,
  });
  lastSavedScoreTs = entry.ts;
  game.lastSavedTs = entry.ts;
  const snap = liveBoard.getSnapshot();
  renderLeaderboardRows(endLbRowsEl, snap.scores, snap.isGlobal, lastSavedScoreTs);
  renderLeaderboardRows(modalLbRowsEl, snap.scores, snap.isGlobal, lastSavedScoreTs);

  sound.playCashPickup();
  triggerHaptic('milestone');
  if (initialsSavedMsgEl) {
    initialsSavedMsgEl.textContent = `✅ SAVED AS "${clean}" — ${game.score} PTS!`;
    initialsSavedMsgEl.classList.remove('hidden');
  }
}

initialsInputEl?.addEventListener('input', () => {
  initialsInputEl.value = initialsInputEl.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3);
});
initialsInputEl?.addEventListener('keydown', (e) => {
  e.stopPropagation();
  if (e.key === 'Enter') {
    e.preventDefault();
    handleSaveArcadeScore();
  }
});
btnSaveScoreEl?.addEventListener('click', () => {
  sound.unlock();
  sound.playButtonTap();
  handleSaveArcadeScore();
});

const btnMute = document.getElementById('btn-mute');
btnMute?.addEventListener('click', () => {
  const m = sound.toggleMute();
  btnMute.textContent = m ? '🔇' : '🔊';
});

// ============================================================================
// MATCH LIFECYCLE
// ============================================================================
function startMatch() {
  sound.unlock();
  sound.startJukebox();

  switchArena(indoorBar, false);
  policeOverlayEl?.classList.add('hidden');
  titleScreen.classList.add('hidden');
  endScreen.classList.add('hidden');
  hud.setVisible(true);

  assignRolesForPlayable(selectedPlayableId);
  skylar.reset();
  enemies = [...coreRivals];
  positionAmbientBuddies();

  player.maxHp = Math.max(160, player.profile.maxHp || 160);
  player.resetForMatch(-1.4, 1.35, -Math.PI * 0.85);
  player.hasBat = false;
  player.heldBat.visible = false;
  player.hasBottle = false;
  player.heldBottle.visible = false;
  player.dartsLeft = 0;
  if (player.heldDart) player.heldDart.visible = false;
  player.heldPint.visible = false;
  resetFlyingDarts();

  coreRivals[0].maxHp = coreRivals[0].profile.maxHp || 105;
  coreRivals[0].resetForMatch(-4.1, 0.75, Math.PI * 0.45);
  coreRivals[1].maxHp = coreRivals[1].profile.maxHp || 100;
  coreRivals[1].resetForMatch(2.5, 0.25, -Math.PI * 0.55);

  game.phase = 'intro';
  game.level = 1;
  game.levelTransitioning = false;
  game.levelTransition = null;
  game.levelIntroPauseTimer = 2.6;
  game.level1KOs = 0;
  game.level1Wave2Spawned = false;
  game.defeatDelayTimer = 0;
  game.victoryDelayTimer = 0;
  game.bathroomDoorCloseTimer = 0;
  game.bossChar = null;
  hud.setTransitionCurtain(0);
  touchControls.setKnockedDown(false);
  game.timer = 240;
  game.introTimer = 10.0;
  game.blackoutTimer = 0;
  game.celebrationTimer = 0;
  game.winnerChar = null;
  game.lightLevel = 1.0;
  game.score = 0;
  game.barTab = 20;
  game.bonuses = [];
  game.scoreSaved = false;
  game.lastSavedTs = null;
  lastSavedScoreTs = null;
  game.tokens = 3;
  game.combo = 0;
  game.maxCombo = 0;
  game.takedownCount = 0;
  game.hitstop = 0;
  game.slowMoTimer = 0;
  game.cameraShake = 0;
  game.camYawOffset = 0;
  game.grabbedEnemy = null;
  game.activeTakedown = null;
  game.activeBarSlide = null;
  game.pintConsumed = false;
  game.batSwingsLeft = 0;
  game.batRespawnTimer = 0;
  game.dartRespawnTimer = 0;
  game.fightElapsed = 0;
  game.nextSkylarTime = 15.0;
  game.skylarPasses = 0;
  game.emilyOnBar = false;
  game.emilyHopTimer = 0;
  game.chudEntered = false;
  game.policeChaos = false;
  game.policeSirenTimer = 0;
  game.policeShakeTimer = 0;
  game.copsSpawned = 0;
  game.bathroomUsed = false;
  game.bathroomTimer = 0;
  game.bathroomExitTimer = 0;
  game.bathroomBuffTimer = 0;

  allCharactersList.forEach((c) => {
    c.isBoss = false;
    c.bossCharging = false;
    c.bossChargeWindup = 0;
    c.bossChargeTimer = 0;
    c.bossSpecialTimer = 0;
  });
  bar.setBossAura(null);

  hud.setBlackout(0);
  hud.showLevelBanner(
    'KIRKWOOD ICE & FUEL CO.',
    'LEVEL 1',
    'CLEAR THE BAR · GRAB A COLD ONE & THE BAT!',
    2600,
    'level1'
  );
  hud.showDialogue(bartender.profile.name, "Cold one's on the bar if you need a boost before last call!", 4.2);
}

function beginBlackoutToFight() {
  if (game.phase !== 'intro') return;
  game.phase = 'blackout';
  game.blackoutTimer = 1.15;
  sound.playRecordScratch();
  hud.showDialogue(bartender.profile.name, "LAST CALL, KIRKWOOD! SETTLE YOUR TAB!", 3.2);
}

/** 🚨 Every time you hit KORIE HARIS, 1 new Kirkwood PD cop bursts in (up to 5 cops), siren wails, and a brief 2.5s shake hits! */
function triggerPoliceChaos() {
  if (game.level !== 1) return;
  if (game.phase === 'intro') {
    game.phase = 'fighting';
    game.lightLevel = 1.0;
    hud.setBlackout(0);
  }

  const firstTrigger = !game.policeChaos;
  game.policeChaos = true;
  game.policeSirenTimer = 2.8;
  // Brief 2.5-second shake burst only — then settles so it's never disorienting!
  game.policeShakeTimer = 2.5;
  indoorBar.setPoliceChaos(true);
  policeOverlayEl?.classList.remove('hidden');

  sound.playPoliceSiren();
  if (firstTrigger) sound.playRecordScratch();
  sound.playCrowdOoh();
  triggerHaptic('heavy');
  game.cameraShake = 0.16;

  // Spawn 1 new Kirkwood PD officer per Korie hit, capped at 5 total!
  const nextCop = policeOfficers[game.copsSpawned];
  if (nextCop && nextCop !== player) {
    game.copsSpawned += 1;
    const spawnZ = 2.25 - ((game.copsSpawned - 1) % 3) * 0.65;
    nextCop.root.visible = true;
    nextCop.maxHp = nextCop.profile.maxHp || 95;
    nextCop.resetForMatch(-6.2, spawnZ, 1.3);
    nextCop.profile.role = 'enemy';
    nextCop.profile.accent = game.copsSpawned % 2 === 1 ? 'blue' : 'orange';
    nextCop.aiCooldown = 0.75;
    if (!enemies.includes(nextCop)) enemies.push(nextCop);
    vfx.spawnHitBurst(
      nextCop.position.clone().add(new THREE.Vector3(0, 1.2, 0)),
      game.copsSpawned % 2 === 1 ? 0x2890ff : 0xff2838,
      14,
      4.5
    );
    hud.spawnFloatingNumber(nextCop.getHeadWorldPosition(), `🚨 COP #${game.copsSpawned}/5!`, camera, 'heavy');

    if (firstTrigger) {
      barPatrons.forEach((p) => {
        if (p.root.visible && p.state === 'seated') p.cheerTimer = 3.0;
      });
      hud.showLevelBanner(
        '🚨 KIRKWOOD PD RESPONDING 🚨',
        'POLICE RAID!!',
        'YOU HIT KORIE HARIS — COP #1 BURSTING IN!',
        2200,
        'boss'
      );
      hud.showDialogue(nextCop.profile.name, 'FREEZE!! NOBODY TOUCHES KORIE HARIS!!', 3.4);
    } else {
      const line = pickRandomLine(nextCop.profile.lines?.taunt, `BACKUP OFFICER #${game.copsSpawned} ON SCENE!!`);
      hud.showDialogue(nextCop.profile.name, line, 2.8);
    }
  } else {
    hud.showDialogue('CHIEF REYNOLDS', 'ALL 5 KIRKWOOD PD UNITS ARE ALREADY HERE — HANDS UP!!', 2.6);
  }
}

/** LEVEL 2: HELIOS CANTINA — Smaller Red Back Deck (8 Characters Total, Red Brick Wall, 1 Bar Door, Black Patio Tables!) */
function startLevel2Helios() {
  if (game.phase !== 'fighting' || game.level >= 2) return;
  game.level = 2;
  game.levelTransitioning = false;
  game.levelIntroPauseTimer = 2.25;
  game.activeTakedown = null;
  game.activeBarSlide = null;
  game.grabbedEnemy = null;
  game.hitstop = 0;
  game.slowMoTimer = 0;
  game.bathroomTimer = 0;
  game.bathroomExitTimer = 0;
  game.bathroomBuffTimer = 0;
  game.bathroomDoorCloseTimer = 0;
  game.defeatDelayTimer = 0;
  game.policeChaos = false;
  policeOverlayEl?.classList.add('hidden');
  thrownCan.active = false;
  buschCanGroup.visible = false;
  skylar.reset();
  game.timer = Math.max(game.timer, 150);

  switchArena(heliosDeck, true);

  // Hide everyone first, then place EXACTLY 8 characters total on the cozy Helios Cantina red deck!
  allCharactersList.forEach((c) => {
    c.root.visible = false;
    c.velocity.set(0, 0, 0);
    c.isBoss = false;
  });

  // 1. Player steps out the single back bar door onto Helios Cantina with a +50 HP Heal!
  const healAmt = 50;
  player.root.visible = true;
  player.hp = Math.min(player.maxHp, player.hp + healAmt);
  player.position.set(-0.9, 0, -1.65);
  player.velocity.set(0, 0, 0);
  player.facingAngle = 0.2;
  player.targetFacing = 0.2;
  player.state = 'idle';
  player.stateTimer = 0;
  player.invulnTimer = 0.8;
  player.hasBat = false;
  player.heldBat.visible = false;
  player.hasBottle = false;
  player.heldBottle.visible = false;
  player.dartsLeft = 0;
  if (player.heldDart) player.heldDart.visible = false;
  touchControls.setKnockedDown(false);
  resetFlyingDarts();
  // Snap camera cleanly onto Helios Cantina while curtain is dark so there is zero jarring whip-pan!
  const aspect2 = window.innerWidth / Math.max(1, window.innerHeight);
  const portraitPull2 = aspect2 < 0.85 ? 1.45 : 0;
  camera.position.set(-0.5, 2.55 + portraitPull2 * 0.25, 3.8 + portraitPull2);
  camera.lookAt(-0.4, 1.22, -0.9);
  hud.spawnFloatingNumber(player.getHeadWorldPosition(), `+${healAmt} PATIO HEAL!`, camera, 'heal');

  // Pick 7 Kirkwood crew buddies (excluding player, bartender, cops, hidden specials & Boss Mulesy!) -> 8 TOTAL on deck!
  const heliosCandidates = ['enemy5', 'enemy6', 'buddy9', 'buddy10', 'buddy5', 'buddy6', 'buddy12', 'enemy3', 'enemy4', 'buddy3']
    .map((id) => characters[id])
    .filter((c) => c && c !== player && c !== mulesy)
    .slice(0, 7);

  // First 2 are active deck brawlers; remaining 5 chill around the 3 black outdoor patio tables!
  const deckFighters = heliosCandidates.slice(0, 2);
  const deckPatrons = heliosCandidates.slice(2, 7);

  const fighterSpawns = [
    [-1.4, 0.9, -0.4],
    [1.35, 0.75, -2.5],
  ];
  deckFighters.forEach((f, idx) => {
    const [fx, fz, rot] = fighterSpawns[idx];
    f.root.visible = true;
    f.maxHp = f.profile.maxHp || 105;
    f.resetForMatch(fx, fz, rot);
    f.profile.role = 'enemy';
    f.profile.accent = idx === 0 ? 'orange' : 'blue';
    f.aiCooldown = 1.2 + idx * 0.4;
  });

  const patronSeats = [
    [-3.55, -0.85, Math.PI / 2, 'seated'],
    [-2.75, -1.68, 0, 'seated'],
    [3.48, -0.75, -Math.PI / 2, 'seated'],
    [2.65, -1.58, 0, 'seated'],
    [3.15, 1.55, -Math.PI / 2, 'seated'],
  ];
  deckPatrons.forEach((p, idx) => {
    const [px, pz, rot, mode] = patronSeats[idx];
    p.root.visible = true;
    p.maxHp = p.profile.maxHp || 85;
    p.resetForMatch(px, pz, rot);
    p.profile.role = 'regular';
    p.state = mode;
    p.heldPint.visible = true;
    p.provoked = false;
  });

  enemies = [...deckFighters];
  barPatrons = [...deckPatrons];

  sound.playRecordScratch();
  sound.playCrowdOoh();
  triggerHaptic('milestone');
  game.cameraShake = 0.24;

  hud.showLevelBanner(
    'LEVEL 2 · BACK PATIO DECK',
    'HELIOS CANTINA',
    'RED DECK SHOWDOWN · 8 CREW OUTSIDE · +50 HP HEAL!',
    3200,
    'level2'
  );
  hud.showDialogue(deckFighters[0].profile.name, "WELCOME TO HELIOS CANTINA! NOBODY LEAVES THE BACK DECK!", 3.6);
}

/** LEVEL 3: OUT IN FRONT OF KIRKWOOD ICE & FUEL (215 N. Kirkwood Rd Storefront) — FINAL BOSS MULESY! */
function startLevel3StorefrontBoss() {
  if (game.phase !== 'fighting' || game.level >= 3) return;
  game.level = 3;
  game.levelTransitioning = false;
  game.levelIntroPauseTimer = 2.25;
  game.activeTakedown = null;
  game.activeBarSlide = null;
  game.grabbedEnemy = null;
  game.hitstop = 0;
  game.slowMoTimer = 0;
  game.bathroomTimer = 0;
  game.bathroomExitTimer = 0;
  game.bathroomBuffTimer = 0;
  game.bathroomDoorCloseTimer = 0;
  game.defeatDelayTimer = 0;
  game.policeChaos = false;
  policeOverlayEl?.classList.add('hidden');
  thrownCan.active = false;
  buschCanGroup.visible = false;
  skylar.reset();
  game.timer = Math.max(game.timer, 150);

  switchArena(frontStreet, true);

  allCharactersList.forEach((c) => {
    c.root.visible = false;
    c.velocity.set(0, 0, 0);
    c.isBoss = false;
  });

  // Pick MULESY as the undisputed Level 3 Final Boss (or FREY if player picked Mulesy!)
  const boss = mulesy && mulesy !== player ? mulesy : characters.enemy5 !== player ? characters.enemy5 : characters.enemy1;
  game.bossChar = boss;

  // Player steps out front onto the N. Kirkwood Rd sidewalk with a +60 HP Final Boss Heal!
  const healAmt = 60;
  player.root.visible = true;
  player.hp = Math.min(player.maxHp, player.hp + healAmt);
  player.position.set(1.6, 0, 0.75);
  player.velocity.set(0, 0, 0);
  player.facingAngle = -Math.PI / 2;
  player.targetFacing = -Math.PI / 2;
  player.state = 'idle';
  player.stateTimer = 0;
  player.invulnTimer = 0.8;
  player.hasBat = false;
  player.heldBat.visible = false;
  player.hasBottle = false;
  player.heldBottle.visible = false;
  player.dartsLeft = 0;
  if (player.heldDart) player.heldDart.visible = false;
  touchControls.setKnockedDown(false);
  resetFlyingDarts();
  // Snap camera smoothly onto the storefront showdown while curtain is dark!
  const aspect3 = window.innerWidth / Math.max(1, window.innerHeight);
  const portraitPull3 = aspect3 < 0.85 ? 1.45 : 0;
  camera.position.set(0.3, 2.55 + portraitPull3 * 0.25, 5.4 + portraitPull3);
  camera.lookAt(0, 1.22, -0.1);
  hud.spawnFloatingNumber(player.getHeadWorldPosition(), `+${healAmt} FINAL BOSS HEAL!`, camera, 'heal');

  // Step MULESY center-stage on the sidewalk in front of the glowing Kirkwood Ice & Fuel glass windows!
  boss.root.visible = true;
  boss.maxHp = 340;
  boss.resetForMatch(-1.75, 0.25, Math.PI / 2);
  boss.profile.role = 'enemy';
  boss.profile.accent = 'orange';
  boss.isBoss = true;
  boss.bossHitStreak = 0;
  boss.bossRageTriggered = false;
  boss.bossCountering = false;
  boss.bossSpecialTimer = 4.6;
  boss.bossCharging = false;
  boss.bossChargeWindup = 0;
  boss.bossChargeTimer = 0;
  boss.bossChargeDir = new THREE.Vector3(1, 0, 0);
  boss.aiCooldown = 1.15;
  boss.heldPint.visible = false;
  boss.provoked = true;

  // 3 buddies watching the final boss street showdown from the storefront doorway!
  const spectators = ['enemy1', 'enemy2', 'buddy3']
    .map((id) => characters[id])
    .filter((c) => c && c !== player && c !== boss);
  const specSpots = [
    [-0.9, -2.55, 0.1],
    [0.0, -2.6, 0],
    [0.9, -2.55, -0.1],
  ];
  spectators.forEach((sp, idx) => {
    const [sx, sz, rot] = specSpots[idx];
    sp.root.visible = true;
    sp.resetForMatch(sx, sz, rot);
    sp.profile.role = 'regular';
    sp.state = 'idle';
    sp.heldPint.visible = true;
    sp.provoked = false;
  });

  enemies = [boss];
  barPatrons = [...spectators];

  sound.playRecordScratch();
  sound.playCrowdOoh();
  triggerHaptic('ko');
  game.cameraShake = 0.32;
  vfx.spawnHitBurst(boss.position.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xff4444, 24, 5.8);

  hud.showLevelBanner(
    'LEVEL 3 · FINAL BOSS',
    `LEVEL 3: ${boss.profile.name}`,
    'OUT FRONT ON 215 N. KIRKWOOD RD · +60 HP HEAL!',
    3200,
    'boss'
  );
  hud.showDialogue(
    boss.profile.name,
    `LEVEL 3!! TAKE IT OUT FRONT ON KIRKWOOD RD — ${boss.profile.name} IS THE FINAL BOSS!!`,
    4.2
  );
}

function finishMatch(won) {
  if (game.phase === 'celebration' || game.phase === 'victory' || game.phase === 'defeat') return;

  const winner = won ? player : enemies.find((e) => e.state !== 'ko') || enemies[0];

  game.phase = 'celebration';
  game.celebrationWon = won;
  game.celebrationTimer = 0;
  game.winnerChar = winner;
  game.activeTakedown = null;
  game.activeBarSlide = null;
  game.grabbedEnemy = null;
  game.policeChaos = false;
  indoorBar.setPoliceChaos(false);
  policeOverlayEl?.classList.add('hidden');
  bar.setBossAura(null);

  winner.state = 'chug';
  winner.chugTimer = 0;
  winner.velocity.set(0, 0, 0);
  winner.isDazed = false;
  winner.hasBat = false;
  winner.heldBat.visible = false;
  winner.hasBottle = false;
  winner.heldBottle.visible = false;
  winner.dartsLeft = 0;
  if (winner.heldDart) winner.heldDart.visible = false;
  resetFlyingDarts();
  winner.heldPint.visible = true;
  winner.heldPint.position.set(0, -0.26, 0.06);
  winner.heldPint.rotation.set(Math.PI / 2, 0, 0);
  winner.heldPintBeer.visible = true;
  winner.heldPintBeer.scale.y = 1;
  winner.heldPintBeer.position.y = 0.064;
  winner.heldPintFoam.visible = true;
  winner.heldPintFoam.scale.set(1, 1, 1);
  winner.heldPintFoam.position.y = 0.152;
  if (winner.heldPintStream) winner.heldPintStream.visible = false;
  if (winner.foamMustache) winner.foamMustache.visible = false;
  winner.targetFacing = 0;
  winner.facingAngle = 0;

  hud.setVisible(false);
  touchControls.setVisible(false);
  sound.playChugCelebration();
  triggerHaptic('chug');
  cheerRegulars();

  const eyebrow = document.getElementById('end-eyebrow');
  const title = document.getElementById('end-title');
  const sub = document.getElementById('end-subtitle');
  const stats = document.getElementById('end-stats');
  const bonusesEl = document.getElementById('end-bonuses');

  if (won) {
    eyebrow.textContent = 'ALL 3 LEVELS CLEARED · BOSS MULESY DEFEATED';
    title.textContent = `${winner.profile.name} TAKES THE CROWN!`;
    sub.textContent = `${winner.profile.name} conquered Ice & Fuel, cleared Helios Cantina, and KO'd Boss ${game.bossChar?.profile.name || 'MULESY'} out on N. Kirkwood Rd!`;
  } else {
    eyebrow.textContent = `LEVEL ${game.level} · LAST CALL`;
    title.textContent = `${winner.profile.name} WINS THE BAR!`;
    sub.textContent =
      player.hp <= 0
        ? `${winner.profile.name} chugs the victory pint over ${player.profile.name}. Enter your initials and run it back!`
        : `${bartender.profile.name} called last call before you finished Level ${game.level}. Enter your initials and run it back!`;
  }

  stats.innerHTML = `
    <div class="stat-tile"><div class="val">${game.score}</div><div class="lbl">Final Score</div></div>
    <div class="stat-tile"><div class="val">LVL ${game.level}</div><div class="lbl">${won ? 'Boss Cleared' : 'Reached'}</div></div>
    <div class="stat-tile"><div class="val">${game.maxCombo}x</div><div class="lbl">Best Combo</div></div>
  `;

  // Show all Kirkwood Bonus Bounties earned this run (e.g. BRAD KO +100, JUKEBOX SMASH +75, BOSS SLAYER +250!)
  if (bonusesEl) {
    if (game.bonuses.length > 0) {
      // Collapse duplicate bonus labels cleanly with counts
      const grouped = new Map();
      for (const b of game.bonuses) {
        const key = `${b.icon} ${b.label}`;
        const prev = grouped.get(key) || { icon: b.icon, label: b.label, pts: 0, count: 0 };
        prev.pts += b.pts;
        prev.count += 1;
        grouped.set(key, prev);
      }
      bonusesEl.innerHTML = [...grouped.values()]
        .map(
          (b) =>
            `<span class="bonus-pill">${b.icon} ${b.label}${b.count > 1 ? ` ×${b.count}` : ''} +${b.pts}</span>`
        )
        .join('');
      bonusesEl.classList.remove('hidden');
    } else {
      bonusesEl.innerHTML = '';
      bonusesEl.classList.add('hidden');
    }
  }

  // Prepare Retro Arcade 3-Letter Initials Entry Box
  game.scoreSaved = false;
  if (initialsInputEl) {
    initialsInputEl.disabled = false;
    initialsInputEl.value = loadSavedInitials(player.profile.name.slice(0, 3));
  }
  if (btnSaveScoreEl) btnSaveScoreEl.disabled = false;
  if (initialsSavedMsgEl) initialsSavedMsgEl.classList.add('hidden');

  const snap = liveBoard.getSnapshot();
  renderLeaderboardRows(endLbRowsEl, snap.scores, snap.isGlobal, null);
}

// ============================================================================
// COMBAT, BUMP-TO-PROVOKE (MAX 4 ACTIVE), BAT & TAKEDOWNS
// ============================================================================
function getAllSeatedBystanders() {
  return barPatrons.filter((p) => !enemies.includes(p));
}

function getStandingActiveCount() {
  return enemies.filter((e) => e.state !== 'ko').length;
}

function tryProvokePatron(patron, reason = 'bump') {
  if (!patron || !patron.root.visible || patron === bartender || patron === player) return false;
  if (patron.state === 'ko' || patron.state === 'bar_dance' || enemies.includes(patron)) return false;

  // In Level 3 Final Boss showdown, keep storefront spectators cheering safely!
  if (game.level >= 3) return false;

  // Save Final Boss MULESY for his Level 3 Kirkwood Rd Boss Showdown!
  if (game.level < 3 && patron === mulesy && mulesy !== player) {
    if (!patron._bossTeaseCd || patron._bossTeaseCd <= 0) {
      patron._bossTeaseCd = 4.0;
      hud.showDialogue(patron.profile.name, "EASY PAL — SAVE IT FOR LEVEL 3 OUT FRONT! I'M THE BOSS!", 2.5);
    }
    return false;
  }

  if (getStandingActiveCount() >= MAX_ACTIVE_FIGHTERS) {
    return false;
  }

  if (patron.state === 'seated') {
    patron.heldPint.visible = false;
    sound.playGlassCrash();
    bar.knockPropsNear(patron.position, 1.3, 3.2);
    const outZ = patron.position.z < -2.4 ? 0.95 : 0.75;
    patron.position.z += outZ;
  }

  patron.provoked = true;
  if (patron.state === 'seated') patron.state = 'idle';
  patron.aiCooldown = 0.9 + Math.random() * 0.5;
  enemies.push(patron);

  sound.playCrowdOoh();
  hud.spawnFloatingNumber(patron.getHeadWorldPosition(), 'JOINED BRAWL!', camera, 'heavy');
  const tauntPool = patron.profile.lines?.taunt || [
    `HEY! YOU BUMPED MY DRINK, ${player.profile.name}!`,
    `WATCH IT! NOW YOU'RE DEALING WITH ${patron.profile.name}!`,
    `YOU SPILLED MY BEER — LET'S GO!`,
  ];
  const line =
    reason === 'bump'
      ? `Hey! Watch it — ${pickRandomLine(tauntPool, "Let's go!")}`
      : pickRandomLine(tauntPool, "Let's go!");
  hud.showDialogue(patron.profile.name, line, 2.8);
  return true;
}

function canPickupBat() {
  if (!bar.pickupBat.visible || player.hasBat || game.activeTakedown) return false;
  const d = Math.hypot(player.position.x - bar.pickupBat.position.x, player.position.z - bar.pickupBat.position.z);
  return d < 2.2;
}

function canPickupDarts() {
  if (!bar.pickupDarts || !bar.pickupDarts.visible || player.dartsLeft > 0 || game.activeTakedown) return false;
  const d = Math.hypot(player.position.x - bar.pickupDarts.position.x, player.position.z - bar.pickupDarts.position.z);
  return d < 2.55;
}

function canUseBathroom() {
  if (
    game.phase !== 'fighting' ||
    game.level !== 1 ||
    game.bathroomUsed ||
    game.bathroomTimer > 0 ||
    game.activeTakedown ||
    !bar.bathroomDoorPos
  )
    return false;
  const d = Math.hypot(player.position.x - bar.bathroomDoorPos.x, player.position.z - bar.bathroomDoorPos.z);
  return d < 2.25;
}

function enterBathroomPitStop() {
  if (!canUseBathroom()) return;
  game.bathroomUsed = true;
  game.bathroomTimer = 1.75;
  if (game.grabbedEnemy) {
    game.grabbedEnemy.state = 'idle';
    game.grabbedEnemy = null;
  }
  player.velocity.set(0, 0, 0);
  player.invulnTimer = 2.6;
  player.root.visible = false;
  player.position.set(6.75, 0, -1.35);
  indoorBar.setBathroomDoorOpen(true);
  sound.playBathroomPowerUp();
  triggerHaptic('milestone');
  hud.showDialogue(player.profile.name, "Quick Ice & Fuel bathroom pit stop... BRB!! 🚽⚡", 2.0);
  game.bathroomDoorCloseTimer = 0.35;
}

function getNearestEnemy(maxDist = 99, onlyStanding = false, includeAllNpcs = false) {
  let best = null;
  let bestD = maxDist;
  const pool = includeAllNpcs ? [...enemies, ...getAllSeatedBystanders(), bartender] : enemies;
  for (const en of pool) {
    if (!en || !en.root.visible || en.state === 'ko') continue;
    if (onlyStanding && en.state === 'knockdown') continue;
    const d = player.position.distanceTo(en.position);
    if (d < bestD) {
      bestD = d;
      best = en;
    }
  }
  return best;
}

function findAvailableHotspot() {
  if (game.phase !== 'fighting' || game.activeTakedown || game.activeBarSlide) return null;

  const targets = [...enemies, ...getAllSeatedBystanders().filter((r) => r.provoked && r.state !== 'seated')];
  for (const hs of bar.hotspots) {
    // Allow BAR SLIDE anywhere along the full 7-meter front of the oak bar counter!
    const pDist =
      hs.id === 'bar_counter'
        ? Math.hypot(
            Math.max(0, Math.max(-6.3 - player.position.x, player.position.x - 0.5)),
            player.position.z - -1.1
          )
        : Math.hypot(player.position.x - hs.pos.x, player.position.z - hs.pos.z);
    if (pDist > hs.triggerRadius) continue;

    for (const en of targets) {
      if (en.state === 'ko' || en.state === 'knockdown' || en.state === 'bar_slide') continue;
      const eDist =
        hs.id === 'bar_counter'
          ? Math.hypot(Math.max(0, Math.max(-6.3 - en.position.x, en.position.x - 0.5)), en.position.z - -1.1)
          : Math.hypot(en.position.x - hs.pos.x, en.position.z - hs.pos.z);
      const peDist = player.position.distanceTo(en.position);
      if (eDist < hs.triggerRadius + 1.2 && peDist < 2.75) {
        return { hotspot: hs, target: en };
      }
    }
  }
  return null;
}

function registerComboHit(amount = 1) {
  game.combo += amount;
  game.maxCombo = Math.max(game.maxCombo, game.combo);
  game.comboDecay = 3.0;
  game.score += amount * 6;
  if (isComboMilestone(game.combo)) {
    sound.playComboMilestone(game.combo);
    triggerHaptic('milestone');
    const rank = getComboRank(game.combo);
    if (rank) {
      hud.spawnFloatingNumber(player.getHeadWorldPosition(), rank.label, camera, 'heavy');
    }
    if (game.combo === 5) {
      awardBonus('5x COMBO STREAK', 50, player.getHeadWorldPosition(), '🔥');
    } else if (game.combo === 10) {
      awardBonus('10x UNSTOPPABLE', 100, player.getHeadWorldPosition(), '🔥');
    } else if (game.combo === 15) {
      awardBonus('15x KIRKWOOD LEGEND', 150, player.getHeadWorldPosition(), '🔥');
    }
  }
}

/** Mash PUNCH (or DODGE) while knocked down to scramble back up on your feet fast! */
function mashStandUpFromKnockdown() {
  if (player.state !== 'knockdown' || player.hp <= 0) return false;
  player.stateTimer = Math.max(0, player.stateTimer - 0.26);
  player.velocity.multiplyScalar(0.5);
  hud.pulseButton('punch');
  sound.playButtonTap();
  triggerHaptic('tap');
  vfx.spawnDustPuff(player.position.clone().add(new THREE.Vector3(0, 0.14, 0)), 4);
  if (player.stateTimer <= 0) {
    player.state = 'idle';
    player.invulnTimer = 0.95;
    touchControls.setKnockedDown(false);
    sound.playDodgeWhoosh();
    hud.spawnFloatingNumber(player.getHeadWorldPosition(), 'QUICK GETUP!', camera, 'heal');
  }
  return true;
}

function triggerPunch() {
  if (
    game.levelIntroPauseTimer > 0 ||
    game.levelTransition ||
    game.bathroomTimer > 0 ||
    game.bathroomExitTimer > 0 ||
    game.activeTakedown ||
    player.state === 'ko'
  )
    return;

  // Tap Punch repeatedly while knocked down to pop straight back up!
  if (player.state === 'knockdown') {
    mashStandUpFromKnockdown();
    return;
  }
  if (player.state === 'hit') return;

  if (game.grabbedEnemy) {
    throwGrabbedEnemy();
    return;
  }

  // If holding steel-tip pub darts, WHIP A FLYING DART straight at the nearest target!
  if (player.dartsLeft > 0) {
    if (player.state === 'punch' && player.stateTimer > 0.14) return;
    hud.pulseButton('punch');
    player.dartsLeft -= 1;
    if (player.dartsLeft <= 0) {
      if (player.heldDart) player.heldDart.visible = false;
      game.dartRespawnTimer = 8.0;
    }
    player.state = 'punch';
    player.comboStep = 2;
    player.stateTimer = 0.24;
    player.attackHasHit = true; // Projectile handles hit!

    // Smart auto-aim toward closest visible standing opponent in range!
    const aimTarget = getNearestEnemy(9.5, true, false) || getNearestEnemy(7.5, true, true);
    const fromPos = player.position.clone().add(new THREE.Vector3(0, 1.38, 0));
    let dir;
    if (aimTarget && aimTarget.state !== 'bar_dance') {
      const targetAim = aimTarget.position.clone().add(new THREE.Vector3(0, 1.22, 0));
      dir = targetAim.sub(fromPos);
      player.targetFacing = Math.atan2(dir.x, dir.z);
      player.facingAngle = player.targetFacing;
    } else {
      dir = new THREE.Vector3(Math.sin(player.facingAngle), -0.02, Math.cos(player.facingAngle));
    }

    launchFlyingDart(fromPos.add(dir.clone().normalize().multiplyScalar(0.45)), dir, 19.5, false);
    sound.playDartThrow();
    triggerHaptic('tap');
    return;
  }

  if (player.state === 'punch' && player.stateTimer > 0.12) return;

  hud.pulseButton('punch');
  player.comboStep = (player.comboStep % 3) + 1;
  sound.playWhoosh(player.hasBat || player.comboStep === 3);

  player.comboResetTimer = 0.95;
  player.state = 'punch';
  player.stateTimer = player.comboStep === 3 ? 0.36 : 0.27;
  player.attackHasHit = false;

  const target = getNearestEnemy(2.75, true, true);
  if (target) {
    const dx = target.position.x - player.position.x;
    const dz = target.position.z - player.position.z;
    player.targetFacing = Math.atan2(dx, dz);
    const dist = Math.hypot(dx, dz);
    if (dist > 0.95 && target !== bartender) {
      player.velocity.x += (dx / dist) * 3.8;
      player.velocity.z += (dz / dist) * 3.8;
    }
  }
}

function triggerShoveOrGrab() {
  if (
    game.levelIntroPauseTimer > 0 ||
    game.levelTransition ||
    game.bathroomTimer > 0 ||
    game.bathroomExitTimer > 0 ||
    game.activeTakedown ||
    player.state === 'hit' ||
    player.state === 'knockdown' ||
    player.state === 'ko'
  )
    return;
  hud.pulseButton('shove');

  if (game.grabbedEnemy) {
    throwGrabbedEnemy();
    return;
  }

  const target = getNearestEnemy(2.35, true, true);
  const canGrabTarget =
    target &&
    target !== bartender &&
    target.state !== 'bar_dance' &&
    target.state !== 'bar_slide' &&
    (target.isDazed || target.state === 'hit' || target.hp <= target.maxHp * 0.55);
  if (canGrabTarget) {
    game.grabbedEnemy = target;
    player.state = 'grab';
    player.stateTimer = 2.4;
    target.state = 'grabbed';
    target.velocity.set(0, 0, 0);
    sound.playWhoosh(true);
    triggerHaptic('shove');
    hud.showDialogue(player.profile.name, `Get over here, ${target.profile.name}! Throw 'em at the bar or jukebox!`, 2.0);
    return;
  }

  if (player.state === 'shove' && player.stateTimer > 0.1) return;
  sound.playWhoosh(false);
  player.state = 'shove';
  player.stateTimer = 0.34;
  player.attackHasHit = false;

  if (target) {
    player.targetFacing = Math.atan2(target.position.x - player.position.x, target.position.z - player.position.z);
  }
}

/** Launch an enemy sliding face-down ALL THE WAY down the 6-meter varnished oak bar counter! */
function startBarSlide(target, preferredDirX = 0) {
  if (!target || target === bartender || target.state === 'ko') return;
  if (game.grabbedEnemy === target) game.grabbedEnemy = null;

  const startX = THREE.MathUtils.clamp(target.position.x, -5.4, 0.35);
  // Slide toward whichever end of the bar gives the longest, most dramatic glass-smashing slide!
  let dirX = preferredDirX;
  if (Math.abs(dirX) < 0.25) {
    dirX = startX > -2.8 ? -1 : 1;
  } else {
    dirX = Math.sign(dirX);
    // If already right against that end, flip so they get a full-length slide down the oak bar!
    if (dirX < 0 && startX < -4.6) dirX = 1;
    if (dirX > 0 && startX > -1.0) dirX = -1;
  }

  const endX = dirX < 0 ? -6.35 : 0.72;
  const landingX = dirX < 0 ? -6.75 : 1.55;
  const landingZ = dirX < 0 ? -0.55 : -1.25;

  target.state = 'bar_slide';
  target.isDazed = false;
  target.daze = 0;
  target.velocity.set(0, 0, 0);
  target.facingAngle = dirX < 0 ? -Math.PI / 2 : Math.PI / 2;
  target.targetFacing = target.facingAngle;

  player.state = 'shove';
  player.stateTimer = 0.42;

  game.activeBarSlide = {
    target,
    startPos: target.position.clone(),
    startX,
    endX,
    landingX,
    landingZ,
    dirX,
    timer: 0,
    hopDur: 0.22,
    slideDur: 0.78,
    fallDur: 0.34,
    impactDone: false,
  };

  sound.playWoodSlam();
  sound.playWhoosh(true);
  sound.playCrowdOoh();
  triggerHaptic('heavy');
  game.cameraShake = 0.22;
  game.hitstop = 0.05;
  hud.showDialogue(player.profile.name, `SLIDE DOWN THE OAK BAR, ${target.profile.name}!!`, 2.4);
  hud.spawnFloatingNumber(target.getHeadWorldPosition(), 'BAR SLIDE!!', camera, 'heavy');
}

/** Smash the Jukebox when an enemy is thrown, knocked, or takedown-slammed into it! */
function triggerJukeboxSmash(en) {
  if (!en || en.jukeboxSmashCooldown > 0) return;
  en.jukeboxSmashCooldown = 1.8;

  const firstSmash = bar.smashJukebox();
  const jbPos = new THREE.Vector3(-6.35, 1.15, 0.55);

  const dmg = firstSmash ? 45 : 30;
  en.hp = Math.max(0, en.hp - dmg);
  en.isDazed = false;
  en.daze = 0;
  en.state = 'knockdown';
  en.stateTimer = 1.6;
  en.velocity.set(5.2, 0, (Math.random() - 0.5) * 2.4);
  en.triggerHitFlash();

  game.hitstop = 0.1;
  game.slowMoTimer = 0.26;
  game.cameraShake = 0.42;
  game.barTab += firstSmash ? 30 : 15;
  game.takedownCount += 1;
  registerComboHit(2);

  sound.playJukeboxSmash();
  sound.playCrowdOoh();
  triggerHaptic('ko');
  hud.flashHit(false);

  vfx.spawnElectricSparks(jbPos, 26);
  vfx.spawnGlassShards(jbPos, 0x52e0ff, 26);
  vfx.spawnHitBurst(jbPos, 0xffa62b, 22, 6.2);
  vfx.spawnDustPuff(new THREE.Vector3(-6.2, 0.2, 0.55), 14);
  bar.knockPropsNear(jbPos, 2.6, 5.2);

  hud.spawnFloatingNumber(
    en.getHeadWorldPosition(),
    firstSmash ? `JUKEBOX SMASHED!! -${dmg}` : `ELECTRIC ZAP! -${dmg}`,
    camera,
    'heavy'
  );
  if (firstSmash) {
    awardBonus('JUKEBOX SMASHER', 75, jbPos, '🎵');
    hud.showDialogue(bartender.profile.name, "MY JUKEBOX!! THAT'S $500 ON YOUR TAB!!", 3.6);
  } else {
    game.score += 30;
    hud.showDialogue(en.profile.name, 'BZZZT!! WATCH THE LIVE WIRES!!', 2.2);
  }
  cheerRegulars();
  if (en.hp <= 0) handleEnemyKO(en);
}

function throwGrabbedEnemy() {
  const en = game.grabbedEnemy;
  if (!en) return;
  game.grabbedEnemy = null;

  const fx = Math.sin(player.facingAngle);
  const fz = Math.cos(player.facingAngle);

  // If in Level 1 near the front of the oak bar counter and throwing toward/along it -> AUTO BAR SLIDE!!
  const nearBarFront = game.level === 1 && player.position.x > -6.5 && player.position.x < 1.15 && player.position.z < 0.2;
  if (nearBarFront && fz < 0.35) {
    startBarSlide(en, fx);
    return;
  }

  en.state = 'knockdown';
  en.stateTimer = 1.55;
  en.isDazed = false;
  en.daze = 0;
  en.thrownByPlayer = true;
  const mult = player.profile.damageMult || 1;
  const throwDmg = Math.round(32 * mult);
  en.velocity.set(fx * (12.8 * Math.min(1.25, mult)), 0, fz * (12.8 * Math.min(1.25, mult)));
  en.hp = Math.max(0, en.hp - throwDmg);
  en.triggerHitFlash();

  player.state = 'shove';
  player.stateTimer = 0.32;

  sound.playWoodSlam();
  sound.playCrowdOoh();
  triggerHaptic('heavy');
  game.cameraShake = 0.24;
  game.hitstop = 0.055;
  game.barTab += 10;
  game.score += 20;

  hud.spawnFloatingNumber(en.getHeadWorldPosition(), `THROWN! -${throwDmg}`, camera, 'heavy');
  vfx.spawnHitBurst(en.position.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xffae3d, 16, 5.2);
  vfx.spawnDustPuff(en.position.clone().add(new THREE.Vector3(0, 0.15, 0)), 10);
  cheerRegulars();

  if (en.hp <= 0) handleEnemyKO(en);
}

function triggerDodge() {
  if (
    game.levelIntroPauseTimer > 0 ||
    game.levelTransition ||
    game.bathroomTimer > 0 ||
    game.bathroomExitTimer > 0 ||
    game.activeTakedown ||
    game.grabbedEnemy ||
    player.state === 'ko'
  )
    return;
  if (player.state === 'knockdown') {
    mashStandUpFromKnockdown();
    return;
  }
  if (player.state === 'dodge') return;

  sound.playDodgeWhoosh();
  triggerHaptic('dodge');
  vfx.spawnDustPuff(player.position.clone().add(new THREE.Vector3(0, 0.12, 0)), 8);

  player.state = 'dodge';
  player.stateTimer = 0.26;
  player.invulnTimer = 0.36;

  const moveDir = getMoveInputVector();
  if (moveDir.lengthSq() > 0.01) {
    player.velocity.x = moveDir.x * 9.5;
    player.velocity.z = moveDir.z * 9.5;
    player.targetFacing = Math.atan2(moveDir.x, moveDir.z);
  } else {
    player.velocity.x = Math.sin(player.facingAngle) * 8.5;
    player.velocity.z = Math.cos(player.facingAngle) * 8.5;
  }
}

function triggerInteractOrTakedown() {
  if (game.levelIntroPauseTimer > 0 || game.levelTransition || game.bathroomTimer > 0 || game.bathroomExitTimer > 0) return;

  // 0. Level 1 Far-Right Bathroom Door (1-time Full Health Restore + 15s Power-Up!)
  if (canUseBathroom()) {
    enterBathroomPitStop();
    return;
  }

  // 1. Intro Cold One Pint Pickup (+30 HP Boost!)
  if (game.phase === 'intro' && !game.pintConsumed) {
    const d = Math.hypot(
      player.position.x - bar.pickupPint.position.x,
      player.position.z - (bar.pickupPint.position.z + 0.8)
    );
    if (d < 2.3) {
      game.pintConsumed = true;
      bar.pickupPint.visible = false;
      player.maxHp = 190;
      player.hp = 190;
      sound.playPintDrink();
      triggerHaptic('tap');
      hud.spawnFloatingNumber(player.getHeadWorldPosition(), '+30 COLD ONE!', camera, 'heal');
      hud.showDialogue(player.profile.name, "Ahhh, ice cold! Ready for last call.", 2.2);
      return;
    }
  }

  // 2. Pick up the Wooden Baseball Bat leaning at the bar corner!
  if (canPickupBat()) {
    bar.pickupBat.visible = false;
    player.hasBat = true;
    player.heldBat.visible = true;
    player.hasBottle = false;
    player.heldBottle.visible = false;
    player.dartsLeft = 0;
    if (player.heldDart) player.heldDart.visible = false;
    game.batSwingsLeft = 10;
    sound.playWoodSlam();
    triggerHaptic('bat');
    hud.spawnFloatingNumber(player.getHeadWorldPosition(), 'BAT EQUIPPED! (10 SWINGS)', camera, 'heal');
    hud.showDialogue(player.profile.name, "Batter up, Kirkwood!", 2.2);
    return;
  }

  // 2b. Grab 3 Steel-Tip Pub Darts off the Dartboard (unless executing an immediate DART BARRAGE takedown!)
  const match = findAvailableHotspot();
  if (!match && canPickupDarts()) {
    bar.pickupDarts.visible = false;
    player.dartsLeft = 3;
    if (player.heldDart) player.heldDart.visible = true;
    player.hasBat = false;
    player.heldBat.visible = false;
    player.hasBottle = false;
    player.heldBottle.visible = false;
    sound.playDartThrow();
    triggerHaptic('tap');
    hud.spawnFloatingNumber(player.getHeadWorldPosition(), '🎯 3 DARTS GRABBED!', camera, 'heal');
    hud.showDialogue(player.profile.name, "Heads up, Kirkwood — throwing darts!! 🎯", 2.2);
    return;
  }

  // 3. Choreographed Environmental Takedown!
  if (match) {
    const { hotspot, target } = match;
    if (game.grabbedEnemy === target) game.grabbedEnemy = null;

    // Dedicated Hollywood BAR SLIDE down the entire varnished oak bar counter!
    if (hotspot.id === 'bar_counter') {
      startBarSlide(target, Math.sin(player.facingAngle));
      return;
    }

    game.activeTakedown = {
      hotspot,
      target,
      timer: 0,
      duration: 1.18,
      impactDone: false,
    };

    player.state = 'takedown_atk';
    target.state = 'takedown_vic';
    player.velocity.set(0, 0, 0);
    target.velocity.set(0, 0, 0);

    const toHotspot = Math.atan2(hotspot.pos.x - player.position.x, hotspot.pos.z - player.position.z);
    player.targetFacing = toHotspot;
    player.facingAngle = toHotspot;
    target.facingAngle = toHotspot + Math.PI;

    const line = pickRandomLine(player.profile.lines?.takedown, 'WELCOME TO ICE & FUEL!');
    hud.showDialogue(player.profile.name, line, 2.4);
    sound.playWhoosh(true);
    return;
  }

  // 4. Grab a smashable longneck beer bottle off the bar or table!
  if (!player.hasBat && !player.hasBottle && !game.activeTakedown) {
    const bottle = bar.findNearestBottle(player.position, 2.15);
    if (bottle && bar.takeBottle(bottle)) {
      player.hasBottle = true;
      player.bottleTint = bottle.glassTint || 0xc97b28;
      player.heldBottleGlassMat.color.setHex(player.bottleTint);
      player.heldBottle.visible = true;
      sound.playButtonTap();
      triggerHaptic('tap');
      hud.spawnFloatingNumber(player.getHeadWorldPosition(), 'BOTTLE GRABBED!', camera, 'heal');
      hud.showDialogue(player.profile.name, "Somebody's about to wear this longneck!", 2.0);
    }
  }
}

function cheerRegulars() {
  const cheering = getAllSeatedBystanders().filter((r) => r.state === 'seated');
  cheering.forEach((r) => {
    r.cheerTimer = 1.6;
  });
  if (cheering.length > 0 && Math.random() < 0.65) {
    const buddy = cheering[Math.floor(Math.random() * cheering.length)];
    const lines = buddy.profile.lines?.cheer || buddy.profile.lines?.taunt || ['GET HIM!'];
    hud.showDialogue(buddy.profile.name, pickRandomLine(lines, 'GET HIM!'), 2.3);
  }
}

function handleEnemyKO(en) {
  en.hp = 0;
  en.state = 'ko';
  en.isDazed = false;
  sound.playKO();
  triggerHaptic('ko');
  vfx.spawnKoBurst(en.position.clone().add(new THREE.Vector3(0, 1.15, 0)));
  game.hitstop = 0.13;
  game.slowMoTimer = 0.24;
  game.cameraShake = 0.38;

  // Dramatic movie-style KO knockback away from player!
  const away = en.position.clone().sub(player.position).setY(0);
  if (away.lengthSq() > 0.001) {
    away.normalize();
    en.velocity.set(away.x * 7.2, 0, away.z * 7.2);
  }

  if (enemies.includes(en)) {
    game.barTab += 25;
  }
  game.score += 50;

  // Special Kirkwood Bounties & Bonus Points!
  const headPos = en.getHeadWorldPosition();
  if (en.isBoss) {
    awardBonus(`${en.profile.name} BOSS SLAYER`, 250, headPos, '👑');
  } else if (en.profile.id === 'buddy9') {
    awardBonus('BRAD KO BONUS', 100, headPos, '🏈');
  } else if (en.profile.id === 'chud') {
    awardBonus('CHUD SLAYER', 100, headPos, '👴');
  } else if (en.profile.id && en.profile.id.startsWith('cop')) {
    awardBonus('ESCAPED KIRKWOOD PD', 100, headPos, '🚨');
  } else if (en.profile.id === 'buddy10') {
    awardBonus('LIL RO UPSET', 75, headPos, '💪');
  }

  // Adrenaline Surge heal on every KO so you stay hyped through the whole bar!
  if (player.hp > 0 && player.hp < player.maxHp) {
    player.hp = Math.min(player.maxHp, player.hp + 20);
    hud.spawnFloatingNumber(player.getHeadWorldPosition(), '+20 KO RUSH!', camera, 'heal');
  }

  if (game.level === 1) {
    game.level1KOs += 1;
  }

  hud.spawnFloatingNumber(headPos, 'KNOCKOUT!', camera, 'heavy');
  cheerRegulars();

  if (enemies.every((e) => e.state === 'ko')) {
    // In Level 1, if you only knocked out the opening 2 rivals, bring 2 fresh Kirkwood crew buddies off their stools
    // so Level 1 feels like a real dive-bar brawl instead of cutting to Level 2 after 10 seconds!
    if (game.level === 1 && !game.level1Wave2Spawned && game.level1KOs < 4) {
      game.level1Wave2Spawned = true;
      const priorityIds = ['enemy3', 'enemy4', 'enemy5', 'buddy9', 'buddy10', 'buddy5', 'enemy6', 'buddy3'];
      const available = priorityIds
        .map((id) => characters[id])
        .filter((c) => c && c !== player && c !== mulesy && c.root.visible && c.state !== 'ko' && c.state !== 'bar_dance' && !enemies.includes(c));
      const extras = barPatrons.filter(
        (c) => c && c !== player && c !== mulesy && c.root.visible && c.state !== 'ko' && c.state !== 'bar_dance' && !enemies.includes(c) && !available.includes(c)
      );
      const wave2 = [...available, ...extras].slice(0, 2);
      if (wave2.length > 0) {
        wave2.forEach((p, idx) => {
          if (p.state === 'seated') {
            p.heldPint.visible = false;
            bar.knockPropsNear(p.position, 1.2, 2.8);
            p.position.z += p.position.z < -2.4 ? 0.95 : 0.7;
          }
          p.provoked = true;
          p.state = 'idle';
          p.aiCooldown = 1.15 + idx * 0.45;
          enemies.push(p);
        });
        sound.playCrowdOoh();
        hud.showToast(`🍻 ROUND 2! ${wave2.map((w) => w.profile.name).join(' & ')} STEPPED UP!`, 2600);
        hud.showDialogue(wave2[0].profile.name, "WAIT A SECOND — WE'RE NOT DONE AT ICE & FUEL YET! ROUND 2!!", 3.2);
        return;
      }
    }

    if (game.level === 1 && !game.levelTransitioning && !game.levelTransition) {
      game.levelTransitioning = true;
      awardBonus('LEVEL 1 CLEARED', 75, player.getHeadWorldPosition(), '🍻');
      hud.showDialogue(bartender.profile.name, "TAKE IT OUT BACK TO HELIOS CANTINA, BOYS!!", 3.0);
      game.levelTransition = {
        targetLevel: 2,
        stage: 'linger',
        timer: 1.85,
        eyebrow: 'LEVEL 1 CLEARED · ICE & FUEL BAR',
        title: 'HEADING OUT BACK TO HELIOS CANTINA...',
      };
    } else if (game.level === 2 && !game.levelTransitioning && !game.levelTransition) {
      game.levelTransitioning = true;
      awardBonus('HELIOS CANTINA CLEARED', 125, player.getHeadWorldPosition(), '🌮');
      hud.showDialogue(player.profile.name, "WHO'S LEFT?! STEPPING OUT FRONT ON KIRKWOOD RD!!", 3.0);
      game.levelTransition = {
        targetLevel: 3,
        stage: 'linger',
        timer: 1.85,
        eyebrow: 'LEVEL 2 CLEARED · HELIOS CANTINA',
        title: 'STEPPING OUT FRONT ON N. KIRKWOOD RD...',
      };
    } else if (game.level >= 3 && game.victoryDelayTimer <= 0) {
      game.victoryDelayTimer = 1.45;
    }
  }
}

// ============================================================================
// COLLISION & MOVEMENT HELPERS
// ============================================================================
function getMoveInputVector() {
  let ix = 0;
  let iz = 0;
  if (keys.KeyW || keys.ArrowUp) iz -= 1;
  if (keys.KeyS || keys.ArrowDown) iz += 1;
  if (keys.KeyA || keys.ArrowLeft) ix -= 1;
  if (keys.KeyD || keys.ArrowRight) ix += 1;

  // Blend in mobile virtual thumbstick vector cleanly!
  const tv = touchControls.getMoveVector();
  ix += tv.x;
  iz += tv.z;

  const v = new THREE.Vector3(ix, 0, iz);
  const len = v.length();
  if (len > 0.001) {
    if (len > 1) v.divideScalar(len);
    v.applyAxisAngle(new THREE.Vector3(0, 1, 0), game.camYawOffset);
  }
  return v;
}

function resolveEnvironmentCollisions(char) {
  const b = bar.bounds;
  char.position.x = THREE.MathUtils.clamp(char.position.x, b.minX, b.maxX);
  char.position.z = THREE.MathUtils.clamp(char.position.z, b.minZ, b.maxZ);

  const r = char.radius;
  for (const box of bar.colliders) {
    const closestX = THREE.MathUtils.clamp(char.position.x, box.minX, box.maxX);
    const closestZ = THREE.MathUtils.clamp(char.position.z, box.minZ, box.maxZ);
    const dx = char.position.x - closestX;
    const dz = char.position.z - closestZ;
    const distSq = dx * dx + dz * dz;
    if (distSq < r * r) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.0001) {
        const push = r - dist;
        char.position.x += (dx / dist) * push;
        char.position.z += (dz / dist) * push;
      } else {
        char.position.z = box.maxZ + r;
      }
    }
  }
}

function separateCharacters(list) {
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i];
      const b = list[j];
      if (a.state === 'ko' || b.state === 'ko' || a.state === 'grabbed' || b.state === 'grabbed') continue;
      const dx = b.position.x - a.position.x;
      const dz = b.position.z - a.position.z;
      const dist = Math.hypot(dx, dz);
      const minDist = a.radius + b.radius;
      if (dist > 0.001 && dist < minDist) {
        const overlap = (minDist - dist) * 0.5;
        const nx = dx / dist;
        const nz = dz / dist;
        a.position.x -= nx * overlap;
        a.position.z -= nz * overlap;
        b.position.x += nx * overlap;
        b.position.z += nz * overlap;

        if (a.state === 'knockdown' && a.velocity.length() > 4.5 && enemies.includes(b) && b.state !== 'knockdown') {
          b.state = 'knockdown';
          b.stateTimer = 1.2;
          b.hp = Math.max(0, b.hp - 15);
          b.velocity.set(nx * 5.5, 0, nz * 5.5);
          b.triggerHitFlash();
          sound.playPunch(3);
          triggerHaptic('heavy');
          vfx.spawnDustPuff(b.position.clone().add(new THREE.Vector3(0, 0.15, 0)), 8);
          hud.spawnFloatingNumber(b.getHeadWorldPosition(), 'STRIKE! -15', camera, 'heavy');
          if (b.hp <= 0) handleEnemyKO(b);
        }
      }
    }
  }
}

// ============================================================================
// MAIN UPDATE LOOP
// ============================================================================
const clock = new THREE.Clock();

function updateTakedown(dt) {
  const td = game.activeTakedown;
  if (!td) return;

  td.timer += dt;
  const t = Math.min(1, td.timer / td.duration);
  const { hotspot, target } = td;

  const slamSpot = hotspot.pos.clone();
  slamSpot.y = 0;

  if (hotspot.id === 'surfboard') {
    const board = bar.surfboardGroup;
    if (t < 0.55) {
      board.position.lerp(player.position.clone().add(new THREE.Vector3(0.4, 0.35, 0.2)), dt * 10);
      board.rotation.z = THREE.MathUtils.lerp(board.rotation.z, 1.3, dt * 10);
      board.rotation.y += dt * 12;
    } else {
      board.position.lerp(new THREE.Vector3(6.65, 0, -3.55), dt * 6);
      board.rotation.set(-0.09, -0.58, 0);
    }
  } else if (hotspot.id === 'bar_counter') {
    if (t < 0.65) {
      target.position.x = THREE.MathUtils.lerp(target.position.x, hotspot.pos.x + (t - 0.3) * 2.2, dt * 8);
      target.position.z = THREE.MathUtils.lerp(target.position.z, -1.2, dt * 10);
    }
  } else {
    target.position.x = THREE.MathUtils.lerp(target.position.x, slamSpot.x, dt * 7);
    target.position.z = THREE.MathUtils.lerp(target.position.z, slamSpot.z + 0.35, dt * 7);
  }

  if (!td.impactDone && t >= 0.52) {
    td.impactDone = true;
    game.hitstop = 0.09;
    game.cameraShake = 0.34;
    game.barTab += hotspot.tabBonus;
    game.score += 40;
    game.takedownCount += 1;
    registerComboHit(2);

    target.hp = Math.max(0, target.hp - hotspot.damage);
    target.isDazed = false;
    target.daze = 0;
    target.triggerHitFlash();
    hud.flashHit(false);
    triggerHaptic('heavy');

    sound.playWoodSlam();
    sound.playCrowdOoh();
    if (hotspot.id === 'draft_taps') {
      sound.playBeerSpray();
      vfx.spawnBeerSpray(hotspot.pos.clone().add(new THREE.Vector3(0, 0.1, 0.2)), 30);
    } else if (hotspot.id === 'bar_counter') {
      sound.playGlassCrash();
      vfx.spawnWoodSplinters(hotspot.pos, 14);
    } else if (hotspot.id === 'dining_table') {
      sound.playTableScrape();
      vfx.spawnWoodSplinters(hotspot.pos, 18);
      vfx.spawnDustPuff(hotspot.pos.clone().setY(0.15), 12);
    } else if (hotspot.id === 'jukebox') {
      const firstJb = bar.smashJukebox();
      sound.playJukeboxSmash();
      vfx.spawnElectricSparks(hotspot.pos, 24);
      vfx.spawnGlassShards(hotspot.pos, 0x52e0ff, 22);
      game.slowMoTimer = 0.24;
      if (firstJb) awardBonus('JUKEBOX SMASHER', 75, hotspot.pos, '🎵');
      hud.showDialogue(bartender.profile.name, "MY JUKEBOX!! THAT'S $500 ON YOUR TAB!!", 3.4);
    } else if (hotspot.id === 'surfboard') {
      sound.playBatCrack();
      vfx.spawnWoodSplinters(hotspot.pos, 16);
    } else if (hotspot.id === 'dartboard') {
      // Rapid-fire 3 flying steel-tip darts straight into the victim!
      const from = player.position.clone().add(new THREE.Vector3(0, 1.38, 0));
      const to = target.position.clone().add(new THREE.Vector3(0, 1.25, 0));
      const baseDir = to.clone().sub(from);
      for (let d = 0; d < 3; d++) {
        setTimeout(() => {
          if (game.phase !== 'fighting' || game.level !== 1) return;
          launchFlyingDart(
            from.clone().add(new THREE.Vector3(0, (d - 1) * 0.1, (d - 1) * 0.12)),
            baseDir,
            18,
            true
          );
          sound.playDartThrow();
          sound.playDartHit();
        }, d * 95);
      }
      target.daze = 100;
      target.isDazed = true;
      target.dazeTimer = target.isBoss ? 2.6 : 5.0;
      awardBonus('DART BARRAGE', 50, target.getHeadWorldPosition(), '🎯');
      hud.showDialogue(target.profile.name, 'OWW!! BULLSEYE RIGHT IN THE CHEST!! 🎯', 2.4);
    }

    const hitProp = bar.knockPropsNear(hotspot.pos, 2.8, 5.5);
    if (hitProp) sound.playGlassCrash();

    vfx.spawnHitBurst(hotspot.pos, 0xffc842, 22, 6.2);
    hud.spawnFloatingNumber(target.getHeadWorldPosition(), `${hotspot.label}! -${hotspot.damage}`, camera, 'heavy');
    cheerRegulars();
  }

  if (t >= 1) {
    player.state = 'idle';
    if (target.hp <= 0) {
      handleEnemyKO(target);
    } else {
      target.state = 'knockdown';
      target.stateTimer = 1.45;
      const away = target.position.clone().sub(player.position);
      away.y = 0;
      if (away.lengthSq() < 0.01) away.set(0, 0, 1);
      away.normalize();
      target.velocity.set(away.x * 6.5, 0, away.z * 6.5);
      vfx.spawnDustPuff(target.position.clone().add(new THREE.Vector3(0, 0.12, 0)), 10);
    }
    game.activeTakedown = null;
  }
}

function updateBarSlide(dt) {
  const bs = game.activeBarSlide;
  if (!bs) return;

  bs.timer += dt;
  const { target } = bs;
  const barTopY = 1.16;
  const barTopZ = -1.84;

  if (bs.timer < bs.hopDur) {
    // Phase 1: Hoist victim up onto the glossy oak bar counter!
    const t = bs.timer / bs.hopDur;
    const smooth = t * t * (3 - 2 * t);
    target.position.x = THREE.MathUtils.lerp(bs.startPos.x, bs.startX, smooth);
    target.position.z = THREE.MathUtils.lerp(bs.startPos.z, barTopZ, smooth);
    target.position.y = THREE.MathUtils.lerp(0, barTopY, smooth) + Math.sin(t * Math.PI) * 0.45;
  } else if (bs.timer < bs.hopDur + bs.slideDur) {
    // Phase 2: Shoot face-down ALL THE WAY across the 6-meter oak bar smashing every pint & bottle!
    const t = (bs.timer - bs.hopDur) / bs.slideDur;
    const ease = 1 - Math.pow(1 - t, 1.35);
    target.position.x = THREE.MathUtils.lerp(bs.startX, bs.endX, ease);
    target.position.y = barTopY;
    target.position.z = barTopZ;

    // Sequentially shatter every glass & coaster on the bar counter as they slide through it!
    const smashed = bar.sweepBarTopAtX(target.position.x, bs.dirX);
    if (smashed) {
      game.cameraShake = Math.max(game.cameraShake, 0.16);
      vfx.spawnWoodSplinters(target.position.clone().add(new THREE.Vector3(0, 0.15, 0.15)), 5);
    }
    if (Math.random() < dt * 18) {
      vfx.spawnDustPuff(target.position.clone().add(new THREE.Vector3(0, 0.08, 0.15)), 1);
    }
  } else if (bs.timer < bs.hopDur + bs.slideDur + bs.fallDur) {
    // Phase 3: Launch off the far end of the bar counter down to the wooden floor!
    const t = (bs.timer - bs.hopDur - bs.slideDur) / bs.fallDur;
    target.position.x = THREE.MathUtils.lerp(bs.endX, bs.landingX, t);
    target.position.z = THREE.MathUtils.lerp(barTopZ, bs.landingZ, t);
    target.position.y = THREE.MathUtils.lerp(barTopY, 0, t * t) + Math.sin(t * Math.PI) * 0.25;
  } else {
    // Final floor crash at the far end of the bar!
    target.position.set(bs.landingX, 0, bs.landingZ);
    resolveEnvironmentCollisions(target);

    const dmg = 48;
    target.hp = Math.max(0, target.hp - dmg);
    target.triggerHitFlash();
    game.hitstop = 0.08;
    game.slowMoTimer = 0.2;
    game.cameraShake = 0.34;
    game.barTab += 25;
    game.takedownCount += 1;
    registerComboHit(2);
    awardBonus('OAK BAR SLIDER', 60, target.getHeadWorldPosition(), '🍻');

    sound.playWoodSlam();
    sound.playGlassCrash();
    sound.playCrowdOoh();
    triggerHaptic('heavy');
    hud.flashHit(false);
    vfx.spawnHitBurst(target.position.clone().add(new THREE.Vector3(0, 0.4, 0)), 0xffc842, 22, 5.8);
    vfx.spawnDustPuff(target.position.clone().add(new THREE.Vector3(0, 0.15, 0)), 14);
    bar.knockPropsNear(target.position, 2.4, 5.5);
    hud.spawnFloatingNumber(target.getHeadWorldPosition(), `BAR SLIDE!! -${dmg}`, camera, 'heavy');
    cheerRegulars();

    game.activeBarSlide = null;
    if (target.hp <= 0) {
      handleEnemyKO(target);
    } else {
      target.state = 'knockdown';
      target.stateTimer = 1.5;
      target.velocity.set(bs.dirX * 3.5, 0, 2.4);
    }
  }
}

function updatePlayer(dt, rawDt = dt) {
  if (game.activeTakedown) return;

  // Defensive stuck-state recovery so player can never stall after an interrupted grab/takedown
  if (player.state === 'takedown_atk' && !game.activeTakedown) {
    player.state = 'idle';
  }
  if (player.state === 'grab' && !game.grabbedEnemy) {
    player.state = 'idle';
  }

  if (game.grabbedEnemy) {
    const en = game.grabbedEnemy;
    if (!en.root.visible || en.state === 'ko') {
      game.grabbedEnemy = null;
      if (player.state === 'grab') player.state = 'idle';
    } else {
      const fx = Math.sin(player.facingAngle);
      const fz = Math.cos(player.facingAngle);
      en.position.set(player.position.x + fx * 0.72, 0, player.position.z + fz * 0.72);
      en.facingAngle = player.facingAngle + Math.PI;

      player.stateTimer -= dt;
      if (player.stateTimer <= 0) {
        throwGrabbedEnemy();
      }
    }
  }

  if (player.state === 'punch' || player.state === 'shove' || player.state === 'dodge' || player.state === 'hit' || player.state === 'knockdown') {
    // Tick knockdown/dodge recovery at full real-time so slow-mo never makes getting up feel sticky!
    const timerStep = player.state === 'knockdown' || player.state === 'dodge' ? rawDt : dt;
    player.stateTimer -= timerStep;

    if ((player.state === 'punch' || player.state === 'shove') && !player.attackHasHit && player.stateTimer < 0.2) {
      const fx = Math.sin(player.facingAngle);
      const fz = Math.cos(player.facingAngle);
      const allTargets = [...enemies, ...getAllSeatedBystanders(), bartender];
      const usingBat = player.state === 'punch' && player.hasBat;
      const usingBottle = player.state === 'punch' && player.hasBottle;
      let hitCountThisSwing = 0;

      for (const en of allTargets) {
        if (
          !en ||
          !en.root.visible ||
          en.state === 'ko' ||
          en.state === 'knockdown' ||
          en.state === 'grabbed' ||
          en.state === 'bar_dance' ||
          en.state === 'bar_slide'
        )
          continue;
        const dx = en.position.x - player.position.x;
        const dz = en.position.z - player.position.z;
        const dist = Math.hypot(dx, dz);
        const reach =
          en === bartender
            ? 2.55
            : usingBat
            ? 2.25
            : usingBottle
            ? 1.95
            : player.state === 'shove'
            ? 1.65
            : 1.6;
        if (dist <= reach) {
          const dot = (dx * fx + dz * fz) / Math.max(0.001, dist);
          if (dot > (usingBat ? 0.05 : 0.2) || dist < 1.0) {
            player.attackHasHit = true;
            hitCountThisSwing += 1;

            if (en === bartender && bartender.root.visible) {
              en.state = 'hit';
              en.stateTimer = 0.55;
              en.triggerHitFlash();
              sound.playGlassCrash();
              sound.playBeerSpray();
              triggerHaptic('ko');
              game.barTab = Math.max(0, game.barTab - 10);
              vfx.spawnBeerSpray(en.getHeadWorldPosition(), 26);
              bar.knockPropsNear(new THREE.Vector3(en.position.x, 1.15, -1.8), 2.4, 4.5);
              hud.spawnFloatingNumber(en.getHeadWorldPosition(), '🚨 POLICE CALLED!!', camera, 'heavy');
              hud.showDialogue(en.profile.name, "THAT'S IT!! CALLING KIRKWOOD PD!! EVERYBODY RUN!!", 3.2);
              const awayZ = player.position.z < -2.2 ? 3.5 : 5.5;
              player.velocity.z += awayZ;
              triggerPoliceChaos();
              break;
            }

            if (game.phase === 'intro' && en !== bartender) {
              beginBlackoutToFight();
            }

            if (!enemies.includes(en) && en !== bartender) {
              const joined = tryProvokePatron(en, 'hit');
              if (!joined && en.state === 'seated') {
                en.heldPint.visible = false;
                en.provoked = true;
                sound.playGlassCrash();
                bar.knockPropsNear(en.position, 1.6, 4.2);
                const outDir = en.position.z < -2.5 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(fx, 0, Math.max(0.5, fz)).normalize();
                en.position.addScaledVector(outDir, 0.55);
              }
            }

            const knockDir = new THREE.Vector3(fx, 0.25, fz).normalize();

            if (player.state === 'shove') {
              const buffMult = game.bathroomBuffTimer > 0 ? 1.45 : 1.0;
              const dmg = Math.round(14 * (player.profile.damageMult || 1) * buffMult);
              en.hp = Math.max(0, en.hp - dmg);
              en.daze = Math.min(100, en.daze + 55);
              en.state = !enemies.includes(en) ? 'knockdown' : 'hit';
              en.stateTimer = !enemies.includes(en) ? 1.15 : 0.45;
              en.velocity.set(fx * 8.2, 0, fz * 8.2);
              en.triggerHitFlash();
              sound.playPunch(2);
              triggerHaptic('shove');
              game.cameraShake = 0.14;
              vfx.spawnHitBurst(en.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0x7bd6f2, 12, 4.4);
              vfx.spawnDustPuff(en.position.clone().add(new THREE.Vector3(0, 0.12, 0)), 7);
              hud.spawnFloatingNumber(en.getHeadWorldPosition(), `SHOVE -${dmg}`, camera);
              bar.knockPropsNear(en.position, 1.35, 3.8);
              if (en.profile.id === 'buddy5') {
                hud.showDialogue(en.profile.name, 'Ye', 1.8);
              }
            } else if (usingBottle) {
              // EXPLOSIVE BEER BOTTLE SMASH OVER THEIR HEAD!
              const dmg = 46;
              en.hp = Math.max(0, en.hp - dmg);
              en.daze = 100; // Instant DAZED!
              en.state = 'hit';
              en.stateTimer = 0.65;
              en.velocity.set(fx * 6.8, 0, fz * 6.8);
              en.triggerHitFlash();

              player.hasBottle = false;
              player.heldBottle.visible = false;

              sound.playGlassCrash();
              sound.playPunch(3);
              sound.playCrowdOoh();
              triggerHaptic('heavy');
              game.hitstop = 0.085;
              game.cameraShake = 0.28;
              hud.flashHit(false);

              registerComboHit(2);
              game.barTab += 12;

              const headPos = en.getHeadWorldPosition();
              awardBonus('LONGNECK SMASH', 40, headPos, '🍾');
              vfx.spawnGlassShards(headPos, player.bottleTint || 0xc97b28, 24);
              vfx.spawnBeerSpray(headPos, 18);
              vfx.spawnHitBurst(headPos, 0xffe484, 16, 5.2);
              hud.spawnFloatingNumber(headPos, `BOTTLE SMASH! -${dmg}`, camera, 'heavy');
              hud.showDialogue(en.profile.name, "WHOA!! YOU JUST SMASHED A BOTTLE ON MY HEAD!", 2.5);
            } else if (usingBat) {
              const heavy = player.comboStep === 3;
              const dmg = heavy ? 52 : 34;
              en.hp = Math.max(0, en.hp - dmg);
              en.daze = Math.min(100, en.daze + (heavy ? 85 : 58));
              en.state = heavy ? 'knockdown' : 'hit';
              en.stateTimer = heavy ? 1.25 : 0.45;
              en.velocity.set(fx * (heavy ? 10.5 : 6.4), 0, fz * (heavy ? 10.5 : 6.4));
              en.triggerHitFlash();

              sound.playBatCrack();
              triggerHaptic('bat');
              game.hitstop = heavy ? 0.085 : 0.045;
              game.cameraShake = heavy ? 0.28 : 0.16;
              hud.flashHit(false);

              registerComboHit(1);
              if (heavy) game.barTab += 10;

              const hitPos = en.position.clone().add(new THREE.Vector3(0, 1.25, 0));
              vfx.spawnHitBurst(hitPos, 0xffd54f, heavy ? 22 : 14, 6.2);
              vfx.spawnWoodSplinters(hitPos, heavy ? 16 : 9);
              vfx.spawnSweatSplash(en.getHeadWorldPosition(), knockDir, 10);
              bar.knockPropsNear(en.position, 1.8, 4.8);
              hud.spawnFloatingNumber(
                en.getHeadWorldPosition(),
                heavy ? `HOME RUN! -${dmg}` : `CRACK! -${dmg}`,
                camera,
                'heavy'
              );
              if (en.profile.id === 'buddy5') {
                hud.showDialogue(en.profile.name, 'Ye', 1.8);
              }
            } else {
              const heavy = player.comboStep === 3;
              const buffMult = game.bathroomBuffTimer > 0 ? 1.45 : 1.0;
              const dmg = Math.round((heavy ? 26 : 14) * (player.profile.damageMult || 1) * buffMult);
              en.hp = Math.max(0, en.hp - dmg);
              const dazeScale = en.isBoss ? 0.52 : 1.0;
              en.daze = Math.min(100, en.daze + Math.round((heavy ? 48 : 30) * dazeScale));

              // FINAL BOSS MULESY HYPER-ARMOR HAYMAKER COUNTER! 3 hits (2 when enraged) -> readable 0.48s windup to dodge!
              let bossTriggeredCounter = false;
              if (en.isBoss && en.hp > 0 && !en.isDazed && !en.bossCharging && en.bossChargeWindup <= 0) {
                en.bossHitStreak = (en.bossHitStreak || 0) + 1;
                const counterThreshold = en.bossRageTriggered ? 2 : 3;
                if (en.bossHitStreak >= counterThreshold) {
                  bossTriggeredCounter = true;
                  en.bossHitStreak = 0;
                  en.bossCountering = true;
                  en.state = 'punch';
                  en.comboStep = 3;
                  en.stateTimer = 0.48; // Readable glowing windup so player can dodge!
                  en.attackHasHit = false;
                  en.velocity.set(0, 0, 0);
                  en.targetFacing = Math.atan2(player.position.x - en.position.x, player.position.z - en.position.z);
                  en.facingAngle = en.targetFacing;
                  en.setWindupGlow(true, 'both');
                  sound.playWhoosh(true);
                  hud.spawnFloatingNumber(en.getHeadWorldPosition(), '⚠️ HAYMAKER COUNTER!', camera, 'heavy');
                  hud.showDialogue(en.profile.name, "EAT THIS HAYMAKER!!", 2.0);
                }
              }

              if (!bossTriggeredCounter) {
                en.state = heavy && !enemies.includes(en) ? 'knockdown' : 'hit';
                en.stateTimer = heavy ? (!enemies.includes(en) ? 1.2 : en.isBoss ? 0.26 : 0.5) : en.isBoss ? 0.2 : 0.34;
                const kbScale = en.isBoss ? 0.48 : 1.0;
                en.velocity.set(fx * (heavy ? 6.5 : 3.2) * kbScale, 0, fz * (heavy ? 6.5 : 3.2) * kbScale);
              }
              en.triggerHitFlash();

              sound.playPunch(player.comboStep);
              triggerHaptic(heavy ? 'heavy' : 'light');
              game.hitstop = heavy ? 0.055 : 0.024;
              game.cameraShake = heavy ? 0.18 : 0.08;
              hud.flashHit(false);

              registerComboHit(1);
              if (heavy && enemies.includes(en)) game.barTab += 5;

              const hitPos = player.getRightHandWorldPosition();
              vfx.spawnHitBurst(hitPos, heavy ? 0xffae33 : 0xffe484, heavy ? 16 : 9, heavy ? 5.2 : 3.6);
              vfx.spawnSweatSplash(en.getHeadWorldPosition(), knockDir, heavy ? 12 : 6);
              hud.spawnFloatingNumber(en.getHeadWorldPosition(), `-${dmg}`, camera, heavy ? 'heavy' : '');

              if (en.profile.id === 'buddy5') {
                hud.showDialogue(en.profile.name, 'Ye', 1.8);
              } else if (Math.random() < 0.28 && en.profile.lines?.hurt) {
                hud.showDialogue(en.profile.name, pickRandomLine(en.profile.lines.hurt, 'Ow!'), 1.8);
              }
            }

            if (en.hp > 0 && en.daze >= 100 && !en.isDazed) {
              en.isDazed = true;
              en.dazeTimer = en.isBoss ? 2.6 : 5.5; // Boss shakes off stuns faster than regulars, but leaves a fair punish window!
              const dLines = en.profile.lines?.dazed || ["Whoa, easy...", "My head's spinnin'..."];
              hud.showDialogue(en.profile.name, pickRandomLine(dLines, 'Dizzy...'), 2.2);
            }

            if (en.hp <= 0) handleEnemyKO(en);
            if (!usingBat || hitCountThisSwing >= 3) break;
          }
        }
      }

      if (usingBat && hitCountThisSwing > 0) {
        game.batSwingsLeft -= 1;
        if (game.batSwingsLeft <= 0) {
          player.hasBat = false;
          player.heldBat.visible = false;
          game.batRespawnTimer = 10.0;
          sound.playWoodSlam();
          vfx.spawnWoodSplinters(player.getRightHandWorldPosition(), 20);
          hud.spawnFloatingNumber(player.getHeadWorldPosition(), 'BAT BROKE!', camera, 'heavy');
          hud.showDialogue(player.profile.name, "Broke the Louisville Slugger! Back to fists!", 2.2);
        }
      }

      const propReach = usingBat ? 2.15 : player.state === 'shove' ? 1.55 : 1.45;
      const propImpulse = usingBat ? 8.2 : player.state === 'shove' ? 7.0 : 5.2;
      const propHit = bar.hitPropsInArc(player.position, fx, fz, propReach, propImpulse, usingBat || player.comboStep === 3);
      if (propHit.hitSomething && hitCountThisSwing === 0) {
        player.attackHasHit = true;
        if (propHit.hitGlass) sound.playGlassCrash();
        else if (usingBat) {
          sound.playBatCrack();
          vfx.spawnWoodSplinters(player.position.clone().add(new THREE.Vector3(fx * 1.1, 0.9, fz * 1.1)), 10);
        } else {
          sound.playTableScrape();
        }
        triggerHaptic('light');
        game.cameraShake = Math.max(game.cameraShake, usingBat ? 0.14 : 0.08);
      }
    }

    if (player.stateTimer <= 0 && player.state !== 'ko') {
      const wasKnockedDown = player.state === 'knockdown';
      player.state = 'idle';
      if (wasKnockedDown) {
        // Generous wake-up invulnerability when scrambling back up off the floor!
        player.invulnTimer = 0.95;
        touchControls.setKnockedDown(false);
        vfx.spawnDustPuff(player.position.clone().add(new THREE.Vector3(0, 0.12, 0)), 6);
      }
    }
  } else {
    const move = getMoveInputVector();
    const speed = game.grabbedEnemy ? 2.8 : game.bathroomBuffTimer > 0 ? 5.45 : 4.65;
    if (move.lengthSq() > 0.005) {
      player.velocity.x = THREE.MathUtils.lerp(player.velocity.x, move.x * speed, dt * 12);
      player.velocity.z = THREE.MathUtils.lerp(player.velocity.z, move.z * speed, dt * 12);
      player.targetFacing = Math.atan2(move.x, move.z);
    } else {
      player.velocity.x *= Math.pow(0.001, dt);
      player.velocity.z *= Math.pow(0.001, dt);
    }
  }

  if (player.state !== 'idle' && player.state !== 'grab') {
    player.velocity.x *= Math.pow(0.015, dt);
    player.velocity.z *= Math.pow(0.015, dt);
  }

  player.position.addScaledVector(player.velocity, dt);
  bar.pushPropsWithMover(player.position, player.velocity, player.radius, player.state === 'dodge');
  resolveEnvironmentCollisions(player);
}

function updateEnemies(dt) {
  if (game.phase !== 'fighting' || game.activeTakedown) return;

  let activeAttacker = null;
  let closestD = 99;
  for (const en of enemies) {
    if (en.state !== 'ko' && en.state !== 'knockdown' && en.state !== 'grabbed' && !en.isDazed) {
      const d = en.position.distanceTo(player.position);
      if (d < closestD) {
        closestD = d;
        activeAttacker = en;
      }
    }
  }

  enemies.forEach((en, idx) => {
    if (en.jukeboxSmashCooldown > 0) en.jukeboxSmashCooldown -= dt;
    // Defensive stuck-state guards so no enemy can ever freeze in grab/takedown/bar_slide!
    if (en.state === 'grabbed' && game.grabbedEnemy !== en) en.state = 'idle';
    if (en.state === 'takedown_vic' && (!game.activeTakedown || game.activeTakedown.target !== en)) en.state = 'idle';
    if (en.state === 'bar_slide' && (!game.activeBarSlide || game.activeBarSlide.target !== en)) {
      en.state = 'idle';
      en.position.y = 0;
    }
    if (en.state === 'ko' || en.state === 'grabbed' || en.state === 'bar_slide') return;

    // LEVEL 3 FINAL BOSS MULESY — RAGE PHASE (<50% HP) & BULL RUSH CHARGE!
    if (en.isBoss && en.hp > 0 && !en.bossRageTriggered && en.hp <= en.maxHp * 0.5) {
      en.bossRageTriggered = true;
      en.bossHitStreak = 0;
      en.isDazed = false;
      en.daze = 0;
      sound.playRecordScratch();
      sound.playCrowdOoh();
      triggerHaptic('ko');
      game.cameraShake = 0.32;
      vfx.spawnHitBurst(en.position.clone().add(new THREE.Vector3(0, 1.15, 0)), 0xff3b3b, 24, 6.2);
      vfx.spawnDustPuff(en.position.clone().add(new THREE.Vector3(0, 0.15, 0)), 14);
      bar.knockPropsNear(en.position, 2.8, 5.5);
      hud.spawnFloatingNumber(en.getHeadWorldPosition(), '🔥 MULESY ENRAGED!!', camera, 'heavy');
      hud.showDialogue(en.profile.name, "NOW YOU MADE MULESY MAD!! NOBODY TAKES KIRKWOOD RD!!", 3.2);
    }

    if (en.isBoss && !en.isDazed && en.state !== 'hit' && en.state !== 'knockdown') {
      if (en.bossChargeWindup > 0) {
        en.bossChargeWindup -= dt;
        en.velocity.multiplyScalar(Math.pow(0.01, dt));
        const toP = player.position.clone().sub(en.position).setY(0);
        if (toP.lengthSq() > 0.01) {
          toP.normalize();
          en.bossChargeDir.copy(toP);
          en.targetFacing = Math.atan2(toP.x, toP.z);
        }
        en.setWindupGlow(true, 'both');
        if (en.bossChargeWindup <= 0) {
          en.bossCharging = true;
          en.bossChargeTimer = 0.65;
          en.bossChargeHit = false;
          en.state = 'shove';
          en.stateTimer = 0.65;
          sound.playWhoosh(true);
          vfx.spawnDustPuff(en.position.clone().add(new THREE.Vector3(0, 0.15, 0)), 10);
        }
        return;
      }

      if (en.bossCharging) {
        en.bossChargeTimer -= dt;
        en.velocity.set(en.bossChargeDir.x * 9.2, 0, en.bossChargeDir.z * 9.2);
        en.position.addScaledVector(en.velocity, dt);
        bar.pushPropsWithMover(en.position, en.velocity, en.radius + 0.15, true);
        resolveEnvironmentCollisions(en);

        const distP = en.position.distanceTo(player.position);
        const playerVulnerable =
          player.invulnTimer <= 0 &&
          player.state !== 'knockdown' &&
          player.state !== 'ko' &&
          !game.activeTakedown;
        if (!en.bossChargeHit && distP < 1.25 && playerVulnerable) {
          en.bossChargeHit = true;
          const dmg = 18;
          player.hp = Math.max(0, player.hp - dmg);
          player.state = 'knockdown';
          player.stateTimer = 0.88;
          touchControls.setKnockedDown(true);
          player.triggerHitFlash();
          game.combo = 0;
          game.cameraShake = 0.28;
          hud.flashHit(true);
          sound.playPunch(3);
          triggerHaptic('ko');
          player.velocity.set(en.bossChargeDir.x * 7.8, 0, en.bossChargeDir.z * 7.8);
          vfx.spawnHitBurst(player.position.clone().add(new THREE.Vector3(0, 1.15, 0)), 0xff4d4d, 16, 5.2);
          vfx.spawnDustPuff(player.position.clone().add(new THREE.Vector3(0, 0.15, 0)), 10);
          hud.spawnFloatingNumber(player.getHeadWorldPosition(), `KNOCKED DOWN! -${dmg}`, camera, 'heavy');
          if (player.hp <= 0) {
            player.state = 'ko';
            touchControls.setKnockedDown(false);
            sound.playKO();
            if (game.defeatDelayTimer <= 0) game.defeatDelayTimer = 1.3;
          }
        }

        if (en.bossChargeTimer <= 0) {
          en.bossCharging = false;
          en.setWindupGlow(false, 'both');
          en.bossSpecialTimer = 6.2 + Math.random() * 2.0;
          if (!en.bossChargeHit) {
            // Player dodged Mulesy's bull rush -> brief stagger punish window!
            en.state = 'hit';
            en.stateTimer = 0.85;
            en.daze = Math.min(100, en.daze + 45);
            hud.spawnFloatingNumber(en.getHeadWorldPosition(), 'DODGED! PUNISH!', camera, 'heal');
          } else {
            en.state = 'idle';
          }
        }
        return;
      }

      if (en.bossSpecialTimer > 0) {
        en.bossSpecialTimer -= dt;
      } else if (en.state === 'idle' && en.position.distanceTo(player.position) > 2.0) {
        en.bossChargeWindup = 0.72;
        en.bossSpecialTimer = 7.0;
        sound.playRecordScratch();
        hud.showDialogue(en.profile.name, `${en.profile.name} EXPRESS COMING THROUGH!! DODGE!`, 2.2);
        hud.spawnFloatingNumber(en.getHeadWorldPosition(), '⚠️ BULL RUSH!', camera, 'heavy');
        return;
      }
    }

    if (en.isDazed) {
      en.dazeTimer -= dt;
      if (en.dazeTimer <= 0) {
        en.isDazed = false;
        en.daze = 0;
      }
    } else {
      en.daze = Math.max(0, en.daze - dt * (en.isBoss ? 9 : 5));
    }

    if (en.aiCooldown > 0) en.aiCooldown -= dt;

    if (en.state === 'hit' || en.state === 'knockdown' || en.state === 'punch') {
      en.stateTimer -= dt;

      if (en.state === 'punch' && !en.attackHasHit && en.stateTimer < 0.21) {
        const d = en.position.distanceTo(player.position);
        const reach = en.isBoss ? 1.68 : 1.42;
        const canHitPlayer =
          player.invulnTimer <= 0 &&
          player.state !== 'knockdown' &&
          player.state !== 'ko' &&
          !game.activeTakedown;
        if (d < reach && canHitPlayer) {
          en.attackHasHit = true;
          const isBossHaymaker = en.isBoss && (en.bossCountering || en.comboStep === 3);
          // Regular enemy punch: 11 DMG (~15 hits); Boss Mulesy throws heavy knockdown Haymakers (17-20 DMG)!
          const dmg = en.isBoss
            ? isBossHaymaker
              ? en.bossRageTriggered
                ? 20
                : 17
              : 13
            : Math.round(11 * (en.profile.damageMult || 1));
          const mult = en.isBoss ? (isBossHaymaker ? 1.5 : 1.2) : en.profile.damageMult || 1;
          player.hp = Math.max(0, player.hp - dmg);
          if (isBossHaymaker) {
            player.state = 'knockdown';
            player.stateTimer = 0.88;
            touchControls.setKnockedDown(true);
          } else {
            player.state = 'hit';
            player.stateTimer = 0.24;
          }
          player.triggerHitFlash();
          game.combo = 0;
          game.cameraShake = isBossHaymaker ? 0.26 : 0.16 * Math.min(1.5, mult);
          hud.flashHit(true);
          sound.playPunch(isBossHaymaker || mult > 1.2 ? 3 : 1);
          triggerHaptic(isBossHaymaker ? 'ko' : 'heavy');

          const push = player.position.clone().sub(en.position).setY(0).normalize();
          player.velocity.addScaledVector(push, isBossHaymaker ? 7.0 : 4.5 * mult);
          vfx.spawnHitBurst(player.position.clone().add(new THREE.Vector3(0, 1.25, 0)), 0xff5a42, isBossHaymaker ? 18 : 10, 4.6);
          vfx.spawnSweatSplash(player.getHeadWorldPosition(), push, 8);
          if (isBossHaymaker) {
            vfx.spawnDustPuff(player.position.clone().add(new THREE.Vector3(0, 0.14, 0)), 10);
          }
          hud.spawnFloatingNumber(
            player.getHeadWorldPosition(),
            en.bossCountering ? `HAYMAKER COUNTER! -${dmg}` : isBossHaymaker ? `HAYMAKER!! -${dmg}` : `-${dmg}`,
            camera,
            'heavy'
          );
          en.bossCountering = false;
          en.setWindupGlow(false, 'both');

          if (game.grabbedEnemy) {
            game.grabbedEnemy.state = 'idle';
            game.grabbedEnemy = null;
          }

          if (player.hp <= 0) {
            player.state = 'ko';
            touchControls.setKnockedDown(false);
            sound.playKO();
            triggerHaptic('ko');
            vfx.spawnKoBurst(player.position.clone().add(new THREE.Vector3(0, 1.0, 0)));
            if (game.defeatDelayTimer <= 0) game.defeatDelayTimer = 1.3;
          }
        }
      }

      if (en.stateTimer <= 0) {
        en.state = 'idle';
        if (en.bossCountering) {
          en.bossCountering = false;
          en.setWindupGlow(false, 'both');
        }
      }
    } else if (!en.isDazed) {
      const toP = player.position.clone().sub(en.position);
      toP.y = 0;
      const dist = toP.length();
      en.targetFacing = Math.atan2(toP.x, toP.z);

      const isPrimary = en === activeAttacker;
      const desiredDist = isPrimary ? (en.isBoss ? 1.32 : 1.15) : 2.6;
      const speed = isPrimary ? (en.isBoss ? (en.bossRageTriggered ? 3.45 : 3.1) : 2.75) : 2.15;

      if (dist > desiredDist + 0.15) {
        toP.normalize();
        en.velocity.x = THREE.MathUtils.lerp(en.velocity.x, toP.x * speed, dt * 6);
        en.velocity.z = THREE.MathUtils.lerp(en.velocity.z, toP.z * speed, dt * 6);
      } else if (!isPrimary) {
        const perp = new THREE.Vector3(-toP.z, 0, toP.x).normalize().multiplyScalar(idx % 2 === 0 ? 1.5 : -1.5);
        en.velocity.x = THREE.MathUtils.lerp(en.velocity.x, perp.x, dt * 5);
        en.velocity.z = THREE.MathUtils.lerp(en.velocity.z, perp.z, dt * 5);
      } else {
        en.velocity.multiplyScalar(Math.pow(0.01, dt));
        if (!en.aiCooldown || en.aiCooldown <= 0) {
          en.state = 'punch';
          en.comboStep = en.isBoss && Math.random() < 0.6 ? 3 : Math.random() < 0.5 ? 1 : 2;
          en.stateTimer = en.isBoss ? 0.48 : 0.5;
          en.attackHasHit = false;
          en.aiCooldown = en.isBoss
            ? (en.bossRageTriggered ? 0.88 : 1.08) + Math.random() * 0.34
            : 1.75 + Math.random() * 0.85;
          sound.playWhoosh(en.isBoss);

          if (Math.random() < 0.25) {
            const tLines = en.profile.lines?.taunt || en.profile.lines?.cheer || ["Let's go!"];
            hud.showDialogue(en.profile.name, pickRandomLine(tLines, "Let's go!"), 2.2);
          }
        }
      }
    } else {
      en.velocity.multiplyScalar(Math.pow(0.01, dt));
    }

    if (en.state === 'hit' || en.state === 'knockdown') {
      en.velocity.x *= Math.pow(0.03, dt);
      en.velocity.z *= Math.pow(0.03, dt);
    }
    en.position.addScaledVector(en.velocity, dt);
    const flySpeed = Math.hypot(en.velocity.x, en.velocity.z);
    bar.pushPropsWithMover(en.position, en.velocity, en.radius, en.state === 'knockdown');

    // In Level 1: Throwing or blasting someone into the JUKEBOX smashes it wide open!
    if (
      game.level === 1 &&
      (en.state === 'knockdown' || en.thrownByPlayer) &&
      flySpeed > 3.6 &&
      en.position.x < -5.82 &&
      en.position.z > -0.25 &&
      en.position.z < 1.38
    ) {
      en.thrownByPlayer = false;
      triggerJukeboxSmash(en);
    } else if (
      game.level === 1 &&
      en.thrownByPlayer &&
      flySpeed > 4.2 &&
      !game.activeBarSlide &&
      en.position.x > -6.3 &&
      en.position.x < 0.8 &&
      en.position.z < -0.95
    ) {
      // Throwing someone straight into the oak bar counter launches them into a full BAR SLIDE!
      en.thrownByPlayer = false;
      startBarSlide(en, en.velocity.x);
      return;
    }

    if (en.state !== 'knockdown') {
      en.thrownByPlayer = false;
    }
    resolveEnvironmentCollisions(en);
  });
}

function updateAmbientNpcs(dt) {
  if (bartender.state === 'hit') {
    bartender.stateTimer -= dt;
    if (bartender.stateTimer <= 0) {
      bartender.state = 'bartender';
    }
  }

  const bystanders = getAllSeatedBystanders();
  for (const reg of bystanders) {
    if (reg._bossTeaseCd > 0) reg._bossTeaseCd -= dt;
  }
  if (game.phase === 'fighting') {
    const playerSpeed = Math.hypot(player.velocity.x, player.velocity.z);
    for (const reg of bystanders) {
      if (reg.state === 'ko' || reg.state === 'grabbed' || reg.state === 'bar_dance') continue;

      const dp = Math.hypot(player.position.x - reg.position.x, player.position.z - reg.position.z);
      if (dp < 0.96 && playerSpeed > 0.65) {
        tryProvokePatron(reg, 'bump');
        continue;
      }

      for (const en of enemies) {
        if (en.state === 'knockdown' && en.velocity.length() > 3.2) {
          const de = Math.hypot(en.position.x - reg.position.x, en.position.z - reg.position.z);
          if (de < 0.95) {
            tryProvokePatron(reg, 'bump');
            break;
          }
        }
      }
    }
  }

  for (const reg of getAllSeatedBystanders()) {
    if (reg.state === 'seated' || reg.state === 'ko' || reg.state === 'grabbed' || reg.state === 'bar_dance') continue;

    if (reg.isDazed) {
      reg.dazeTimer -= dt;
      if (reg.dazeTimer <= 0) {
        reg.isDazed = false;
        reg.daze = 0;
      }
    }

    if (reg.state === 'hit' || reg.state === 'knockdown') {
      reg.stateTimer -= dt;
      reg.velocity.x *= Math.pow(0.03, dt);
      reg.velocity.z *= Math.pow(0.03, dt);
      if (reg.stateTimer <= 0) {
        reg.state = 'idle';
      }
    } else {
      reg.velocity.multiplyScalar(Math.pow(0.01, dt));
      const dx = player.position.x - reg.position.x;
      const dz = player.position.z - reg.position.z;
      reg.targetFacing = Math.atan2(dx, dz);
    }

    reg.position.addScaledVector(reg.velocity, dt);
    bar.pushPropsWithMover(reg.position, reg.velocity, reg.radius, reg.state === 'knockdown');
    resolveEnvironmentCollisions(reg);
  }
}

function updateCamera(dt, elapsed) {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  const portraitPull = aspect < 0.85 ? 1.45 : 0;

  if (game.phase === 'title') {
    const tx = Math.sin(elapsed * 0.22) * 2.2;
    camera.position.set(tx, 2.35, 4.9 + portraitPull);
    camera.lookAt(tx * 0.35, 1.35, -1.8);
    return;
  }

  if ((game.phase === 'celebration' || game.phase === 'victory' || game.phase === 'defeat') && game.winnerChar) {
    const w = game.winnerChar;
    const head = w.getHeadWorldPosition();
    // Cinematic 3/4 hero close-up sweeping from front-right (showing the tilted pint glass & draining beer!) to front-left!
    const orbit = -0.36 + Math.sin(game.celebrationTimer * 0.62) * 0.48;
    const zoomDist = (game.phase === 'celebration' ? 1.48 : 1.95) + (aspect < 0.85 ? 0.35 : 0);
    const targetCamPos = new THREE.Vector3(
      w.position.x + Math.sin(orbit) * zoomDist,
      head.y - 0.12,
      w.position.z + Math.cos(orbit) * zoomDist
    );
    camera.position.lerp(targetCamPos, Math.min(1, dt * 4.5));
    camera.lookAt(w.position.x, head.y - 0.18, w.position.z + 0.06);
    return;
  }

  if (keys.KeyQ) game.camYawOffset = THREE.MathUtils.clamp(game.camYawOffset + dt * 1.1, -0.55, 0.55);

  let desiredPos = new THREE.Vector3();
  let desiredLook = new THREE.Vector3();

  if (game.bathroomExitTimer > 0) {
    // Cinematic close-up zoom on the player exiting the bathroom pumping their fists!
    const head = player.getHeadWorldPosition();
    const zoomDist = 1.75 + (aspect < 0.85 ? 0.4 : 0);
    desiredPos.set(player.position.x - zoomDist * 0.85, head.y - 0.08, player.position.z + zoomDist * 0.65);
    desiredLook.set(player.position.x, head.y - 0.2, player.position.z);
  } else if (game.activeBarSlide) {
    const tPos = game.activeBarSlide.target.position;
    desiredPos.set(
      THREE.MathUtils.clamp(tPos.x * 0.72, -5.4, 4.2),
      2.25 + portraitPull * 0.15,
      Math.min(4.6, 2.95 + portraitPull * 0.65)
    );
    desiredLook.set(tPos.x, 1.32, tPos.z);
  } else if (game.activeTakedown) {
    const hs = game.activeTakedown.hotspot.pos;
    desiredPos.set(hs.x * 0.65, 2.05, Math.min(3.6, hs.z + 3.25 + portraitPull * 0.5));
    desiredLook.set(hs.x, 1.25, hs.z);
  } else {
    const focus = player.position.clone();
    const nearest = getNearestEnemy(5.5);
    if (nearest && game.phase === 'fighting') {
      focus.lerp(nearest.position, 0.26);
    }

    const offset = new THREE.Vector3(0, 2.55 + portraitPull * 0.25, 5.15 + portraitPull).applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      game.camYawOffset
    );
    desiredPos.copy(focus).add(offset);
    const maxCamX = game.level === 2 ? 3.2 : 5.8;
    const maxCamZ = game.level === 2 ? 5.2 + portraitPull : 6.6 + portraitPull;
    desiredPos.x = THREE.MathUtils.clamp(desiredPos.x, -maxCamX, maxCamX);
    desiredPos.z = THREE.MathUtils.clamp(desiredPos.z, 2.0, maxCamZ);

    desiredLook.set(focus.x, 1.22, focus.z - 0.65);
  }

  camera.position.lerp(desiredPos, Math.min(1, dt * 6.5));

  if (game.cameraShake > 0) {
    camera.position.x += (Math.random() - 0.5) * game.cameraShake;
    camera.position.y += (Math.random() - 0.5) * game.cameraShake;
    game.cameraShake = Math.max(0, game.cameraShake - dt * 1.4);
  }

  camera.lookAt(desiredLook);
}

function updatePromptsAndHints() {
  let mobileContextAction = null;

  if (game.phase === 'intro' && !game.pintConsumed) {
    if (canPickupBat()) {
      const batPos = bar.pickupBat.position.clone().add(new THREE.Vector3(0, 0.95, 0));
      hud.updateWorldPrompt(batPos, 'F', 'PICK UP BAT', camera);
      hud.setHint('F', 'Grab the wooden baseball bat leaning against the bar!');
      touchControls.setContextAction('PICK UP BAT');
      return;
    }
    const pintPos = bar.pickupPint.position.clone().add(new THREE.Vector3(0, 0.35, 0));
    hud.updateWorldPrompt(pintPos, 'F', 'DRINK COLD ONE (+30 HP)', camera);
    hud.setHint('F', 'Grab your cold pint or the baseball bat by the bar!');
    const distToPint = Math.hypot(
      player.position.x - bar.pickupPint.position.x,
      player.position.z - (bar.pickupPint.position.z + 0.8)
    );
    touchControls.setContextAction(distToPint < 2.6 ? 'DRINK PINT' : null);
    return;
  }

  if (game.phase !== 'fighting') {
    hud.updateWorldPrompt(null);
    hud.setHint(null, null);
    touchControls.setContextAction(null);
    bar.setHotspotBeacon(null);
    return;
  }

  if (canPickupBat()) {
    const batPos = bar.pickupBat.position.clone().add(new THREE.Vector3(0, 0.95, 0));
    hud.updateWorldPrompt(batPos, 'F', 'PICK UP BAT', camera);
    hud.setHint('Press F', 'Pick up the Louisville Slugger baseball bat!');
    touchControls.setContextAction('PICK UP BAT');
    bar.setHotspotBeacon(bar.pickupBat.position, 0xffd54f);
    return;
  }

  const hsMatch = findAvailableHotspot();
  const nearBathroom = canUseBathroom();
  const nearDarts = !hsMatch && !nearBathroom && canPickupDarts();
  const nearBottle = !player.hasBat && !player.hasBottle && player.dartsLeft <= 0 ? bar.findNearestBottle(player.position, 2.0) : null;
  if (nearBathroom) {
    hud.updateWorldPrompt(bar.bathroomDoorPos.clone().add(new THREE.Vector3(0, 0.55, 0)), 'F', 'RESTROOM (FULL HP + BOOST)', camera);
    bar.setHotspotBeacon(new THREE.Vector3(bar.bathroomDoorPos.x, 0, bar.bathroomDoorPos.z), 0x4cf2a1);
    mobileContextAction = 'RESTROOM HEAL';
  } else if (hsMatch) {
    const labelPos =
      hsMatch.hotspot.id === 'bar_counter'
        ? new THREE.Vector3(THREE.MathUtils.clamp(player.position.x, -5.8, 0.2), 1.55, -1.3)
        : hsMatch.hotspot.pos.clone().add(new THREE.Vector3(0, 0.3, 0));
    hud.updateWorldPrompt(labelPos, 'F', hsMatch.hotspot.label, camera);
    bar.setHotspotBeacon(new THREE.Vector3(labelPos.x, 0, labelPos.z), 0xffcf4d);
    mobileContextAction = hsMatch.hotspot.label;
  } else if (nearDarts) {
    const dartPos = bar.pickupDarts.position.clone().add(new THREE.Vector3(-0.3, 0.15, 0));
    hud.updateWorldPrompt(dartPos, 'F', 'GRAB DARTS (3)', camera);
    bar.setHotspotBeacon(new THREE.Vector3(6.65, 0, 2.55), 0xff5252);
    mobileContextAction = 'GRAB DARTS';
  } else if (game.level === 1 && game.grabbedEnemy) {
    // Highlight Jukebox or Bar Counter while holding someone so the player can aim their throw!
    const dJb = Math.hypot(player.position.x - -6.1, player.position.z - 0.55);
    const dBar = Math.hypot(
      Math.max(0, Math.max(-6.2 - player.position.x, player.position.x - 0.5)),
      player.position.z - -1.1
    );
    if (dJb < dBar && dJb < 5.0) {
      const jbPos = new THREE.Vector3(-6.1, 1.5, 0.55);
      hud.updateWorldPrompt(jbPos, 'K', 'THROW INTO JUKEBOX!', camera);
      bar.setHotspotBeacon(new THREE.Vector3(-6.1, 0, 0.55), 0x52e0ff);
    } else if (dBar < 4.5) {
      const barSpot = new THREE.Vector3(THREE.MathUtils.clamp(player.position.x, -5.6, 0.2), 1.55, -1.25);
      hud.updateWorldPrompt(barSpot, 'K', 'THROW FOR BAR SLIDE!', camera);
      bar.setHotspotBeacon(new THREE.Vector3(barSpot.x, 0, -1.1), 0xffb347);
    } else {
      hud.updateWorldPrompt(null);
      bar.setHotspotBeacon(null);
    }
  } else if (nearBottle) {
    hud.updateWorldPrompt(nearBottle.mesh.position.clone().add(new THREE.Vector3(0, 0.42, 0)), 'F', 'GRAB BOTTLE', camera);
    bar.setHotspotBeacon(null);
    mobileContextAction = 'GRAB BOTTLE';
  } else if (bar.pickupBat.visible && !player.hasBat) {
    const batPos = bar.pickupBat.position.clone().add(new THREE.Vector3(0, 1.05, 0));
    hud.updateWorldPrompt(batPos, 'F', 'BASEBALL BAT', camera);
    bar.setHotspotBeacon(null);
  } else {
    hud.updateWorldPrompt(null);
    bar.setHotspotBeacon(null);
  }

  touchControls.setContextAction(mobileContextAction);

  const grabbableEnemy = enemies.find(
    (e) => e.state !== 'ko' && e.state !== 'bar_slide' && (e.isDazed || e.state === 'hit' || e.hp <= e.maxHp * 0.55)
  );
  touchControls.setHasBat(player.hasBat);
  touchControls.setGrabbing(Boolean(game.grabbedEnemy));
  touchControls.setDazedNearby(Boolean(grabbableEnemy && player.position.distanceTo(grabbableEnemy.position) < 2.4));

  touchControls.setKnockedDown(player.state === 'knockdown');
  if (player.state === 'knockdown') {
    hud.setHint('TAP PUNCH / J', 'Tap PUNCH rapidly to jump back on your feet faster!');
  } else if (game.grabbedEnemy) {
    hud.setHint('Right-click / K', `Throw ${game.grabbedEnemy.profile.name} at the BAR (Bar Slide) or JUKEBOX (Smash)!`);
  } else if (nearBathroom) {
    hud.setHint('Press F', '1-Time Restroom Pit Stop — restores FULL HP + 15s Power-Up Boost!');
  } else if (hsMatch) {
    hud.setHint('Press F', `Execute ${hsMatch.hotspot.label} takedown on ${hsMatch.target.profile.name}!`);
  } else if (player.dartsLeft > 0) {
    hud.setHint('Left-click / J', `Pub Darts equipped (${player.dartsLeft} left) — throw darts across the room!`);
  } else if (nearDarts) {
    hud.setHint('Press F', 'Grab 3 steel-tip darts off the dartboard to throw at buddies!');
  } else if (player.hasBottle) {
    hud.setHint('Left-click', 'Longneck Bottle equipped — smash it over a buddy’s head for instant DAZE!');
  } else if (nearBottle) {
    hud.setHint('Press F', 'Grab a beer bottle off the bar/table to smash!');
  } else if (player.hasBat) {
    hud.setHint('Left-click', `Baseball Bat equipped (${game.batSwingsLeft} swings left) — cleave multiple buddies!`);
  } else if (grabbableEnemy) {
    hud.setHint('Right-click / K', `Grab ${grabbableEnemy.profile.name} and hurl him down the bar or into the jukebox!`);
  } else {
    hud.setHint(null, null);
  }
}

function animate() {
  requestAnimationFrame(animate);
  const rawDt = Math.min(0.05, clock.getDelta());
  const elapsed = clock.elapsedTime;

  let dt = rawDt;
  if (game.hitstop > 0) {
    game.hitstop = Math.min(0.085, game.hitstop) - rawDt;
    dt = rawDt * 0.08;
  } else if (game.slowMoTimer > 0) {
    game.slowMoTimer -= rawDt;
    dt = rawDt * 0.34;
  }

  if (game.comboDecay > 0) {
    game.comboDecay -= rawDt;
    if (game.comboDecay <= 0) game.combo = 0;
  }

  // Frame-driven smooth multi-stage level transitions (linger -> fadeOut -> hold & swap -> fadeIn!)
  let isLevelTransitionFrozen = false;
  if (game.levelTransition) {
    const tr = game.levelTransition;
    tr.timer -= rawDt;
    if (tr.stage === 'linger') {
      // Let KO & cheering breathe naturally for ~1.85s before fading out!
      hud.setTransitionCurtain(0);
      if (tr.timer <= 0) {
        tr.stage = 'fadeOut';
        tr.timer = 0.72;
        tr.dur = 0.72;
      }
    } else if (tr.stage === 'fadeOut') {
      isLevelTransitionFrozen = true;
      const p = 1 - Math.max(0, tr.timer / tr.dur);
      hud.setTransitionCurtain(p * p * (3 - 2 * p), tr.eyebrow, tr.title);
      if (tr.timer <= 0) {
        hud.setTransitionCurtain(1, tr.eyebrow, tr.title);
        if (game.phase === 'fighting') {
          if (tr.targetLevel === 2) startLevel2Helios();
          else if (tr.targetLevel === 3) startLevel3StorefrontBoss();
        }
        tr.stage = 'hold';
        tr.timer = 0.3;
      }
    } else if (tr.stage === 'hold') {
      isLevelTransitionFrozen = true;
      hud.setTransitionCurtain(1, tr.eyebrow, tr.title);
      if (tr.timer <= 0) {
        tr.stage = 'fadeIn';
        tr.timer = 0.65;
        tr.dur = 0.65;
      }
    } else if (tr.stage === 'fadeIn') {
      isLevelTransitionFrozen = true;
      const p = Math.max(0, tr.timer / tr.dur);
      hud.setTransitionCurtain(p * p * (3 - 2 * p), tr.eyebrow, tr.title);
      if (tr.timer <= 0) {
        hud.setTransitionCurtain(0);
        game.levelTransition = null;
      }
    }
  }

  // Frame-driven bathroom door close & end-of-match delays (zero stale setTimeouts!)
  if (game.bathroomDoorCloseTimer > 0) {
    game.bathroomDoorCloseTimer -= rawDt;
    if (game.bathroomDoorCloseTimer <= 0) {
      game.bathroomDoorCloseTimer = 0;
      if (game.bathroomTimer > 0.35) indoorBar.setBathroomDoorOpen(false);
    }
  }
  if (game.defeatDelayTimer > 0) {
    game.defeatDelayTimer -= rawDt;
    if (game.defeatDelayTimer <= 0) {
      game.defeatDelayTimer = 0;
      if (game.phase === 'fighting') finishMatch(false);
    }
  }
  if (game.victoryDelayTimer > 0) {
    game.victoryDelayTimer -= rawDt;
    if (game.victoryDelayTimer <= 0) {
      game.victoryDelayTimer = 0;
      if (game.phase === 'fighting') finishMatch(true);
    }
  }

  // Pause all action while a LEVEL splash OR the Bathroom Exit Fist-Pump Zoom is playing!
  const isBathroomExitFrozen = game.bathroomExitTimer > 0;
  if (isBathroomExitFrozen) {
    game.bathroomExitTimer = Math.max(0, game.bathroomExitTimer - rawDt);
    if (Math.random() < rawDt * 14) {
      vfx.spawnHitBurst(player.position.clone().add(new THREE.Vector3(0, 1.35, 0)), 0x4cf2a1, 2, 2.6);
    }
    if (game.bathroomExitTimer === 0) {
      player.state = 'idle';
      player.invulnTimer = 1.0;
      indoorBar.setBathroomDoorOpen(false);
    }
  }

  const isLevelIntroPaused = !isLevelTransitionFrozen && game.levelIntroPauseTimer > 0;
  if (isLevelIntroPaused) {
    game.levelIntroPauseTimer = Math.max(0, game.levelIntroPauseTimer - rawDt);
    if (game.levelIntroPauseTimer === 0 && game.level >= 2) {
      sound.playWhoosh(true);
      hud.showToast(`🥊 LEVEL ${game.level} — FIGHT!!`, 1300);
    }
  }

  if (isLevelTransitionFrozen || isLevelIntroPaused || isBathroomExitFrozen) {
    // Hold timers, AI, and events until transition curtain, splash banner, or bathroom zoom finishes!
  } else if (game.phase === 'intro') {
    game.introTimer -= dt;
    if (game.introTimer <= 0) {
      beginBlackoutToFight();
    }
  } else if (game.phase === 'blackout') {
    game.blackoutTimer -= rawDt;
    if (game.blackoutTimer > 0.45) {
      game.lightLevel = Math.random() < 0.35 ? 0.25 : 0.05;
      hud.setBlackout(0.75);
    } else if (game.blackoutTimer > 0) {
      game.lightLevel = 1.15;
      hud.setBlackout(0);
    } else {
      game.lightLevel = 1.0;
      hud.setBlackout(0);
      game.phase = 'fighting';
      hud.showDialogue(enemies[0].profile.name, pickRandomLine(enemies[0].profile.lines?.taunt, "Let's go!"), 3.0);
    }
  } else if (game.phase === 'fighting') {
    game.timer -= dt;
    game.fightElapsed += dt;

    // 1-Time Level 1 Bathroom Pit Stop sequence & Power-Up Boost timer!
    if (game.bathroomBuffTimer > 0) {
      game.bathroomBuffTimer = Math.max(0, game.bathroomBuffTimer - rawDt);
      if (Math.random() < rawDt * 8) {
        vfx.spawnHitBurst(player.position.clone().add(new THREE.Vector3(0, 1.15, 0)), 0x4cf2a1, 1, 1.8);
      }
    }
    if (game.bathroomTimer > 0) {
      game.bathroomTimer -= rawDt;
      if (game.bathroomTimer <= 0) {
        game.bathroomTimer = 0;
        indoorBar.setBathroomDoorOpen(true);
        indoorBar.setBathroomUsed(true);
        player.root.visible = true;
        player.position.set(6.15, 0, -1.35);
        player.facingAngle = -Math.PI * 0.35; // Face camera hero angle for fist pump!
        player.targetFacing = -Math.PI * 0.35;
        player.velocity.set(0, 0, 0);
        player.state = 'fist_pump';
        player.hp = player.maxHp; // FULL MAX HEALTH RESTORE!
        player.invulnTimer = 2.6;
        game.bathroomExitTimer = 1.65; // Freeze action + zoom in close for triumphant fist pump!
        game.bathroomBuffTimer = 15.0; // 15-second 1.45x damage & speed boost!
        sound.playCrowdOoh();
        triggerHaptic('ko');
        vfx.spawnHitBurst(player.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0x4cf2a1, 22, 5.2);
        hud.spawnFloatingNumber(player.getHeadWorldPosition(), '⚡ FULL HP + POWER-UP!', camera, 'heal');
        awardBonus('BATHROOM PIT STOP', 50, player.getHeadWorldPosition(), '🚽');
        hud.showDialogue(player.profile.name, "FEELING BRAND NEW!! 100% HP & POWERED UP!! ⚡", 2.8);
      }
    }

    // Keep police siren wailing while cops are active, but end gentle shake after 2.5s!
    if (game.policeChaos && game.level === 1) {
      if (game.policeShakeTimer > 0) {
        game.policeShakeTimer = Math.max(0, game.policeShakeTimer - rawDt);
        game.cameraShake = Math.max(game.cameraShake, 0.055);
      }
      game.policeSirenTimer -= rawDt;
      if (game.policeSirenTimer <= 0) {
        game.policeSirenTimer = 2.9;
        sound.playPoliceSiren();
      }
      const copsAlive = policeOfficers.some((c) => c && c.root.visible && c.state !== 'ko');
      if (!copsAlive) {
        game.policeChaos = false;
        game.policeShakeTimer = 0;
        indoorBar.setPoliceChaos(false);
        policeOverlayEl?.classList.add('hidden');
      }
    }

    // At ~15 seconds into Level 1 (and encores every 42s), Skylar the Starboi zooms through!
    if (game.level === 1 && game.fightElapsed >= game.nextSkylarTime && !skylar.active) {
      game.skylarPasses += 1;
      game.nextSkylarTime = game.fightElapsed + 42.0;
      skylar.launch(game.skylarPasses % 2 === 1);
      sound.playFairyChime();
      triggerHaptic('milestone');
      hud.showDialogue(
        'SKYLAR THE STARBOI',
        'Peace, love, dollar bills & hot chicken wings, Kirkwood!! ✨💸🍗',
        4.2
      );
    }

    // At 20 seconds into Level 1, EMILY spawns on the side of the bar, hops up onto the counter & starts dancing!
    if (game.level === 1 && game.fightElapsed >= 20.0 && !game.emilyOnBar && emily && emily !== player) {
      game.emilyOnBar = true;
      game.emilyHopTimer = 0.001;
      emily.root.visible = true;
      emily.resetForMatch(1.15, -1.75, -Math.PI * 0.5);
      game.emilyHopStart.set(1.15, 0, -1.75);
      const eIdx = enemies.indexOf(emily);
      if (eIdx !== -1) enemies.splice(eIdx, 1);
      if (game.grabbedEnemy === emily) game.grabbedEnemy = null;
      emily.provoked = false;
      emily.isDazed = false;
      emily.daze = 0;
      emily.velocity.set(0, 0, 0);
      emily.heldPint.visible = false;
      emily.state = 'bar_dance';

      sound.playCrowdOoh();
      sound.playFairyChime();
      triggerHaptic('milestone');
      const barDanceSpot = new THREE.Vector3(-3.0, 1.45, -1.72);
      vfx.spawnHitBurst(barDanceSpot, 0xffd54f, 18, 4.6);
      hud.spawnFloatingNumber(barDanceSpot, "EMILY'S ON THE BAR! 💃", camera, 'heal');
      hud.showDialogue('EMILY', "TURN UP THE JUKEBOX — EMILY'S ON THE BAR!! 💃🍻", 4.0);
    }

    // Animate Emily's leap from the side of the bar up onto the counter, then dancing center-stage between the lights!
    if (game.emilyOnBar && emily && emily.state === 'bar_dance') {
      const edgeBarX = 0.45;
      const targetBarX = -3.0; // Smack in between the -3.9 and -2.1 pendant lamps & both beer tap towers!
      const targetBarY = 1.145; // Exact top surface of the oak bar counter
      const targetBarZ = -1.72;
      if (game.emilyHopTimer > 0 && game.emilyHopTimer < 1.25) {
        game.emilyHopTimer += dt;
        if (game.emilyHopTimer < 0.42) {
          // Phase 1: Hop cleanly from the open side of the bar onto the right edge of the oak counter
          const t = Math.min(1, game.emilyHopTimer / 0.42);
          const smooth = t * t * (3 - 2 * t);
          emily.position.x = THREE.MathUtils.lerp(game.emilyHopStart.x, edgeBarX, smooth);
          emily.position.z = THREE.MathUtils.lerp(game.emilyHopStart.z, targetBarZ, smooth);
          emily.position.y = THREE.MathUtils.lerp(game.emilyHopStart.y, targetBarY, smooth) + Math.sin(t * Math.PI) * 0.65;
        } else {
          // Phase 2: Dance-strut along the bar top right into the wide-open spotlight between the two pendant lights!
          const t = Math.min(1, (game.emilyHopTimer - 0.42) / 0.83);
          const smooth = t * t * (3 - 2 * t);
          emily.position.x = THREE.MathUtils.lerp(edgeBarX, targetBarX, smooth);
          emily.position.y = targetBarY;
          emily.position.z = targetBarZ;
        }
      } else {
        emily.position.set(targetBarX, targetBarY, targetBarZ);
        if (Math.random() < dt * 2.4) {
          vfx.spawnHitBurst(
            new THREE.Vector3(targetBarX + (Math.random() - 0.5) * 0.6, targetBarY + 1.35, targetBarZ),
            0xffe484,
            2,
            1.6
          );
        }
      }
    }

    // At 30 seconds into Level 1, CHUD the old bald man bursts in & hurls a Busch Light at the main fighter!
    if (game.level === 1 && game.fightElapsed >= 30.0 && !game.chudEntered && chud && chud !== player) {
      game.chudEntered = true;
      chud.root.visible = true;
      chud.maxHp = chud.profile.maxHp || 90;
      chud.resetForMatch(-6.2, 2.35, 1.2);
      const dx = player.position.x - chud.position.x;
      const dz = player.position.z - chud.position.z;
      chud.facingAngle = Math.atan2(dx, dz);
      chud.targetFacing = chud.facingAngle;
      chud.state = 'shove';
      chud.stateTimer = 0.45;
      chud.aiCooldown = 0.9;
      chud.profile.role = 'enemy';
      if (!enemies.includes(chud)) enemies.push(chud);

      sound.playRecordScratch();
      sound.playWhoosh(true);
      sound.playCrowdOoh();
      triggerHaptic('heavy');
      hud.spawnFloatingNumber(chud.getHeadWorldPosition(), 'CHUD ENTERED!', camera, 'heavy');
      hud.showDialogue('CHUD', 'KEEP IT DOWN IN HERE! CATCH THIS BUSCH LIGHT!', 3.8);
      launchBuschLightAtPlayer(chud.position.clone().add(new THREE.Vector3(0, 1.4, 0)));
    }

    // Update CHUD's flying Busch Light can projectile!
    if (thrownCan.active) {
      thrownCan.life -= dt;
      thrownCan.vel.y -= 9.8 * dt;
      buschCanGroup.position.addScaledVector(thrownCan.vel, dt);
      buschCanGroup.rotation.x += dt * 16;
      buschCanGroup.rotation.z += dt * 11;

      const distToPlayer = Math.hypot(
        buschCanGroup.position.x - player.position.x,
        buschCanGroup.position.z - player.position.z
      );
      if (distToPlayer < 0.72 && buschCanGroup.position.y > 0.3 && buschCanGroup.position.y < 1.95) {
        thrownCan.active = false;
        buschCanGroup.visible = false;
        if (player.invulnTimer <= 0 && !game.activeTakedown) {
          const dmg = 12;
          player.hp = Math.max(0, player.hp - dmg);
          player.state = 'hit';
          player.stateTimer = 0.35;
          player.triggerHitFlash();
          game.combo = 0;
          game.cameraShake = 0.24;
          hud.flashHit(true);
          sound.playBeerSpray();
          sound.playPunch(2);
          triggerHaptic('heavy');
          vfx.spawnBeerSpray(player.getHeadWorldPosition(), 26);
          hud.spawnFloatingNumber(player.getHeadWorldPosition(), `BUSCH LIGHT! -${dmg}`, camera, 'heavy');
          if (player.hp <= 0) {
            player.state = 'ko';
            touchControls.setKnockedDown(false);
            sound.playKO();
            if (game.defeatDelayTimer <= 0) game.defeatDelayTimer = 1.2;
          }
        } else {
          sound.playBeerSpray();
          vfx.spawnBeerSpray(buschCanGroup.position.clone(), 16);
          hud.spawnFloatingNumber(player.getHeadWorldPosition(), 'DODGED BUSCH LIGHT!', camera, 'heal');
        }
      } else if (buschCanGroup.position.y <= 0.1 || thrownCan.life <= 0) {
        thrownCan.active = false;
        buschCanGroup.visible = false;
        sound.playBeerSpray();
        vfx.spawnBeerSpray(buschCanGroup.position.clone().setY(0.18), 18);
      }
    }

    if (game.batRespawnTimer > 0) {
      game.batRespawnTimer -= dt;
      if (game.batRespawnTimer <= 0) {
        bar.pickupBat.visible = true;
      }
    }
    if (game.dartRespawnTimer > 0) {
      game.dartRespawnTimer -= dt;
      if (game.dartRespawnTimer <= 0 && bar.pickupDarts) {
        bar.pickupDarts.visible = true;
      }
    }

    // Update flying 3D Steel-Tip Pub Darts!
    for (const d of dartPool) {
      if (!d.active) continue;
      d.life -= dt;
      d.vel.y -= 2.2 * dt;
      d.mesh.position.addScaledVector(d.vel, dt);
      d.mesh.rotation.z += dt * 24;

      if (!d.visualOnly) {
        const targets = [...enemies, ...getAllSeatedBystanders(), bartender];
        let hitSomething = false;
        for (const en of targets) {
          if (!en || !en.root.visible || en.state === 'ko' || en.state === 'bar_dance' || en.state === 'bar_slide') continue;
          const distXZ = Math.hypot(d.mesh.position.x - en.position.x, d.mesh.position.z - en.position.z);
          if (distXZ < 0.62 && d.mesh.position.y > 0.35 && d.mesh.position.y < 2.05) {
            d.active = false;
            d.mesh.visible = false;
            hitSomething = true;

            if (en === bartender) {
              sound.playDartHit();
              en.state = 'hit';
              en.stateTimer = 0.5;
              en.triggerHitFlash();
              hud.spawnFloatingNumber(en.getHeadWorldPosition(), '🚨 DART AT KORIE!!', camera, 'heavy');
              triggerPoliceChaos();
              break;
            }

            if (game.phase === 'intro') beginBlackoutToFight();
            if (!enemies.includes(en)) tryProvokePatron(en, 'hit');

            const dmg = 28;
            en.hp = Math.max(0, en.hp - dmg);
            en.daze = Math.min(100, en.daze + 55);
            en.state = 'hit';
            en.stateTimer = 0.42;
            en.triggerHitFlash();
            const knock = d.vel.clone().setY(0).normalize();
            en.velocity.addScaledVector(knock, 3.8);

            sound.playDartHit();
            triggerHaptic('heavy');
            game.cameraShake = 0.14;
            registerComboHit(1);
            awardBonus('BULLSEYE DART', 25, en.getHeadWorldPosition(), '🎯');
            vfx.spawnHitBurst(d.mesh.position.clone(), 0xff5252, 12, 4.5);
            vfx.spawnSweatSplash(en.getHeadWorldPosition(), knock, 8);
            hud.spawnFloatingNumber(en.getHeadWorldPosition(), `🎯 BULLSEYE! -${dmg}`, camera, 'heavy');
            if (en.profile.id === 'buddy5') {
              hud.showDialogue(en.profile.name, 'Ye', 1.8);
            } else {
              hud.showDialogue(en.profile.name, 'OW!! WHO JUST THREW A DART AT ME?! 🎯', 2.1);
            }
            if (en.hp > 0 && en.daze >= 100 && !en.isDazed) {
              en.isDazed = true;
              en.dazeTimer = en.isBoss ? 2.6 : 5.5;
            }
            if (en.hp <= 0) handleEnemyKO(en);
            break;
          }
        }
        if (hitSomething) continue;
      }

      const b = bar.bounds;
      if (
        d.life <= 0 ||
        d.mesh.position.y < 0.05 ||
        d.mesh.position.x < b.minX - 0.5 ||
        d.mesh.position.x > b.maxX + 0.5 ||
        d.mesh.position.z < b.minZ - 0.8 ||
        d.mesh.position.z > b.maxZ + 0.8
      ) {
        d.active = false;
        d.mesh.visible = false;
        if (!d.visualOnly) {
          sound.playDartHit();
          vfx.spawnWoodSplinters(d.mesh.position.clone(), 4);
        }
      }
    }
    if (game.timer <= 0) {
      finishMatch(false);
    }
  } else if (game.phase === 'celebration') {
    game.celebrationTimer += rawDt;
    if (game.celebrationTimer > 1.05 && game.celebrationTimer < 2.85 && Math.random() < rawDt * 9 && game.winnerChar) {
      const mouthPos = game.winnerChar.getHeadWorldPosition().add(new THREE.Vector3(0.02, -0.22, 0.16));
      vfx.spawnBeerSpray(mouthPos, 2);
    }
    if (game.celebrationTimer >= 4.0) {
      game.phase = game.celebrationWon ? 'victory' : 'defeat';
      endScreen.classList.remove('hidden');
    }
  } else if (game.phase === 'victory' || game.phase === 'defeat') {
    game.celebrationTimer += rawDt;
  }

  if (!rosterModal.isOpen() && !isLevelTransitionFrozen && !isLevelIntroPaused && !isBathroomExitFrozen) {
    if (game.phase === 'intro' || game.phase === 'fighting') {
      updateTakedown(dt);
      updateBarSlide(dt);
      if (game.bathroomTimer <= 0) {
        updatePlayer(dt, rawDt);
      }
      updateEnemies(dt);
      updateAmbientNpcs(dt);
      separateCharacters([
        player,
        ...enemies.filter((e) => e.state !== 'bar_slide'),
        ...getAllSeatedBystanders().filter((r) => r.state !== 'seated' && r.state !== 'bar_dance' && r.state !== 'bar_slide'),
      ]);
    }
  }

  bar.setBossAura(
    game.level >= 3 && game.bossChar && game.bossChar.state !== 'ko' ? game.bossChar.position : null,
    Boolean(game.bossChar && (game.bossChar.bossCharging || game.bossChar.bossChargeWindup > 0))
  );
  bar.update(dt, elapsed, game.lightLevel);
  skylar.update(dt, elapsed, game.phase === 'fighting' ? player.position : null, (dropType, dropPos) => {
    if (dropType === 'money') {
      game.barTab += 15;
      awardBonus('STARBOI CASH', 25, dropPos, '✨');
      vfx.spawnHitBurst(dropPos, 0x6ef79a, 8, 2.8);
    } else {
      player.hp = Math.min(player.maxHp, player.hp + 15);
      sound.playPintDrink();
      awardBonus('STARBOI WING', 25, dropPos, '🍗');
      vfx.spawnHitBurst(dropPos, 0xffa838, 8, 2.8);
    }
  });
  for (const ch of allCharactersList) {
    ch.updateAnimation(dt, elapsed);
  }
  vfx.update(dt, camera);
  updateCamera(rawDt, elapsed);
  updatePromptsAndHints();

  const showInGameHud = game.phase === 'intro' || game.phase === 'blackout' || game.phase === 'fighting';
  touchControls.setVisible(showInGameHud && !rosterModal.isOpen());
  hud.updateNameplates(allCharactersList, enemies, camera, showInGameHud);
  hud.updateFairyNameplate(skylar, camera, showInGameHud);

  if (showInGameHud) {
    const hudEnemies = [...enemies].sort((a, b) => (a.state === 'ko' ? 1 : 0) - (b.state === 'ko' ? 1 : 0)).slice(0, 2);
    hud.update(rawDt, {
      player,
      enemies: hudEnemies,
      level: game.level,
      policeChaos: game.policeChaos,
      score: game.score,
      barTab: game.barTab,
      tokens: game.tokens,
      combo: game.combo,
      comboRank: getComboRank(game.combo),
      batSwingsLeft: player.hasBat ? game.batSwingsLeft : 0,
      dartsLeft: player.dartsLeft || 0,
      activeCount: getStandingActiveCount(),
      timer: game.timer,
    });
  }

  composer.render();
}

window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.fov = getTargetFov();
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  composer.setSize(w, h);
});

animate();
