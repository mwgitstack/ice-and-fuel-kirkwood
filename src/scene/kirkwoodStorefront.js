import * as THREE from 'three';
import {
  createRedBrickWallTexture,
  createSidewalkTexture,
  createNeonSignTexture,
} from '../textures/proceduralTextures.js';

/**
 * LEVEL 3 ARENA: OUT IN FRONT OF KIRKWOOD ICE & FUEL CO. (215 N. Kirkwood Rd, Kirkwood, MO)
 * Authentic downtown Kirkwood storefront exterior: historic red/brown brick facade,
 * large illuminated glass storefront windows with the glowing Kirkwood Ice & Fuel neon logo inside,
 * classic canvas awning, concrete pedestrian sidewalk, wrought-iron streetlamps, curb & N. Kirkwood Rd!
 */
export function buildKirkwoodStorefront(scene) {
  const root = new THREE.Group();
  root.visible = false;
  scene.add(root);

  const width = 14.4;
  const facadeZ = -3.45;
  const wallH = 5.4;

  const brickTex = createRedBrickWallTexture('brown');
  const sidewalkTex = createSidewalkTexture();

  const brickMat = new THREE.MeshStandardMaterial({
    map: brickTex,
    bumpMap: brickTex,
    bumpScale: 0.032,
    roughness: 0.85,
  });
  const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.45, metalness: 0.55 });
  const awningMat = new THREE.MeshStandardMaterial({ color: 0x1a4236, roughness: 0.78 });
  const awningStripeMat = new THREE.MeshStandardMaterial({ color: 0xede6d5, roughness: 0.8 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd9a845, roughness: 0.28, metalness: 0.85 });

  // 1. DOWNTOWN KIRKWOOD CONCRETE SIDEWALK + CURB + N. KIRKWOOD RD ASPHALT STREET
  const sidewalk = new THREE.Mesh(
    new THREE.PlaneGeometry(width + 4, 5.1),
    new THREE.MeshStandardMaterial({
      map: sidewalkTex,
      bumpMap: sidewalkTex,
      bumpScale: 0.018,
      roughness: 0.74,
      metalness: 0.06,
    })
  );
  sidewalk.rotation.x = -Math.PI / 2;
  sidewalk.position.set(0, 0, -0.95);
  sidewalk.receiveShadow = true;
  root.add(sidewalk);

  // Concrete curb edge
  const curb = new THREE.Mesh(
    new THREE.BoxGeometry(width + 4, 0.14, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x9b9890, roughness: 0.82 })
  );
  curb.position.set(0, -0.04, 1.65);
  curb.receiveShadow = true;
  root.add(curb);

  // N. Kirkwood Rd asphalt street in foreground
  const asphalt = new THREE.Mesh(
    new THREE.PlaneGeometry(width + 10, 8.5),
    new THREE.MeshStandardMaterial({ color: 0x22242a, roughness: 0.82, metalness: 0.08 })
  );
  asphalt.rotation.x = -Math.PI / 2;
  asphalt.position.set(0, -0.08, 5.95);
  asphalt.receiveShadow = true;
  root.add(asphalt);

  // Painted street lane dashes
  for (let x = -7.5; x <= 7.5; x += 2.6) {
    const dash = new THREE.Mesh(
      new THREE.PlaneGeometry(1.3, 0.12),
      new THREE.MeshBasicMaterial({ color: 0xe6b83c })
    );
    dash.rotation.x = -Math.PI / 2;
    dash.position.set(x, -0.07, 4.15);
    root.add(dash);
  }

  // 2. HISTORIC 215 N. KIRKWOOD RD BRICK STOREFRONT WITH LARGE GLASS WINDOWS!
  const facade = new THREE.Mesh(new THREE.BoxGeometry(width + 4, wallH, 0.5), brickMat);
  facade.position.set(0, wallH / 2, facadeZ - 0.25);
  facade.receiveShadow = true;
  root.add(facade);

  // Decorative brick cornice along roofline
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(width + 4.2, 0.28, 0.72), darkTrimMat);
  cornice.position.set(0, wallH - 0.14, facadeZ - 0.12);
  root.add(cornice);

  // Large Commercial Glass Storefront Windows (Left & Right of Entry Door!)
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x1a2630,
    emissive: 0x3b2612,
    emissiveIntensity: 0.45,
    roughness: 0.08,
    metalness: 0.25,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.78,
  });

  const makeStoreWindow = (cx, winW) => {
    const wg = new THREE.Group();
    wg.position.set(cx, 0, facadeZ + 0.02);

    // Warm interior tavern backing glowing right through the glass!
    const interiorGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(winW - 0.14, 2.25),
      new THREE.MeshBasicMaterial({ color: 0x452c18 })
    );
    interiorGlow.position.set(0, 1.82, -0.03);
    wg.add(interiorGlow);

    // Reflective glass pane
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(winW - 0.1, 2.3), glassMat);
    pane.position.set(0, 1.82, 0.02);
    wg.add(pane);

    // Classic dark aluminum storefront mullions / frame + brick kickplate beneath
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.12, 0.1, 0.14), darkTrimMat);
    frameTop.position.set(0, 2.98, 0.02);
    wg.add(frameTop);
    const frameBot = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.12, 0.1, 0.14), darkTrimMat);
    frameBot.position.set(0, 0.66, 0.02);
    wg.add(frameBot);
    [-winW / 2, 0, winW / 2].forEach((mx) => {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.4, 0.12), darkTrimMat);
      mullion.position.set(mx, 1.82, 0.03);
      wg.add(mullion);
    });

    root.add(wg);
  };
  makeStoreWindow(-3.65, 4.1);
  makeStoreWindow(3.65, 4.1);

  // Real Kirkwood Ice & Fuel Company Glowing Blue Neon Logo shining right inside the left storefront window!
  const logoTex = new THREE.TextureLoader().load('./ice-and-fuel-logo.jpg');
  logoTex.colorSpace = THREE.SRGBColorSpace;
  const frontNeonLogo = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 1.85),
    new THREE.MeshBasicMaterial({ map: logoTex })
  );
  frontNeonLogo.position.set(-3.65, 1.92, facadeZ + 0.06);
  root.add(frontNeonLogo);
  const frontNeonGlow = new THREE.PointLight(0x28c8ff, 3.6, 7.5, 1.4);
  frontNeonGlow.position.set(-3.65, 2.0, facadeZ + 0.8);
  root.add(frontNeonGlow);

  // Right window glowing beer neon sign
  const openTex = createNeonSignTexture('ICE COLD BEER', '#ff5238', '#ffe066', 'OPEN LATE · 215 N KIRKWOOD');
  const rightNeon = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.82), new THREE.MeshBasicMaterial({ map: openTex }));
  rightNeon.position.set(3.65, 2.0, facadeZ + 0.06);
  root.add(rightNeon);
  const rightGlow = new THREE.PointLight(0xff7838, 2.8, 6.5, 1.5);
  rightGlow.position.set(3.65, 2.0, facadeZ + 0.75);
  root.add(rightGlow);

  // Center Recessed Glass Storefront Entry Door + "215" Transom Sign!
  const entryGroup = new THREE.Group();
  entryGroup.position.set(0, 0, facadeZ + 0.04);
  const entryFrame = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.95, 0.16), darkTrimMat);
  entryFrame.position.y = 1.48;
  entryGroup.add(entryFrame);
  const entryGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.75, 2.15),
    new THREE.MeshBasicMaterial({ color: 0xffc870 })
  );
  entryGlass.position.set(0, 1.32, 0.09);
  entryGroup.add(entryGlass);
  const doorBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.2, 0.06), darkTrimMat);
  doorBar.position.set(0, 1.32, 0.1);
  entryGroup.add(doorBar);
  [-0.14, 0.14].forEach((hx) => {
    const pull = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 8), brassMat);
    pull.position.set(hx, 1.08, 0.14);
    entryGroup.add(pull);
  });
  const addrTex = createNeonSignTexture('KIRKWOOD ICE & FUEL', '#ffffff', '#ffd54f', '215 N. KIRKWOOD RD');
  const headerSign = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 0.92), new THREE.MeshBasicMaterial({ map: addrTex }));
  headerSign.position.set(0, 4.18, 0.08);
  entryGroup.add(headerSign);
  root.add(entryGroup);

  // Classic Downtown Canvas Storefront Awning overhanging the sidewalk!
  const awningGroup = new THREE.Group();
  awningGroup.position.set(0, 3.22, facadeZ + 0.65);
  const awningSlope = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.12, 1.45), awningMat);
  awningSlope.rotation.x = 0.28;
  awningSlope.castShadow = true;
  awningGroup.add(awningSlope);
  const valance = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.26, 0.06), awningMat);
  valance.position.set(0, -0.22, 0.68);
  awningGroup.add(valance);
  for (let sx = -5.2; sx <= 5.2; sx += 1.3) {
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.27, 0.07), awningStripeMat);
    stripe.position.set(sx, -0.22, 0.685);
    awningGroup.add(stripe);
  }
  root.add(awningGroup);

  // 3. CLASSIC BLACK WROUGHT-IRON KIRKWOOD STREETLAMPS ON THE SIDEWALK!
  const streetLights = [];
  [-5.2, 5.2].forEach((lx) => {
    const lamp = new THREE.Group();
    lamp.position.set(lx, 0, 1.35);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.55, 10), darkTrimMat);
    base.position.y = 0.28;
    lamp.add(base);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.08, 3.4, 10), darkTrimMat);
    pole.position.y = 2.0;
    pole.castShadow = true;
    lamp.add(pole);
    const globe = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0xffe8a8, emissive: 0xffc454, emissiveIntensity: 2.0 })
    );
    globe.position.y = 3.78;
    lamp.add(globe);
    const sl = new THREE.PointLight(0xffc96b, 6.2, 13.0, 1.4);
    sl.position.y = 3.65;
    lamp.add(sl);
    root.add(lamp);
    streetLights.push({ light: sl, globe });
  });

  // Starry Kirkwood Night Sky!
  const starGeo = new THREE.BufferGeometry();
  const starArr = new Float32Array(110 * 3);
  for (let i = 0; i < 110; i++) {
    starArr[i * 3] = (Math.random() - 0.5) * 40;
    starArr[i * 3 + 1] = 6.5 + Math.random() * 10;
    starArr[i * 3 + 2] = -18 + Math.random() * 14;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starArr, 3));
  root.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xfff8e6, size: 0.09, transparent: true, opacity: 0.8 })));

  // 4. MOVABLE SIDEWALK PATIO TABLES, CHAIRS, BOTTLES & BASEBALL BAT!
  const knockableProps = [];
  let onGlassShatter = null;

  function shatterProp(prop) {
    if (prop.shattered) return;
    prop.shattered = true;
    prop.knocked = false;
    prop.mesh.visible = false;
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
    } else {
      if (lift) prop.vel.y = Math.max(prop.vel.y, (1.8 + Math.random() * 2.2) * Math.min(1.5, invMass));
      prop.angVel.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
    }
  }

  function makeSidewalkBottle(x, y, z, green = false) {
    const g = new THREE.Group();
    const tint = green ? 0x2a7d3b : 0x99531c;
    const mat = new THREE.MeshStandardMaterial({ color: tint, roughness: 0.14, metalness: 0.15 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.16, 10), mat);
    body.position.y = 0.08;
    g.add(body);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.024, 0.1, 8), mat);
    neck.position.y = 0.2;
    g.add(neck);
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

  function makeSidewalkTable(x, z) {
    const tbl = new THREE.Group();
    tbl.position.set(x, 0, z);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.52, 0.05, 16), darkTrimMat);
    top.position.y = 0.76;
    top.castShadow = true;
    tbl.add(top);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.74, 10), darkTrimMat);
    pole.position.y = 0.37;
    tbl.add(pole);
    root.add(tbl);
    knockableProps.push({
      mesh: tbl,
      originPos: tbl.position.clone(),
      originRot: tbl.rotation.clone(),
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      knocked: false,
      radius: 0.6,
      mass: 2.5,
      kind: 'table',
      floorY: 0,
    });
    makeSidewalkBottle(x - 0.14, 0.79, z + 0.06, false);
    makeSidewalkBottle(x + 0.15, 0.79, z - 0.06, true);
    return tbl;
  }

  const leftSidewalkTable = makeSidewalkTable(-3.4, -1.55);
  const rightSidewalkTable = makeSidewalkTable(3.4, -1.55);

  // Leaning Baseball Bat right next to the storefront entry door!
  const pickupBat = new THREE.Group();
  pickupBat.position.set(1.45, 0, facadeZ + 0.35);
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

  // 5. EXTERIOR NIGHT LIGHTING + BEACON / BOSS AURA
  const hemi = new THREE.HemisphereLight(0xb8d4ff, 0x261d18, 0.78);
  root.add(hemi);
  const moonKey = new THREE.DirectionalLight(0xffe0b2, 1.15);
  moonKey.position.set(-2.5, 6.8, 5.2);
  moonKey.castShadow = true;
  root.add(moonKey);

  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xffcf4d, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false });
  const hotspotBeacon = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.64, 28), beaconMat);
  hotspotBeacon.rotation.x = -Math.PI / 2;
  hotspotBeacon.position.set(0, 0.025, 0);
  hotspotBeacon.visible = false;
  root.add(hotspotBeacon);

  const bossAuraMat = new THREE.MeshBasicMaterial({ color: 0xff3b3b, transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false });
  const bossAuraRing = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.82, 32), bossAuraMat);
  bossAuraRing.rotation.x = -Math.PI / 2;
  bossAuraRing.position.set(0, 0.022, 0);
  bossAuraRing.visible = false;
  root.add(bossAuraRing);

  const colliders = [
    { minX: -5.45, maxX: -4.95, minZ: 1.1, maxZ: 1.6 },
    { minX: 4.95, maxX: 5.45, minZ: 1.1, maxZ: 1.6 },
  ];

  const hotspots = [
    {
      id: 'storefront_window',
      label: 'STOREFRONT GLASS SLAM',
      pos: new THREE.Vector3(-3.65, 1.35, -2.85),
      triggerRadius: 2.35,
      damage: 48,
      tabBonus: 25,
      verb: 'slammed against the Ice & Fuel front window!',
    },
    {
      id: 'streetlamp',
      label: 'STREETLAMP SMASH',
      pos: new THREE.Vector3(5.2, 1.35, 1.35),
      triggerRadius: 2.25,
      damage: 46,
      tabBonus: 20,
      verb: 'wrapped around the Kirkwood streetlamp!',
    },
    {
      id: 'dining_table',
      label: 'SIDEWALK TABLE SLAM',
      pos: new THREE.Vector3(3.4, 0.9, -1.55),
      triggerRadius: 2.25,
      damage: 45,
      tabBonus: 20,
      verb: 'slammed through the sidewalk patio table!',
      prop: rightSidewalkTable,
    },
  ];

  function update(dt, elapsed, lightLevel = 1.0) {
    streetLights.forEach((s, idx) => {
      const pulse = 0.96 + Math.sin(elapsed * 2.2 + idx) * 0.04;
      s.light.intensity = 6.2 * lightLevel * pulse;
    });
    frontNeonGlow.intensity = 3.6 * lightLevel;
    if (pickupBat.visible) batGlow.intensity = 1.4 + Math.sin(elapsed * 4.5) * 0.6;
    hotspots[2].pos.set(rightSidewalkTable.position.x, 0.9, rightSidewalkTable.position.z);

    if (hotspotBeacon.visible) {
      const s = 1.0 + Math.sin(elapsed * 6.5) * 0.14;
      hotspotBeacon.scale.set(s, s, 1);
      hotspotBeacon.rotation.z += dt * 1.6;
    }
    if (bossAuraRing.visible) {
      const bs = 1.0 + Math.sin(elapsed * 8.0) * 0.12;
      bossAuraRing.scale.set(bs, bs, 1);
      bossAuraRing.rotation.z -= dt * 2.2;
    }

    for (const prop of knockableProps) {
      if (!prop.knocked) continue;
      if (prop.kind === 'table') {
        prop.mesh.position.x += prop.vel.x * dt;
        prop.mesh.position.z += prop.vel.z * dt;
        prop.mesh.rotation.y += prop.angVel.y * dt;
        const drag = Math.pow(0.025, dt);
        prop.vel.multiplyScalar(drag);
        prop.angVel.multiplyScalar(drag);
        prop.mesh.position.x = THREE.MathUtils.clamp(prop.mesh.position.x, -5.8, 5.8);
        prop.mesh.position.z = THREE.MathUtils.clamp(prop.mesh.position.z, -2.5, 2.2);
        if (prop.vel.lengthSq() < 0.002) {
          prop.vel.set(0, 0, 0);
          prop.knocked = false;
        }
      } else {
        prop.vel.y -= 13.5 * dt;
        prop.mesh.position.addScaledVector(prop.vel, dt);
        prop.mesh.rotation.x += prop.angVel.x * dt;
        prop.mesh.rotation.y += prop.angVel.y * dt;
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
          if (prop.vel.lengthSq() < 0.01) prop.knocked = false;
        }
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
    bounds: { minX: -6.1, maxX: 6.1, minZ: -2.85, maxZ: 2.85 },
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
