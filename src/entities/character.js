import * as THREE from 'three';
import {
  createFaceTexture,
  createPlaidShirtTexture,
  createGraphicShirtTexture,
  createYasssShirtTexture,
  createTourCrewneckTexture,
  createRamsJerseyTexture,
  createRunningVestTexture,
  createWallaQuarterZipTexture,
  createPoliceUniformTexture,
  createSpeckleShirtTexture,
} from '../textures/proceduralTextures.js';

/**
 * Procedurally sculpts a high-resolution sphere into real human facial anatomy:
 * cranium, brow ridge, subtle eye sockets, cheekbones, protruding 3D nose bridge/tip,
 * tapered jawline, and defined chin!
 */
function sculptHumanHeadGeometry(geo, isFrontPatch = false) {
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    // Base oval skull proportions
    v.x *= 0.9;
    v.y *= 1.14;
    v.z *= 1.02;

    const nx = v.x;
    const ny = v.y;
    const nz = v.z;

    // 1. Tapered jawline & defined chin (lower half of face narrows cleanly instead of staying a ball!)
    if (ny < 0.02) {
      const lowerT = Math.min(1, (-ny + 0.02) / 0.19);
      const jawTaper = 1.0 - lowerT * lowerT * 0.28;
      v.x *= jawTaper;

      // Slight jaw corners (masseter width) around y = -0.075
      const jawCorner = Math.exp(-Math.pow((ny + 0.075) / 0.04, 2)) * Math.exp(-Math.pow((Math.abs(nx) - 0.1) / 0.04, 2));
      v.x += Math.sign(nx) * jawCorner * 0.012;

      // Chin forward definition
      if (nz > 0.02) {
        const chin = Math.exp(-Math.pow((ny + 0.145) / 0.045, 2)) * Math.exp(-Math.pow(nx / 0.065, 2));
        v.z += chin * 0.028;
        v.y -= chin * 0.012;
      }
    }

    // 2. Temple flatness on sides of forehead
    if (ny > 0.02 && ny < 0.13) {
      const temple = Math.exp(-Math.pow((Math.abs(nx) - 0.13) / 0.035, 2)) * Math.exp(-Math.pow((ny - 0.06) / 0.05, 2));
      v.x -= Math.sign(nx) * temple * 0.012;
    }

    // 3. Facial features on the +Z front half
    if (nz > 0.03) {
      // Brow ridge
      const brow = Math.exp(-Math.pow((ny - 0.052) / 0.022, 2)) * Math.exp(-Math.pow(nx / 0.11, 2));
      v.z += brow * 0.014;

      // Subtle eye sockets right below brow
      const eyeL = Math.exp(-Math.pow((nx + 0.054) / 0.032, 2)) * Math.exp(-Math.pow((ny - 0.018) / 0.024, 2));
      const eyeR = Math.exp(-Math.pow((nx - 0.054) / 0.032, 2)) * Math.exp(-Math.pow((ny - 0.018) / 0.024, 2));
      v.z -= (eyeL + eyeR) * 0.015;

      // Cheekbones
      const cheekL = Math.exp(-Math.pow((nx + 0.088) / 0.04, 2)) * Math.exp(-Math.pow((ny + 0.025) / 0.035, 2));
      const cheekR = Math.exp(-Math.pow((nx - 0.088) / 0.04, 2)) * Math.exp(-Math.pow((ny + 0.025) / 0.035, 2));
      v.z += (cheekL + cheekR) * 0.015;
      v.x += (cheekR - cheekL) * 0.01;

      // Sculpted 3D Nose bridge & tip!
      const noseBridge = Math.exp(-Math.pow(nx / 0.024, 2)) * Math.exp(-Math.pow((ny + 0.008) / 0.038, 2));
      const noseTip = Math.exp(-Math.pow(nx / 0.026, 2)) * Math.exp(-Math.pow((ny + 0.042) / 0.022, 2));
      v.z += noseBridge * 0.024 + noseTip * 0.034;

      // Slight lip fullness
      const lips = Math.exp(-Math.pow(nx / 0.044, 2)) * Math.exp(-Math.pow((ny + 0.092) / 0.018, 2));
      v.z += lips * 0.014;
    }

    // Back of cranium fullness
    if (nz < -0.02 && ny > -0.02) {
      const occiput = Math.exp(-Math.pow((ny - 0.03) / 0.1, 2));
      v.z -= occiput * 0.016;
    }

    // Push front face patch outward by 1.8mm along normal direction so zero z-fighting
    if (isFrontPatch) {
      v.multiplyScalar(1.012);
    }

    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
}

// Lazily-built shared geometries reused across all 19 bar characters for mobile 60 FPS!
let SHARED_GEO = null;
function getSharedGeo() {
  if (SHARED_GEO) return SHARED_GEO;
  const chestGeo = new THREE.CylinderGeometry(0.215, 0.168, 0.5, 14);
  chestGeo.scale(1.06, 1, 0.64);
  const hemGeo = new THREE.CylinderGeometry(0.178, 0.184, 0.065, 14);
  hemGeo.scale(1.07, 1, 0.66);
  const skullGeo = sculptHumanHeadGeometry(new THREE.SphereGeometry(0.165, 34, 26), false);
  const faceGeo = sculptHumanHeadGeometry(
    new THREE.SphereGeometry(0.165, 30, 22, Math.PI * 0.17, Math.PI * 0.66, Math.PI * 0.21, Math.PI * 0.66),
    true
  );
  const beardShellGeo = sculptHumanHeadGeometry(
    new THREE.SphereGeometry(0.17, 22, 16, Math.PI * 0.08, Math.PI * 0.84, Math.PI * 0.58, Math.PI * 0.42),
    false
  );
  beardShellGeo.scale(1.03, 1.04, 1.06);

  SHARED_GEO = {
    shadow: new THREE.CircleGeometry(0.42, 18),
    pelvis: new THREE.CylinderGeometry(0.165, 0.17, 0.16, 12),
    belt: new THREE.CylinderGeometry(0.17, 0.17, 0.05, 12),
    beltBuckle: new THREE.BoxGeometry(0.068, 0.052, 0.025),
    chest: chestGeo,
    hem: hemGeo,
    shoulderCap: new THREE.SphereGeometry(0.086, 10, 10),
    shoulderGlint: new THREE.SphereGeometry(0.112, 10, 8),
    collar: new THREE.TorusGeometry(0.082, 0.021, 8, 16),
    lapel: new THREE.BoxGeometry(0.056, 0.065, 0.018),
    placket: new THREE.BoxGeometry(0.028, 0.17, 0.014),
    zipperPull: new THREE.BoxGeometry(0.014, 0.024, 0.014),
    pocket: new THREE.BoxGeometry(0.068, 0.072, 0.012),
    neck: new THREE.CylinderGeometry(0.06, 0.072, 0.12, 12),
    skull: skullGeo,
    face: faceGeo,
    ear: new THREE.SphereGeometry(0.035, 10, 10),
    beardShell: beardShellGeo,
    star: new THREE.OctahedronGeometry(0.038, 0),
    sweatDrop: new THREE.ConeGeometry(0.016, 0.044, 6),
    upperArm: new THREE.CapsuleGeometry(0.058, 0.22, 6, 10),
    sleeveCuff: new THREE.CylinderGeometry(0.064, 0.062, 0.038, 10),
    elbowJoint: new THREE.SphereGeometry(0.053, 8, 8),
    foreArm: new THREE.CapsuleGeometry(0.048, 0.2, 6, 10),
    fist: new THREE.SphereGeometry(0.056, 10, 10),
    thumb: new THREE.CapsuleGeometry(0.018, 0.032, 4, 6),
    windupAura: new THREE.SphereGeometry(0.115, 10, 8),
    thigh: new THREE.CapsuleGeometry(0.076, 0.3, 6, 10),
    kneeJoint: new THREE.SphereGeometry(0.068, 8, 8),
    shin: new THREE.CapsuleGeometry(0.062, 0.28, 6, 10),
    ankleCuff: new THREE.CylinderGeometry(0.068, 0.066, 0.042, 10),
    shoeSole: new THREE.BoxGeometry(0.122, 0.03, 0.248),
    shoeUpper: new THREE.BoxGeometry(0.112, 0.064, 0.21),
    shoeToe: new THREE.SphereGeometry(0.056, 8, 8),
    shoeHeel: new THREE.BoxGeometry(0.116, 0.036, 0.055),
  };
  return SHARED_GEO;
}

export class BarCharacter {
  constructor(profile, scene) {
    this.profile = { ...profile };
    this.scene = scene;

    // Gameplay state
    this.maxHp = profile.maxHp || 100;
    this.hp = this.maxHp;
    this.daze = 0;
    this.isDazed = false;
    this.dazeTimer = 0;

    this.state = 'idle';
    this.stateTimer = 0;
    this.comboStep = 0;
    this.comboResetTimer = 0;
    this.attackHasHit = false;
    this.hitFlashTimer = 0;
    this.invulnTimer = 0;
    this.manualWindupGlow = false;
    this.manualWindupSide = 'both';
    this.cheerTimer = 0;

    // Physics
    this.position = new THREE.Vector3();
    this.velocity = new THREE.Vector3();
    this.facingAngle = 0;
    this.targetFacing = 0;
    this.walkPhase = Math.random() * Math.PI * 2;
    this.idlePhase = Math.random() * Math.PI * 2;
    this.radius = 0.42;

    // Build 3D hierarchy
    this.root = new THREE.Group();
    this.hips = new THREE.Group();
    this.hips.position.y = 0.92;
    this.root.add(this.hips);

    this.materials = {};
    this._buildRig();
    this.applyProfile(this.profile);

    scene.add(this.root);
  }

  _buildRig() {
    const geo = getSharedGeo();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6b896, roughness: 0.62 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0x2d5a3b, roughness: 0.78 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x203f29, roughness: 0.8 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.82 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0xd9d4c7, roughness: 0.68 });
    const soleMat = new THREE.MeshStandardMaterial({ color: 0xedeae0, roughness: 0.84 });
    const buckleMat = new THREE.MeshStandardMaterial({ color: 0xc9a95c, roughness: 0.3, metalness: 0.78 });
    const zipperMat = new THREE.MeshStandardMaterial({ color: 0xd0d6de, roughness: 0.24, metalness: 0.85 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x2a1f1a, roughness: 0.78 });
    const beardMat = new THREE.MeshStandardMaterial({ color: 0x3b2416, roughness: 0.88 });
    const hatMat = new THREE.MeshStandardMaterial({ color: 0x1d2128, roughness: 0.75 });
    const faceMat = new THREE.MeshStandardMaterial({ roughness: 0.56, metalness: 0.02 });
    const windupMat = new THREE.MeshBasicMaterial({
      color: 0xff5a22,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.materials = {
      skinMat,
      shirtMat,
      trimMat,
      pantsMat,
      shoeMat,
      soleMat,
      hairMat,
      beardMat,
      hatMat,
      faceMat,
      windupMat,
    };

    // Contact shadow disc
    const shadow = new THREE.Mesh(
      geo.shadow,
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.42, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.012;
    this.root.add(shadow);
    this.shadowDisc = shadow;

    // Pelvis
    const pelvis = new THREE.Mesh(geo.pelvis, pantsMat);
    pelvis.scale.set(1.12, 1, 0.7);
    pelvis.castShadow = true;
    this.hips.add(pelvis);

    // Belt + brushed brass buckle
    const belt = new THREE.Mesh(
      geo.belt,
      new THREE.MeshStandardMaterial({ color: 0x1e1712, roughness: 0.5 })
    );
    belt.scale.set(1.14, 1, 0.72);
    belt.position.y = 0.06;
    this.hips.add(belt);

    const beltBuckle = new THREE.Mesh(geo.beltBuckle, buckleMat);
    beltBuckle.position.set(0, 0.06, 0.125);
    this.hips.add(beltBuckle);

    // Torso pivot
    this.torso = new THREE.Group();
    this.torso.position.y = 0.08;
    this.hips.add(this.torso);

    // Tapered athletic torso (looks much cleaner than a flat box!)
    this.chestMesh = new THREE.Mesh(geo.chest, shirtMat);
    this.chestMesh.position.y = 0.27;
    this.chestMesh.castShadow = true;
    this.chestMesh.receiveShadow = true;
    this.torso.add(this.chestMesh);

    // Rounded heavyweight beer belly mesh for absolute units like BRAD & MULESY!
    this.bellyMesh = new THREE.Mesh(new THREE.SphereGeometry(0.245, 16, 14), shirtMat);
    this.bellyMesh.scale.set(1.06, 0.92, 0.98);
    this.bellyMesh.position.set(0, 0.16, 0.085);
    this.bellyMesh.castShadow = true;
    this.bellyMesh.visible = false;
    this.torso.add(this.bellyMesh);

    // Crisp shirt bottom hem overlapping the belt line
    this.shirtHem = new THREE.Mesh(geo.hem, trimMat);
    this.shirtHem.position.y = 0.045;
    this.torso.add(this.shirtHem);

    // Rounded shoulder caps + attack windup shoulder glints
    this.shoulderCaps = [];
    this.shoulderGlints = [];
    for (const sx of [-1, 1]) {
      const cap = new THREE.Mesh(geo.shoulderCap, shirtMat);
      cap.position.set(sx * 0.22, 0.46, 0);
      cap.castShadow = true;
      this.torso.add(cap);
      this.shoulderCaps.push(cap);

      const glint = new THREE.Mesh(geo.shoulderGlint, windupMat);
      glint.position.set(sx * 0.22, 0.46, 0.02);
      glint.visible = false;
      this.torso.add(glint);
      this.shoulderGlints.push(glint);
    }

    // Shirt collar / open V-neck + folded collar lapels + quarter-zip/placket & left chest pocket
    const collar = new THREE.Mesh(geo.collar, trimMat);
    collar.rotation.x = Math.PI / 2 + 0.15;
    collar.position.set(0, 0.51, 0.01);
    this.torso.add(collar);

    this.shirtDetailsGroup = new THREE.Group();
    for (const sx of [-1, 1]) {
      const lapel = new THREE.Mesh(geo.lapel, trimMat);
      lapel.position.set(sx * 0.056, 0.478, 0.118);
      lapel.rotation.set(0.22, sx * -0.25, sx * -0.38);
      this.shirtDetailsGroup.add(lapel);
    }

    const placket = new THREE.Mesh(geo.placket, trimMat);
    placket.position.set(0, 0.405, 0.136);
    this.shirtDetailsGroup.add(placket);

    const zipperPull = new THREE.Mesh(geo.zipperPull, zipperMat);
    zipperPull.position.set(0, 0.445, 0.144);
    this.shirtDetailsGroup.add(zipperPull);

    const chestPocket = new THREE.Mesh(geo.pocket, trimMat);
    chestPocket.position.set(0.088, 0.365, 0.132);
    chestPocket.rotation.y = 0.26;
    this.shirtDetailsGroup.add(chestPocket);

    this.torso.add(this.shirtDetailsGroup);

    // Neck
    const neck = new THREE.Mesh(geo.neck, skinMat);
    neck.position.y = 0.56;
    this.torso.add(neck);

    // =========================================================================
    // SCULPTED 3D ANATOMICAL HEAD + VOLUMETRIC HAIR & BEARD
    // =========================================================================
    this.headGroup = new THREE.Group();
    this.headGroup.position.y = 0.71;
    this.torso.add(this.headGroup);

    // Sculpted 3D skull with brow ridge, eye sockets, nose, cheekbones & tapered jaw/chin!
    const skull = new THREE.Mesh(geo.skull, skinMat);
    skull.castShadow = true;
    this.headGroup.add(skull);

    // Matching sculpted front face patch (maps face texture / real photo onto real 3D anatomy!)
    const faceMesh = new THREE.Mesh(geo.face, faceMat);
    this.headGroup.add(faceMesh);
    this.faceMesh = faceMesh;

    // Ears
    for (const sx of [-1, 1]) {
      const ear = new THREE.Mesh(geo.ear, skinMat);
      ear.scale.set(0.45, 1.2, 0.72);
      ear.position.set(sx * 0.148, -0.005, -0.008);
      this.headGroup.add(ear);
    }

    // --- VOLUMETRIC 3D BEARD & MUSTACHE (for Peps and bearded buddies!) ---
    this.beardGroup = new THREE.Group();
    this.headGroup.add(this.beardGroup);

    // Main sculpted lower-jaw & chin beard shell
    const beardShell = new THREE.Mesh(geo.beardShell, beardMat);
    beardShell.position.set(0, -0.012, 0.006);
    beardShell.castShadow = true;
    this.beardGroup.add(beardShell);

    // Sculpted full chin beard mass
    const chinBeard = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 12), beardMat);
    chinBeard.scale.set(1.18, 0.92, 0.96);
    chinBeard.position.set(0, -0.145, 0.085);
    this.beardGroup.add(chinBeard);

    // Left & right cheek-to-jaw beard tufts & sideburns
    for (const sx of [-1, 1]) {
      const jawTuft = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), beardMat);
      jawTuft.scale.set(0.75, 1.15, 1.05);
      jawTuft.position.set(sx * 0.088, -0.095, 0.072);
      this.beardGroup.add(jawTuft);

      const sideburn = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.08, 6, 8), beardMat);
      sideburn.position.set(sx * 0.132, -0.01, 0.04);
      sideburn.rotation.z = sx * 0.14;
      this.beardGroup.add(sideburn);
    }

    // Mustache ridge right under the 3D nose
    const stache = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.062, 6, 10), beardMat);
    stache.rotation.z = Math.PI / 2;
    stache.position.set(0, -0.074, 0.155);
    this.beardGroup.add(stache);

    // --- CRISP 3D CHINSTRAP BEARD (LIL RO!) ---
    this.chinstrapGroup = new THREE.Group();
    const strapPoints = [
      [-0.128, -0.015, 0.045],
      [-0.118, -0.068, 0.072],
      [-0.088, -0.118, 0.102],
      [-0.044, -0.148, 0.122],
      [0.0, -0.158, 0.132],
      [0.044, -0.148, 0.122],
      [0.088, -0.118, 0.102],
      [0.118, -0.068, 0.072],
      [0.128, -0.015, 0.045],
    ];
    strapPoints.forEach(([sx, sy, sz]) => {
      const seg = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), beardMat);
      seg.position.set(sx, sy, sz);
      seg.scale.set(0.9, 1.0, 0.9);
      this.chinstrapGroup.add(seg);
    });
    this.chinstrapGroup.visible = false;
    this.headGroup.add(this.chinstrapGroup);

    // --- VOLUMETRIC HAIRSTYLE 1: SHORT CLASSIC ---
    this.hairShortGroup = new THREE.Group();
    const shortCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.172, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
      hairMat
    );
    shortCap.scale.set(0.93, 1.12, 1.06);
    shortCap.position.set(0, 0.02, -0.015);
    shortCap.rotation.x = -0.22;
    this.hairShortGroup.add(shortCap);
    this.headGroup.add(this.hairShortGroup);

    // --- VOLUMETRIC HAIRSTYLE 2: SWEPT-BACK / SIDE-PARTED (PEPS'S HAIR!) ---
    this.hairSweptGroup = new THREE.Group();
    // Tapered back & upper sides
    const sweptBack = new THREE.Mesh(
      new THREE.SphereGeometry(0.168, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    sweptBack.scale.set(0.93, 1.13, 1.06);
    sweptBack.position.set(0, 0.022, -0.022);
    sweptBack.rotation.x = -0.34; // Exposes forehead cleanly just like Peps!
    sweptBack.castShadow = true;
    this.hairSweptGroup.add(sweptBack);

    // Sculpted layered swept top wave locks (swept slightly up & across to the right!)
    const lockSpecs = [
      { pos: [-0.05, 0.165, 0.055], scale: [1.3, 0.72, 1.45], rot: [0.22, -0.22, 0.18], r: 0.062 },
      { pos: [0.015, 0.172, 0.045], scale: [1.45, 0.68, 1.5], rot: [0.18, -0.18, -0.08], r: 0.064 },
      { pos: [0.075, 0.155, 0.032], scale: [1.15, 0.65, 1.35], rot: [0.12, -0.25, -0.32], r: 0.056 },
      { pos: [0.0, 0.168, -0.045], scale: [1.55, 0.68, 1.35], rot: [-0.2, 0, 0], r: 0.068 },
      // Neatly faded sides
      { pos: [-0.132, 0.068, 0.005], scale: [0.55, 1.35, 1.15], rot: [0, 0, 0.12], r: 0.052 },
      { pos: [0.132, 0.068, 0.005], scale: [0.55, 1.35, 1.15], rot: [0, 0, -0.12], r: 0.052 },
    ];
    lockSpecs.forEach((l) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(l.r, 14, 12), hairMat);
      m.position.set(...l.pos);
      m.scale.set(...l.scale);
      m.rotation.set(...l.rot);
      m.castShadow = true;
      this.hairSweptGroup.add(m);
    });
    this.headGroup.add(this.hairSweptGroup);

    // --- VOLUMETRIC HAIRSTYLE 3: SHORT TOUSLED WAVY (FREY'S HAIR!) ---
    this.hairWavyGroup = new THREE.Group();
    const wavyCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.172, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.54),
      hairMat
    );
    wavyCap.scale.set(0.95, 1.12, 1.06);
    wavyCap.position.set(0, 0.025, -0.015);
    wavyCap.rotation.x = -0.26;
    this.hairWavyGroup.add(wavyCap);

    const wavyTufts = [
      [-0.08, 0.165, 0.075, 0.052],
      [-0.02, 0.18, 0.082, 0.056],
      [0.045, 0.176, 0.076, 0.054],
      [0.095, 0.155, 0.055, 0.048],
      [-0.06, 0.175, -0.01, 0.058],
      [0.04, 0.178, -0.015, 0.058],
      [-0.125, 0.105, 0.01, 0.046],
      [0.125, 0.105, 0.01, 0.046],
    ];
    wavyTufts.forEach(([wx, wy, wz, r], i) => {
      const tuft = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), hairMat);
      tuft.position.set(wx, wy, wz);
      tuft.rotation.set(i * 0.6, i * 0.9, i * 0.4);
      tuft.castShadow = true;
      this.hairWavyGroup.add(tuft);
    });
    this.headGroup.add(this.hairWavyGroup);

    // --- 3D BLACK WAYFARER SUNGLASSES (FREY!) ---
    this.sunglassesGroup = new THREE.Group();
    const shadesFrameMat = new THREE.MeshStandardMaterial({ color: 0x111216, roughness: 0.25, metalness: 0.25 });
    const shadesLensMat = new THREE.MeshStandardMaterial({ color: 0x090b10, roughness: 0.08, metalness: 0.85 });
    for (const sx of [-1, 1]) {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.052, 0.018), shadesFrameMat);
      frame.position.set(sx * 0.055, 0.022, 0.168);
      this.sunglassesGroup.add(frame);

      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.038, 0.021), shadesLensMat);
      lens.position.set(sx * 0.055, 0.02, 0.17);
      this.sunglassesGroup.add(lens);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.016, 0.16), shadesFrameMat);
      arm.position.set(sx * 0.115, 0.024, 0.095);
      arm.rotation.y = sx * -0.18;
      this.sunglassesGroup.add(arm);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.014, 0.016), shadesFrameMat);
    bridge.position.set(0, 0.03, 0.172);
    this.sunglassesGroup.add(bridge);
    this.sunglassesGroup.visible = false;
    this.headGroup.add(this.sunglassesGroup);

    // --- 3D BLACK-RIMMED CLEAR GLASSES (KOWIESKI & CHIP HARNESS!) ---
    this.glassesGroup = new THREE.Group();
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x141519, roughness: 0.28, metalness: 0.2 });
    const clearLensMat = new THREE.MeshStandardMaterial({
      color: 0xdff4ff,
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      metalness: 0.4,
    });
    for (const sx of [-1, 1]) {
      const topRim = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.011, 0.014), rimMat);
      topRim.position.set(sx * 0.054, 0.046, 0.17);
      this.glassesGroup.add(topRim);

      const botRim = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.01, 0.014), rimMat);
      botRim.position.set(sx * 0.054, -0.002, 0.17);
      this.glassesGroup.add(botRim);

      const outRim = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.056, 0.014), rimMat);
      outRim.position.set(sx * 0.091, 0.022, 0.17);
      this.glassesGroup.add(outRim);

      const inRim = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.052, 0.014), rimMat);
      inRim.position.set(sx * 0.018, 0.022, 0.17);
      this.glassesGroup.add(inRim);

      const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.044), clearLensMat);
      lens.position.set(sx * 0.054, 0.022, 0.171);
      this.glassesGroup.add(lens);

      const temple = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.012, 0.155), rimMat);
      temple.position.set(sx * 0.112, 0.026, 0.098);
      temple.rotation.y = sx * -0.18;
      this.glassesGroup.add(temple);
    }
    const gBridge = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.011, 0.014), rimMat);
    gBridge.position.set(0, 0.034, 0.172);
    this.glassesGroup.add(gBridge);
    this.glassesGroup.visible = false;
    this.headGroup.add(this.glassesGroup);

    // --- VOLUMETRIC HAIRSTYLE 4: DARK BROWN CURLY SHOULDER-LENGTH (KORIE HARIS!) ---
    this.hairCurlyGroup = new THREE.Group();
    const curlyCrown = new THREE.Mesh(
      new THREE.SphereGeometry(0.176, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    curlyCrown.scale.set(0.98, 1.14, 1.08);
    curlyCrown.position.set(0, 0.03, -0.015);
    curlyCrown.rotation.x = -0.24;
    this.hairCurlyGroup.add(curlyCrown);

    // Lush cascading cluster of 3D curls framing top, sides, and falling behind shoulders!
    const curlClusters = [
      // Top curly volume & soft bangs framing forehead
      [-0.08, 0.175, 0.06, 0.062],
      [0.0, 0.195, 0.05, 0.066],
      [0.085, 0.17, 0.06, 0.062],
      [-0.13, 0.13, 0.04, 0.06],
      [0.13, 0.13, 0.04, 0.06],
      // Left cascading curls past jaw to shoulder
      [-0.165, 0.06, 0.02, 0.064],
      [-0.175, -0.02, 0.01, 0.066],
      [-0.17, -0.105, 0.01, 0.068],
      [-0.165, -0.185, 0.02, 0.064],
      [-0.145, -0.255, 0.03, 0.056],
      // Right cascading curls past jaw to shoulder
      [0.165, 0.06, 0.02, 0.064],
      [0.175, -0.02, 0.01, 0.066],
      [0.17, -0.105, 0.01, 0.068],
      [0.165, -0.185, 0.02, 0.064],
      [0.145, -0.255, 0.03, 0.056],
      // Full curly back cascade
      [-0.11, 0.09, -0.12, 0.072],
      [0.0, 0.11, -0.14, 0.078],
      [0.11, 0.09, -0.12, 0.072],
      [-0.12, -0.03, -0.13, 0.076],
      [0.0, -0.02, -0.15, 0.082],
      [0.12, -0.03, -0.13, 0.076],
      [-0.11, -0.14, -0.12, 0.076],
      [0.0, -0.15, -0.135, 0.08],
      [0.11, -0.14, -0.12, 0.076],
      [-0.08, -0.24, -0.1, 0.068],
      [0.08, -0.24, -0.1, 0.068],
    ];
    curlClusters.forEach(([cx, cy, cz, r], i) => {
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), hairMat);
      puff.position.set(cx, cy, cz);
      puff.rotation.set(i * 0.7, i * 1.1, i * 0.5);
      puff.castShadow = true;
      this.hairCurlyGroup.add(puff);
    });
    this.headGroup.add(this.hairCurlyGroup);

    // --- VOLUMETRIC HAIRSTYLE 5: BALD WITH SILVER HORSESHOE FRINGE (CHUD!) ---
    this.hairBaldGroup = new THREE.Group();
    // Classic horseshoe fringe wrapping only the lower sides & back of the skull (leaving shiny bald top!)
    const fringeSpots = [
      [-0.145, 0.015, 0.01, 0.044],
      [-0.148, 0.02, -0.055, 0.046],
      [-0.11, 0.015, -0.125, 0.048],
      [-0.04, 0.01, -0.158, 0.05],
      [0.04, 0.01, -0.158, 0.05],
      [0.11, 0.015, -0.125, 0.048],
      [0.148, 0.02, -0.055, 0.046],
      [0.145, 0.015, 0.01, 0.044],
    ];
    fringeSpots.forEach(([fx, fy, fz, r], i) => {
      const tuft = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), hairMat);
      tuft.position.set(fx, fy, fz);
      tuft.scale.set(0.85, 0.72, 0.95);
      tuft.rotation.set(i * 0.5, i * 0.7, 0);
      this.hairBaldGroup.add(tuft);
    });
    this.headGroup.add(this.hairBaldGroup);

    // --- VOLUMETRIC HAIRSTYLE 6: JET-BLACK SPIKY HAIR (BRAD!) ---
    this.hairSpikyGroup = new THREE.Group();
    const spikyBase = new THREE.Mesh(
      new THREE.SphereGeometry(0.17, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
      hairMat
    );
    spikyBase.scale.set(0.95, 1.1, 1.05);
    spikyBase.position.set(0, 0.025, -0.015);
    spikyBase.rotation.x = -0.22;
    this.hairSpikyGroup.add(spikyBase);

    const spikeGeo = new THREE.ConeGeometry(0.036, 0.115, 6);
    const spikeSpecs = [
      // Front-top row of sharp spikes
      [-0.08, 0.2, 0.08, 0.35, 0, 0.32],
      [-0.025, 0.225, 0.09, 0.4, 0, 0.1],
      [0.035, 0.225, 0.09, 0.4, 0, -0.12],
      [0.085, 0.195, 0.075, 0.32, 0, -0.36],
      // Center crown spikes
      [-0.095, 0.195, 0.01, 0.08, 0, 0.42],
      [-0.03, 0.23, 0.015, 0.08, 0, 0.12],
      [0.035, 0.23, 0.015, 0.08, 0, -0.14],
      [0.095, 0.195, 0.01, 0.08, 0, -0.42],
      // Back crown spikes
      [-0.06, 0.19, -0.065, -0.35, 0, 0.28],
      [0.0, 0.21, -0.075, -0.4, 0, 0],
      [0.06, 0.19, -0.065, -0.35, 0, -0.28],
    ];
    spikeSpecs.forEach(([sx, sy, sz, rx, ry, rz]) => {
      const sp = new THREE.Mesh(spikeGeo, hairMat);
      sp.position.set(sx, sy, sz);
      sp.rotation.set(rx, ry, rz);
      sp.castShadow = true;
      this.hairSpikyGroup.add(sp);
    });
    this.headGroup.add(this.hairSpikyGroup);

    // Beanie hat option
    this.beanieGroup = new THREE.Group();
    const beanieCrown = new THREE.Mesh(
      new THREE.SphereGeometry(0.176, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hatMat
    );
    beanieCrown.scale.set(0.95, 1.16, 1.04);
    beanieCrown.position.y = 0.035;
    this.beanieGroup.add(beanieCrown);
    const beanieCuff = new THREE.Mesh(new THREE.TorusGeometry(0.162, 0.032, 8, 18), hatMat);
    beanieCuff.rotation.x = Math.PI / 2;
    beanieCuff.position.y = 0.068;
    this.beanieGroup.add(beanieCuff);
    this.headGroup.add(this.beanieGroup);

    // Baseball cap option
    this.capGroup = new THREE.Group();
    const capCrown = new THREE.Mesh(
      new THREE.SphereGeometry(0.176, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
      hatMat
    );
    capCrown.scale.set(0.96, 1.08, 1.05);
    capCrown.position.y = 0.042;
    this.capGroup.add(capCrown);
    const capBrim = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.022, 0.16), hatMat);
    capBrim.position.set(0, 0.064, 0.165);
    capBrim.rotation.x = 0.08;
    this.capGroup.add(capBrim);

    // Optional matte charcoal Wayfarer sunglasses perched on top of the cap brim (POSS!)
    this.hatShadesGroup = new THREE.Group();
    const hatShadesFrameMat = new THREE.MeshStandardMaterial({ color: 0x262a30, roughness: 0.42, metalness: 0.18 });
    const hatShadesLensMat = new THREE.MeshStandardMaterial({ color: 0x161c22, roughness: 0.14, metalness: 0.45 });
    const hsLeftFrame = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.056, 0.018), hatShadesFrameMat);
    hsLeftFrame.position.set(-0.058, 0.118, 0.168);
    hsLeftFrame.rotation.x = -0.34;
    this.hatShadesGroup.add(hsLeftFrame);
    const hsRightFrame = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.056, 0.018), hatShadesFrameMat);
    hsRightFrame.position.set(0.058, 0.118, 0.168);
    hsRightFrame.rotation.x = -0.34;
    this.hatShadesGroup.add(hsRightFrame);
    const hsLeftLens = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.042, 0.02), hatShadesLensMat);
    hsLeftLens.position.set(-0.058, 0.118, 0.171);
    hsLeftLens.rotation.x = -0.34;
    this.hatShadesGroup.add(hsLeftLens);
    const hsRightLens = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.042, 0.02), hatShadesLensMat);
    hsRightLens.position.set(0.058, 0.118, 0.171);
    hsRightLens.rotation.x = -0.34;
    this.hatShadesGroup.add(hsRightLens);
    const hsBridge = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.014, 0.018), hatShadesFrameMat);
    hsBridge.position.set(0, 0.128, 0.172);
    hsBridge.rotation.x = -0.34;
    this.hatShadesGroup.add(hsBridge);
    // Subtle wavy side hair tufts peeking out from under the cap
    const sideTuftGeo = new THREE.DodecahedronGeometry(0.042, 1);
    [[-0.155, 0.028, 0.01], [0.155, 0.028, 0.01], [-0.145, 0.018, -0.06], [0.145, 0.018, -0.06]].forEach(([tx, ty, tz]) => {
      const tuft = new THREE.Mesh(sideTuftGeo, hairMat);
      tuft.position.set(tx, ty, tz);
      tuft.scale.set(0.75, 0.9, 1.0);
      this.hatShadesGroup.add(tuft);
    });
    this.hatShadesGroup.visible = false;
    this.capGroup.add(this.hatShadesGroup);

    this.headGroup.add(this.capGroup);

    // Classic Kirkwood PD peaked police officer hat with shiny gold badge & glossy black visor!
    this.policeHatGroup = new THREE.Group();
    const pHatNavy = new THREE.MeshStandardMaterial({ color: 0x152036, roughness: 0.65 });
    const pHatVisorMat = new THREE.MeshStandardMaterial({ color: 0x0e1016, roughness: 0.14, metalness: 0.4 });
    const pHatBadgeMat = new THREE.MeshStandardMaterial({ color: 0xffd24c, roughness: 0.22, metalness: 0.85 });
    const pCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.162, 0.085, 18), pHatNavy);
    pCrown.position.set(0, 0.16, -0.005);
    this.policeHatGroup.add(pCrown);
    const pBand = new THREE.Mesh(new THREE.CylinderGeometry(0.164, 0.164, 0.036, 18), pHatVisorMat);
    pBand.position.set(0, 0.108, 0);
    this.policeHatGroup.add(pBand);
    const pVisor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.14), pHatVisorMat);
    pVisor.position.set(0, 0.095, 0.155);
    pVisor.rotation.x = 0.14;
    this.policeHatGroup.add(pVisor);
    const pBadge = new THREE.Mesh(new THREE.OctahedronGeometry(0.032, 0), pHatBadgeMat);
    pBadge.scale.set(0.85, 1.15, 0.35);
    pBadge.position.set(0, 0.158, 0.175);
    this.policeHatGroup.add(pBadge);
    this.policeHatGroup.visible = false;
    this.headGroup.add(this.policeHatGroup);

    // Dazed / KO orbiting twinkling stars ring
    this.dazeGroup = new THREE.Group();
    this.dazeGroup.position.y = 0.33;
    this.dazeGroup.visible = false;
    this.dazeStars = [];
    const starMatGold = new THREE.MeshBasicMaterial({ color: 0xffd94d });
    const starMatBright = new THREE.MeshBasicMaterial({ color: 0xfff8cc });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const star = new THREE.Mesh(geo.star, i % 2 === 0 ? starMatGold : starMatBright);
      star.position.set(Math.cos(a) * 0.25, 0, Math.sin(a) * 0.25);
      this.dazeGroup.add(star);
      this.dazeStars.push({ mesh: star, angle: a });
    }
    // Frothy white beer-foam mustache (revealed right after finishing the victory chug!)
    this.foamMustache = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.011, 0.052, 4, 8),
      new THREE.MeshStandardMaterial({ color: 0xfff9ec, roughness: 0.85 })
    );
    this.foamMustache.rotation.z = Math.PI / 2;
    this.foamMustache.position.set(0, -0.056, 0.168);
    this.foamMustache.visible = false;
    this.headGroup.add(this.foamMustache);

    this.headGroup.add(this.dazeGroup);

    // Dizzy / hit flying sweat droplets around temples!
    this.sweatGroup = new THREE.Group();
    this.sweatGroup.visible = false;
    this.sweatDrops = [];
    const sweatMat = new THREE.MeshBasicMaterial({
      color: 0xaeeaff,
      transparent: true,
      opacity: 0.85,
    });
    for (let i = 0; i < 3; i++) {
      const drop = new THREE.Mesh(geo.sweatDrop, sweatMat);
      this.sweatGroup.add(drop);
      this.sweatDrops.push({ mesh: drop, side: i === 1 ? -1 : 1, phase: i * 2.1 });
    }
    this.headGroup.add(this.sweatGroup);

    // Arms helper (smoother shoulder/elbow proportions, sleeve cuffs, contoured fists & windup telegraph aura!)
    const makeArm = (side) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.245, 0.46, 0);
      this.torso.add(shoulder);

      const upper = new THREE.Mesh(geo.upperArm, shirtMat);
      upper.position.y = -0.14;
      upper.castShadow = true;
      shoulder.add(upper);

      // Crisp short-sleeve cuff ring
      const cuff = new THREE.Mesh(geo.sleeveCuff, trimMat);
      cuff.position.y = -0.22;
      shoulder.add(cuff);

      // Sculpted muscular bicep peak & deltoid bulge (for jacked fighters like LIL RO!)
      const bicep = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), skinMat);
      bicep.scale.set(1.06, 1.32, 1.16);
      bicep.position.set(side * 0.022, -0.155, 0.036);
      bicep.castShadow = true;
      bicep.visible = false;
      shoulder.add(bicep);

      const deltoid = new THREE.Mesh(new THREE.SphereGeometry(0.086, 12, 10), shirtMat);
      deltoid.scale.set(1.12, 1.04, 1.08);
      deltoid.position.set(side * 0.028, -0.02, 0);
      deltoid.castShadow = true;
      deltoid.visible = false;
      shoulder.add(deltoid);

      const elbow = new THREE.Group();
      elbow.position.y = -0.275;
      shoulder.add(elbow);

      // Smooth rounded elbow joint cap
      const elbowCap = new THREE.Mesh(geo.elbowJoint, skinMat);
      elbow.add(elbowCap);

      const fore = new THREE.Mesh(geo.foreArm, skinMat);
      fore.position.y = -0.13;
      fore.castShadow = true;
      elbow.add(fore);

      // Contoured fist + thumb nub
      const fist = new THREE.Mesh(geo.fist, skinMat);
      fist.scale.set(1.04, 0.96, 1.12);
      fist.position.y = -0.258;
      elbow.add(fist);

      const thumb = new THREE.Mesh(geo.thumb, skinMat);
      thumb.position.set(-side * 0.044, -0.246, 0.032);
      thumb.rotation.set(0.4, 0, side * 0.55);
      elbow.add(thumb);

      // Unmistakable attack windup telegraph glow aura around the striking fist!
      const windupAura = new THREE.Mesh(geo.windupAura, windupMat);
      windupAura.position.y = -0.258;
      windupAura.visible = false;
      elbow.add(windupAura);

      return { shoulder, elbow, fist, upper, fore, cuff, bicep, deltoid, windupAura };
    };

    this.leftArm = makeArm(-1);
    this.rightArm = makeArm(1);

    // Realistic heavy translucent 16oz pub pint glass (clear outer glass + draining golden beer + frothy foam + pour stream!)
    this.heldPint = new THREE.Group();

    const pintGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.06,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const pintBaseMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6f2f8,
      roughness: 0.08,
      metalness: 0.1,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.55,
    });

    // Clear outer tapered shaker pint shell (stays full size while beer drains inside!)
    const glassShell = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.041, 0.21, 16, 1, true), pintGlassMat);
    glassShell.position.y = 0.065;
    this.heldPint.add(glassShell);

    // Thick heavy glass pub base
    const glassBase = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.039, 0.026, 16), pintBaseMat);
    glassBase.position.y = -0.027;
    this.heldPint.add(glassBase);

    // Specular glass lip rim ring
    const glassRim = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.004, 8, 20), pintBaseMat);
    glassRim.rotation.x = Math.PI / 2;
    glassRim.position.y = 0.17;
    this.heldPint.add(glassRim);

    // Inner glowing golden lager liquid (drains cleanly from bottom anchor!)
    const cup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.049, 0.036, 0.162, 14),
      new THREE.MeshStandardMaterial({
        color: 0xf5b32e,
        emissive: 0x704200,
        emissiveIntensity: 0.32,
        roughness: 0.14,
        metalness: 0.05,
      })
    );
    cup.position.y = 0.064;
    this.heldPint.add(cup);
    this.heldPintBeer = cup;

    // Creamy white frothy beer head + bubbly foam collar riding on top of liquid!
    const foam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.049, 0.034, 14),
      new THREE.MeshStandardMaterial({ color: 0xfff8e8, roughness: 0.85 })
    );
    foam.position.y = 0.152;
    this.heldPint.add(foam);
    this.heldPintFoam = foam;

    // Shimmering amber pour stream flowing out of the pint rim into the mouth during chug!
    const pourStream = new THREE.Mesh(
      new THREE.CylinderGeometry(0.011, 0.018, 0.085, 8),
      new THREE.MeshStandardMaterial({
        color: 0xf7be3e,
        emissive: 0x7a4800,
        emissiveIntensity: 0.35,
        roughness: 0.12,
        transparent: true,
        opacity: 0.88,
      })
    );
    pourStream.position.set(0, 0.195, -0.025);
    pourStream.rotation.x = -0.45;
    pourStream.visible = false;
    this.heldPint.add(pourStream);
    this.heldPintStream = pourStream;

    this.heldPint.position.set(0, -0.26, 0.06);
    this.heldPint.rotation.x = Math.PI / 2;
    this.heldPint.visible = false;
    this.rightArm.elbow.add(this.heldPint);
    this.chugTimer = 0;

    // Pickup wooden baseball bat prop held in right hand!
    this.heldBat = new THREE.Group();
    const hBatWood = new THREE.MeshStandardMaterial({ color: 0xdca96c, roughness: 0.35 });
    const hBatGrip = new THREE.MeshStandardMaterial({ color: 0x1a1a1e, roughness: 0.85 });
    const hBatBand = new THREE.MeshStandardMaterial({ color: 0xc82424, roughness: 0.4 });

    const hHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.018, 0.28, 10), hBatGrip);
    hHandle.position.y = 0.08;
    this.heldBat.add(hHandle);

    const hBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.021, 0.72, 12), hBatWood);
    hBarrel.position.y = 0.56;
    hBarrel.castShadow = true;
    this.heldBat.add(hBarrel);

    const hTip = new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 8), hBatWood);
    hTip.position.y = 0.92;
    this.heldBat.add(hTip);

    const hBand = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.028, 0.06, 10), hBatBand);
    hBand.position.y = 0.44;
    this.heldBat.add(hBand);

    this.heldBat.position.set(0, -0.26, 0.04);
    this.heldBat.rotation.set(Math.PI * 0.48, 0, -0.12);
    this.heldBat.visible = false;
    this.rightArm.elbow.add(this.heldBat);
    this.hasBat = false;

    // Smashable longneck beer bottle held by the neck in right hand!
    this.heldBottle = new THREE.Group();
    const hbGlassMat = new THREE.MeshStandardMaterial({
      color: 0x8f4d18,
      emissive: 0x3b1d04,
      emissiveIntensity: 0.35,
      roughness: 0.14,
      metalness: 0.15,
    });
    const hbLabelMat = new THREE.MeshStandardMaterial({ color: 0xf4ecd8, roughness: 0.7 });
    const hbNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.022, 0.11, 8), hbGlassMat);
    hbNeck.position.y = 0.05;
    this.heldBottle.add(hbNeck);
    const hbBody = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.17, 10), hbGlassMat);
    hbBody.position.y = 0.18;
    hbBody.castShadow = true;
    this.heldBottle.add(hbBody);
    const hbLabel = new THREE.Mesh(new THREE.CylinderGeometry(0.0375, 0.0375, 0.075, 10), hbLabelMat);
    hbLabel.position.y = 0.18;
    this.heldBottle.add(hbLabel);
    this.heldBottle.position.set(0, -0.26, 0.05);
    this.heldBottle.rotation.set(Math.PI * 0.48, 0, -0.08);
    this.heldBottle.visible = false;
    this.rightArm.elbow.add(this.heldBottle);
    this.heldBottleGlassMat = hbGlassMat;
    this.hasBottle = false;
    this.bottleTint = 0xc97b28;

    // Throwable steel-tip pub dart poised in right hand!
    this.heldDart = new THREE.Group();
    const hdSteel = new THREE.MeshStandardMaterial({ color: 0xe6edf5, roughness: 0.18, metalness: 0.92 });
    const hdBrass = new THREE.MeshStandardMaterial({ color: 0xe8c156, roughness: 0.25, metalness: 0.85 });
    const hdFinMat = new THREE.MeshStandardMaterial({
      color: 0xff3b47,
      emissive: 0xaa1622,
      emissiveIntensity: 0.5,
      side: THREE.DoubleSide,
    });
    const hdTip = new THREE.Mesh(new THREE.ConeGeometry(0.01, 0.075, 6), hdSteel);
    hdTip.position.y = 0.12;
    this.heldDart.add(hdTip);
    const hdBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.011, 0.11, 8), hdBrass);
    hdBarrel.position.y = 0.03;
    this.heldDart.add(hdBarrel);
    const hdFinA = new THREE.Mesh(new THREE.PlaneGeometry(0.065, 0.075), hdFinMat);
    hdFinA.position.y = -0.055;
    this.heldDart.add(hdFinA);
    const hdFinB = new THREE.Mesh(new THREE.PlaneGeometry(0.065, 0.075), hdFinMat);
    hdFinB.rotation.y = Math.PI / 2;
    hdFinB.position.y = -0.055;
    this.heldDart.add(hdFinB);
    this.heldDart.position.set(0, -0.26, 0.06);
    this.heldDart.rotation.set(Math.PI * 0.5, 0, 0);
    this.heldDart.visible = false;
    this.rightArm.elbow.add(this.heldDart);
    this.dartsLeft = 0;

    // Legs helper (smooth knee joint caps, crisp pant cuffs, 2-tone sneakers with rubber soles!)
    const makeLeg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.11, -0.06, 0);
      this.hips.add(hip);

      const thigh = new THREE.Mesh(geo.thigh, pantsMat);
      thigh.position.y = -0.2;
      thigh.castShadow = true;
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.y = -0.395;
      hip.add(knee);

      // Rounded knee joint cap for seamless seated/dodging bends
      const kneeCap = new THREE.Mesh(geo.kneeJoint, pantsMat);
      knee.add(kneeCap);

      const shin = new THREE.Mesh(geo.shin, pantsMat);
      shin.position.y = -0.185;
      shin.castShadow = true;
      knee.add(shin);

      // Crisp pant leg ankle cuff
      const ankleCuff = new THREE.Mesh(geo.ankleCuff, pantsMat);
      ankleCuff.position.y = -0.33;
      knee.add(ankleCuff);

      // 2-tone sneaker with off-white rubber midsole, rounded toe-cap & heel collar
      const shoe = new THREE.Group();
      shoe.position.set(0, -0.39, 0.042);

      const sole = new THREE.Mesh(geo.shoeSole, soleMat);
      sole.position.set(0, -0.029, 0.004);
      sole.castShadow = true;
      shoe.add(sole);

      const upperShoe = new THREE.Mesh(geo.shoeUpper, shoeMat);
      upperShoe.position.set(0, 0.012, -0.008);
      upperShoe.castShadow = true;
      shoe.add(upperShoe);

      const toeCap = new THREE.Mesh(geo.shoeToe, shoeMat);
      toeCap.scale.set(0.98, 0.56, 1.08);
      toeCap.position.set(0, 0.004, 0.088);
      shoe.add(toeCap);

      const heelCollar = new THREE.Mesh(geo.shoeHeel, soleMat);
      heelCollar.position.set(0, 0.036, -0.084);
      shoe.add(heelCollar);

      knee.add(shoe);

      return { hip, knee, shoe };
    };

    this.leftLeg = makeLeg(-1);
    this.rightLeg = makeLeg(1);
  }

  applyProfile(profile) {
    this.profile = { ...this.profile, ...profile };
    const p = this.profile;

    this.materials.skinMat.color.set(p.skinTone || '#e6b896');
    this.materials.pantsMat.color.set(p.pantsColor || '#484d57');
    this.materials.shoeMat.color.set(p.shoeColor || '#d9d4c7');
    this.materials.hairMat.color.set(p.hairColor || '#2a1f1a');
    this.materials.beardMat.color.set(p.beardColor || p.hairColor || '#3b2416');
    this.materials.hatMat.color.set(p.hatColor || '#1d2128');

    // Keep cuffs/collar/hem/pocket trim subtly darker than shirt base color for crisp tailoring!
    this.materials.trimMat.color.set(p.shirtColor || '#2d5a3b').multiplyScalar(0.76);

    // Shirt color, procedural plaid pattern, or graphic tank top!
    if (this.materials.shirtMat.map) {
      this.materials.shirtMat.map.dispose();
      this.materials.shirtMat.map = null;
    }
    if (p.shirtPattern === 'plaid') {
      this.materials.shirtMat.color.set('#ffffff');
      this.materials.shirtMat.map = createPlaidShirtTexture(
        p.shirtColor || '#566847',
        p.plaidDark || '#2c3824',
        p.plaidLight || '#7d9069'
      );
    } else if (p.shirtPattern === 'graphic') {
      this.materials.shirtMat.color.set('#ffffff');
      this.materials.shirtMat.map = createGraphicShirtTexture(
        p.shirtColor || '#f2f0ea',
        p.graphicText || 'WISCONSIN',
        p.graphicColor || '#b31b24'
      );
    } else if (p.shirtPattern === 'yasss') {
      this.materials.shirtMat.color.set('#ffffff');
      this.materials.shirtMat.map = createYasssShirtTexture();
    } else if (p.shirtPattern === 'tour') {
      this.materials.shirtMat.color.set('#ffffff');
      this.materials.shirtMat.map = createTourCrewneckTexture();
    } else if (p.shirtPattern === 'rams') {
      this.materials.shirtMat.color.set('#ffffff');
      this.materials.shirtMat.map = createRamsJerseyTexture();
    } else if (p.shirtPattern === 'salomon') {
      this.materials.shirtMat.color.set('#ffffff');
      this.materials.shirtMat.map = createRunningVestTexture();
    } else if (p.shirtPattern === 'walla_qzip') {
      this.materials.shirtMat.color.set('#ffffff');
      this.materials.shirtMat.map = createWallaQuarterZipTexture();
    } else if (p.shirtPattern === 'police') {
      this.materials.shirtMat.color.set('#ffffff');
      this.materials.shirtMat.map = createPoliceUniformTexture();
    } else if (p.shirtPattern === 'speckle') {
      this.materials.shirtMat.color.set('#ffffff');
      this.materials.shirtMat.map = createSpeckleShirtTexture(
        p.shirtColor || '#3a1b2c',
        p.speckleDot || '#d6b8c4',
        p.speckleAccent || '#70344e'
      );
    } else {
      this.materials.shirtMat.color.set(p.shirtColor || '#2d5a3b');
    }
    this.materials.shirtMat.needsUpdate = true;

    // Sleeveless tank top OR jacked muscular arms (bare bulging biceps like LIL RO!)
    const showBareUpper = Boolean(p.sleeveless || p.muscular);
    const armUpperMat = showBareUpper ? this.materials.skinMat : this.materials.shirtMat;
    this.leftArm.upper.material = armUpperMat;
    this.rightArm.upper.material = armUpperMat;
    this.leftArm.cuff.visible = !p.sleeveless;
    this.rightArm.cuff.visible = !p.sleeveless;
    this.shoulderCaps.forEach((cap) => {
      cap.material = p.sleeveless ? this.materials.skinMat : this.materials.shirtMat;
    });

    // Sculpted big biceps, pumped forearms, & broad muscular chest (LIL RO!)
    const isMuscular = Boolean(p.muscular);
    [this.leftArm, this.rightArm].forEach((arm, idx) => {
      const side = idx === 0 ? -1 : 1;
      arm.bicep.visible = isMuscular;
      arm.deltoid.visible = isMuscular;
      arm.deltoid.material = p.sleeveless ? this.materials.skinMat : this.materials.shirtMat;
      arm.shoulder.position.x = side * (isMuscular ? 0.285 : 0.245);
      arm.upper.scale.set(isMuscular ? 1.48 : 1.0, 1.0, isMuscular ? 1.48 : 1.0);
      arm.fore.scale.set(isMuscular ? 1.32 : 1.0, 1.0, isMuscular ? 1.32 : 1.0);
      arm.fist.scale.set(isMuscular ? 1.24 : 1.04, isMuscular ? 1.15 : 0.96, isMuscular ? 1.3 : 1.12);
      arm.cuff.position.y = isMuscular ? -0.075 : -0.22;
      arm.cuff.scale.set(isMuscular ? 1.42 : 1.0, 1.0, isMuscular ? 1.42 : 1.0);
    });

    // Show tailored collar lapels, quarter-zip placket & pocket on non-graphic, non-sleeveless male shirts
    const showShirtDetails = !p.sleeveless && p.shirtPattern !== 'graphic' && p.gender !== 'female';
    this.shirtDetailsGroup.visible = showShirtDetails;

    // Feminine slightly slimmer proportions OR muscular broad chest!
    if (p.gender === 'female') {
      this.chestMesh.scale.set(0.86, 1.0, 0.94);
      this.shirtHem.scale.set(0.86, 1.0, 0.94);
    } else if (isMuscular) {
      this.chestMesh.scale.set(1.16, 1.05, 1.16);
      this.shirtHem.scale.set(0.98, 1.0, 1.02);
    } else {
      this.chestMesh.scale.set(1.0, 1.0, 1.0);
      this.shirtHem.scale.set(1.0, 1.0, 1.0);
    }

    // Heavyweight rounded belly visibility (BRAD & MULESY!)
    if (p.belly) {
      const bs = typeof p.belly === 'number' ? p.belly : 1.0;
      this.bellyMesh.visible = true;
      this.bellyMesh.scale.set(1.06 * bs, 0.92 * bs, 0.98 * bs);
      this.bellyMesh.position.set(0, 0.16, 0.075 + bs * 0.02);
    } else {
      this.bellyMesh.visible = false;
    }

    // Volumetric 3D beard, chinstrap, sunglasses & clear glasses visibility
    this.beardGroup.visible = Boolean(p.beard && p.gender !== 'female');
    this.chinstrapGroup.visible = Boolean(p.chinstrap && !p.beard && p.gender !== 'female');
    this.sunglassesGroup.visible = Boolean(p.sunglasses);
    this.glassesGroup.visible = Boolean(p.glasses && !p.sunglasses);

    // Hat & volumetric 3D hairstyle visibility
    const hasHat = p.hat === 'beanie' || p.hat === 'cap' || p.hat === 'police';
    this.beanieGroup.visible = p.hat === 'beanie';
    this.capGroup.visible = p.hat === 'cap';
    if (this.policeHatGroup) {
      this.policeHatGroup.visible = p.hat === 'police';
    }
    this.capGroup.rotation.y = p.hatBackwards ? Math.PI : 0;
    if (this.hatShadesGroup) {
      this.hatShadesGroup.visible = p.hat === 'cap' && Boolean(p.hatShades);
    }

    const style = p.hairStyle || 'short';
    this.hairCurlyGroup.visible = !hasHat && style === 'curly';
    this.hairSweptGroup.visible = !hasHat && style === 'swept';
    this.hairWavyGroup.visible = !hasHat && style === 'wavy';
    this.hairBaldGroup.visible = !hasHat && style === 'bald';
    this.hairSpikyGroup.visible = !hasHat && style === 'spiky';
    this.hairShortGroup.visible =
      !hasHat &&
      style !== 'curly' &&
      style !== 'swept' &&
      style !== 'wavy' &&
      style !== 'bald' &&
      style !== 'spiky';

    // Height & build scaling (keep head naturally proportioned even on tall/lean or stocky builds)
    const h = p.height || 1.0;
    const b = p.build || 1.0;
    this.root.scale.set(b, h, b);
    const avg = (h + b) * 0.5;
    this.headGroup.scale.set(avg / b, avg / h, avg / b);

    // Face texture (stylized OR uploaded buddy photo mapped onto sculpted 3D anatomy!)
    if (this.materials.faceMat.map) {
      this.materials.faceMat.map.dispose();
    }
    this.materials.faceMat.map = createFaceTexture(p);
    this.materials.faceMat.needsUpdate = true;
  }

  /**
   * Explicitly toggle attack windup telegraph glow on fist & shoulder.
   * Also activates automatically for enemy/AI punches during early windup!
   */
  setWindupGlow(active, side = 'both') {
    this.manualWindupGlow = Boolean(active);
    this.manualWindupSide = side;
    if (!active) {
      this._applyWindupVisuals(false, 'both', 0);
    }
  }

  _applyWindupVisuals(active, side, pulse) {
    const showLeft = active && (side === 'left' || side === 'both');
    const showRight = active && (side === 'right' || side === 'both');
    this.leftArm.windupAura.visible = showLeft;
    this.rightArm.windupAura.visible = showRight;
    this.shoulderGlints[0].visible = showLeft;
    this.shoulderGlints[1].visible = showRight;

    if (active) {
      const s = 1.0 + pulse * 0.42;
      this.leftArm.windupAura.scale.setScalar(s);
      this.rightArm.windupAura.scale.setScalar(s);
      this.shoulderGlints[0].scale.setScalar(0.95 + pulse * 0.25);
      this.shoulderGlints[1].scale.setScalar(0.95 + pulse * 0.25);
      // Shift briskly between crimson & fiery amber so it pops on mobile & desktop!
      this.materials.windupMat.color.setHex(pulse > 0.55 ? 0xffae2b : 0xff3b1f);
      this.materials.windupMat.opacity = 0.48 + pulse * 0.38;
    } else {
      this.materials.windupMat.opacity = 0;
    }
  }

  getHeadWorldPosition(out = new THREE.Vector3()) {
    this.headGroup.getWorldPosition(out);
    out.y += 0.35;
    return out;
  }

  getRightHandWorldPosition(out = new THREE.Vector3()) {
    this.rightArm.fist.getWorldPosition(out);
    return out;
  }

  resetForMatch(x, z, facing = 0) {
    this.hp = this.maxHp;
    this.daze = 0;
    this.isDazed = false;
    this.dazeTimer = 0;
    this.state = 'idle';
    this.stateTimer = 0;
    this.comboStep = 0;
    this.comboResetTimer = 0;
    this.attackHasHit = false;
    this.hitFlashTimer = 0;
    this.invulnTimer = 0;
    this.cheerTimer = 0;
    this.manualWindupGlow = false;
    this.manualWindupSide = 'both';
    this._applyWindupVisuals(false, 'both', 0);

    this.materials.shirtMat.emissive.setHex(0x000000);
    this.materials.shirtMat.emissiveIntensity = 0;

    this.velocity.set(0, 0, 0);
    this.position.set(x, 0, z);
    this.facingAngle = facing;
    this.targetFacing = facing;
    this.root.position.copy(this.position);
    this.root.rotation.set(0, facing, 0);

    this.hips.position.y = 0.92;
    this.hips.rotation.set(0, 0, 0);
    this.torso.rotation.set(0, 0, 0);
    this.headGroup.rotation.set(0, 0, 0);

    this.dazeGroup.visible = false;
    this.dazeGroup.rotation.set(0, 0, 0);
    this.sweatGroup.visible = false;

    this.chugTimer = 0;
    this.heldPint.position.set(0, -0.26, 0.06);
    this.heldPint.rotation.set(Math.PI / 2, 0, 0);
    this.heldPintBeer.visible = true;
    this.heldPintBeer.scale.y = 1;
    this.heldPintBeer.position.y = 0.064;
    this.heldPintFoam.visible = true;
    this.heldPintFoam.scale.set(1, 1, 1);
    this.heldPintFoam.position.y = 0.152;
    if (this.heldPintStream) this.heldPintStream.visible = false;
    if (this.foamMustache) this.foamMustache.visible = false;
  }

  triggerHitFlash() {
    this.hitFlashTimer = 0.14;
    this.materials.shirtMat.emissive.setHex(0x883322);
    this.materials.shirtMat.emissiveIntensity = 0.85;
  }

  updateAnimation(dt, elapsed) {
    if (this.hitFlashTimer > 0) {
      this.hitFlashTimer -= dt;
      if (this.hitFlashTimer <= 0) {
        this.materials.shirtMat.emissive.setHex(0x000000);
        this.materials.shirtMat.emissiveIntensity = 0;
      }
    }

    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.comboResetTimer > 0) {
      this.comboResetTimer -= dt;
      if (this.comboResetTimer <= 0) this.comboStep = 0;
    }

    if (this.state !== 'knockdown' && this.state !== 'ko' && this.state !== 'seated' && this.state !== 'bar_dance') {
      let diff = this.targetFacing - this.facingAngle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.facingAngle += diff * Math.min(1, dt * 14);
    }
    this.root.position.copy(this.position);
    this.root.rotation.y = this.facingAngle;

    // Knockout / Dazed orbiting twinkling stars ring + dizzy flying sweat beads!
    const showKOStars = this.state === 'ko';
    const showDazeStars = this.isDazed && !showKOStars;
    this.dazeGroup.visible = showDazeStars || showKOStars;
    if (this.dazeGroup.visible) {
      const spinSpeed = showKOStars ? 2.4 : 5.4;
      this.dazeGroup.rotation.y += dt * spinSpeed;
      this.dazeGroup.rotation.z = Math.sin(elapsed * (showKOStars ? 2.1 : 4.2)) * 0.16;
      this.dazeGroup.position.y = showKOStars ? 0.26 : 0.33;
      for (let i = 0; i < this.dazeStars.length; i++) {
        const st = this.dazeStars[i];
        const tw = 0.8 + Math.sin(elapsed * 9.5 + i * 1.4) * 0.32;
        st.mesh.scale.setScalar(showKOStars ? tw * 0.88 : tw);
        st.mesh.position.y = Math.sin(elapsed * 6.0 + st.angle * 2) * 0.032;
        st.mesh.rotation.y += dt * 4.5;
      }
    }

    const showSweat = this.isDazed || this.state === 'hit' || this.state === 'knockdown';
    this.sweatGroup.visible = showSweat;
    if (showSweat) {
      for (let i = 0; i < this.sweatDrops.length; i++) {
        const d = this.sweatDrops[i];
        const cyc = (elapsed * 2.6 + d.phase) % 1.0;
        const arcX = d.side * (0.145 + cyc * 0.16);
        const arcY = 0.08 + Math.sin(cyc * Math.PI) * 0.13 - cyc * 0.08;
        const arcZ = 0.07 + Math.sin(d.phase) * 0.04;
        d.mesh.position.set(arcX, arcY, arcZ);
        d.mesh.rotation.z = -d.side * (0.45 + cyc * 1.3);
        const sc = Math.sin(cyc * Math.PI);
        d.mesh.scale.setScalar(Math.max(0.01, sc));
      }
    }

    // Automatic enemy punch windup telegraph glow (or explicit setWindupGlow override!)
    const autoWindup =
      this.profile.role !== 'player' &&
      this.state === 'punch' &&
      !this.attackHasHit &&
      this.stateTimer > 0.21;
    const windupOn = this.manualWindupGlow || autoWindup;
    if (windupOn) {
      const side = this.manualWindupGlow
        ? this.manualWindupSide
        : this.comboStep === 1
          ? 'left'
          : 'right';
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * 34.0);
      this._applyWindupVisuals(true, side, pulse);
    } else if (this.materials.windupMat.opacity > 0) {
      this._applyWindupVisuals(false, 'both', 0);
    }

    const speed = Math.hypot(this.velocity.x, this.velocity.z);
    const lerp = Math.min(1, dt * 14);

    let hipsY = 0.92;
    let hipsRotX = 0;
    let hipsRotZ = 0;
    let torsoRotX = 0.05;
    let torsoRotY = 0;
    let headRotX = 0;
    let headRotY = 0;
    let headRotZ = 0;
    let lArmX = -0.65;
    let lArmZ = 0.2;
    let lElbowX = -1.25;
    let rArmX = -0.75;
    let rArmZ = -0.2;
    let rElbowX = -1.35;
    let lLegX = 0;
    let lKneeX = 0.08;
    let rLegX = 0;
    let rKneeX = 0.08;

    if (this.state === 'bar_dance') {
      // Energetic bar-top party dancing (EMILY!) with rhythmic bounce, waving arms & joyful twirls!
      const beat = elapsed * 8.4;
      const bounce = Math.abs(Math.sin(beat));
      const sway = Math.sin(beat * 0.5);
      const twirlCycle = elapsed % 5.5;
      const twirlAngle = twirlCycle > 4.4 ? ((twirlCycle - 4.4) / 1.1) * Math.PI * 2 : 0;
      this.facingAngle = sway * 0.35 + twirlAngle;
      this.root.rotation.y = this.facingAngle;

      hipsY = 0.89 + bounce * 0.085;
      hipsRotZ = sway * 0.14;
      torsoRotX = -0.05 + Math.sin(beat) * 0.08;
      torsoRotY = sway * 0.32;
      headRotX = -0.06 + Math.sin(beat) * 0.12;
      headRotY = -sway * 0.24;
      headRotZ = sway * 0.16;

      // Both hands up in the air pumping & waving to the jukebox!
      lArmX = -2.45 + Math.sin(beat) * 0.35;
      lArmZ = 0.42 + sway * 0.28;
      lElbowX = -0.45 - Math.cos(beat) * 0.35;

      rArmX = -2.45 - Math.sin(beat) * 0.35;
      rArmZ = -0.42 + sway * 0.28;
      rElbowX = -0.45 + Math.cos(beat) * 0.35;

      // Rhythmic knee bounce & step-tap on the varnished oak bar!
      lLegX = -0.18 + Math.max(0, Math.sin(beat)) * 0.36;
      lKneeX = 0.26 + Math.max(0, -Math.sin(beat)) * 0.32;
      rLegX = -0.18 + Math.max(0, -Math.sin(beat)) * 0.36;
      rKneeX = 0.26 + Math.max(0, Math.sin(beat)) * 0.32;
    } else if (this.state === 'chug') {
      // Realistic 5-phase close-up victory beer chug: Toast -> Rim-to-Lips -> Deep Gulp Drain -> Mouth Wipe -> Empty Glass Hoist!
      this.chugTimer += dt;
      const t = this.chugTimer;
      const smooth = (x) => {
        const c = Math.max(0, Math.min(1, x));
        return c * c * (3 - 2 * c);
      };

      if (t < 0.65) {
        // Phase 1: Raise full foaming pint forward in a confident toast ("CHEERS KIRKWOOD!")
        const p = smooth(t / 0.45);
        hipsY = 0.92;
        torsoRotX = -0.04 * p;
        torsoRotY = -0.08 * p;
        headRotX = -0.06 * p;
        headRotY = 0.06 * p;
        rArmX = -1.32 * p - 0.65 * (1 - p);
        rArmZ = -0.08;
        rElbowX = -0.78 * p - 1.1 * (1 - p);
        lArmX = -0.35;
        lArmZ = 0.24;
        lElbowX = -0.85;
        this.heldPint.position.set(0, -0.26, 0.06);
        this.heldPint.rotation.set(Math.PI * 0.56, 0, 0);
        if (this.heldPintStream) this.heldPintStream.visible = false;
        if (this.foamMustache) this.foamMustache.visible = false;
      } else if (t < 1.05) {
        // Phase 2: Smoothly bring right hand INWARD so pint glass rim presses directly against the lips!
        const p = smooth((t - 0.65) / 0.4);
        hipsY = 0.92;
        torsoRotX = THREE.MathUtils.lerp(-0.04, -0.1, p);
        torsoRotY = THREE.MathUtils.lerp(-0.08, -0.12, p);
        headRotX = THREE.MathUtils.lerp(-0.06, -0.24, p);
        headRotY = THREE.MathUtils.lerp(0.06, 0.1, p);
        rArmX = THREE.MathUtils.lerp(-1.32, -1.06, p);
        rArmZ = THREE.MathUtils.lerp(-0.08, -0.44, p); // Negative Z swings right arm INWARD to mouth!
        rElbowX = THREE.MathUtils.lerp(-0.78, -1.78, p);
        lArmX = THREE.MathUtils.lerp(-0.35, -1.15, p);
        lArmZ = THREE.MathUtils.lerp(0.24, 0.38, p);
        lElbowX = THREE.MathUtils.lerp(-0.85, -0.75, p);
        this.heldPint.position.set(THREE.MathUtils.lerp(0, -0.045, p), -0.255, THREE.MathUtils.lerp(0.06, 0.085, p));
        this.heldPint.rotation.set(THREE.MathUtils.lerp(Math.PI * 0.56, Math.PI * 0.72, p), 0, THREE.MathUtils.lerp(0, -0.18, p));
        if (this.heldPintStream) this.heldPintStream.visible = false;
      } else if (t < 2.9) {
        // Phase 3: Deep realistic chug! Head tilts back skyward as pint tips up & golden beer visibly drains inside clear glass!
        const chugFrac = smooth((t - 1.05) / 1.85);
        // Realistic rhythmic swallow gulps (~3 gulps/sec) with distinct swallow pulse
        const swallowWave = Math.sin((t - 1.05) * 16.5);
        const gulp = Math.pow(Math.max(0, swallowWave), 2);

        hipsY = 0.92 - chugFrac * 0.015 + gulp * 0.012;
        torsoRotX = -0.12 - chugFrac * 0.16 + gulp * 0.025;
        torsoRotY = -0.1;
        headRotX = -0.28 - chugFrac * 0.52 + gulp * 0.085; // Tilts head back progressively to ~46°!
        headRotY = 0.08;

        // Right arm tracks the rising head & progressively tips the pint glass steeper toward upside-down!
        rArmX = -1.08 - chugFrac * 0.44 + gulp * 0.04;
        rArmZ = -0.44 - chugFrac * 0.05;
        rElbowX = -1.76 + chugFrac * 0.24;

        // Left fist pumps excitedly in rhythm with each gulp!
        lArmX = -1.45 - Math.sin((t - 1.05) * 9.5) * 0.28;
        lArmZ = 0.42;
        lElbowX = -0.65;

        // Tip clear pint glass progressively higher so the bottom points toward the ceiling at the end!
        this.heldPint.position.set(-0.048, -0.255, 0.09);
        this.heldPint.rotation.set(Math.PI * (0.74 + chugFrac * 0.44), 0, -0.2);

        // Drain golden lager cleanly INSIDE the full-size transparent pint glass!
        const remain = Math.max(0.02, 1 - chugFrac * 0.98);
        this.heldPintBeer.visible = remain > 0.04;
        this.heldPintBeer.scale.y = remain;
        this.heldPintBeer.position.y = -0.014 + remain * 0.081;
        this.heldPintFoam.position.y = -0.008 + remain * 0.16;
        this.heldPintFoam.scale.set(0.84 + remain * 0.16, Math.max(0.35, remain), 0.84 + remain * 0.16);

        // Shimmering pour stream into the lips while liquid remains!
        if (this.heldPintStream) {
          this.heldPintStream.visible = remain > 0.08;
          this.heldPintStream.scale.set(0.85 + gulp * 0.3, 1, 0.85 + gulp * 0.3);
        }
        if (this.foamMustache) {
          this.foamMustache.visible = chugFrac > 0.45;
        }
      } else if (t < 3.45) {
        // Phase 4: Satisfied "AHHHH!" — lower empty clear glass & wipe beer foam off mouth with left forearm!
        const p = smooth((t - 2.9) / 0.55);
        const wipe = Math.sin(p * Math.PI);
        hipsY = 0.92;
        torsoRotX = THREE.MathUtils.lerp(-0.26, -0.04, p);
        torsoRotY = wipe * 0.16;
        headRotX = THREE.MathUtils.lerp(-0.75, -0.08, p);
        headRotY = -wipe * 0.22;

        // Right arm lowers empty gleaming glass down to chest/side
        rArmX = THREE.MathUtils.lerp(-1.5, -0.65, p);
        rArmZ = THREE.MathUtils.lerp(-0.48, -0.2, p);
        rElbowX = THREE.MathUtils.lerp(-1.52, -1.05, p);

        // Left forearm sweeps cleanly across mouth to wipe the foam mustache!
        lArmX = THREE.MathUtils.lerp(-1.45, -1.18, wipe);
        lArmZ = THREE.MathUtils.lerp(0.42, 0.52, wipe);
        lElbowX = THREE.MathUtils.lerp(-0.65, -1.68, wipe);

        this.heldPint.position.set(0, -0.26, 0.06);
        this.heldPint.rotation.set(THREE.MathUtils.lerp(Math.PI * 1.1, Math.PI * 0.5, p), 0, 0);
        this.heldPintBeer.visible = false;
        this.heldPintFoam.scale.set(0.82, 0.28, 0.82);
        this.heldPintFoam.position.y = -0.008;
        if (this.heldPintStream) this.heldPintStream.visible = false;
        if (this.foamMustache) this.foamMustache.visible = p < 0.6;
      } else {
        // Phase 5: Triumphant Empty-Pint Sky Hoist & Victory Roar!
        const pump = Math.sin((t - 3.45) * 7.5);
        hipsY = 0.94 + Math.abs(pump) * 0.028;
        torsoRotX = -0.08;
        torsoRotY = 0;
        headRotX = -0.14;
        headRotY = 0;
        rArmX = -2.48 + pump * 0.16;
        rArmZ = -0.38;
        rElbowX = -0.25;
        lArmX = -2.42 - pump * 0.18;
        lArmZ = 0.44;
        lElbowX = -0.28;
        this.heldPint.position.set(0, -0.26, 0.06);
        this.heldPint.rotation.set(Math.PI * 0.5, 0, 0);
        this.heldPintBeer.visible = false;
        this.heldPintFoam.scale.set(0.82, 0.28, 0.82);
        this.heldPintFoam.position.y = -0.008;
        if (this.heldPintStream) this.heldPintStream.visible = false;
        if (this.foamMustache) this.foamMustache.visible = false;
      }
    } else if (this.state === 'seated') {
      const breathe = Math.sin(elapsed * 2.1 + this.idlePhase);
      const lookWave = Math.sin(elapsed * 0.62 + this.idlePhase * 1.7);
      const sipWave = Math.max(0, Math.sin(elapsed * 0.45 + this.idlePhase * 2.3) - 0.72) * 2.4;
      hipsY = 0.62 + breathe * 0.008;
      torsoRotX = -0.04 + breathe * 0.035;
      torsoRotY = lookWave * 0.08;
      headRotY = lookWave * 0.34;
      headRotX = -0.04 + Math.sin(elapsed * 1.15 + this.idlePhase) * 0.05 - sipWave * 0.14;
      headRotZ = Math.sin(elapsed * 0.9 + this.idlePhase) * 0.05;
      lLegX = -1.35;
      lKneeX = 1.35;
      rLegX = -1.35;
      rKneeX = 1.35;
      lArmX = -0.55 + breathe * 0.04;
      lElbowX = -0.7;
      const cheer = this.cheerTimer > 0 ? Math.sin(elapsed * 14) * 0.35 + 0.9 : 0;
      if (this.cheerTimer > 0) {
        this.cheerTimer -= dt;
        torsoRotX -= 0.08;
        headRotX = -0.12;
      }
      rArmX = -0.8 - cheer - sipWave * 0.48;
      rArmZ = -0.2 + sipWave * 0.28;
      rElbowX = -0.9 - sipWave * 0.42;
    } else if (this.state === 'bartender') {
      const sway = Math.sin(elapsed * 1.1);
      const wipe = Math.sin(elapsed * 3.2);
      hipsY = 0.92 + Math.sin(elapsed * 2.4) * 0.01;
      torsoRotY = sway * 0.18;
      headRotY = Math.sin(elapsed * 0.75 + 0.6) * 0.28;
      headRotX = 0.04 + Math.sin(elapsed * 1.9) * 0.04;
      lArmX = -0.45 - wipe * 0.08;
      lElbowX = -0.85;
      rArmX = -0.52 + wipe * 0.15;
      rArmZ = -0.18 + Math.cos(elapsed * 3.2) * 0.1;
      rElbowX = -0.92;
    } else if (this.state === 'fist_pump') {
      // Heroic close-up bathroom power-up fist pump!
      const p = Math.sin(elapsed * 11.5);
      const lift = Math.abs(p);
      hipsY = 0.93 + lift * 0.032;
      torsoRotX = -0.1;
      torsoRotY = p * 0.08;
      headRotX = -0.14;
      headRotY = -p * 0.06;
      rArmX = -2.42 + p * 0.28;
      rArmZ = -0.36;
      rElbowX = -0.35 - lift * 0.25;
      lArmX = -2.35 - p * 0.24;
      lArmZ = 0.36;
      lElbowX = -0.45 - lift * 0.2;
      lLegX = -0.06;
      rLegX = 0.06;
    } else if (this.state === 'bar_slide') {
      // Classic Western/Road-House face-down slide shooting across the varnished oak bar counter!
      const flail = Math.sin(elapsed * 22);
      hipsY = 0.2;
      hipsRotX = Math.PI / 2 - 0.08;
      torsoRotX = -0.14;
      headRotX = -0.35;
      lArmX = -2.2 + flail * 0.25;
      lArmZ = 0.45;
      lElbowX = -0.3;
      rArmX = -2.2 - flail * 0.25;
      rArmZ = -0.45;
      rElbowX = -0.3;
      lLegX = 0.15 + flail * 0.22;
      lKneeX = 0.25;
      rLegX = 0.15 - flail * 0.22;
      rKneeX = 0.25;
    } else if (this.state === 'ko' || this.state === 'knockdown') {
      hipsY = 0.22;
      hipsRotX = -Math.PI / 2 + 0.08;
      torsoRotX = 0.06;
      headRotY = 0.25;
      lArmX = -0.35;
      lArmZ = 0.75;
      lElbowX = -0.25;
      rArmX = -0.25;
      rArmZ = -0.85;
      rElbowX = -0.3;
      lLegX = 0.12;
      rLegX = -0.08;
    } else if (this.state === 'hit') {
      hipsY = 0.89;
      torsoRotX = -0.38;
      torsoRotY = 0.28;
      headRotX = -0.28;
      headRotY = -0.22;
      lArmX = -0.4;
      lArmZ = 0.6;
      rArmX = -0.35;
      rArmZ = -0.55;
      lElbowX = -0.5;
      rElbowX = -0.5;
    } else if (this.state === 'grabbed') {
      hipsY = 0.96;
      torsoRotX = 0.25;
      headRotX = 0.15;
      lArmX = -0.9;
      lArmZ = 0.55;
      rArmX = -0.9;
      rArmZ = -0.55;
      lLegX = 0.3;
      rLegX = -0.2;
    } else if (this.state === 'grab') {
      hipsY = 0.88;
      torsoRotX = 0.14;
      lArmX = -1.45;
      lArmZ = 0.15;
      lElbowX = -0.4;
      rArmX = -1.45;
      rArmZ = -0.15;
      rElbowX = -0.4;
    } else if (this.state === 'punch') {
      const isPlayerPunch = this.profile.role === 'player';
      const duration = isPlayerPunch ? 0.34 : 0.44;
      const t = 1 - Math.max(0, this.stateTimer / duration);
      // Enemies show a crisp visual windup coil before exploding into the punch so players can dodge!
      const isWindupCoil = !isPlayerPunch && t < 0.42;
      let snap;
      if (isPlayerPunch) {
        snap = Math.sin(Math.min(1, t * 1.45) * Math.PI);
      } else if (isWindupCoil) {
        snap = -Math.sin((t / 0.42) * Math.PI) * 0.32;
      } else {
        const postT = (t - 0.42) / 0.58;
        snap = Math.sin(Math.min(1, postT * 1.55) * Math.PI);
      }
      hipsY = 0.88;
      torsoRotX = 0.2 * snap;
      if (this.hasBat) {
        // Big home-run baseball bat swing!
        const dir = this.comboStep % 2 === 1 ? 1 : -1;
        torsoRotY = -1.15 * snap * dir;
        rArmX = -1.45 * snap - 0.55 * (1 - snap);
        rArmZ = -0.95 * snap * dir;
        rElbowX = -0.25 * snap - 0.9 * (1 - snap);
        lArmX = -1.15 * snap - 0.5 * (1 - snap);
        lArmZ = 0.35 * dir;
      } else if (this.comboStep === 1) {
        torsoRotY = 0.48 * snap;
        lArmX = isWindupCoil ? -0.35 : -1.55 * snap - 0.5 * (1 - snap);
        lArmZ = isWindupCoil ? 0.52 : 0.2;
        lElbowX = isWindupCoil ? -1.65 : -0.12 * snap - 1.2 * (1 - snap);
        rArmX = -0.8;
        rElbowX = -1.5;
      } else if (this.comboStep === 2) {
        torsoRotY = -0.58 * snap;
        rArmX = isWindupCoil ? -0.32 : -1.62 * snap - 0.5 * (1 - snap);
        rArmZ = isWindupCoil ? -0.56 : -0.2;
        rElbowX = isWindupCoil ? -1.7 : -0.1 * snap - 1.2 * (1 - snap);
        lArmX = -0.7;
        lElbowX = -1.45;
      } else {
        torsoRotY = -0.95 * snap;
        rArmX = isWindupCoil ? -0.25 : -1.5 * snap - 0.4 * (1 - snap);
        rArmZ = isWindupCoil ? -0.75 : -0.7 * snap;
        rElbowX = isWindupCoil ? -1.7 : -0.35 * snap - 1.1 * (1 - snap);
        lArmX = -0.5;
        lArmZ = 0.55;
      }
      lLegX = -0.25 * snap;
      rLegX = 0.25 * snap;
    } else if (this.state === 'shove') {
      const t = 1 - Math.max(0, this.stateTimer / 0.34);
      const push = Math.sin(Math.min(1, t * 1.4) * Math.PI);
      torsoRotX = 0.28 * push;
      lArmX = -1.55 * push - 0.55 * (1 - push);
      rArmX = -1.55 * push - 0.55 * (1 - push);
      lElbowX = -0.15 * push - 1.1 * (1 - push);
      rElbowX = -0.15 * push - 1.1 * (1 - push);
    } else if (this.state === 'dodge') {
      hipsY = 0.78;
      torsoRotX = 0.35;
      lArmX = -0.5;
      rArmX = -0.5;
      lLegX = -0.4;
      lKneeX = 0.65;
      rLegX = 0.35;
      rKneeX = 0.55;
    } else if (this.state === 'takedown_atk') {
      const swing = Math.sin(elapsed * 16);
      hipsY = 0.86;
      torsoRotX = 0.22;
      torsoRotY = swing * 0.65;
      lArmX = -1.45;
      rArmX = -1.55;
      lElbowX = -0.35;
      rElbowX = -0.35;
    } else if (this.state === 'takedown_vic') {
      hipsY = 0.84;
      hipsRotZ = Math.sin(elapsed * 22) * 0.45;
      torsoRotX = -0.45;
      lArmX = -0.2;
      lArmZ = 1.1;
      rArmX = -0.2;
      rArmZ = -1.1;
    } else if (this.isDazed) {
      hipsY = 0.87;
      hipsRotZ = Math.sin(elapsed * 4.5) * 0.14;
      torsoRotX = 0.22 + Math.cos(elapsed * 3.8) * 0.08;
      headRotZ = Math.sin(elapsed * 5.2) * 0.22;
      headRotY = Math.cos(elapsed * 3.1) * 0.18;
      lArmX = -0.3;
      lArmZ = 0.35;
      lElbowX = -0.55;
      rArmX = -0.3;
      rArmZ = -0.35;
      rElbowX = -0.55;
    } else if (speed > 0.22) {
      this.walkPhase += dt * (4.5 + speed * 2.1);
      const s = Math.sin(this.walkPhase);
      const c = Math.cos(this.walkPhase);
      hipsY = 0.9 + Math.abs(c) * 0.045;
      torsoRotX = 0.12;
      torsoRotY = -s * 0.16;
      lLegX = s * 0.62;
      rLegX = -s * 0.62;
      lKneeX = Math.max(0.08, -c * 0.65 + 0.15);
      rKneeX = Math.max(0.08, c * 0.65 + 0.15);
      lArmX = -0.65 - s * 0.35;
      rArmX = -0.65 + s * 0.35;
      lElbowX = -1.1;
      rElbowX = -1.1;
    } else {
      const breathe = Math.sin(elapsed * 3.1 + this.idlePhase);
      const isStandingPatron = this.profile.role === 'regular' && !this.provoked;
      hipsY = 0.91 + breathe * 0.016;
      torsoRotX = (isStandingPatron ? 0.03 : 0.08) + breathe * 0.022;
      torsoRotY = isStandingPatron
        ? Math.sin(elapsed * 0.7 + this.idlePhase) * 0.12
        : this.profile.role === 'player'
          ? -0.14
          : 0.14;
      headRotY = isStandingPatron
        ? Math.sin(elapsed * 0.85 + this.idlePhase * 1.4) * 0.32
        : Math.sin(elapsed * 1.2 + this.idlePhase) * 0.08;
      headRotX = breathe * 0.03;
      lArmX = isStandingPatron ? -0.38 + breathe * 0.05 : -0.82 + breathe * 0.05;
      rArmX = this.hasBat
        ? -1.35 + breathe * 0.06
        : isStandingPatron
          ? -0.44 - breathe * 0.05
          : -0.92 - breathe * 0.05;
      rArmZ = this.hasBat ? -0.32 : -0.2;
      lElbowX = isStandingPatron ? -0.75 : -1.35;
      rElbowX = this.hasBat ? -0.75 : isStandingPatron ? -0.85 : -1.42;
      lLegX = -0.12;
      rLegX = 0.14;
      lKneeX = 0.16;
      rKneeX = 0.16;
    }

    this.hips.position.y = THREE.MathUtils.lerp(this.hips.position.y, hipsY, lerp);
    this.hips.rotation.x = THREE.MathUtils.lerp(this.hips.rotation.x, hipsRotX, lerp);
    this.hips.rotation.z = THREE.MathUtils.lerp(this.hips.rotation.z, hipsRotZ, lerp);
    this.torso.rotation.x = THREE.MathUtils.lerp(this.torso.rotation.x, torsoRotX, lerp);
    this.torso.rotation.y = THREE.MathUtils.lerp(this.torso.rotation.y, torsoRotY, lerp);
    this.headGroup.rotation.x = THREE.MathUtils.lerp(this.headGroup.rotation.x, headRotX, lerp);
    this.headGroup.rotation.y = THREE.MathUtils.lerp(this.headGroup.rotation.y, headRotY, lerp);
    this.headGroup.rotation.z = THREE.MathUtils.lerp(this.headGroup.rotation.z, headRotZ, lerp);

    this.leftArm.shoulder.rotation.x = THREE.MathUtils.lerp(this.leftArm.shoulder.rotation.x, lArmX, lerp);
    this.leftArm.shoulder.rotation.z = THREE.MathUtils.lerp(this.leftArm.shoulder.rotation.z, lArmZ, lerp);
    this.leftArm.elbow.rotation.x = THREE.MathUtils.lerp(this.leftArm.elbow.rotation.x, lElbowX, lerp);

    this.rightArm.shoulder.rotation.x = THREE.MathUtils.lerp(this.rightArm.shoulder.rotation.x, rArmX, lerp);
    this.rightArm.shoulder.rotation.z = THREE.MathUtils.lerp(this.rightArm.shoulder.rotation.z, rArmZ, lerp);
    this.rightArm.elbow.rotation.x = THREE.MathUtils.lerp(this.rightArm.elbow.rotation.x, rElbowX, lerp);

    this.leftLeg.hip.rotation.x = THREE.MathUtils.lerp(this.leftLeg.hip.rotation.x, lLegX, lerp);
    this.leftLeg.knee.rotation.x = THREE.MathUtils.lerp(this.leftLeg.knee.rotation.x, lKneeX, lerp);
    this.rightLeg.hip.rotation.x = THREE.MathUtils.lerp(this.rightLeg.hip.rotation.x, rLegX, lerp);
    this.rightLeg.knee.rotation.x = THREE.MathUtils.lerp(this.rightLeg.knee.rotation.x, rKneeX, lerp);
  }
}
