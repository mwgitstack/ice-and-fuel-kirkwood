import * as THREE from 'three';
import { createRedDeckTexture, createRedBrickWallTexture, createNeonSignTexture } from '../textures/proceduralTextures.js';

/**
 * LEVEL 2 ARENA: HELIOS CANTINA — Compact Back Patio Deck of Kirkwood Ice & Fuel Co.
 * Features a weathered red-painted wood deck, red brick rear wall with one tavern back door,
 * glowing "HELIOS CANTINA" patio sign, movable black outdoor metal patio tables & chairs,
 * smashable longneck beer bottles, warm Edison string lights, and a starry Kirkwood night sky!
 */
export function buildHeliosCantina(scene) {
  const root = new THREE.Group();
  root.visible = false;
  scene.add(root);

  const width = 9.4; // Smaller, tighter patio deck! (X: -4.7 .. +4.7)
  const depth = 6.2; // Z: -3.1 .. +3.1
  const wallHeight = 4.2;

  const deckTex = createRedDeckTexture();
  const brickTex = createRedBrickWallTexture('red');

  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1a1c22, roughness: 0.42, metalness: 0.65 });
  const redWoodMat = new THREE.MeshStandardMaterial({ color: 0x6b1f1b, roughness: 0.72, metalness: 0.05 });
  const doorWoodMat = new THREE.MeshStandardMaterial({ color: 0x2f1b12, roughness: 0.58, metalness: 0.1 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd9a845, roughness: 0.25, metalness: 0.85 });

  // 1. RED PAINTED WOOD PATIO DECK FLOOR
  const deckFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshPhysicalMaterial({
      map: deckTex,
      bumpMap: deckTex,
      bumpScale: 0.025,
      roughness: 0.55,
      metalness: 0.08,
      clearcoat: 0.22,
    })
  );
  deckFloor.rotation.x = -Math.PI / 2;
  deckFloor.receiveShadow = true;
  root.add(deckFloor);

  // Subtle dark night ground outside the raised deck edges
  const outerGround = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 24),
    new THREE.MeshStandardMaterial({ color: 0x101218, roughness: 0.95 })
  );
  outerGround.rotation.x = -Math.PI / 2;
  outerGround.position.y = -0.35;
  root.add(outerGround);

  // Deck skirt fascia boards
  const frontSkirt = new THREE.Mesh(new THREE.BoxGeometry(width + 0.1, 0.36, 0.1), redWoodMat);
  frontSkirt.position.set(0, -0.18, depth / 2);
  root.add(frontSkirt);

  // 2. RED BRICK REAR BUILDING BACKDROP (Back of Kirkwood Ice & Fuel!)
  const brickMat = new THREE.MeshStandardMaterial({
    map: brickTex,
    bumpMap: brickTex,
    bumpScale: 0.03,
    roughness: 0.84,
    metalness: 0.04,
  });
  const backBrickWall = new THREE.Mesh(new THREE.BoxGeometry(width + 3.2, wallHeight + 0.8, 0.36), brickMat);
  backBrickWall.position.set(0, (wallHeight + 0.8) / 2 - 0.2, -depth / 2 - 0.18);
  backBrickWall.receiveShadow = true;
  root.add(backBrickWall);

  // One single tavern back door leading into Ice & Fuel!
  const doorGroup = new THREE.Group();
  doorGroup.position.set(-1.35, 0, -depth / 2 + 0.02);
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.22, 2.28, 0.12), darkMetalMat);
  doorFrame.position.y = 1.14;
  doorGroup.add(doorFrame);
  const doorSlab = new THREE.Mesh(new THREE.BoxGeometry(1.06, 2.16, 0.08), doorWoodMat);
  doorSlab.position.set(0, 1.08, 0.03);
  doorGroup.add(doorSlab);
  // Warm frosted amber glass window in upper half of back bar door
  const doorGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(0.66, 0.72),
    new THREE.MeshBasicMaterial({ color: 0xffc86b })
  );
  doorGlass.position.set(0, 1.56, 0.075);
  doorGroup.add(doorGlass);
  const doorGlow = new THREE.PointLight(0xffb347, 2.6, 5.2, 1.5);
  doorGlow.position.set(0, 1.6, 0.55);
  doorGroup.add(doorGlow);
  // Brass push bar / handle
  const handle = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.06), brassMat);
  handle.position.set(0.36, 1.02, 0.09);
  doorGroup.add(handle);
  // Small glowing "BAR ENTRANCE" sconce above door
  const sconce = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffe4a0 })
  );
  sconce.position.set(0, 2.46, 0.18);
  doorGroup.add(sconce);
  root.add(doorGroup);

  // Glowing "HELIOS CANTINA" Neon Patio Sign on the red brick wall!
  const heliosTex = createNeonSignTexture('HELIOS CANTINA', '#ff8c38', '#ffe066', 'ICE & FUEL BACK DECK · KIRKWOOD');
  const heliosSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 1.05),
    new THREE.MeshBasicMaterial({ map: heliosTex })
  );
  heliosSign.position.set(1.65, 2.55, -depth / 2 + 0.04);
  root.add(heliosSign);
  const heliosLight = new THREE.PointLight(0xff8c38, 3.4, 7.2, 1.5);
  heliosLight.position.set(1.65, 2.45, -depth / 2 + 0.7);
  root.add(heliosLight);

  // 3. DECK RAILINGS AROUND LEFT, RIGHT & PARTIAL FRONT CORNERS
  function buildRailing(x, z, len, rotY = 0) {
    const rg = new THREE.Group();
    rg.position.set(x, 0, z);
    rg.rotation.y = rotY;
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.08, 0.1), redWoodMat);
    topRail.position.y = 1.02;
    topRail.castShadow = true;
    rg.add(topRail);
    const botRail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.06, 0.08), redWoodMat);
    botRail.position.y = 0.16;
    rg.add(botRail);
    const posts = Math.max(2, Math.round(len / 1.4) + 1);
    for (let i = 0; i < posts; i++) {
      const px = -len / 2 + (i / (posts - 1)) * len;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.06, 0.1), redWoodMat);
      post.position.set(px, 0.53, 0);
      post.castShadow = true;
      rg.add(post);
    }
    const balusters = Math.floor(len / 0.28);
    for (let i = 1; i < balusters; i++) {
      const bx = -len / 2 + (i / balusters) * len;
      const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.86, 6), darkMetalMat);
      bal.position.set(bx, 0.58, 0);
      rg.add(bal);
    }
    root.add(rg);
  }
  buildRailing(-width / 2 + 0.05, 0, depth, Math.PI / 2);
  buildRailing(width / 2 - 0.05, 0, depth, Math.PI / 2);

  // Corner string-light posts + crisscrossing warm Edison outdoor patio lights!
  const stringLights = [];
  const postCoords = [
    [-width / 2 + 0.1, -depth / 2 + 0.15],
    [width / 2 - 0.1, -depth / 2 + 0.15],
    [-width / 2 + 0.1, depth / 2 - 0.15],
    [width / 2 - 0.1, depth / 2 - 0.15],
  ];
  postCoords.forEach(([px, pz]) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 3.4, 8), darkMetalMat);
    pole.position.set(px, 1.7, pz);
    root.add(pole);
  });

  const bulbGeo = new THREE.SphereGeometry(0.045, 8, 6);
  const strands = [
    [new THREE.Vector3(-4.5, 3.3, -2.8), new THREE.Vector3(4.5, 3.3, -2.8)],
    [new THREE.Vector3(-4.5, 3.3, 0.0), new THREE.Vector3(4.5, 3.3, 0.0)],
    [new THREE.Vector3(-4.5, 3.3, 2.7), new THREE.Vector3(4.5, 3.3, 2.7)],
    [new THREE.Vector3(-4.5, 3.3, -2.8), new THREE.Vector3(4.5, 3.3, 2.7)],
  ];
  strands.forEach(([a, b], sIdx) => {
    const count = 9;
    for (let i = 1; i < count; i++) {
      const f = i / count;
      const p = new THREE.Vector3().lerpVectors(a, b, f);
      p.y -= Math.sin(f * Math.PI) * 0.34;
      const mat = new THREE.MeshStandardMaterial({
        color: 0xffe49c,
        emissive: 0xffb845,
        emissiveIntensity: 1.85,
      });
      const bulb = new THREE.Mesh(bulbGeo, mat);
      bulb.position.copy(p);
      root.add(bulb);
      stringLights.push({ mesh: bulb, phase: sIdx * 1.4 + i * 0.55 });
    }
  });

  // Starry Kirkwood night sky dots high above the patio!
  const starGeo = new THREE.BufferGeometry();
  const starArr = new Float32Array(90 * 3);
  for (let i = 0; i < 90; i++) {
    starArr[i * 3] = (Math.random() - 0.5) * 32;
    starArr[i * 3 + 1] = 6.5 + Math.random() * 8;
    starArr[i * 3 + 2] = -14 + Math.random() * 14;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starArr, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xfff8e6, size: 0.08, transparent: true, opacity: 0.78 }));
  root.add(stars);

  // 4. MOVABLE BLACK OUTDOOR PATIO TABLES, BLACK METAL CHAIRS & SMASHABLE BEER BOTTLES!
  const knockableProps = [];
  let onGlassShatter = null;

  function shatterProp(prop) {
    if (prop.shattered) return;
    prop.shattered = true;
    prop.knocked = false;
    prop.mesh.visible = false;
    prop.vel.set(0, 0, 0);
    if (onGlassShatter) {
      onGlassShatter(prop.mesh.position.clone().add(new THREE.Vector3(0, 0.14, 0)), prop.glassTint || 0xd48a28);
    }
  }

  function applyImpulseToProp(prop, dirX, dirZ, strength, lift = true) {
    prop.knocked = true;
    const invMass = 1 / Math.max(0.5, prop.mass || 1);
    prop.vel.x += dirX * strength * invMass;
    prop.vel.z += dirZ * strength * invMass;
    if (prop.kind === 'table') {
      prop.angVel.y += (Math.random() - 0.5) * strength * 0.7;
      prop.mesh.rotation.x = THREE.MathUtils.clamp(-dirZ * 0.06, -0.1, 0.1);
      prop.mesh.rotation.z = THREE.MathUtils.clamp(dirX * 0.06, -0.1, 0.1);
    } else {
      if (lift) prop.vel.y = Math.max(prop.vel.y, (1.8 + Math.random() * 2.2) * Math.min(1.5, invMass));
      prop.angVel.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
    }
  }

  const blackTableMat = new THREE.MeshPhysicalMaterial({
    color: 0x181a20,
    roughness: 0.34,
    metalness: 0.62,
    clearcoat: 0.45,
  });

  function makePatioBottle(x, y, z, green = false) {
    const g = new THREE.Group();
    const tint = green ? 0x2a7d3b : 0x99531c;
    const mat = new THREE.MeshStandardMaterial({
      color: tint,
      emissive: green ? 0x0b2e12 : 0x381b04,
      emissiveIntensity: 0.25,
      roughness: 0.14,
      metalness: 0.15,
    });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.16, 10), mat);
    body.position.y = 0.08;
    g.add(body);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.024, 0.1, 8), mat);
    neck.position.y = 0.2;
    g.add(neck);
    const lbl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0375, 0.0375, 0.065, 10),
      new THREE.MeshStandardMaterial({ color: 0xf4ecd8, roughness: 0.7 })
    );
    lbl.position.y = 0.085;
    g.add(lbl);
    g.position.set(x, y, z);
    root.add(g);
    knockableProps.push({
      mesh: g,
      originPos: g.position.clone(),
      originRot: g.rotation.clone(),
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      knocked: false,
      radius: 0.14,
      mass: 0.38,
      kind: 'small',
      isGlass: true,
      isBottle: true,
      glassTint: tint,
      floorY: 0.06,
    });
  }

  function createBlackPatioTable(x, z) {
    const tbl = new THREE.Group();
    tbl.position.set(x, 0, z);
    // Round black wrought-iron patio table top
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.54, 0.05, 18), blackTableMat);
    top.position.y = 0.76;
    top.castShadow = true;
    top.receiveShadow = true;
    tbl.add(top);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.74, 10), blackTableMat);
    pole.position.y = 0.37;
    tbl.add(pole);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.045), blackTableMat);
      foot.position.set(Math.cos(a) * 0.18, 0.02, Math.sin(a) * 0.18);
      foot.rotation.y = -a;
      tbl.add(foot);
    }
    root.add(tbl);
    knockableProps.push({
      mesh: tbl,
      originPos: tbl.position.clone(),
      originRot: tbl.rotation.clone(),
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      knocked: false,
      radius: 0.62,
      mass: 2.6,
      kind: 'table',
      floorY: 0,
    });
    makePatioBottle(x - 0.16, 0.79, z + 0.08, false);
    makePatioBottle(x + 0.18, 0.79, z - 0.1, true);
    return tbl;
  }

  function createBlackPatioChair(x, z, rotY = 0) {
    const ch = new THREE.Group();
    ch.position.set(x, 0, z);
    ch.rotation.y = rotY;
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.04, 12), blackTableMat);
    seat.position.y = 0.46;
    seat.castShadow = true;
    ch.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, 0.04), blackTableMat);
    back.position.set(0, 0.68, -0.2);
    back.castShadow = true;
    ch.add(back);
    for (const lx of [-0.16, 0.16]) {
      for (const lz of [-0.16, 0.16]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.46, 6), blackTableMat);
        leg.position.set(lx, 0.23, lz);
        ch.add(leg);
      }
    }
    root.add(ch);
    knockableProps.push({
      mesh: ch,
      originPos: ch.position.clone(),
      originRot: ch.rotation.clone(),
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      knocked: false,
      radius: 0.32,
      mass: 1.2,
      kind: 'furniture',
      floorY: 0,
    });
    return ch;
  }

  // 3 Black Outdoor Patio Tables + Chairs across the compact red deck!
  const patioTableLeft = createBlackPatioTable(-2.75, -0.85);
  createBlackPatioChair(-3.55, -0.85, Math.PI / 2);
  createBlackPatioChair(-2.75, -1.68, 0);

  const patioTableRight = createBlackPatioTable(2.65, -0.75);
  createBlackPatioChair(3.48, -0.75, -Math.PI / 2);
  createBlackPatioChair(2.65, -1.58, 0);

  const patioTableFront = createBlackPatioTable(2.35, 1.55);
  createBlackPatioChair(3.15, 1.55, -Math.PI / 2);

  // Leaning wooden baseball bat beside the Ice & Fuel back door!
  const pickupBat = new THREE.Group();
  pickupBat.position.set(-0.35, 0, -2.75);
  pickupBat.rotation.set(0.24, 0.25, -0.15);
  const batWoodMat = new THREE.MeshStandardMaterial({ color: 0xd9a86c, emissive: 0x4a2e08, emissiveIntensity: 0.25, roughness: 0.38 });
  const batGripMat = new THREE.MeshStandardMaterial({ color: 0x1b1b1f, roughness: 0.85 });
  const batBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.022, 0.72, 12), batWoodMat);
  batBarrel.position.y = 0.68;
  pickupBat.add(batBarrel);
  const batHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.019, 0.32, 10), batGripMat);
  batHandle.position.y = 0.17;
  pickupBat.add(batHandle);
  const batGlow = new THREE.PointLight(0xffcf54, 1.8, 2.5);
  batGlow.position.set(0, 0.65, 0.2);
  pickupBat.add(batGlow);
  root.add(pickupBat);

  // 5. WARM OUTDOOR PATIO LIGHTING
  const hemi = new THREE.HemisphereLight(0xffd2a6, 0x261012, 0.85);
  root.add(hemi);
  const patioKey = new THREE.DirectionalLight(0xffcf94, 1.25);
  patioKey.position.set(2.5, 6.2, 4.4);
  patioKey.castShadow = true;
  root.add(patioKey);
  const patioWarmCenter = new THREE.PointLight(0xffb554, 5.2, 11.5, 1.4);
  patioWarmCenter.position.set(0, 3.1, 0.2);
  root.add(patioWarmCenter);

  // Pulsing Hotspot Beacon & Boss Aura rings (same API as bar!)
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xffcf4d, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false });
  const hotspotBeacon = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.64, 28), beaconMat);
  hotspotBeacon.rotation.x = -Math.PI / 2;
  hotspotBeacon.position.set(0, 0.025, 0);
  hotspotBeacon.visible = false;
  root.add(hotspotBeacon);

  const bossAuraMat = new THREE.MeshBasicMaterial({ color: 0xff3b3b, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false });
  const bossAuraRing = new THREE.Mesh(new THREE.RingGeometry(0.58, 0.78, 32), bossAuraMat);
  bossAuraRing.rotation.x = -Math.PI / 2;
  bossAuraRing.position.set(0, 0.022, 0);
  bossAuraRing.visible = false;
  root.add(bossAuraRing);

  const colliders = [];

  const hotspots = [
    {
      id: 'patio_door',
      label: 'BACK DOOR SLAM',
      pos: new THREE.Vector3(-1.35, 1.15, -2.55),
      triggerRadius: 2.2,
      damage: 45,
      tabBonus: 20,
      verb: 'slammed into the Ice & Fuel back door!',
    },
    {
      id: 'dining_table',
      label: 'PATIO TABLE SLAM',
      pos: new THREE.Vector3(2.65, 0.9, -0.75),
      triggerRadius: 2.2,
      damage: 45,
      tabBonus: 20,
      verb: 'smashed through the black patio table!',
      prop: patioTableRight,
    },
    {
      id: 'deck_railing',
      label: 'DECK RAILING CRASH',
      pos: new THREE.Vector3(-4.15, 1.05, 0.4),
      triggerRadius: 2.15,
      damage: 46,
      tabBonus: 25,
      verb: 'slammed over the Helios Cantina railing!',
    },
  ];

  function update(dt, elapsed, lightLevel = 1.0) {
    stringLights.forEach((sl) => {
      sl.mesh.material.emissiveIntensity = (1.5 + Math.sin(elapsed * 3.5 + sl.phase) * 0.45) * lightLevel;
    });
    patioWarmCenter.intensity = 5.2 * lightLevel;
    patioKey.intensity = 1.25 * lightLevel;
    if (pickupBat.visible) batGlow.intensity = 1.4 + Math.sin(elapsed * 4.5) * 0.6;

    // Update patio table hotspot dynamically if moved!
    hotspots[1].pos.set(patioTableRight.position.x, 0.9, patioTableRight.position.z);

    if (hotspotBeacon.visible) {
      const s = 1.0 + Math.sin(elapsed * 6.5) * 0.14;
      hotspotBeacon.scale.set(s, s, 1);
      hotspotBeacon.rotation.z += dt * 1.6;
    }
    if (bossAuraRing.visible) {
      const bs = 1.0 + Math.sin(elapsed * 8.0) * 0.12;
      bossAuraRing.scale.set(bs, bs, 1);
    }

    for (const prop of knockableProps) {
      if (!prop.knocked) continue;
      if (prop.kind === 'table') {
        prop.mesh.position.x += prop.vel.x * dt;
        prop.mesh.position.z += prop.vel.z * dt;
        prop.mesh.rotation.y += prop.angVel.y * dt;
        prop.mesh.rotation.x = THREE.MathUtils.lerp(prop.mesh.rotation.x, 0, Math.min(1, dt * 8));
        prop.mesh.rotation.z = THREE.MathUtils.lerp(prop.mesh.rotation.z, 0, Math.min(1, dt * 8));
        const drag = Math.pow(0.025, dt);
        prop.vel.multiplyScalar(drag);
        prop.angVel.multiplyScalar(drag);
        prop.mesh.position.x = THREE.MathUtils.clamp(prop.mesh.position.x, -4.0, 4.0);
        prop.mesh.position.z = THREE.MathUtils.clamp(prop.mesh.position.z, -2.35, 2.35);
        if (prop.vel.lengthSq() < 0.002) {
          prop.vel.set(0, 0, 0);
          prop.knocked = false;
        }
      } else {
        prop.vel.y -= 13.5 * dt;
        prop.mesh.position.addScaledVector(prop.vel, dt);
        prop.mesh.rotation.x += prop.angVel.x * dt;
        prop.mesh.rotation.y += prop.angVel.y * dt;
        prop.mesh.rotation.z += prop.angVel.z * dt;
        const floorY = prop.floorY ?? 0.06;
        if (prop.mesh.position.y < floorY) {
          prop.mesh.position.y = floorY;
          if (prop.isGlass && !prop.shattered && Math.abs(prop.vel.y) > 2.1) {
            shatterProp(prop);
            continue;
          }
          prop.vel.y *= -0.25;
          const groundDrag = Math.pow(0.06, dt);
          prop.vel.x *= groundDrag;
          prop.vel.z *= groundDrag;
          prop.angVel.multiplyScalar(groundDrag);
          if (prop.vel.lengthSq() < 0.01) prop.knocked = false;
        }
        prop.mesh.position.x = THREE.MathUtils.clamp(prop.mesh.position.x, -4.4, 4.4);
        prop.mesh.position.z = THREE.MathUtils.clamp(prop.mesh.position.z, -2.75, 2.75);
      }
    }
  }

  function knockPropsNear(origin, radius = 2.0, impulseStrength = 4.2) {
    let hit = false;
    for (const prop of knockableProps) {
      if (prop.shattered || !prop.mesh.visible) continue;
      const d = Math.hypot(prop.mesh.position.x - origin.x, prop.mesh.position.z - origin.z);
      if (d < radius + (prop.radius || 0.2)) {
        const dx = prop.mesh.position.x - origin.x;
        const dz = prop.mesh.position.z - origin.z;
        const len = Math.hypot(dx, dz) || 1;
        applyImpulseToProp(prop, dx / len, dz / len, impulseStrength, true);
        hit = true;
      }
    }
    return hit;
  }

  function hitPropsInArc(origin, fx, fz, reach, impulse = 5.5, isHeavy = false) {
    let hitSomething = false;
    let hitGlass = false;
    let hitWood = false;
    for (const prop of knockableProps) {
      if (prop.shattered || !prop.mesh.visible) continue;
      const dx = prop.mesh.position.x - origin.x;
      const dz = prop.mesh.position.z - origin.z;
      const dist = Math.hypot(dx, dz);
      if (dist <= reach + (prop.radius || 0.2)) {
        const dot = (dx * fx + dz * fz) / Math.max(0.001, dist);
        if (dot > 0.1 || dist < 0.85) {
          if (prop.isGlass) {
            shatterProp(prop);
            hitSomething = true;
            hitGlass = true;
            continue;
          }
          applyImpulseToProp(prop, fx, fz, isHeavy ? impulse * 1.45 : impulse, true);
          hitSomething = true;
          hitWood = true;
        }
      }
    }
    return { hitSomething, hitGlass, hitWood };
  }

  function pushPropsWithMover(pos, vel, moverRadius, isThrown = false) {
    const speed = Math.hypot(vel.x, vel.z);
    if (speed < 0.45) return;
    for (const prop of knockableProps) {
      if (prop.kind === 'small') continue;
      const dx = prop.mesh.position.x - pos.x;
      const dz = prop.mesh.position.z - pos.z;
      const dist = Math.hypot(dx, dz);
      const minDist = moverRadius + prop.radius;
      if (dist > 0.001 && dist < minDist) {
        const nx = dx / dist;
        const nz = dz / dist;
        const overlap = minDist - dist;
        if (prop.kind === 'table') {
          prop.knocked = true;
          prop.mesh.position.x += nx * overlap * 0.42;
          prop.mesh.position.z += nz * overlap * 0.42;
          prop.vel.x += nx * (isThrown ? speed * 0.85 : speed * 0.35);
          prop.vel.z += nz * (isThrown ? speed * 0.85 : speed * 0.35);
          pos.x -= nx * overlap * 0.58;
          pos.z -= nz * overlap * 0.58;
        } else {
          applyImpulseToProp(prop, nx, nz, isThrown ? speed * 0.9 : speed * 0.38, isThrown || speed > 4.5);
        }
      }
    }
  }

  function findNearestBottle(origin, maxDist = 2.0) {
    let best = null;
    let bestD = maxDist;
    for (const prop of knockableProps) {
      if (!prop.isBottle || prop.shattered || !prop.mesh.visible) continue;
      const d = Math.hypot(prop.mesh.position.x - origin.x, prop.mesh.position.z - origin.z);
      if (d < bestD) {
        bestD = d;
        best = prop;
      }
    }
    return best;
  }

  function takeBottle(prop) {
    if (!prop || prop.shattered || !prop.mesh.visible) return false;
    prop.shattered = true;
    prop.knocked = false;
    prop.mesh.visible = false;
    return true;
  }

  function resetProps() {
    for (const prop of knockableProps) {
      prop.knocked = false;
      prop.shattered = false;
      prop.mesh.visible = true;
      prop.mesh.position.copy(prop.originPos);
      prop.mesh.rotation.copy(prop.originRot || new THREE.Euler());
      prop.vel.set(0, 0, 0);
      prop.angVel.set(0, 0, 0);
    }
    pickupBat.visible = true;
    hotspotBeacon.visible = false;
    bossAuraRing.visible = false;
  }

  return {
    root,
    bounds: { minX: -4.25, maxX: 4.25, minZ: -2.6, maxZ: 2.65 },
    colliders,
    hotspots,
    pickupPint: { visible: false, position: new THREE.Vector3(0, -10, 0) },
    pickupBat,
    update,
    knockPropsNear,
    hitPropsInArc,
    pushPropsWithMover,
    sweepBarTopAtX: () => false,
    smashJukebox: () => false,
    isJukeboxSmashed: () => false,
    setHotspotBeacon: (pos, colorHex = 0xffcf4d) => {
      if (!pos) {
        hotspotBeacon.visible = false;
        return;
      }
      hotspotBeacon.visible = true;
      hotspotBeacon.position.set(pos.x, 0.025, pos.z);
      beaconMat.color.setHex(colorHex);
    },
    setBossAura: (pos, isCharging = false) => {
      if (!pos) {
        bossAuraRing.visible = false;
        return;
      }
      bossAuraRing.visible = true;
      bossAuraRing.position.set(pos.x, 0.022, pos.z);
      bossAuraMat.color.setHex(isCharging ? 0xffd54f : 0xff3b3b);
    },
    setPoliceChaos: () => {},
    findNearestBottle,
    takeBottle,
    setOnGlassShatter: (fn) => {
      onGlassShatter = fn;
    },
    resetProps,
  };
}
