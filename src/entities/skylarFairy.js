import * as THREE from 'three';

function createTieDyeTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  const colors = ['#ff4fa3', '#ffd23f', '#38e8b0', '#48a8ff', '#a855ff', '#ff7b3b'];
  for (let r = 180; r > 0; r -= 14) {
    ctx.save();
    ctx.translate(128, 128);
    ctx.rotate(r * 0.06);
    ctx.fillStyle = colors[Math.floor(r / 14) % colors.length];
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 2; a += 0.35) {
      const rad = r + Math.sin(a * 5 + r * 0.1) * 9;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (a === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDollarBillTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#7ec96e';
  ctx.fillRect(0, 0, 128, 64);
  ctx.strokeStyle = '#2d6326';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 120, 56);
  ctx.fillStyle = '#24521f';
  ctx.beginPath();
  ctx.arc(64, 32, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8ffe0';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('$', 64, 33);
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('20', 18, 16);
  ctx.fillText('20', 110, 50);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Skylar the Starboi — Little Hippie Fairy that zooms through Kirkwood Ice & Fuel ~15s in,
 * sprinkling collectible dollar bills (+$15 tab) and hot chicken wings (+15 HP)!
 */
export class SkylarStarboi {
  constructor(scene) {
    this.scene = scene;
    this.active = false;
    this.flightTimer = 0;
    this.flightDuration = 6.8;
    this.dropCooldown = 0;
    this.sparkleCooldown = 0;
    this.direction = 1; // 1 = left->right, -1 = right->left

    this.drops = []; // Collectible dollar bills & chicken wings
    this.sparkles = [];

    // Shared assets for sprinkled pickups
    this.billGeo = new THREE.PlaneGeometry(0.32, 0.16);
    this.billMat = new THREE.MeshStandardMaterial({
      map: createDollarBillTexture(),
      emissive: 0x3da832,
      emissiveIntensity: 0.45,
      roughness: 0.45,
      side: THREE.DoubleSide,
    });
    this.wingMeatGeo = new THREE.SphereGeometry(0.11, 10, 8);
    this.wingMeatGeo.scale(1.45, 0.78, 0.88);
    this.wingBoneGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.14, 6);
    this.wingMeatMat = new THREE.MeshStandardMaterial({
      color: 0xb84616,
      emissive: 0x5c1d05,
      emissiveIntensity: 0.35,
      roughness: 0.25,
    });
    this.wingBoneMat = new THREE.MeshStandardMaterial({ color: 0xf4ead8, roughness: 0.7 });
    this.sparkleGeo = new THREE.OctahedronGeometry(0.045, 0);

    this.root = new THREE.Group();
    this.root.visible = false;
    this._buildFairyModel();
    scene.add(this.root);
  }

  _buildFairyModel() {
    const tieDyeTex = createTieDyeTexture();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xebbda0, roughness: 0.58 });
    const tunicMat = new THREE.MeshStandardMaterial({
      map: tieDyeTex,
      emissiveMap: tieDyeTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.28,
      roughness: 0.65,
    });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x8c5a2b, roughness: 0.75 });
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0xff52b8,
      emissive: 0xff2e9a,
      emissiveIntensity: 0.8,
    });
    const wingMat = new THREE.MeshStandardMaterial({
      color: 0xa6f0ff,
      emissive: 0xe066ff,
      emissiveIntensity: 1.15,
      transparent: true,
      opacity: 0.78,
      roughness: 0.15,
      side: THREE.DoubleSide,
    });

    // Little hippie fairy body (scaled cute ~0.58m tall!)
    this.body = new THREE.Group();
    this.root.add(this.body);

    // Tie-dye hippie tunic
    const tunic = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.34, 12), tunicMat);
    tunic.position.y = 0.02;
    this.body.add(tunic);

    // Little kicking legs
    this.leftLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.14, 5, 8), skinMat);
    this.leftLeg.position.set(-0.055, -0.2, -0.02);
    this.body.add(this.leftLeg);
    this.rightLeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.14, 5, 8), skinMat);
    this.rightLeg.position.set(0.055, -0.2, 0.02);
    this.body.add(this.rightLeg);

    // Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 14), skinMat);
    head.position.y = 0.3;
    this.body.add(head);

    // Flowing wavy hippie hair puffs
    const hairCoords = [
      [0, 0.36, -0.04, 0.115],
      [-0.1, 0.28, -0.03, 0.075],
      [0.1, 0.28, -0.03, 0.075],
      [-0.11, 0.18, -0.05, 0.068],
      [0.11, 0.18, -0.05, 0.068],
      [0, 0.22, -0.1, 0.09],
    ];
    hairCoords.forEach(([x, y, z, r]) => {
      const h = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), hairMat);
      h.position.set(x, y, z);
      this.body.add(h);
    });

    // Glowing hippie flower-child headband
    const headband = new THREE.Mesh(new THREE.TorusGeometry(0.122, 0.018, 8, 18), bandMat);
    headband.rotation.x = Math.PI / 2 - 0.12;
    headband.position.set(0, 0.35, 0.005);
    this.body.add(headband);

    // Little daisy on the headband
    const daisy = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xffe44d })
    );
    daisy.position.set(0.09, 0.36, 0.09);
    this.body.add(daisy);

    // Round John Lennon hippie tinted shades!
    const shadeMat = new THREE.MeshStandardMaterial({
      color: 0xff80d5,
      emissive: 0xb833ff,
      emissiveIntensity: 0.65,
      roughness: 0.1,
      metalness: 0.6,
    });
    for (const sx of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.012, 12), shadeMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.set(sx * 0.045, 0.3, 0.12);
      this.body.add(lens);
    }

    // Little arms + Magic Star Wand!
    const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.14, 5, 8), skinMat);
    armL.position.set(-0.14, 0.1, 0.04);
    armL.rotation.z = 0.65;
    this.body.add(armL);

    this.wandArm = new THREE.Group();
    this.wandArm.position.set(0.13, 0.14, 0.04);
    const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.14, 5, 8), skinMat);
    armR.position.set(0.06, 0.04, 0.04);
    armR.rotation.z = -0.85;
    this.wandArm.add(armR);

    const wandStick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 0.34, 8),
      new THREE.MeshStandardMaterial({ color: 0xffd24c, emissive: 0xffa600, emissiveIntensity: 0.8 })
    );
    wandStick.position.set(0.18, 0.18, 0.1);
    wandStick.rotation.z = -0.45;
    this.wandArm.add(wandStick);

    const wandStar = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.068, 0),
      new THREE.MeshBasicMaterial({ color: 0xfff37a })
    );
    wandStar.position.set(0.25, 0.32, 0.12);
    this.wandArm.add(wandStar);
    this.wandStar = wandStar;
    this.body.add(this.wandArm);

    // Flapping iridescent butterfly fairy wings!
    const makeWingPair = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.07, 0.12, -0.09);

      const upper = new THREE.Mesh(new THREE.CircleGeometry(0.24, 12), wingMat);
      upper.scale.set(1.2, 0.72, 1);
      upper.position.set(side * 0.22, 0.1, 0);
      upper.rotation.z = side * 0.35;
      pivot.add(upper);

      const lower = new THREE.Mesh(new THREE.CircleGeometry(0.16, 12), wingMat);
      lower.scale.set(1.05, 0.75, 1);
      lower.position.set(side * 0.15, -0.1, 0);
      lower.rotation.z = side * -0.25;
      pivot.add(lower);

      this.body.add(pivot);
      return pivot;
    };

    this.leftWing = makeWingPair(-1);
    this.rightWing = makeWingPair(1);

    // Fairy aura light (warm magenta/gold glow as he zooms through!)
    this.glowLight = new THREE.PointLight(0xff80e8, 3.2, 5.2, 1.6);
    this.glowLight.position.set(0, 0.2, 0.25);
    this.root.add(this.glowLight);
  }

  launch(fromLeft = true) {
    this.active = true;
    this.flightTimer = 0;
    this.dropCooldown = 0.25;
    this.sparkleCooldown = 0;
    this.direction = fromLeft ? 1 : -1;
    this.root.visible = true;
    this.root.position.set(fromLeft ? -7.6 : 7.6, 2.35, -0.3);
  }

  getHeadWorldPosition(out = new THREE.Vector3()) {
    out.copy(this.root.position);
    out.y += 0.62;
    return out;
  }

  _spawnDrop(isWing) {
    const pos = this.root.position.clone();
    pos.y -= 0.1;

    if (isWing) {
      // Hot glazed chicken wing drumstick!
      const group = new THREE.Group();
      const meat = new THREE.Mesh(this.wingMeatGeo, this.wingMeatMat);
      group.add(meat);
      const bone = new THREE.Mesh(this.wingBoneGeo, this.wingBoneMat);
      bone.rotation.z = Math.PI / 2;
      bone.position.x = -0.14;
      group.add(bone);
      group.position.copy(pos);
      this.scene.add(group);

      this.drops.push({
        type: 'wing',
        mesh: group,
        vel: new THREE.Vector3((Math.random() - 0.5) * 2.2, 0.6 + Math.random() * 0.8, (Math.random() - 0.5) * 2.4),
        phase: Math.random() * Math.PI * 2,
        life: 16.0,
        landed: false,
      });
    } else {
      // Fluttering $20 dollar bill!
      const mesh = new THREE.Mesh(this.billGeo, this.billMat);
      mesh.position.copy(pos);
      mesh.rotation.set(Math.PI / 2, Math.random() * Math.PI, 0);
      this.scene.add(mesh);

      this.drops.push({
        type: 'money',
        mesh,
        vel: new THREE.Vector3((Math.random() - 0.5) * 2.0, -0.3, (Math.random() - 0.5) * 2.2),
        phase: Math.random() * Math.PI * 2,
        life: 16.0,
        landed: false,
      });
    }
  }

  _spawnSparkle() {
    const palette = [0xff66cc, 0xffe047, 0x66f0ff, 0x7eff96, 0xc97aff];
    const col = palette[Math.floor(Math.random() * palette.length)];
    const mesh = new THREE.Mesh(this.sparkleGeo, new THREE.MeshBasicMaterial({ color: col }));
    mesh.position.copy(this.root.position).add(
      new THREE.Vector3((Math.random() - 0.5) * 0.45, (Math.random() - 0.5) * 0.45, (Math.random() - 0.5) * 0.45)
    );
    this.scene.add(mesh);
    this.sparkles.push({
      mesh,
      vel: new THREE.Vector3((Math.random() - 0.5) * 1.1, 0.4 + Math.random() * 0.7, (Math.random() - 0.5) * 1.1),
      life: 0.75 + Math.random() * 0.35,
    });
  }

  /**
   * Updates Skylar's swooping flight, sparkle trail, and collectible money/wings.
   * Calls `onCollect(type, worldPos)` when the player walks over a bill or hot wing!
   */
  update(dt, elapsed, playerPos, onCollect) {
    if (this.active) {
      this.flightTimer += dt;
      const t = this.flightTimer / this.flightDuration;

      if (t >= 1) {
        this.active = false;
        this.root.visible = false;
      } else {
        // Swooping playful sine-wave path across Kirkwood Ice & Fuel!
        const x = THREE.MathUtils.lerp(-7.6 * this.direction, 7.6 * this.direction, t);
        const y = 2.35 + Math.sin(t * Math.PI * 4) * 0.48 + Math.cos(t * Math.PI * 2) * 0.16;
        const z = 0.25 + Math.sin(t * Math.PI * 3) * 1.85;

        const prevX = this.root.position.x;
        const prevZ = this.root.position.z;
        this.root.position.set(x, y, z);

        // Face direction of travel with cheerful forward bank!
        this.root.rotation.y = Math.atan2(x - prevX, z - prevZ);
        this.body.rotation.x = 0.28;
        this.body.rotation.z = Math.sin(elapsed * 5.5) * 0.16;

        // Rapid butterfly wing flap + wand wave + kicking fairy legs!
        const flap = Math.sin(elapsed * 34) * 0.85;
        this.leftWing.rotation.y = 0.35 + flap;
        this.rightWing.rotation.y = -0.35 - flap;
        this.wandArm.rotation.x = Math.sin(elapsed * 10) * 0.45;
        this.wandStar.rotation.y += dt * 7;
        this.leftLeg.rotation.x = Math.sin(elapsed * 14) * 0.45;
        this.rightLeg.rotation.x = -Math.sin(elapsed * 14) * 0.45;

        // Rainbow shimmer on aura light
        this.glowLight.color.setHSL((elapsed * 0.45) % 1, 0.9, 0.65);

        // Sprinkle alternating dollar bills & hot chicken wings across the bar!
        this.dropCooldown -= dt;
        if (this.dropCooldown <= 0 && t > 0.08 && t < 0.92) {
          this.dropCooldown = 0.28;
          this._spawnDrop(Math.random() < 0.48);
        }

        // Fairy star-dust trail
        this.sparkleCooldown -= dt;
        if (this.sparkleCooldown <= 0) {
          this.sparkleCooldown = 0.045;
          this._spawnSparkle();
        }
      }
    }

    // Update fairy sparkles
    for (let i = this.sparkles.length - 1; i >= 0; i--) {
      const s = this.sparkles[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.scene.remove(s.mesh);
        s.mesh.material.dispose();
        this.sparkles.splice(i, 1);
        continue;
      }
      s.mesh.position.addScaledVector(s.vel, dt);
      s.mesh.rotation.x += dt * 6;
      s.mesh.rotation.y += dt * 8;
      s.mesh.scale.setScalar(Math.max(0.05, s.life * 1.4));
    }

    // Update sprinkled dollar bills & chicken wings + player pickup!
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.life -= dt;
      if (d.life <= 0) {
        this.scene.remove(d.mesh);
        this.drops.splice(i, 1);
        continue;
      }

      if (!d.landed) {
        if (d.type === 'money') {
          // Gentle fluttering paper-bill drift!
          d.vel.y = -0.85;
          d.mesh.position.x += (d.vel.x * 0.35 + Math.sin(elapsed * 5.2 + d.phase) * 0.65) * dt;
          d.mesh.position.y += d.vel.y * dt;
          d.mesh.position.z += (d.vel.z * 0.35 + Math.cos(elapsed * 4.4 + d.phase) * 0.45) * dt;
          d.mesh.rotation.x = Math.PI / 2 + Math.sin(elapsed * 6 + d.phase) * 0.55;
          d.mesh.rotation.z = Math.cos(elapsed * 5 + d.phase) * 0.45;
        } else {
          // Tumbling hot chicken wing drumstick!
          d.vel.y -= 9.5 * dt;
          d.mesh.position.addScaledVector(d.vel, dt);
          d.mesh.rotation.x += dt * 5;
          d.mesh.rotation.y += dt * 6;
        }

        // Keep inside playable floor bounds so player can actually collect them!
        d.mesh.position.x = THREE.MathUtils.clamp(d.mesh.position.x, -6.3, 6.3);
        d.mesh.position.z = THREE.MathUtils.clamp(d.mesh.position.z, -1.0, 3.4);

        const floorY = d.type === 'money' ? 0.04 : 0.1;
        if (d.mesh.position.y <= floorY) {
          d.mesh.position.y = floorY;
          d.landed = true;
          if (d.type === 'money') {
            d.mesh.rotation.set(-Math.PI / 2, d.mesh.rotation.y, 0);
          }
        }
      } else {
        // Gentle idle bob/spin on the bar floor so pickups catch the eye!
        d.mesh.rotation.y += dt * 1.8;
        d.mesh.position.y = (d.type === 'money' ? 0.06 : 0.12) + Math.sin(elapsed * 4 + d.phase) * 0.03;
      }

      // Check player pickup!
      if (playerPos && d.mesh.position.y < 1.2) {
        const dist = Math.hypot(playerPos.x - d.mesh.position.x, playerPos.z - d.mesh.position.z);
        if (dist < 1.05) {
          const collectedPos = d.mesh.position.clone().add(new THREE.Vector3(0, 0.5, 0));
          this.scene.remove(d.mesh);
          this.drops.splice(i, 1);
          if (onCollect) onCollect(d.type, collectedPos);
        }
      }
    }
  }

  reset() {
    this.active = false;
    this.root.visible = false;
    this.flightTimer = 0;
    for (const d of this.drops) this.scene.remove(d.mesh);
    this.drops = [];
    for (const s of this.sparkles) {
      this.scene.remove(s.mesh);
      s.mesh.material.dispose();
    }
    this.sparkles = [];
  }
}
