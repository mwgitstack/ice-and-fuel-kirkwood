import * as THREE from 'three';
import {
  createWoodFloorTextures,
  createWainscotingTexture,
  createWallTexture,
  createCeilingTexture,
  createBarTopTexture,
  createTableTopTexture,
  createIceAndFuelSignTexture,
  createNeonSignTexture,
  createSurfboardTexture,
  createChalkboardTexture,
  createAnimatedSportsTV,
  createDartboardTexture,
  createLightConeTexture,
  createSoftGlowTexture,
  createLastCallSignTexture,
  createPennantTexture,
  createMemorabiliaFrameTexture,
  createCoasterTexture,
  createCheckeredLinerTexture,
} from '../textures/proceduralTextures.js';

export function buildIceAndFuelBar(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const width = 15.0; // X: -7.5 .. +7.5
  const depth = 8.8;  // Z: -4.4 .. +4.4
  const height = 4.2; // Y: 0 .. 4.2

  const floorTex = createWoodFloorTextures();
  const wainscotTex = createWainscotingTexture();
  const crimsonTex = createWallTexture('#7d1e22', '#9e2a2e');
  const tealTex = createWallTexture('#24474e', '#315c66');
  const ceilingTex = createCeilingTexture();
  const barTopTex = createBarTopTexture();
  const tableTealTex = createTableTopTexture(true);
  const tableCharcoalTex = createTableTopTexture(false);

  // Materials
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x3b2213, roughness: 0.62, metalness: 0.08 });
  const honeyWoodMat = new THREE.MeshStandardMaterial({ color: 0x875227, roughness: 0.55, metalness: 0.05 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd8dee6, roughness: 0.16, metalness: 0.92 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd6a444, roughness: 0.28, metalness: 0.85 });
  const burgundyVinylMat = new THREE.MeshStandardMaterial({ color: 0x6a151b, roughness: 0.36, metalness: 0.05 });
  const blackMetalMat = new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 0.45, metalness: 0.65 });

  // 1. FLOOR + SUBTLE WARM VARNISH / SPILLED-BEER SPECULAR SHEEN HIGHLIGHTS
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshStandardMaterial({
      map: floorTex.map,
      roughnessMap: floorTex.roughnessMap,
      bumpMap: floorTex.roughnessMap,
      bumpScale: 0.028,
      roughness: 0.56,
      metalness: 0.16,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);

  // Subtle glossy varnish / damp beer-spill patches catching overhead pendant & neon reflections
  const puddleMat = new THREE.MeshStandardMaterial({
    color: 0x3b2412,
    roughness: 0.06,
    metalness: 0.28,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const puddleGeo = new THREE.CircleGeometry(1, 20);
  [
    { x: -3.2, z: -0.35, sx: 1.35, sz: 0.75, rot: 0.2 },
    { x: -0.8, z: 0.65, sx: 1.15, sz: 0.68, rot: -0.4 },
    { x: 2.4, z: -0.6, sx: 1.45, sz: 0.85, rot: 0.55 },
    { x: 4.1, z: 2.35, sx: 0.95, sz: 0.62, rot: -0.25 },
  ].forEach((p) => {
    const sheen = new THREE.Mesh(puddleGeo, puddleMat);
    sheen.rotation.x = -Math.PI / 2;
    sheen.rotation.z = p.rot;
    sheen.scale.set(p.sx, p.sz, 1);
    sheen.position.set(p.x, 0.005, p.z);
    sheen.receiveShadow = true;
    root.add(sheen);
  });

  // 2. MATTE BLACK ACOUSTIC CEILING
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshStandardMaterial({ map: ceilingTex, roughness: 0.9, metalness: 0.05 })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = height;
  root.add(ceiling);

  // 3. WALLS — Left/Back Bar Side (Slate-Teal) & Right/Back Dining Side (Deep Crimson + Honey Wainscoting)
  const tealWallMat = new THREE.MeshStandardMaterial({ map: tealTex, roughness: 0.82 });
  const crimsonWallMat = new THREE.MeshStandardMaterial({ map: crimsonTex, roughness: 0.82 });
  const wainscotMat = new THREE.MeshStandardMaterial({ map: wainscotTex, roughness: 0.65 });

  // Back wall left half (Bar room: x = -7.5 .. +1.2, width = 8.7)
  const backBarWall = new THREE.Mesh(new THREE.PlaneGeometry(8.7, height), tealWallMat);
  backBarWall.position.set(-3.15, height / 2, -depth / 2);
  backBarWall.receiveShadow = true;
  root.add(backBarWall);

  // Back wall right half (Dining room: x = +1.2 .. +7.5, width = 6.3)
  const backDiningUpper = new THREE.Mesh(new THREE.PlaneGeometry(6.3, height - 1.15), crimsonWallMat);
  backDiningUpper.position.set(4.35, 1.15 + (height - 1.15) / 2, -depth / 2);
  backDiningUpper.receiveShadow = true;
  root.add(backDiningUpper);

  const backDiningLower = new THREE.Mesh(new THREE.PlaneGeometry(6.3, 1.15), wainscotMat);
  backDiningLower.position.set(4.35, 1.15 / 2, -depth / 2 + 0.01);
  backDiningLower.receiveShadow = true;
  root.add(backDiningLower);

  // Wooden room divider pillar between bar & red dining area
  const dividerPost = new THREE.Mesh(new THREE.BoxGeometry(0.24, height, 0.28), honeyWoodMat);
  dividerPost.position.set(1.2, height / 2, -depth / 2 + 0.14);
  dividerPost.castShadow = true;
  root.add(dividerPost);

  // Right wall (Crimson dining room)
  const rightUpper = new THREE.Mesh(new THREE.PlaneGeometry(depth, height - 1.15), crimsonWallMat);
  rightUpper.rotation.y = -Math.PI / 2;
  rightUpper.position.set(width / 2, 1.15 + (height - 1.15) / 2, 0);
  rightUpper.receiveShadow = true;
  root.add(rightUpper);

  const rightLower = new THREE.Mesh(new THREE.PlaneGeometry(depth, 1.15), wainscotMat);
  rightLower.rotation.y = -Math.PI / 2;
  rightLower.position.set(width / 2 - 0.01, 1.15 / 2, 0);
  rightLower.receiveShadow = true;
  root.add(rightLower);

  // Left wall (Slate-teal bar entrance wall + Kirkwood front window glow)
  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(depth, height), tealWallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-width / 2, height / 2, 0);
  leftWall.receiveShadow = true;
  root.add(leftWall);

  // Streetlight glow window on left front wall (215 N Kirkwood Rd entrance)
  const windowFrame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.1, 2.4), darkWoodMat);
  windowFrame.position.set(-width / 2 + 0.06, 1.9, 2.4);
  root.add(windowFrame);

  const windowGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(2.15, 1.85),
    new THREE.MeshStandardMaterial({
      color: 0x16243a,
      emissive: 0x243b5e,
      emissiveIntensity: 0.7,
      roughness: 0.15,
    })
  );
  windowGlass.rotation.y = Math.PI / 2;
  windowGlass.position.set(-width / 2 + 0.14, 1.9, 2.4);
  root.add(windowGlass);

  // 4. LONG MAIN BAR COUNTER & HONEY-OAK BACK BAR
  const barGroup = new THREE.Group();
  root.add(barGroup);

  const barLength = 7.4;
  const barCenterX = -2.9;
  const barZ = -1.95;

  // Bar front body
  const barBody = new THREE.Mesh(new THREE.BoxGeometry(barLength, 1.06, 0.72), darkWoodMat);
  barBody.position.set(barCenterX, 0.53, barZ);
  barBody.castShadow = true;
  barBody.receiveShadow = true;
  barGroup.add(barBody);

  // Front decorative wood panels
  for (let i = 0; i < 6; i++) {
    const px = barCenterX - barLength / 2 + 0.65 + i * 1.22;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.76, 0.04), honeyWoodMat);
    panel.position.set(px, 0.52, barZ + 0.37);
    barGroup.add(panel);
  }

  // Glossy varnished oak countertop with real clearcoat specular reflections!
  const barTop = new THREE.Mesh(
    new THREE.BoxGeometry(barLength + 0.24, 0.09, 0.96),
    new THREE.MeshPhysicalMaterial({
      map: barTopTex,
      bumpMap: barTopTex,
      bumpScale: 0.012,
      roughness: 0.18,
      metalness: 0.06,
      clearcoat: 0.92,
      clearcoatRoughness: 0.14,
    })
  );
  barTop.position.set(barCenterX, 1.1, barZ + 0.06);
  barTop.castShadow = true;
  barTop.receiveShadow = true;
  barGroup.add(barTop);

  // Warm amber under-bar LED glow strip tucked beneath the oak counter lip!
  const underBarLed = new THREE.Mesh(
    new THREE.BoxGeometry(barLength + 0.1, 0.028, 0.03),
    new THREE.MeshBasicMaterial({ color: 0xffb347 })
  );
  underBarLed.position.set(barCenterX, 1.035, barZ + 0.41);
  barGroup.add(underBarLed);

  // Cool cyan-blue Ice & Fuel neon rim-light spilling across the bar & fighters!
  const barNeonSpill = new THREE.PointLight(0x28c8ff, 3.4, 7.8, 1.5);
  barNeonSpill.position.set(-2.9, 2.55, -2.95);
  barGroup.add(barNeonSpill);

  // Brass footrail along front of bar
  const footrail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, barLength, 12), brassMat);
  footrail.rotation.z = Math.PI / 2;
  footrail.position.set(barCenterX, 0.18, barZ + 0.48);
  barGroup.add(footrail);

  // Chrome Multi-Tap Draft Beer Towers (2 towers on the bar!)
  const tapPositions = [-4.3, -1.55];
  tapPositions.forEach((tx) => {
    const tower = new THREE.Group();
    tower.position.set(tx, 1.15, barZ - 0.18);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.44, 14), chromeMat);
    col.position.y = 0.22;
    tower.add(col);
    const crossBar = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.1, 0.1), chromeMat);
    crossBar.position.y = 0.44;
    tower.add(crossBar);

    const handleColors = [0xd4382c, 0xf2be2c, 0x2665b8, 0x2b8a4e];
    for (let h = 0; h < 4; h++) {
      const hx = -0.2 + h * 0.135;
      const spigot = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.09, 8), chromeMat);
      spigot.rotation.x = Math.PI / 2.6;
      spigot.position.set(hx, 0.42, 0.08);
      tower.add(spigot);

      const handle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.012, 0.18, 8),
        new THREE.MeshStandardMaterial({ color: handleColors[h], roughness: 0.3 })
      );
      handle.rotation.x = -0.25;
      handle.position.set(hx, 0.56, 0.06);
      tower.add(handle);
    }
    barGroup.add(tower);
  });

  // Back-bar honey oak cabinetry, liquor shelves, stainless counter & vintage mirror
  const backCounter = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.96, 0.68), honeyWoodMat);
  backCounter.position.set(-3.0, 0.48, -4.02);
  backCounter.receiveShadow = true;
  barGroup.add(backCounter);

  const upperBackBar = new THREE.Mesh(new THREE.BoxGeometry(7.6, 2.0, 0.22), darkWoodMat);
  upperBackBar.position.set(-3.0, 1.96, -4.26);
  barGroup.add(upperBackBar);

  // Back-bar liquor bottles (3 glowing rows — pooled geo & materials for mobile 60 FPS!)
  const bottleColors = [0xd98a2b, 0x3b8c4a, 0xc9352b, 0x4ca3d9, 0xebd178, 0x8c3b9c, 0xe8e4d8];
  const sharedBottleGeo = new THREE.CylinderGeometry(0.032, 0.038, 0.24, 8);
  const bottleMats = bottleColors.map(
    (bColor) =>
      new THREE.MeshStandardMaterial({
        color: bColor,
        emissive: bColor,
        emissiveIntensity: 0.16,
        roughness: 0.14,
        metalness: 0.12,
      })
  );
  const shelfGeo = new THREE.BoxGeometry(7.2, 0.04, 0.24);
  for (let row = 0; row < 3; row++) {
    const sy = 1.18 + row * 0.34;
    const shelf = new THREE.Mesh(shelfGeo, honeyWoodMat);
    shelf.position.set(-3.0, sy, -4.12);
    barGroup.add(shelf);

    for (let b = 0; b < 22; b++) {
      const bx = -6.2 + b * 0.3 + (row % 2) * 0.08;
      if (row === 2 && bx > -4.6 && bx < -1.4) continue; // leave space for mirror
      const mat = bottleMats[(b * 3 + row * 5) % bottleMats.length];
      const bottle = new THREE.Mesh(sharedBottleGeo, mat);
      bottle.position.set(bx, sy + 0.14, -4.1);
      barGroup.add(bottle);
    }
  }

  // Authentic Glowing "KIRKWOOD ICE & FUEL COMPANY" Neon Sign behind the oak bar!
  const texLoader = new THREE.TextureLoader();
  const realNeonTex = texLoader.load('./ice-and-fuel-logo.jpg');
  realNeonTex.colorSpace = THREE.SRGBColorSpace;
  realNeonTex.anisotropy = 8;

  const mirrorBack = new THREE.Mesh(
    new THREE.BoxGeometry(2.95, 1.9, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x07090d, roughness: 0.25, metalness: 0.3 })
  );
  mirrorBack.position.set(-2.95, 2.52, -4.16);
  barGroup.add(mirrorBack);

  const mirrorSign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 1.85),
    new THREE.MeshStandardMaterial({
      map: realNeonTex,
      emissiveMap: realNeonTex,
      emissive: new THREE.Color(0xcff6ff),
      emissiveIntensity: 1.45,
      roughness: 0.15,
    })
  );
  mirrorSign.position.set(-2.95, 2.52, -4.11);
  barGroup.add(mirrorSign);

  const realNeonGlow = new THREE.PointLight(0x46c8ff, 2.6, 6.2, 1.6);
  realNeonGlow.position.set(-2.95, 2.5, -3.55);
  barGroup.add(realNeonGlow);

  // Also hang a matching glowing Ice & Fuel neon sign inside the front pub window on the left wall!
  const windowNeon = new THREE.Mesh(
    new THREE.PlaneGeometry(1.75, 1.25),
    new THREE.MeshStandardMaterial({
      map: realNeonTex,
      emissiveMap: realNeonTex,
      emissive: new THREE.Color(0xcff6ff),
      emissiveIntensity: 1.5,
      roughness: 0.15,
    })
  );
  windowNeon.rotation.y = Math.PI / 2;
  windowNeon.position.set(-width / 2 + 0.17, 1.95, 2.4);
  root.add(windowNeon);

  // Wooden canopy beam above the bar with MULTI-COLORED FAIRY / CHRISTMAS STRING LIGHTS!
  const canopyBeam = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.24, 0.24), darkWoodMat);
  canopyBeam.position.set(-2.9, 3.25, barZ + 0.15);
  barGroup.add(canopyBeam);

  const fairyLights = [];
  const fairyPalette = [0xff4040, 0x42a8ff, 0x45e86a, 0xffd23f, 0xff62c8];
  const sharedFairyGeo = new THREE.SphereGeometry(0.036, 7, 7);
  for (let i = 0; i < 28; i++) {
    const t = i / 27;
    const fx = -6.6 + t * 7.4;
    const sag = Math.sin((t * 6) * Math.PI) * 0.09;
    const col = fairyPalette[i % fairyPalette.length];
    const bulb = new THREE.Mesh(
      sharedFairyGeo,
      new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 2.2,
      })
    );
    bulb.position.set(fx, 3.12 - Math.abs(sag), barZ + 0.28);
    barGroup.add(bulb);
    fairyLights.push({ mesh: bulb, phase: i * 0.65 });
  }

  // 5. WARM YELLOW DOME PENDANT LAMPS + VOLUMETRIC LIGHT HAZE CONES (signature Ice & Fuel feature!)
  const lightConeTex = createLightConeTexture();
  const softGlowTex = createSoftGlowTexture();
  const sharedCordGeo = new THREE.CylinderGeometry(0.012, 0.012, 1.35, 6);
  const sharedDomeGeo = new THREE.SphereGeometry(0.24, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const sharedConeGeo = new THREE.CylinderGeometry(0.21, 1.18, 2.25, 18, 1, true);

  const pendantLights = [];
  const pendantXs = [-5.7, -3.9, -2.1, -0.3];
  pendantXs.forEach((px) => {
    const cord = new THREE.Mesh(sharedCordGeo, blackMetalMat);
    cord.position.set(px, height - 0.68, barZ + 0.08);
    root.add(cord);

    const dome = new THREE.Mesh(
      sharedDomeGeo,
      new THREE.MeshStandardMaterial({
        color: 0xffd46e,
        emissive: 0xffb838,
        emissiveIntensity: 1.55,
        roughness: 0.28,
        side: THREE.DoubleSide,
      })
    );
    dome.position.set(px, 2.75, barZ + 0.08);
    root.add(dome);

    // Warm volumetric-style light haze cone streaming down onto the oak bar
    const hazeMat = new THREE.MeshBasicMaterial({
      map: lightConeTex,
      color: 0xffcf70,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const hazeCone = new THREE.Mesh(sharedConeGeo, hazeMat);
    hazeCone.position.set(px, 1.58, barZ + 0.08);
    root.add(hazeCone);

    const light = new THREE.PointLight(0xffb84d, 4.4, 7.5, 1.7);
    light.position.set(px, 2.55, barZ + 0.15);
    root.add(light);
    pendantLights.push({ light, baseIntensity: 4.4, dome, hazeMat });
  });

  // 5b. FLOATING GOLDEN BAR DUST MOTES (120 warm drifting tavern air particles — 1 draw call!)
  const MOTE_COUNT = 120;
  const motePositions = new Float32Array(MOTE_COUNT * 3);
  const moteColors = new Float32Array(MOTE_COUNT * 3);
  const moteSeeds = new Float32Array(MOTE_COUNT * 3); // [phase, driftSpeed, baseX]
  const tmpColor = new THREE.Color();

  for (let i = 0; i < MOTE_COUNT; i++) {
    const mx = (Math.random() - 0.5) * 13.6;
    const my = 0.45 + Math.random() * 3.1;
    const mz = -3.6 + Math.random() * 7.2;
    motePositions[i * 3] = mx;
    motePositions[i * 3 + 1] = my;
    motePositions[i * 3 + 2] = mz;

    moteSeeds[i * 3] = Math.random() * Math.PI * 2;
    moteSeeds[i * 3 + 1] = 0.055 + Math.random() * 0.09;
    moteSeeds[i * 3 + 2] = mx;

    // Warm golden tavern glow (with faint icy-blue shimmer near the Ice & Fuel neon sign!)
    if (mx > -4.6 && mx < -1.2 && mz < -2.2 && Math.random() < 0.45) {
      tmpColor.setHex(0x9ce2ff);
    } else {
      tmpColor.setHSL(0.095 + Math.random() * 0.035, 0.88, 0.68 + Math.random() * 0.18);
    }
    moteColors[i * 3] = tmpColor.r;
    moteColors[i * 3 + 1] = tmpColor.g;
    moteColors[i * 3 + 2] = tmpColor.b;
  }

  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  moteGeo.setAttribute('color', new THREE.BufferAttribute(moteColors, 3));
  const moteMat = new THREE.PointsMaterial({
    size: 0.095,
    map: softGlowTex,
    vertexColors: true,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const dustMotes = new THREE.Points(moteGeo, moteMat);
  root.add(dustMotes);

  // 6. BARSTOOLS ALONG THE BAR (some knockable!)
  const knockableProps = [];
  const stoolPositions = [-5.8, -4.6, -3.3, -2.1, -0.7, 0.3];
  stoolPositions.forEach((sx, idx) => {
    const stool = new THREE.Group();
    stool.position.set(sx, 0, barZ + 0.92);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.24, 0.68, 12), blackMetalMat);
    base.position.y = 0.34;
    stool.add(base);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.015, 8, 16), chromeMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.24;
    stool.add(ring);

    const cushion = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.21, 0.09, 14), burgundyVinylMat);
    cushion.position.y = 0.72;
    cushion.castShadow = true;
    stool.add(cushion);

    root.add(stool);
    knockableProps.push({
      mesh: stool,
      originPos: stool.position.clone(),
      originRot: stool.rotation.clone(),
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      knocked: false,
      radius: 0.32,
      mass: 1.6,
      kind: 'furniture',
      floorY: 0,
    });
  });

  // 7. BREAKABLE/KNOCKABLE PINT GLASSES, SMASHABLE BEER BOTTLES, COASTERS & HOT WINGS BASKETS
  const pintMat = new THREE.MeshStandardMaterial({
    color: 0xf4b63c,
    emissive: 0x6b4300,
    emissiveIntensity: 0.22,
    roughness: 0.12,
    metalness: 0.1,
  });
  const foamMat = new THREE.MeshStandardMaterial({ color: 0xfff8e6, roughness: 0.85 });
  const sharedPintCupGeo = new THREE.CylinderGeometry(0.052, 0.038, 0.18, 10);
  const sharedPintFoamGeo = new THREE.CylinderGeometry(0.054, 0.052, 0.035, 10);

  // Smashable longneck beer bottle shared geometries & materials (brown amber + emerald green!)
  const sharedBottleBodyGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.17, 10);
  const sharedBottleNeckGeo = new THREE.CylinderGeometry(0.014, 0.034, 0.11, 8);
  const sharedBottleLabelGeo = new THREE.CylinderGeometry(0.0375, 0.0375, 0.072, 10);
  const sharedBottleCapGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.014, 8);
  const amberGlassMat = new THREE.MeshStandardMaterial({
    color: 0x8f4d18,
    emissive: 0x452205,
    emissiveIntensity: 0.35,
    roughness: 0.14,
    metalness: 0.18,
  });
  const greenGlassMat = new THREE.MeshStandardMaterial({
    color: 0x267a3a,
    emissive: 0x0f3b1a,
    emissiveIntensity: 0.35,
    roughness: 0.14,
    metalness: 0.18,
  });
  const bottleLabelMat = new THREE.MeshStandardMaterial({ color: 0xf6eedb, roughness: 0.72 });
  const bottleCapMat = new THREE.MeshStandardMaterial({ color: 0xd9a838, roughness: 0.28, metalness: 0.78 });

  function makeBeerBottle(x, y, z, isGreen = false) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const glassMat = isGreen ? greenGlassMat : amberGlassMat;
    const body = new THREE.Mesh(sharedBottleBodyGeo, glassMat);
    body.position.y = 0.085;
    body.castShadow = true;
    g.add(body);
    const neck = new THREE.Mesh(sharedBottleNeckGeo, glassMat);
    neck.position.y = 0.215;
    g.add(neck);
    const label = new THREE.Mesh(sharedBottleLabelGeo, bottleLabelMat);
    label.position.y = 0.09;
    g.add(label);
    const cap = new THREE.Mesh(sharedBottleCapGeo, bottleCapMat);
    cap.position.y = 0.275;
    g.add(cap);
    root.add(g);

    knockableProps.push({
      mesh: g,
      originPos: g.position.clone(),
      originRot: g.rotation.clone(),
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      knocked: false,
      shattered: false,
      radius: 0.16,
      mass: 0.38,
      kind: 'small',
      isGlass: true,
      isBottle: true,
      glassTint: isGreen ? 0x38b856 : 0xc97b28,
      floorY: 0.08,
    });
    return g;
  }

  // Place gleaming smashable longneck beer bottles along the oak bar & on both dining tables!
  [
    [-4.85, 1.15, barZ + 0.34, false],
    [-3.15, 1.15, barZ + 0.36, true],
    [-1.75, 1.15, barZ + 0.32, false],
    [-0.25, 1.15, barZ + 0.34, true],
    [4.42, 0.79, -2.92, false],
    [3.88, 0.79, -3.12, true],
    [4.35, 0.79, 1.32, false],
    [5.05, 0.79, 1.05, true],
  ].forEach(([bx, by, bz, green]) => makeBeerBottle(bx, by, bz, green));

  const coasterTex = createCoasterTexture();
  const coasterGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.008, 12);
  const coasterMat = new THREE.MeshStandardMaterial({ map: coasterTex, roughness: 0.85 });

  const checkeredTex = createCheckeredLinerTexture();
  const basketMat = new THREE.MeshStandardMaterial({ color: 0xb81e22, roughness: 0.48 });
  const linerMat = new THREE.MeshStandardMaterial({ map: checkeredTex, roughness: 0.82 });
  const wingGlazeMat = new THREE.MeshStandardMaterial({
    color: 0xb53c14,
    emissive: 0x2e0b02,
    emissiveIntensity: 0.22,
    roughness: 0.22,
    metalness: 0.08,
  });
  const ranchCupMat = new THREE.MeshStandardMaterial({ color: 0xf6f3ea, roughness: 0.3 });
  const ranchFillMat = new THREE.MeshStandardMaterial({ color: 0xfffdf5, roughness: 0.45 });
  const sharedBasketGeo = new THREE.CylinderGeometry(0.155, 0.125, 0.065, 12);
  const sharedWingGeo = new THREE.CapsuleGeometry(0.024, 0.055, 4, 6);
  const sharedRanchCupGeo = new THREE.CylinderGeometry(0.032, 0.025, 0.034, 8);
  const sharedRanchTopGeo = new THREE.CircleGeometry(0.028, 8);

  function makeCoaster(x, y, z) {
    const c = new THREE.Mesh(coasterGeo, coasterMat);
    c.position.set(x, y, z);
    c.rotation.y = Math.random() * Math.PI * 2;
    root.add(c);
    knockableProps.push({
      mesh: c,
      originPos: c.position.clone(),
      originRot: c.rotation.clone(),
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      knocked: false,
      radius: 0.09,
      mass: 0.18,
      kind: 'small',
      isGlass: false,
      floorY: 0.01,
    });
    return c;
  }

  function makeHotWingsBasket(x, y, z, rotY = 0) {
    const b = new THREE.Group();
    b.position.set(x, y, z);
    b.rotation.y = rotY;

    // Oval red plastic pub basket
    const shell = new THREE.Mesh(sharedBasketGeo, basketMat);
    shell.scale.set(1.25, 1.0, 0.82);
    shell.position.y = 0.032;
    shell.castShadow = true;
    b.add(shell);

    // Checkered deli liner inside
    const liner = new THREE.Mesh(sharedBasketGeo, linerMat);
    liner.scale.set(1.16, 0.82, 0.74);
    liner.position.y = 0.046;
    b.add(liner);

    // Pile of glazed St. Louis hot wings!
    const wingOffsets = [
      [-0.07, 0.072, -0.02, 0.4, 0.8, 1.2],
      [0.01, 0.08, -0.03, -0.5, 0.2, 1.4],
      [0.07, 0.072, 0.01, 0.3, -0.6, 1.15],
      [-0.04, 0.078, 0.04, -0.2, 1.1, 1.35],
      [0.03, 0.086, 0.035, 0.6, -0.9, 1.05],
      [-0.01, 0.098, 0.0, 0.15, 0.45, 1.48],
    ];
    wingOffsets.forEach(([wx, wy, wz, rx, ry, rz]) => {
      const wing = new THREE.Mesh(sharedWingGeo, wingGlazeMat);
      wing.position.set(wx, wy, wz);
      wing.rotation.set(rx, ry, rz);
      b.add(wing);
    });

    // Side ceramic ranch dipping cup tucked into the basket corner
    const rCup = new THREE.Mesh(sharedRanchCupGeo, ranchCupMat);
    rCup.position.set(0.115, 0.068, -0.035);
    b.add(rCup);
    const rFill = new THREE.Mesh(sharedRanchTopGeo, ranchFillMat);
    rFill.rotation.x = -Math.PI / 2;
    rFill.position.set(0.115, 0.086, -0.035);
    b.add(rFill);

    root.add(b);
    knockableProps.push({
      mesh: b,
      originPos: b.position.clone(),
      originRot: b.rotation.clone(),
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      knocked: false,
      radius: 0.2,
      mass: 0.45,
      kind: 'small',
      isGlass: false,
      floorY: 0.05,
    });
    return b;
  }

  function makePintGlass(x, y, z, glowing = false) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const cup = new THREE.Mesh(
      sharedPintCupGeo,
      glowing
        ? new THREE.MeshStandardMaterial({
            color: 0xffd24d,
            emissive: 0xffaa18,
            emissiveIntensity: 1.4,
            roughness: 0.12,
          })
        : pintMat
    );
    cup.position.y = 0.09;
    g.add(cup);
    const foam = new THREE.Mesh(sharedPintFoamGeo, foamMat);
    foam.position.y = 0.19;
    g.add(foam);
    root.add(g);
    return g;
  }

  [-5.95, -5.2, -4.45, -3.6, -2.5, -1.75, -0.9, -0.15, 0.45].forEach((bx, idx) => {
    const p = makePintGlass(bx, 1.15, barZ + 0.22, false);
    knockableProps.push({
      mesh: p,
      originPos: p.position.clone(),
      originRot: p.rotation.clone(),
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      knocked: false,
      radius: 0.16,
      mass: 0.4,
      kind: 'small',
      isGlass: true,
      onBarTop: true,
      floorY: 0.08,
    });
    if (idx % 2 === 0) {
      makeCoaster(bx + 0.16, 1.15, barZ + 0.34);
    }
  });

  // Special Intro Pickup: Cold One Pint on the Bar (+30 HP Boost!)
  const pickupPint = makePintGlass(-2.9, 1.15, barZ + 0.34, true);
  const pickupGlow = new THREE.PointLight(0xffb833, 2.2, 2.5);
  pickupGlow.position.set(0, 0.35, 0);
  pickupPint.add(pickupGlow);

  // Special Weapon Pickup: Wooden Cardinals / Kirkwood Baseball Bat leaning at the bar corner!
  const pickupBat = new THREE.Group();
  pickupBat.position.set(1.22, 0.0, -1.62);
  pickupBat.rotation.set(0.24, 0.3, -0.18);

  const batWoodMat = new THREE.MeshStandardMaterial({
    color: 0xd9a86c,
    emissive: 0x4a2e08,
    emissiveIntensity: 0.25,
    roughness: 0.38,
    metalness: 0.05,
  });
  const batGripMat = new THREE.MeshStandardMaterial({ color: 0x1b1b1f, roughness: 0.85 });
  const batBandMat = new THREE.MeshStandardMaterial({ color: 0xc82424, roughness: 0.4 });

  const batBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.022, 0.72, 12), batWoodMat);
  batBarrel.position.y = 0.68;
  batBarrel.castShadow = true;
  pickupBat.add(batBarrel);

  const batTip = new THREE.Mesh(new THREE.SphereGeometry(0.044, 12, 8), batWoodMat);
  batTip.position.y = 1.04;
  pickupBat.add(batTip);

  const batBand = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.029, 0.06, 12), batBandMat);
  batBand.position.y = 0.56;
  pickupBat.add(batBand);

  const batHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.019, 0.32, 10), batGripMat);
  batHandle.position.y = 0.17;
  pickupBat.add(batHandle);

  const batKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.028, 0.03, 10), batGripMat);
  batKnob.position.y = 0.015;
  pickupBat.add(batKnob);

  const batGlow = new THREE.PointLight(0xffcf54, 1.8, 2.4);
  batGlow.position.set(0, 0.65, 0.18);
  pickupBat.add(batGlow);
  root.add(pickupBat);

  // 8. LIVE-ANIMATED SPORTS TVs, NEON SIGNS, PENNANTS, FRAMED MEMORABILIA, LAST CALL SIGN, CHALKBOARD & DARTBOARD
  const hockeyTV = createAnimatedSportsTV('hockey');
  const baseballTV = createAnimatedSportsTV('baseball');
  const animatedTVs = [hockeyTV, baseballTV];

  function updateTVs(elapsed) {
    for (const tvFeed of animatedTVs) {
      tvFeed.update(elapsed);
    }
  }

  const tvLedMat = new THREE.MeshBasicMaterial({ color: 0x3cff6e });
  const tvLedGeo = new THREE.SphereGeometry(0.014, 6, 6);

  function makeTV(x, y, z, rotY, tex, scale = 1) {
    const tv = new THREE.Group();
    tv.position.set(x, y, z);
    tv.rotation.y = rotY;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.5 * scale, 0.88 * scale, 0.08), blackMetalMat);
    tv.add(frame);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.4 * scale, 0.78 * scale),
      new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: 0xffffff,
        emissiveIntensity: 0.78,
        roughness: 0.16,
      })
    );
    screen.position.z = 0.045;
    tv.add(screen);
    const led = new THREE.Mesh(tvLedGeo, tvLedMat);
    led.position.set(0.64 * scale, -0.41 * scale, 0.046);
    tv.add(led);
    root.add(tv);
    return tv;
  }

  // TVs over bar & in dining room (live animated hockey & baseball feeds!)
  makeTV(-5.5, 3.05, -4.25, 0.12, hockeyTV.texture, 1.0);
  makeTV(-0.4, 3.05, -4.25, -0.1, baseballTV.texture, 1.0);
  makeTV(4.4, 2.55, -4.3, -0.06, hockeyTV.texture, 1.15);

  function makeNeon(x, y, z, rotY, title, sub, c1, c2, glowHex) {
    const tex = createNeonSignTexture(title, sub, c1, c2);
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.68, 0.06),
      new THREE.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: 0xffffff,
        emissiveIntensity: 1.35,
        roughness: 0.2,
      })
    );
    sign.position.set(x, y, z);
    sign.rotation.y = rotY;
    root.add(sign);

    const glow = new THREE.PointLight(glowHex, 1.9, 4.6, 1.6);
    glow.position.set(x, y, z);
    glow.translateZ(0.35);
    root.add(glow);
    return { sign, glow };
  }

  makeNeon(-6.6, 2.8, -4.3, 0, 'Yuengling', 'TRADITIONAL LAGER', '#ff5436', '#ffd24c', 0xff6233);
  makeNeon(2.3, 2.75, -4.32, 0, "Leinenkugel's", 'CHIPPEWA FALLS', '#ff64c4', '#4cd6ff', 0xff5eb8);
  makeNeon(7.42, 2.65, -1.6, -Math.PI / 2, 'SOL', 'CERVEZA · KIRKWOOD', '#ffe047', '#ff5436', 0xffc633);

  // Illuminated Crimson/Amber "LAST CALL" Wall Sign on the back crimson dining wall (bloom-powered, zero extra lights!)
  const lastCallTex = createLastCallSignTexture();
  const lastCallMat = new THREE.MeshStandardMaterial({
    map: lastCallTex,
    emissiveMap: lastCallTex,
    emissive: new THREE.Color(0xff9866),
    emissiveIntensity: 1.65,
    roughness: 0.18,
  });
  const lastCallSign = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.58, 0.07), lastCallMat);
  lastCallSign.position.set(6.32, 3.05, -4.32);
  root.add(lastCallSign);

  const lastCallHaloMat = new THREE.MeshBasicMaterial({
    map: softGlowTex,
    color: 0xff4c2b,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const lastCallHalo = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 1.35), lastCallHaloMat);
  lastCallHalo.position.set(6.32, 3.05, -4.37);
  root.add(lastCallHalo);

  // St. Louis Cardinals, Blues & Kirkwood Felt Wall Pennants (crimson & teal walls!)
  const pennantGeo = new THREE.PlaneGeometry(1.18, 0.48);
  const pennantTextures = {
    cardinals: createPennantTexture('cardinals'),
    blues: createPennantTexture('blues'),
    kirkwood: createPennantTexture('kirkwood'),
  };

  function makePennant(x, y, z, rotY, rotZ, team) {
    const pMesh = new THREE.Mesh(
      pennantGeo,
      new THREE.MeshStandardMaterial({
        map: pennantTextures[team],
        transparent: true,
        alphaTest: 0.15,
        roughness: 0.85,
      })
    );
    pMesh.position.set(x, y, z);
    pMesh.rotation.y = rotY;
    pMesh.rotation.z = rotZ;
    root.add(pMesh);
    return pMesh;
  }

  // Back crimson dining wall pennants
  makePennant(2.3, 3.55, -4.37, 0, -0.05, 'cardinals');
  makePennant(4.4, 3.48, -4.37, 0, 0.04, 'blues');
  // Right crimson dining wall pennants (above chalkboard & dartboard)
  makePennant(7.46, 3.22, 0.85, -Math.PI / 2, -0.06, 'cardinals');
  makePennant(7.46, 3.08, 2.55, -Math.PI / 2, 0.05, 'blues');
  // Left teal bar wall pennants (above jukebox & front pub window)
  makePennant(-7.46, 3.35, 0.55, Math.PI / 2, 0.04, 'kirkwood');
  makePennant(-7.46, 3.45, 2.4, Math.PI / 2, -0.05, 'cardinals');

  // Framed Bar Memorabilia (Busch Stadium, Kirkwood Station, Blues #91 Jersey, Cold Beer & Wings)
  const frameBackGeo = new THREE.BoxGeometry(0.76, 0.94, 0.045);
  const frameArtGeo = new THREE.PlaneGeometry(0.72, 0.9);
  function makeMemorabiliaFrame(x, y, z, rotY, variant, scale = 1.0) {
    const fg = new THREE.Group();
    fg.position.set(x, y, z);
    fg.rotation.y = rotY;
    fg.scale.setScalar(scale);

    const backing = new THREE.Mesh(frameBackGeo, darkWoodMat);
    fg.add(backing);
    const artTex = createMemorabiliaFrameTexture(variant);
    const art = new THREE.Mesh(
      frameArtGeo,
      new THREE.MeshStandardMaterial({ map: artTex, roughness: 0.42, metalness: 0.05 })
    );
    art.position.z = 0.025;
    fg.add(art);
    root.add(fg);
    return fg;
  }

  // Mounted cleanly across crimson dining walls & left teal bar wall
  makeMemorabiliaFrame(2.3, 1.78, -4.35, 0, 'busch', 0.92);
  makeMemorabiliaFrame(7.45, 2.24, -3.12, -Math.PI / 2, 'hockey_jersey', 1.05);
  makeMemorabiliaFrame(7.45, 1.88, -0.42, -Math.PI / 2, 'wing_night', 0.9);
  makeMemorabiliaFrame(-7.45, 2.48, 0.55, Math.PI / 2, 'kirkwood_train', 0.95);
  makeMemorabiliaFrame(-7.45, 2.42, -1.15, Math.PI / 2, 'busch', 0.88);

  // Chalkboard specials on crimson dining wall
  const chalkTex = createChalkboardTexture();
  const chalkboard = new THREE.Mesh(
    new THREE.BoxGeometry(1.65, 1.08, 0.06),
    new THREE.MeshStandardMaterial({ map: chalkTex, roughness: 0.85 })
  );
  chalkboard.position.set(7.44, 2.15, 0.85);
  chalkboard.rotation.y = -Math.PI / 2;
  root.add(chalkboard);

  // Far-Right Level 1 BATHROOM DOOR (1-Time Full Health Restore + Power-Up Pit Stop!)
  const bathroomGroup = new THREE.Group();
  bathroomGroup.position.set(7.42, 0, -1.35);
  bathroomGroup.rotation.y = -Math.PI / 2;

  const bathFrame = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.34, 0.14), darkWoodMat);
  bathFrame.position.set(0, 1.17, 0);
  bathroomGroup.add(bathFrame);

  // Dark interior recess behind the door so swinging it open reveals depth!
  const bathRecess = new THREE.Mesh(
    new THREE.PlaneGeometry(1.02, 2.2),
    new THREE.MeshBasicMaterial({ color: 0x161c22 })
  );
  bathRecess.position.set(0, 1.12, 0.02);
  bathroomGroup.add(bathRecess);

  // Hinged swinging bathroom door slab
  const bathroomDoorPivot = new THREE.Group();
  bathroomDoorPivot.position.set(-0.51, 0, 0.04);
  const bathDoorSlab = new THREE.Mesh(new THREE.BoxGeometry(1.02, 2.22, 0.07), honeyWoodMat);
  bathDoorSlab.position.set(0.51, 1.11, 0);
  bathDoorSlab.castShadow = true;
  bathroomDoorPivot.add(bathDoorSlab);
  const bathKnob = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), brassMat);
  bathKnob.position.set(0.88, 1.02, 0.065);
  bathroomDoorPivot.add(bathKnob);
  // Classic small brass restroom plaque on the door
  const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.02), brassMat);
  plaque.position.set(0.51, 1.56, 0.042);
  bathroomDoorPivot.add(plaque);
  bathroomGroup.add(bathroomDoorPivot);

  // Vintage illuminated "RESTROOM" neon sign above the door (glows bright green/gold until used!)
  const restroomTex = createNeonSignTexture('RESTROOM', '#4cf2a1', '#ffe066', 'FULL HEAL + POWER UP');
  const restroomSignMat = new THREE.MeshBasicMaterial({ map: restroomTex });
  const restroomSign = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.44), restroomSignMat);
  restroomSign.position.set(0, 2.66, 0.08);
  bathroomGroup.add(restroomSign);

  const bathroomGlow = new THREE.PointLight(0x4cf2a1, 2.4, 3.8, 1.5);
  bathroomGlow.position.set(0, 2.5, 0.55);
  bathroomGroup.add(bathroomGlow);
  root.add(bathroomGroup);

  const bathroomDoorPos = new THREE.Vector3(6.85, 1.25, -1.35);
  let bathroomDoorTargetAngle = 0;
  let bathroomUsedVisual = false;

  function setBathroomDoorOpen(isOpen) {
    bathroomDoorTargetAngle = isOpen ? -Math.PI * 0.48 : 0;
  }

  function setBathroomUsed(used) {
    bathroomUsedVisual = Boolean(used);
    restroomSignMat.color.setHex(bathroomUsedVisual ? 0x555555 : 0xffffff);
    if (bathroomUsedVisual) bathroomGlow.intensity = 0.25;
  }

  // Dartboard on right wall
  const dartTex = createDartboardTexture();
  const dartBack = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.86, 0.06), darkWoodMat);
  dartBack.position.set(7.44, 1.95, 2.55);
  dartBack.rotation.y = -Math.PI / 2;
  root.add(dartBack);

  const dartBoard = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.32, 0.04, 24),
    new THREE.MeshStandardMaterial({ map: dartTex, roughness: 0.7 })
  );
  dartBoard.rotation.z = Math.PI / 2;
  dartBoard.position.set(7.39, 1.95, 2.55);
  root.add(dartBoard);

  // Interactive 3-Dart Pickup Rack stuck right in the dartboard (grab & throw darts at anyone!)
  const pickupDarts = new THREE.Group();
  pickupDarts.position.set(7.35, 1.95, 2.55);
  const dartBrassMat = new THREE.MeshStandardMaterial({ color: 0xe6be54, roughness: 0.25, metalness: 0.85 });
  const dartSteelMat = new THREE.MeshStandardMaterial({ color: 0xdce4ee, roughness: 0.2, metalness: 0.92 });
  const dartFlightColors = [0xff3b47, 0xffcf40, 0x38d0ff];
  [
    [0.0, 0.04, -0.06],
    [0.0, -0.05, 0.05],
    [0.0, 0.01, 0.09],
  ].forEach(([dx, dy, dz], idx) => {
    const dGroup = new THREE.Group();
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.008, 0.06, 6), dartSteelMat);
    tip.rotation.z = -Math.PI / 2;
    tip.position.x = 0.03;
    dGroup.add(tip);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.01, 0.09, 8), dartBrassMat);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.x = -0.04;
    dGroup.add(barrel);
    const flightMat = new THREE.MeshStandardMaterial({
      color: dartFlightColors[idx],
      emissive: dartFlightColors[idx],
      emissiveIntensity: 0.45,
      side: THREE.DoubleSide,
    });
    const finA = new THREE.Mesh(new THREE.PlaneGeometry(0.065, 0.052), flightMat);
    finA.position.x = -0.115;
    dGroup.add(finA);
    const finB = new THREE.Mesh(new THREE.PlaneGeometry(0.065, 0.052), flightMat);
    finB.rotation.x = Math.PI / 2;
    finB.position.x = -0.115;
    dGroup.add(finB);
    dGroup.position.set(dx, dy, dz);
    dGroup.rotation.z = (idx - 1) * 0.08;
    pickupDarts.add(dGroup);
  });
  const dartGlow = new THREE.PointLight(0xff5252, 1.9, 2.8);
  dartGlow.position.set(-0.35, 0.05, 0);
  pickupDarts.add(dartGlow);
  root.add(pickupDarts);

  // 9. ICONIC YELLOW "SOL" SURFBOARD IN THE RED DINING CORNER (Takedown Weapon!)
  const surfboardGroup = new THREE.Group();
  surfboardGroup.position.set(6.65, 0.0, -3.55);
  surfboardGroup.rotation.y = -0.58;
  surfboardGroup.rotation.x = -0.09;

  const surfTex = createSurfboardTexture();
  const boardGeo = new THREE.CapsuleGeometry(0.28, 1.55, 8, 16);
  boardGeo.scale(1.0, 1.0, 0.16);
  const surfboardMesh = new THREE.Mesh(
    boardGeo,
    new THREE.MeshStandardMaterial({ color: 0xf4bc24, roughness: 0.28, metalness: 0.08 })
  );
  surfboardMesh.position.y = 1.08;
  surfboardMesh.castShadow = true;
  surfboardGroup.add(surfboardMesh);

  // Crisp front-facing SOL graphic plate on the surfboard
  const surfFront = new THREE.Mesh(
    new THREE.PlaneGeometry(0.5, 1.72),
    new THREE.MeshStandardMaterial({ map: surfTex, roughness: 0.24, metalness: 0.06 })
  );
  surfFront.position.set(0, 1.08, 0.048);
  surfboardGroup.add(surfFront);
  root.add(surfboardGroup);

  knockableProps.push({
    mesh: surfboardGroup,
    originPos: surfboardGroup.position.clone(),
    originRot: surfboardGroup.rotation.clone(),
    vel: new THREE.Vector3(),
    angVel: new THREE.Vector3(),
    knocked: false,
    radius: 0.35,
    mass: 1.4,
    kind: 'furniture',
    floorY: 0.06,
  });

  // 10. MOVABLE DINING TABLES, CONDIMENTS, BURGUNDY VINYL ARMCHAIRS & HEAVY WALL BOOTH
  const colliders = [
    // Front oak bar counter slab ONLY — leaves an open aisle on the right (x > 0.82) so you can WALK BEHIND THE BAR next to Korie Haris!
    { minX: -6.55, maxX: 0.82, minZ: -2.42, maxZ: -1.42 },
    // Back-bar liquor cabinet wall
    { minX: -6.9, maxX: 0.82, minZ: -4.4, maxZ: -3.65 },
    // Heavy built-in wall booth bench
    { minX: 3.3, maxX: 5.0, minZ: -4.4, maxZ: -3.55 },
  ];

  function createDiningTable(x, z, isTeal = true) {
    const tGroup = new THREE.Group();
    tGroup.position.set(x, 0, z);

    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.74, 10), blackMetalMat);
    leg.position.y = 0.37;
    tGroup.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.62), blackMetalMat);
    foot.position.y = 0.025;
    tGroup.add(foot);

    const top = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.06, 0.96),
      new THREE.MeshStandardMaterial({
        map: isTeal ? tableTealTex : tableCharcoalTex,
        roughness: 0.34,
        metalness: 0.06,
      })
    );
    top.position.y = 0.76;
    top.castShadow = true;
    top.receiveShadow = true;
    tGroup.add(top);

    // Ketchup, Mustard, Napkin Caddy, Pint Glass, Coasters & Hot Wings Basket (all knockable!)
    const ketchup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.036, 0.19, 8),
      new THREE.MeshStandardMaterial({ color: 0xcc2222, roughness: 0.35 })
    );
    ketchup.position.set(x - 0.18, 0.89, z - 0.18);
    root.add(ketchup);

    const mustard = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.036, 0.19, 8),
      new THREE.MeshStandardMaterial({ color: 0xe6b822, roughness: 0.35 })
    );
    mustard.position.set(x - 0.07, 0.89, z - 0.22);
    root.add(mustard);

    const napkinBox = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.15, 0.09), chromeMat);
    napkinBox.position.set(x + 0.12, 0.86, z - 0.2);
    root.add(napkinBox);

    const tablePint = makePintGlass(x + 0.34, 0.795, z + 0.14, false);
    makeCoaster(x + 0.34, 0.793, z + 0.14);
    makeCoaster(x - 0.36, 0.793, z + 0.22);
    makeHotWingsBasket(x - 0.22, 0.79, z + 0.12, isTeal ? 0.22 : -0.35);

    [
      { mesh: ketchup, isGlass: false },
      { mesh: mustard, isGlass: false },
      { mesh: napkinBox, isGlass: false },
      { mesh: tablePint, isGlass: true },
    ].forEach(({ mesh, isGlass }) => {
      knockableProps.push({
        mesh,
        originPos: mesh.position.clone(),
        originRot: mesh.rotation.clone(),
        vel: new THREE.Vector3(),
        angVel: new THREE.Vector3(),
        knocked: false,
        radius: 0.15,
        mass: 0.3,
        kind: 'small',
        isGlass,
        floorY: 0.08,
      });
    });

    root.add(tGroup);
    // Register table itself as a MOVABLE sliding heavy prop!
    knockableProps.push({
      mesh: tGroup,
      originPos: tGroup.position.clone(),
      originRot: tGroup.rotation.clone(),
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      knocked: false,
      radius: 0.72,
      mass: 4.2,
      kind: 'table',
      floorY: 0,
    });
    return tGroup;
  }

  function createBurgundyChair(x, z, rotY) {
    const ch = new THREE.Group();
    ch.position.set(x, 0, z);
    ch.rotation.y = rotY;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.09, 0.5), burgundyVinylMat);
    seat.position.y = 0.46;
    seat.castShadow = true;
    ch.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.46, 0.09), burgundyVinylMat);
    back.position.set(0, 0.72, -0.22);
    back.castShadow = true;
    ch.add(back);
    for (const lx of [-0.21, 0.21]) {
      for (const lz of [-0.2, 0.2]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.45, 6), blackMetalMat);
        leg.position.set(lx, 0.225, lz);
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
      radius: 0.34,
      mass: 1.5,
      kind: 'furniture',
      floorY: 0,
    });
    return ch;
  }

  // Back-right booth & movable table
  const boothBench = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.52, 0.64), burgundyVinylMat);
  boothBench.position.set(4.15, 0.26, -3.9);
  root.add(boothBench);
  const boothBack = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.62, 0.14), burgundyVinylMat);
  boothBack.position.set(4.15, 0.78, -4.18);
  root.add(boothBack);
  createDiningTable(4.15, -3.05, true);
  createBurgundyChair(3.6, -2.25, Math.PI);
  createBurgundyChair(4.7, -2.25, Math.PI);

  // Foreground right movable slam-table!
  const slamTable = createDiningTable(4.7, 1.2, false);
  createBurgundyChair(4.7, 2.05, Math.PI);
  createBurgundyChair(5.85, 1.2, -Math.PI / 2);

  // 11. DESTRUCTIBLE HERO DIVE-BAR JUKEBOX ON THE LEFT WALL!
  const jukebox = new THREE.Group();
  jukebox.position.set(-6.88, 0, 0.55);
  jukebox.rotation.y = Math.PI / 2;

  const jbBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.98, 1.56, 0.6),
    new THREE.MeshPhysicalMaterial({ color: 0x3b1d12, roughness: 0.38, metalness: 0.12, clearcoat: 0.55 })
  );
  jbBody.position.y = 0.78;
  jbBody.castShadow = true;
  jukebox.add(jbBody);

  // Polished chrome side trim rails & speaker grille
  [-0.46, 0.46].forEach((rx) => {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.48, 10), chromeMat);
    rail.position.set(rx, 0.76, 0.3);
    jukebox.add(rail);
  });
  for (let g = 0; g < 5; g++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.022, 0.025), brassMat);
    slat.position.set(0, 0.22 + g * 0.082, 0.31);
    jukebox.add(slat);
  }

  const jbArchMat = new THREE.MeshStandardMaterial({
    color: 0xffa62b,
    emissive: 0xff7b1c,
    emissiveIntensity: 2.2,
  });
  const jbArch = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.055, 10, 22, Math.PI), jbArchMat);
  jbArch.position.set(0, 1.32, 0.3);
  jukebox.add(jbArch);

  // Inner cyan neon arch tube
  const jbInnerArchMat = new THREE.MeshStandardMaterial({
    color: 0x52e0ff,
    emissive: 0x1eb8ff,
    emissiveIntensity: 1.8,
  });
  const jbInnerArch = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.026, 8, 18, Math.PI), jbInnerArchMat);
  jbInnerArch.position.set(0, 1.32, 0.31);
  jukebox.add(jbInnerArch);

  const jbPanelMat = new THREE.MeshStandardMaterial({
    color: 0x267cb8,
    emissive: 0x1668b8,
    emissiveIntensity: 1.15,
    roughness: 0.16,
    metalness: 0.25,
  });
  const jbPanel = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.64), jbPanelMat);
  jbPanel.position.set(0, 1.04, 0.31);
  jukebox.add(jbPanel);

  // Animated glowing graphic equalizer bars + spinning vinyl record behind the glass!
  const jbEqBars = [];
  const eqColors = [0xff4b5c, 0xffa62b, 0xffe066, 0x4ef2a1, 0x52d1ff, 0xc77dff];
  for (let i = 0; i < 6; i++) {
    const barMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.068, 0.24, 0.02),
      new THREE.MeshBasicMaterial({ color: eqColors[i] })
    );
    barMesh.position.set(-0.225 + i * 0.09, 0.86, 0.325);
    jukebox.add(barMesh);
    jbEqBars.push(barMesh);
  }

  const jbVinyl = new THREE.Group();
  jbVinyl.position.set(0, 1.24, 0.325);
  const vinylDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 0.012, 18),
    new THREE.MeshStandardMaterial({ color: 0x141418, roughness: 0.25, metalness: 0.55 })
  );
  vinylDisc.rotation.x = Math.PI / 2;
  jbVinyl.add(vinylDisc);
  const vinylLabel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.016, 14),
    new THREE.MeshBasicMaterial({ color: 0xffc83b })
  );
  vinylLabel.rotation.x = Math.PI / 2;
  jbVinyl.add(vinylLabel);
  jukebox.add(jbVinyl);

  // Jagged cracked/smashed dark interior overlay (hidden until someone smashes the jukebox!)
  const jbSmashedFace = new THREE.Group();
  const darkHole = new THREE.Mesh(
    new THREE.PlaneGeometry(0.72, 0.66),
    new THREE.MeshBasicMaterial({ color: 0x09090d })
  );
  darkHole.position.set(0, 1.04, 0.315);
  jbSmashedFace.add(darkHole);
  // Cracked glass teeth & dangling sparks
  for (let c = 0; c < 6; c++) {
    const shard = new THREE.Mesh(
      new THREE.ConeGeometry(0.065, 0.22, 3),
      new THREE.MeshStandardMaterial({ color: 0x8be2ff, roughness: 0.1, metalness: 0.5, transparent: true, opacity: 0.72 })
    );
    shard.position.set(-0.26 + c * 0.105, c % 2 === 0 ? 1.32 : 0.76, 0.328);
    shard.rotation.z = c % 2 === 0 ? Math.PI + (c - 2.5) * 0.15 : (c - 2.5) * 0.15;
    jbSmashedFace.add(shard);
  }
  jbSmashedFace.visible = false;
  jukebox.add(jbSmashedFace);

  const jbLight = new THREE.PointLight(0xff8c2e, 2.8, 5.2, 1.5);
  jbLight.position.set(0, 1.2, 0.62);
  jukebox.add(jbLight);
  root.add(jukebox);
  colliders.push({ minX: -7.5, maxX: -6.4, minZ: -0.05, maxZ: 1.15 });

  // Flying 45rpm vinyl records that explode out of the jukebox when smashed!
  const flyingVinyls = [];
  const vinylLabelPalette = [0xff4b5c, 0xffc83b, 0x4ef2a1, 0x52d1ff];
  for (let v = 0; v < 4; v++) {
    const vg = new THREE.Group();
    const d = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.012, 16),
      new THREE.MeshStandardMaterial({ color: 0x15151a, roughness: 0.22, metalness: 0.55 })
    );
    vg.add(d);
    const lbl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 0.016, 12),
      new THREE.MeshBasicMaterial({ color: vinylLabelPalette[v] })
    );
    vg.add(lbl);
    vg.visible = false;
    root.add(vg);
    flyingVinyls.push({
      mesh: vg,
      vel: new THREE.Vector3(),
      angVel: new THREE.Vector3(),
      active: false,
    });
  }

  let jukeboxSmashed = false;
  let jukeboxSparkTimer = 0;
  let onJukeboxSpark = null;

  function smashJukebox() {
    const firstSmash = !jukeboxSmashed;
    jukeboxSmashed = true;
    jukebox.position.set(-6.96, 0, 0.55);
    jukebox.rotation.set(-0.08, Math.PI / 2 - 0.12, -0.14);
    jbPanel.visible = false;
    jbVinyl.visible = false;
    jbEqBars.forEach((b) => {
      b.visible = false;
    });
    jbSmashedFace.visible = true;
    jbArchMat.emissiveIntensity = 0.25;
    jbInnerArchMat.emissiveIntensity = 0.05;

    // Launch flying 45rpm vinyl records across the tavern floor!
    flyingVinyls.forEach((v, idx) => {
      v.active = true;
      v.mesh.visible = true;
      v.mesh.position.set(-6.3, 1.15 + idx * 0.08, 0.4 + (idx - 1.5) * 0.18);
      v.mesh.rotation.set(Math.random() * 2, Math.random() * 2, Math.random() * 2);
      v.vel.set(3.8 + Math.random() * 4.5, 2.4 + Math.random() * 2.8, (Math.random() - 0.5) * 4.6);
      v.angVel.set((Math.random() - 0.5) * 14, 10 + Math.random() * 10, (Math.random() - 0.5) * 12);
    });
    return firstSmash;
  }

  // Pulsing holographic floor beacon ring highlighting interactive takedown / throw zones!
  const beaconMat = new THREE.MeshBasicMaterial({
    color: 0xffcf4d,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const hotspotBeacon = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.64, 28), beaconMat);
  hotspotBeacon.rotation.x = -Math.PI / 2;
  hotspotBeacon.position.set(0, 0.025, 0);
  hotspotBeacon.visible = false;
  root.add(hotspotBeacon);

  function setHotspotBeacon(pos, colorHex = 0xffcf4d) {
    if (!pos) {
      hotspotBeacon.visible = false;
      return;
    }
    hotspotBeacon.visible = true;
    hotspotBeacon.position.set(pos.x, 0.025, pos.z);
    beaconMat.color.setHex(colorHex);
  }

  // Menacing crimson-gold Level 2 Boss Aura ring under MULESY!
  const bossAuraMat = new THREE.MeshBasicMaterial({
    color: 0xff3b3b,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const bossAuraRing = new THREE.Mesh(new THREE.RingGeometry(0.58, 0.78, 32), bossAuraMat);
  bossAuraRing.rotation.x = -Math.PI / 2;
  bossAuraRing.position.set(0, 0.022, 0);
  bossAuraRing.visible = false;
  root.add(bossAuraRing);

  function setBossAura(pos, isCharging = false) {
    if (!pos) {
      bossAuraRing.visible = false;
      return;
    }
    bossAuraRing.visible = true;
    bossAuraRing.position.set(pos.x, 0.022, pos.z);
    bossAuraMat.color.setHex(isCharging ? 0xffd54f : 0xff3b3b);
  }

  // 12. SPINNING WOOD & BRASS CEILING FANS IN THE DINING ROOM
  const ceilingFans = [];
  [
    [3.8, -1.6],
    [4.4, 1.7],
  ].forEach(([fx, fz]) => {
    const fan = new THREE.Group();
    fan.position.set(fx, height - 0.35, fz);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.35, 8), brassMat);
    stem.position.y = 0.17;
    fan.add(stem);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.1, 12), brassMat);
    fan.add(hub);

    const blades = new THREE.Group();
    for (let b = 0; b < 4; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.02, 0.16), darkWoodMat);
      blade.position.x = 0.52;
      const pivot = new THREE.Group();
      pivot.rotation.y = (b * Math.PI) / 2;
      pivot.add(blade);
      blades.add(pivot);
    }
    fan.add(blades);

    const bulbCluster = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xffe4a8, emissive: 0xffc663, emissiveIntensity: 1.8 })
    );
    bulbCluster.position.y = -0.1;
    fan.add(bulbCluster);

    const fanLight = new THREE.PointLight(0xffbe66, 4.8, 9.5, 1.5);
    fanLight.position.y = -0.25;
    fan.add(fanLight);

    root.add(fan);
    ceilingFans.push({ blades, light: fanLight, baseIntensity: 4.8 });
  });

  // 13. GLOBAL ATMOSPHERIC LIGHTING & SHADOW KEY LIGHT
  const hemi = new THREE.HemisphereLight(0xffd7a8, 0x261a1c, 0.85);
  root.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xffd49e, 1.35);
  keyLight.position.set(-1.5, 6.2, 4.8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.left = -8.5;
  keyLight.shadow.camera.right = 8.5;
  keyLight.shadow.camera.top = 6.5;
  keyLight.shadow.camera.bottom = -6.5;
  keyLight.shadow.bias = -0.0008;
  root.add(keyLight);

  // Subtle crimson/purple corner mood glow (just like in the Wheree Ice & Fuel photo!)
  const cornerMood = new THREE.PointLight(0xa838ff, 1.6, 5.5, 1.6);
  cornerMood.position.set(6.4, 3.1, -3.5);
  root.add(cornerMood);

  // Flashing RED & BLUE Kirkwood PD Police Raid Chaos Lights (off until someone hits Korie Haris!)
  const policeRedLight = new THREE.PointLight(0xff1e2d, 0, 14, 1.2);
  policeRedLight.position.set(-4.5, 3.2, 1.8);
  root.add(policeRedLight);
  const policeBlueLight = new THREE.PointLight(0x1e88ff, 0, 14, 1.2);
  policeBlueLight.position.set(3.5, 3.2, 1.8);
  root.add(policeBlueLight);
  let policeChaosActive = false;

  function setPoliceChaos(active) {
    policeChaosActive = Boolean(active);
    if (!policeChaosActive) {
      policeRedLight.intensity = 0;
      policeBlueLight.intensity = 0;
    }
  }

  // 14. INTERACTIVE ENVIRONMENTAL TAKEDOWN HOTSPOTS
  const hotspots = [
    {
      id: 'bar_counter',
      label: 'BAR SLIDE',
      pos: new THREE.Vector3(-2.9, 1.25, -1.25),
      triggerRadius: 2.3,
      damage: 42,
      tabBonus: 15,
      verb: 'slammed down the oak bar!',
    },
    {
      id: 'draft_taps',
      label: 'BEER TAPS',
      pos: new THREE.Vector3(-4.3, 1.4, -1.25),
      triggerRadius: 2.1,
      damage: 46,
      tabBonus: 20,
      verb: 'doused in Busch Light foam!',
    },
    {
      id: 'surfboard',
      label: 'SOL SURFBOARD',
      pos: new THREE.Vector3(6.1, 1.25, -2.9),
      triggerRadius: 2.5,
      damage: 50,
      tabBonus: 25,
      verb: 'smacked with the Sol surfboard!',
      prop: surfboardGroup,
    },
    {
      id: 'dining_table',
      label: 'TABLE SLAM',
      pos: new THREE.Vector3(4.55, 1.0, 1.15),
      triggerRadius: 2.35,
      damage: 45,
      tabBonus: 20,
      verb: 'power-slammed through the booth table!',
      prop: slamTable,
    },
    {
      id: 'jukebox',
      label: 'JUKEBOX SMASH',
      pos: new THREE.Vector3(-6.1, 1.2, 0.55),
      triggerRadius: 2.25,
      damage: 44,
      tabBonus: 20,
      verb: 'headbutted into the jukebox!',
      prop: jukebox,
    },
    {
      id: 'dartboard',
      label: 'DART BARRAGE',
      pos: new THREE.Vector3(6.55, 1.5, 2.55),
      triggerRadius: 2.65,
      damage: 46,
      tabBonus: 25,
      verb: 'pinned with a 3-dart bullseye barrage!',
      prop: dartBoard,
    },
  ];

  // Helper to update bar animations (live TVs, dust motes, haze cones, ceiling fans, fairy lights, knockable props)
  function update(dt, elapsed, lightLevel = 1.0) {
    // Live-animated St. Louis Blues & Cardinals sports TVs (throttled ~10 FPS!)
    updateTVs(elapsed);

    ceilingFans.forEach((f, idx) => {
      f.blades.rotation.y += dt * (idx === 0 ? 1.8 : -1.5);
      f.light.intensity = f.baseIntensity * lightLevel;
    });

    // Smooth sweeping Red/Blue police siren lights & gentle light flicker during POLICE RAID!
    let effectiveLight = lightLevel;
    if (policeChaosActive) {
      const flicker = Math.sin(elapsed * 18.0) > -0.55 ? 0.95 : 0.62;
      effectiveLight = lightLevel * flicker;
      const redPhase = Math.sin(elapsed * 7.5) > 0;
      policeRedLight.intensity = redPhase ? 8.5 : 0.6;
      policeBlueLight.intensity = redPhase ? 0.6 : 8.5;
      policeRedLight.position.x = Math.cos(elapsed * 2.6) * 4.5;
      policeBlueLight.position.x = -Math.cos(elapsed * 2.6) * 4.5;
    }

    pendantLights.forEach((p, idx) => {
      const pulse = 0.96 + Math.sin(elapsed * 2.5 + idx * 1.3) * 0.04;
      const chaosDip = policeChaosActive && Math.sin(elapsed * (13 + idx * 4)) < -0.75 ? 0.45 : 1.0;
      p.light.intensity = p.baseIntensity * effectiveLight * pulse * chaosDip;
      p.dome.material.emissiveIntensity = 1.55 * effectiveLight * chaosDip;
      if (p.hazeMat) {
        p.hazeMat.opacity = 0.24 * effectiveLight * pulse * chaosDip;
      }
    });

    fairyLights.forEach((fl) => {
      const twinkle = 1.3 + Math.sin(elapsed * 4.2 + fl.phase) * 0.9;
      fl.mesh.material.emissiveIntensity = twinkle * lightLevel;
    });

    // Illuminated crimson/amber LAST CALL sign gentle neon buzz
    const lcBuzz = 0.92 + Math.sin(elapsed * 6.5) * 0.05 + (Math.sin(elapsed * 29.0) > 0.96 ? -0.14 : 0);
    lastCallMat.emissiveIntensity = 1.65 * Math.max(0.35, lightLevel) * lcBuzz;
    lastCallHaloMat.opacity = 0.42 * Math.max(0.3, lightLevel) * lcBuzz;

    // Gentle floating golden tavern dust motes drift
    const mPos = moteGeo.attributes.position.array;
    for (let i = 0; i < MOTE_COUNT; i++) {
      const i3 = i * 3;
      const phase = moteSeeds[i3];
      const spd = moteSeeds[i3 + 1];
      const baseX = moteSeeds[i3 + 2];
      let y = mPos[i3 + 1] + spd * dt;
      if (y > 3.65) y = 0.45;
      mPos[i3 + 1] = y;
      mPos[i3] = baseX + Math.sin(elapsed * 0.65 + phase) * 0.22;
    }
    moteGeo.attributes.position.needsUpdate = true;
    moteMat.opacity = 0.52 * Math.max(0.15, lightLevel);

    keyLight.intensity = 1.42 * lightLevel;
    hemi.intensity = 0.9 * Math.max(0.18, lightLevel);
    barNeonSpill.intensity = 3.4 * Math.max(0.35, lightLevel);

    // Animate Jukebox equalizer & spinning vinyl (or erratic short-circuit flickering if SMASHED!)
    if (!jukeboxSmashed) {
      jbVinyl.rotation.z -= dt * 3.8;
      jbEqBars.forEach((b, idx) => {
        const lvl = 0.35 + Math.abs(Math.sin(elapsed * (6.2 + idx * 1.15) + idx * 0.9)) * 0.95;
        b.scale.y = lvl;
      });
      jbLight.intensity = (2.6 + Math.sin(elapsed * 5.2) * 0.45) * lightLevel;
      jbLight.color.setHex(0xff8c2e);
    } else {
      const glitch = Math.sin(elapsed * 37.0) * Math.sin(elapsed * 19.3) > 0.55;
      jbLight.intensity = glitch ? 3.8 : 0.18;
      jbLight.color.setHex(glitch ? 0x6ce5ff : 0xff5a22);
      jbArchMat.emissiveIntensity = glitch ? 2.4 : 0.12;
      jukeboxSparkTimer -= dt;
      if (jukeboxSparkTimer <= 0) {
        jukeboxSparkTimer = 0.85 + Math.random() * 1.3;
        if (onJukeboxSpark) {
          onJukeboxSpark(new THREE.Vector3(-6.45, 1.1 + Math.random() * 0.35, 0.55 + (Math.random() - 0.5) * 0.4));
        }
      }
    }

    // Physics for flying smashed 45rpm vinyl records!
    for (const v of flyingVinyls) {
      if (!v.active) continue;
      v.vel.y -= 13.5 * dt;
      v.mesh.position.addScaledVector(v.vel, dt);
      v.mesh.rotation.x += v.angVel.x * dt;
      v.mesh.rotation.y += v.angVel.y * dt;
      v.mesh.rotation.z += v.angVel.z * dt;
      if (v.mesh.position.y < 0.015) {
        v.mesh.position.y = 0.015;
        v.vel.y *= -0.3;
        v.vel.x *= Math.pow(0.06, dt);
        v.vel.z *= Math.pow(0.06, dt);
        v.angVel.multiplyScalar(Math.pow(0.05, dt));
        v.mesh.rotation.x = THREE.MathUtils.lerp(v.mesh.rotation.x, 0, Math.min(1, dt * 10));
        v.mesh.rotation.z = THREE.MathUtils.lerp(v.mesh.rotation.z, 0, Math.min(1, dt * 10));
        if (v.vel.lengthSq() < 0.015) {
          v.active = false;
        }
      }
    }

    // Pulse interactive hotspot floor beacon ring
    if (hotspotBeacon.visible) {
      const s = 1.0 + Math.sin(elapsed * 6.5) * 0.14;
      hotspotBeacon.scale.set(s, s, 1);
      hotspotBeacon.rotation.z += dt * 1.6;
      beaconMat.opacity = 0.55 + Math.sin(elapsed * 6.5) * 0.22;
    }

    // Pulse Level 2 Boss Aura ring
    if (bossAuraRing.visible) {
      const bs = 1.0 + Math.sin(elapsed * 8.0) * 0.12;
      bossAuraRing.scale.set(bs, bs, 1);
      bossAuraRing.rotation.z -= dt * 2.2;
      bossAuraMat.opacity = 0.52 + Math.sin(elapsed * 8.0) * 0.24;
    }

    // Bob pickup pint slightly if visible
    if (pickupPint.visible) {
      pickupPint.position.y = 1.15 + Math.sin(elapsed * 3.8) * 0.04;
      pickupPint.rotation.y += dt * 1.4;
    }

    // Subtle shimmer pulse on the baseball bat & dartboard pickups
    if (pickupBat.visible) {
      batGlow.intensity = 1.4 + Math.sin(elapsed * 4.5) * 0.65;
    }
    if (pickupDarts.visible) {
      dartGlow.intensity = 1.5 + Math.sin(elapsed * 5.2) * 0.65;
    }

    // Smoothly swing bathroom door & pulse green RESTROOM power-up glow while available!
    bathroomDoorPivot.rotation.y = THREE.MathUtils.lerp(
      bathroomDoorPivot.rotation.y,
      bathroomDoorTargetAngle,
      Math.min(1, dt * 8)
    );
    if (!bathroomUsedVisual) {
      bathroomGlow.intensity = (2.1 + Math.sin(elapsed * 4.2) * 0.7) * Math.max(0.3, lightLevel);
    }

    // Physics for ALL movable tables, chairs, stools, bottles & glasses!
    for (const prop of knockableProps) {
      if (!prop.knocked) continue;

      if (prop.kind === 'table') {
        // Movable sliding table: glides on hardwood floor with weight, slight rock & spin!
        prop.mesh.position.x += prop.vel.x * dt;
        prop.mesh.position.z += prop.vel.z * dt;
        prop.mesh.rotation.y += prop.angVel.y * dt;
        prop.mesh.rotation.x = THREE.MathUtils.lerp(prop.mesh.rotation.x, 0, Math.min(1, dt * 8));
        prop.mesh.rotation.z = THREE.MathUtils.lerp(prop.mesh.rotation.z, 0, Math.min(1, dt * 8));

        const drag = Math.pow(0.025, dt);
        prop.vel.multiplyScalar(drag);
        prop.angVel.multiplyScalar(drag);

        // Keep movable table clear of static bar counter, jukebox, and walls
        prop.mesh.position.x = THREE.MathUtils.clamp(prop.mesh.position.x, -6.4, 6.6);
        prop.mesh.position.z = THREE.MathUtils.clamp(prop.mesh.position.z, -3.15, 3.5);
        if (prop.mesh.position.x < 1.35 && prop.mesh.position.z < -0.7) {
          prop.mesh.position.z = -0.7;
          prop.vel.z = Math.abs(prop.vel.z) * 0.4;
        }
        if (prop.vel.lengthSq() < 0.002 && Math.abs(prop.angVel.y) < 0.01) {
          prop.vel.set(0, 0, 0);
          prop.angVel.set(0, 0, 0);
          prop.knocked = false;
        }
      } else {
        // Chairs, barstools, surfboard, bottles & glasses tumble and bounce across the floor!
        prop.vel.y -= 13.5 * dt;
        prop.mesh.position.addScaledVector(prop.vel, dt);
        prop.mesh.rotation.x += prop.angVel.x * dt;
        prop.mesh.rotation.y += prop.angVel.y * dt;
        prop.mesh.rotation.z += prop.angVel.z * dt;

        const floorY = prop.floorY ?? 0.08;
        if (prop.mesh.position.y < floorY) {
          prop.mesh.position.y = floorY;
          // Shatter falling beer bottles & pint glasses when they hit the hardwood floor hard!
          if (prop.isGlass && !prop.shattered && Math.abs(prop.vel.y) > 2.1) {
            shatterProp(prop);
            continue;
          }
          prop.vel.y *= -0.25;
          const groundDrag = Math.pow(0.06, dt);
          prop.vel.x *= groundDrag;
          prop.vel.z *= groundDrag;
          prop.angVel.multiplyScalar(Math.pow(0.05, dt));
        }
        // Keep inside room & out of behind-the-bar zone
        prop.mesh.position.x = THREE.MathUtils.clamp(prop.mesh.position.x, -7.1, 7.1);
        prop.mesh.position.z = THREE.MathUtils.clamp(prop.mesh.position.z, -3.9, 3.9);
        if (prop.kind === 'furniture' && prop.mesh.position.x < 1.0 && prop.mesh.position.z < -1.15) {
          prop.mesh.position.z = -1.15;
          prop.vel.z = Math.abs(prop.vel.z) * 0.35;
        }
      }
    }

    // Keep TABLE SLAM hotspot synced to wherever the slam table moved!
    const tableHs = hotspots.find((h) => h.id === 'dining_table');
    if (tableHs) {
      tableHs.pos.set(slamTable.position.x, 1.0, slamTable.position.z);
    }
  }

  let onGlassShatter = null;

  function shatterProp(prop) {
    if (!prop || prop.shattered) return;
    prop.shattered = true;
    prop.knocked = false;
    prop.mesh.visible = false;
    if (onGlassShatter) {
      onGlassShatter(prop.mesh.position.clone().add(new THREE.Vector3(0, 0.12, 0)), prop.glassTint || 0xf4c44e);
    }
  }

  function findNearestBottle(pos, maxDist = 2.05) {
    let best = null;
    let bestD = maxDist;
    for (const prop of knockableProps) {
      if (!prop.isBottle || prop.shattered || !prop.mesh.visible) continue;
      const d = Math.hypot(prop.mesh.position.x - pos.x, prop.mesh.position.z - pos.z);
      if (d < bestD) {
        bestD = d;
        best = prop;
      }
    }
    return best;
  }

  function takeBottle(prop) {
    if (!prop || prop.shattered) return false;
    prop.shattered = true; // removed from world until reset
    prop.knocked = false;
    prop.mesh.visible = false;
    return true;
  }

  function applyImpulseToProp(prop, dirX, dirZ, strength, tipOver = true) {
    if (prop.shattered) return;
    prop.knocked = true;
    const invMass = 1 / Math.max(0.4, prop.mass || 1);
    if (prop.kind === 'table') {
      const spd = Math.min(7.5, strength * invMass * 2.2);
      prop.vel.x += dirX * spd;
      prop.vel.z += dirZ * spd;
      prop.angVel.y += (Math.random() - 0.5) * spd * 0.85;
      // Subtle impact rock!
      prop.mesh.rotation.x += dirZ * 0.08;
      prop.mesh.rotation.z -= dirX * 0.08;
      // Spill bottles/glasses sitting on top of this table!
      for (const small of knockableProps) {
        if (small.kind === 'small' && !small.knocked) {
          const d = Math.hypot(small.mesh.position.x - prop.mesh.position.x, small.mesh.position.z - prop.mesh.position.z);
          if (d < 0.95) {
            applyImpulseToProp(small, dirX + (Math.random() - 0.5) * 0.5, dirZ + (Math.random() - 0.5) * 0.5, strength * 0.75, true);
          }
        }
      }
    } else if (prop.kind === 'furniture') {
      const spd = Math.min(8.5, strength * invMass * 1.45);
      prop.vel.x += dirX * spd;
      prop.vel.z += dirZ * spd;
      if (tipOver) {
        prop.vel.y = Math.max(prop.vel.y, 1.6 + Math.random() * 1.6);
        prop.angVel.set((Math.random() - 0.5) * 6.5, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 6.5);
      } else {
        prop.angVel.y += (Math.random() - 0.5) * 3.5;
      }
    } else {
      const spd = Math.min(9.5, strength * 1.2 + 1.8);
      prop.vel.set(dirX * spd, 2.2 + Math.random() * 2.5, dirZ * spd);
      prop.angVel.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
    }
  }

  function knockPropsNear(origin, radius, impulseStrength = 4.5) {
    let hitGlass = false;
    let hitWood = false;
    for (const prop of knockableProps) {
      const d = Math.hypot(prop.mesh.position.x - origin.x, prop.mesh.position.z - origin.z);
      if (d < radius + (prop.radius || 0)) {
        const dx = prop.mesh.position.x - origin.x;
        const dz = prop.mesh.position.z - origin.z;
        const len = Math.hypot(dx, dz) || 1;
        const scale = (1 - Math.min(1, d / (radius + 0.5))) * impulseStrength + 1.4;
        applyImpulseToProp(prop, dx / len, dz / len, scale, true);
        if (prop.isGlass) hitGlass = true;
        else hitWood = true;
      }
    }
    return hitGlass || hitWood;
  }

  /** Direct punch / shove / bat swing impact on movable tables, chairs, stools & smashable bottles! */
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
          // Direct smash on beer bottles / pint glasses shatters them right in mid-air!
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

  /** Walking, dodging, or flying bodies physically bump and push tables, chairs & stools! */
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
          // Push table forward smoothly & keep character from walking straight through it
          prop.knocked = true;
          prop.mesh.position.x += nx * overlap * 0.42;
          prop.mesh.position.z += nz * overlap * 0.42;
          prop.vel.x += nx * (isThrown ? speed * 0.85 : speed * 0.35);
          prop.vel.z += nz * (isThrown ? speed * 0.85 : speed * 0.35);
          prop.angVel.y += (Math.random() - 0.5) * (isThrown ? 1.8 : 0.4);
          pos.x -= nx * overlap * 0.58;
          pos.z -= nz * overlap * 0.58;
          if (isThrown) {
            applyImpulseToProp(prop, nx, nz, 4.0, true);
          }
        } else {
          // Chairs, stools & surfboard scatter smoothly when bumped or bowled through!
          applyImpulseToProp(prop, nx, nz, isThrown ? speed * 0.95 : speed * 0.38, isThrown || speed > 5.0);
        }
      }
    }
  }

  /** Sweep along the varnished oak bar counter during a BAR SLIDE — shatters glasses & sends bottles flying sequentially! */
  function sweepBarTopAtX(slideX, dirX = -1) {
    let smashed = false;
    for (const prop of knockableProps) {
      if (prop.shattered || !prop.mesh.visible) continue;
      if (prop.mesh.position.y > 0.9 && prop.mesh.position.z < -1.15 && Math.abs(prop.mesh.position.x - slideX) < 0.65) {
        if (prop.isGlass) {
          shatterProp(prop);
          smashed = true;
        } else {
          applyImpulseToProp(prop, dirX * 0.7, 0.75, 6.2, true);
          smashed = true;
        }
      }
    }
    return smashed;
  }

  function resetProps() {
    for (const prop of knockableProps) {
      prop.knocked = false;
      prop.shattered = false;
      prop.mesh.visible = true;
      prop.mesh.position.copy(prop.originPos);
      if (prop.originRot) {
        prop.mesh.rotation.copy(prop.originRot);
      } else {
        prop.mesh.rotation.set(0, 0, 0);
      }
      prop.vel.set(0, 0, 0);
      prop.angVel.set(0, 0, 0);
    }
    pickupPint.visible = true;
    pickupBat.visible = true;
    pickupDarts.visible = true;
    setBathroomDoorOpen(false);
    setBathroomUsed(false);

    // Restore Jukebox to pristine glowing glory!
    jukeboxSmashed = false;
    jukebox.position.set(-6.88, 0, 0.55);
    jukebox.rotation.set(0, Math.PI / 2, 0);
    jbPanel.visible = true;
    jbVinyl.visible = true;
    jbEqBars.forEach((b) => {
      b.visible = true;
    });
    jbSmashedFace.visible = false;
    jbArchMat.emissiveIntensity = 2.2;
    jbInnerArchMat.emissiveIntensity = 1.8;
    flyingVinyls.forEach((v) => {
      v.active = false;
      v.mesh.visible = false;
    });
    hotspotBeacon.visible = false;
    bossAuraRing.visible = false;
    setPoliceChaos(false);
  }

  return {
    root,
    bounds: { minX: -6.95, maxX: 6.95, minZ: -3.55, maxZ: 3.75 },
    colliders,
    hotspots,
    pickupPint,
    pickupBat,
    pickupDarts,
    bathroomDoorPos,
    setBathroomDoorOpen,
    setBathroomUsed,
    surfboardGroup,
    jukebox,
    update,
    knockPropsNear,
    hitPropsInArc,
    pushPropsWithMover,
    sweepBarTopAtX,
    smashJukebox,
    isJukeboxSmashed: () => jukeboxSmashed,
    setHotspotBeacon,
    setBossAura,
    setPoliceChaos,
    findNearestBottle,
    takeBottle,
    setOnGlassShatter: (fn) => {
      onGlassShatter = fn;
    },
    setOnJukeboxSpark: (fn) => {
      onJukeboxSpark = fn;
    },
    resetProps,
  };
}
