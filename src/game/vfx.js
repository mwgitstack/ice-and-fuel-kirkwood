import * as THREE from 'three';

const MAX_ACTIVE_PARTICLES = 180;
const LIGHT_POOL_SIZE = 3;
const RING_POOL_SIZE = 12;
const DUST_POOL_SIZE = 36;

const WOOD_COLORS = [0xe8c48e, 0xc99255, 0xa86c34, 0xf3d9ac];
const DUST_COLORS = [0xd8cab6, 0xc2b19a, 0xe8dfd0];
const SWEAT_COLORS = [0xffffff, 0xe0f5ff, 0xb8e8ff];
const KO_STAR_COLORS = [0xffe066, 0xffbe2e, 0xffffff, 0xff9b26];

/**
 * 3D Combat Particles & Impact Effects
 * Reuses geometries, materials, meshes, shockwave rings, dust puffs, and pooled
 * PointLights to avoid GC stutter and WebGL shader recompiles on mobile phones.
 */
export class VfxSystem {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    // Kept for backwards compatibility in case external code inspects this.flashes
    this.flashes = [];

    // Shared geometries (allocated once)
    this.sparkGeo = new THREE.BoxGeometry(0.048, 0.048, 0.14);
    this.foamGeo = new THREE.SphereGeometry(0.055, 6, 5);
    this.ringGeo = new THREE.RingGeometry(0.1, 0.24, 20);
    this.splinterGeo = new THREE.BoxGeometry(0.036, 0.016, 0.19);
    this.dustGeo = new THREE.IcosahedronGeometry(0.085, 0);
    this.starGeo = new THREE.OctahedronGeometry(0.09, 0);
    this.sweatGeo = new THREE.BoxGeometry(0.026, 0.026, 0.095);

    this._geosByType = {
      spark: this.sparkGeo,
      foam: this.foamGeo,
      splinter: this.splinterGeo,
      star: this.starGeo,
      sweat: this.sweatGeo,
    };

    // Shared opaque material cache keyed by hex color
    this._matCache = new Map();

    // Reusable mesh free-lists per particle type
    this._meshPools = {
      spark: [],
      foam: [],
      splinter: [],
      star: [],
      sweat: [],
    };

    // Pre-allocated PointLight pool (added to scene ONCE so mobile shaders never recompile!)
    this._lightPool = [];
    for (let i = 0; i < LIGHT_POOL_SIZE; i++) {
      const light = new THREE.PointLight(0xffffff, 0, 4.2);
      light.position.set(0, -20, 0);
      this.scene.add(light);
      this._lightPool.push({
        light,
        life: 0,
        maxLife: 0.18,
        peakIntensity: 0,
      });
    }

    // Pre-allocated shockwave ring pool
    this._ringPool = [];
    for (let i = 0; i < RING_POOL_SIZE; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffcf5c,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this.ringGeo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this._ringPool.push({
        mesh,
        mat,
        life: 0,
        maxLife: 0.2,
        delay: 0,
        startScale: 0.8,
        endScale: 5.0,
        startOpacity: 0.92,
      });
    }

    // Pre-allocated dust puff pool (per-puff opacity without allocations)
    this._dustPool = [];
    for (let i = 0; i < DUST_POOL_SIZE; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: DUST_COLORS[i % DUST_COLORS.length],
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this.dustGeo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this._dustPool.push({
        mesh,
        mat,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.45,
        startScale: 0.65,
        endScale: 2.6,
        startOpacity: 0.52,
        rotSpeed: 0,
      });
    }

    // Reusable scratch vectors (zero per-frame / per-spawn allocations)
    this._tmpPos = new THREE.Vector3();
    this._tmpDir = new THREE.Vector3();
    this._tmpLook = new THREE.Vector3();
  }

  _getMat(colorHex) {
    let mat = this._matCache.get(colorHex);
    if (!mat) {
      mat = new THREE.MeshBasicMaterial({ color: colorHex });
      this._matCache.set(colorHex, mat);
    }
    return mat;
  }

  _acquireMesh(type, colorHex) {
    const pool = this._meshPools[type];
    const mat = this._getMat(colorHex);
    if (pool.length > 0) {
      const mesh = pool.pop();
      mesh.material = mat;
      mesh.visible = true;
      mesh.scale.set(1, 1, 1);
      mesh.rotation.set(0, 0, 0);
      return mesh;
    }
    const mesh = new THREE.Mesh(this._geosByType[type], mat);
    this.scene.add(mesh);
    return mesh;
  }

  _releaseParticle(idx) {
    const p = this.particles[idx];
    p.mesh.visible = false;
    this._meshPools[p.type].push(p.mesh);
    // Fast swap-remove avoids O(n) splice shifts
    const last = this.particles.length - 1;
    if (idx !== last) {
      this.particles[idx] = this.particles[last];
    }
    this.particles.pop();
  }

  _pushParticle(p) {
    if (this.particles.length >= MAX_ACTIVE_PARTICLES) {
      this._releaseParticle(0);
    }
    this.particles.push(p);
  }

  _spawnLight(pos, colorHex, intensity = 6.5, distance = 3.8, duration = 0.18) {
    let slot = this._lightPool[0];
    for (let i = 0; i < this._lightPool.length; i++) {
      if (this._lightPool[i].life <= 0) {
        slot = this._lightPool[i];
        break;
      }
      if (this._lightPool[i].life < slot.life) {
        slot = this._lightPool[i];
      }
    }
    slot.light.position.set(pos.x, pos.y, pos.z);
    slot.light.color.setHex(colorHex);
    slot.light.distance = distance;
    slot.light.intensity = intensity;
    slot.peakIntensity = intensity;
    slot.life = duration;
    slot.maxLife = duration;
  }

  _spawnRing(pos, colorHex, duration = 0.18, endScale = 5.2, startScale = 0.85, startOpacity = 0.92, delay = 0) {
    let slot = this._ringPool[0];
    for (let i = 0; i < this._ringPool.length; i++) {
      if (this._ringPool[i].life <= 0) {
        slot = this._ringPool[i];
        break;
      }
      if (this._ringPool[i].life < slot.life) {
        slot = this._ringPool[i];
      }
    }
    slot.mesh.position.set(pos.x, pos.y, pos.z);
    slot.mesh.scale.setScalar(startScale);
    slot.mat.color.setHex(colorHex);
    slot.mat.opacity = delay > 0 ? 0 : startOpacity;
    slot.mesh.visible = delay <= 0;
    slot.life = duration;
    slot.maxLife = duration;
    slot.delay = delay;
    slot.startScale = startScale;
    slot.endScale = endScale;
    slot.startOpacity = startOpacity;
  }

  /** Glowing impact core flash + shockwave ring + velocity-streaked sparks */
  spawnHitBurst(pos, colorHex = 0xffcf5c, count = 14, speed = 4.6) {
    if (!pos) return;
    this._tmpPos.set(pos.x, pos.y, pos.z);

    this._spawnLight(this._tmpPos, colorHex, 6.5, 3.8, 0.18);
    this._spawnRing(this._tmpPos, colorHex, 0.18, 5.2, 0.85, 0.92, 0);

    for (let i = 0; i < count; i++) {
      const hex = i % 3 === 0 ? 0xffffff : colorHex;
      const mesh = this._acquireMesh('spark', hex);
      mesh.position.copy(this._tmpPos);

      this._tmpDir
        .set(Math.random() - 0.5, Math.random() * 0.8 + 0.15, Math.random() - 0.5)
        .normalize();
      const mag = speed * (0.5 + Math.random() * 0.85);
      const vx = this._tmpDir.x * mag;
      const vy = this._tmpDir.y * mag;
      const vz = this._tmpDir.z * mag;

      this._tmpLook.set(this._tmpPos.x + vx, this._tmpPos.y + vy, this._tmpPos.z + vz);
      mesh.lookAt(this._tmpLook);

      const maxLife = 0.32 + Math.random() * 0.22;
      this._pushParticle({
        type: 'spark',
        mesh,
        vx,
        vy,
        vz,
        rx: 0,
        ry: 0,
        rz: 0,
        life: maxLife,
        maxLife,
        gravity: 11,
        drag: 1.5,
        bounce: 0,
        alignVel: true,
        baseScale: 1.0,
      });
    }
  }

  /** Fizzy cream & golden draft beer foam droplets */
  spawnBeerSpray(pos, count = 24) {
    if (!pos) return;
    this._tmpPos.set(pos.x, pos.y, pos.z);

    for (let i = 0; i < count; i++) {
      const hex = i % 2 === 0 ? 0xfff8dc : 0xf4c44e;
      const mesh = this._acquireMesh('foam', hex);
      mesh.position.copy(this._tmpPos);

      const vx = (Math.random() - 0.5) * 4.2;
      const vy = 1.8 + Math.random() * 3.4;
      const vz = (Math.random() - 0.2) * 4.2;
      const maxLife = 0.55 + Math.random() * 0.35;

      this._pushParticle({
        type: 'foam',
        mesh,
        vx,
        vy,
        vz,
        rx: 0,
        ry: 0,
        rz: 0,
        life: maxLife,
        maxLife,
        gravity: 9.5,
        drag: 0.6,
        bounce: 0.25,
        alignVel: false,
        baseScale: 0.8 + Math.random() * 0.55,
      });
    }
  }

  /** Shattering beer bottle glass shards exploding & bouncing across the bar floor! */
  spawnGlassShards(pos, tintHex = 0xc97b28, count = 20) {
    if (!pos) return;
    this._tmpPos.set(pos.x, pos.y, pos.z);

    this._spawnLight(this._tmpPos, 0xffe8a3, 4.2, 3.0, 0.14);
    this._spawnRing(this._tmpPos, 0xfff4cf, 0.14, 3.6, 0.75, 0.85, 0);

    const shardPalette = [tintHex, 0xfff5d6, 0xd8f5ff, tintHex];
    for (let i = 0; i < count; i++) {
      const hex = shardPalette[i % shardPalette.length];
      const mesh = this._acquireMesh('splinter', hex);
      mesh.position.set(
        this._tmpPos.x + (Math.random() - 0.5) * 0.16,
        this._tmpPos.y + (Math.random() - 0.5) * 0.16,
        this._tmpPos.z + (Math.random() - 0.5) * 0.16
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);

      const angle = Math.random() * Math.PI * 2;
      const radialSpeed = 2.2 + Math.random() * 4.8;
      const maxLife = 0.65 + Math.random() * 0.4;

      this._pushParticle({
        type: 'splinter',
        mesh,
        vx: Math.cos(angle) * radialSpeed,
        vy: 1.8 + Math.random() * 3.5,
        vz: Math.sin(angle) * radialSpeed,
        rx: (Math.random() - 0.5) * 22,
        ry: (Math.random() - 0.5) * 22,
        rz: (Math.random() - 0.5) * 22,
        life: maxLife,
        maxLife,
        gravity: 13.5,
        drag: 0.45,
        bounce: 0.42,
        alignVel: false,
        baseScale: 0.55 + Math.random() * 0.55,
      });
    }
  }

  /** Spinning oak/ash wood splinters for Louisville Slugger bat cracks & table slams! */
  spawnWoodSplinters(pos, count = 14) {
    if (!pos) return;
    this._tmpPos.set(pos.x, pos.y, pos.z);

    this._spawnLight(this._tmpPos, 0xffd27d, 4.5, 3.2, 0.14);

    for (let i = 0; i < count; i++) {
      const hex = WOOD_COLORS[i % WOOD_COLORS.length];
      const mesh = this._acquireMesh('splinter', hex);
      mesh.position.set(
        this._tmpPos.x + (Math.random() - 0.5) * 0.18,
        this._tmpPos.y + (Math.random() - 0.5) * 0.16,
        this._tmpPos.z + (Math.random() - 0.5) * 0.18
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);

      const angle = Math.random() * Math.PI * 2;
      const radialSpeed = 2.4 + Math.random() * 4.2;
      const vx = Math.cos(angle) * radialSpeed;
      const vy = 2.0 + Math.random() * 3.8;
      const vz = Math.sin(angle) * radialSpeed;
      const maxLife = 0.52 + Math.random() * 0.36;

      this._pushParticle({
        type: 'splinter',
        mesh,
        vx,
        vy,
        vz,
        rx: (Math.random() - 0.5) * 18,
        ry: (Math.random() - 0.5) * 18,
        rz: (Math.random() - 0.5) * 18,
        life: maxLife,
        maxLife,
        gravity: 13.5,
        drag: 0.8,
        bounce: 0.38,
        alignVel: false,
        baseScale: 0.75 + Math.random() * 0.7,
      });
    }
  }

  /** Soft expanding floor-dust clouds for dodges, knockdowns, and sliding tables */
  spawnDustPuff(pos, count = 10) {
    if (!pos) return;
    const baseY = Math.max(0.08, pos.y);

    for (let i = 0; i < count; i++) {
      let slot = this._dustPool[0];
      for (let j = 0; j < this._dustPool.length; j++) {
        if (this._dustPool[j].life <= 0) {
          slot = this._dustPool[j];
          break;
        }
        if (this._dustPool[j].life < slot.life) {
          slot = this._dustPool[j];
        }
      }

      const angle = Math.random() * Math.PI * 2;
      const spread = 0.08 + Math.random() * 0.25;
      const speed = 0.9 + Math.random() * 1.9;

      slot.mesh.position.set(
        pos.x + Math.cos(angle) * spread,
        baseY + Math.random() * 0.12,
        pos.z + Math.sin(angle) * spread
      );
      slot.mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);

      slot.vel.set(Math.cos(angle) * speed, 0.45 + Math.random() * 0.85, Math.sin(angle) * speed);
      slot.mat.color.setHex(DUST_COLORS[i % DUST_COLORS.length]);
      slot.startScale = 0.55 + Math.random() * 0.45;
      slot.endScale = slot.startScale * (2.4 + Math.random() * 1.1);
      slot.startOpacity = 0.46 + Math.random() * 0.14;
      slot.mat.opacity = slot.startOpacity;
      slot.mesh.scale.setScalar(slot.startScale);
      slot.mesh.visible = true;
      slot.maxLife = 0.36 + Math.random() * 0.24;
      slot.life = slot.maxLife;
      slot.rotSpeed = (Math.random() - 0.5) * 3.5;
    }
  }

  /** Dramatic radial golden star & double-shockwave KO explosion! */
  spawnKoBurst(pos) {
    if (!pos) return;
    this._tmpPos.set(pos.x, pos.y, pos.z);

    // Intense golden knockout flash + staggered double shockwave rings
    this._spawnLight(this._tmpPos, 0xffd24d, 10.5, 5.8, 0.36);
    this._spawnRing(this._tmpPos, 0xffffff, 0.22, 6.2, 0.9, 0.98, 0);
    this._spawnRing(this._tmpPos, 0xffc83b, 0.36, 9.2, 0.7, 0.92, 0.055);

    // 14 spinning 3D golden diamond stars bursting radially
    const starCount = 14;
    for (let i = 0; i < starCount; i++) {
      const hex = KO_STAR_COLORS[i % KO_STAR_COLORS.length];
      const mesh = this._acquireMesh('star', hex);
      mesh.position.copy(this._tmpPos);

      const theta = (i / starCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
      const lift = 0.25 + Math.random() * 0.7;
      const spd = 4.2 + Math.random() * 3.4;
      const vx = Math.cos(theta) * spd;
      const vy = lift * spd;
      const vz = Math.sin(theta) * spd;
      const maxLife = 0.62 + Math.random() * 0.28;

      this._pushParticle({
        type: 'star',
        mesh,
        vx,
        vy,
        vz,
        rx: (Math.random() - 0.5) * 12,
        ry: (Math.random() - 0.5) * 14,
        rz: (Math.random() - 0.5) * 12,
        life: maxLife,
        maxLife,
        gravity: 7.5,
        drag: 1.3,
        bounce: 0,
        alignVel: false,
        baseScale: 0.95 + Math.random() * 0.55,
      });
    }

    // 20 high-speed radial golden/white impact sparks
    for (let i = 0; i < 20; i++) {
      const hex = i % 3 === 0 ? 0xffffff : 0xffd452;
      const mesh = this._acquireMesh('spark', hex);
      mesh.position.copy(this._tmpPos);

      this._tmpDir
        .set(Math.random() - 0.5, Math.random() * 0.9 + 0.1, Math.random() - 0.5)
        .normalize();
      const mag = 5.5 + Math.random() * 4.5;
      const vx = this._tmpDir.x * mag;
      const vy = this._tmpDir.y * mag;
      const vz = this._tmpDir.z * mag;

      this._tmpLook.set(this._tmpPos.x + vx, this._tmpPos.y + vy, this._tmpPos.z + vz);
      mesh.lookAt(this._tmpLook);

      const maxLife = 0.42 + Math.random() * 0.24;
      this._pushParticle({
        type: 'spark',
        mesh,
        vx,
        vy,
        vz,
        rx: 0,
        ry: 0,
        rz: 0,
        life: maxLife,
        maxLife,
        gravity: 10.5,
        drag: 1.6,
        bounce: 0,
        alignVel: true,
        baseScale: 1.25,
      });
    }

    // Floor dust kick underneath the KO
    this._tmpLook.set(this._tmpPos.x, 0.1, this._tmpPos.z);
    this.spawnDustPuff(this._tmpLook, 8);
  }

  /** Crisp glistening sweat droplets whipping off for jab/cross head snaps */
  spawnSweatSplash(pos, dir = null, count = 10) {
    if (!pos) return;
    this._tmpPos.set(pos.x, pos.y, pos.z);

    // Default whip arc if caller doesn't pass a directional knock vector
    let baseX = 0;
    let baseZ = 0;
    if (dir) {
      const len = Math.hypot(dir.x || 0, dir.z || 0) || 1;
      baseX = (dir.x || 0) / len;
      baseZ = (dir.z || 0) / len;
    } else {
      const ang = Math.random() * Math.PI * 2;
      baseX = Math.cos(ang);
      baseZ = Math.sin(ang);
    }

    for (let i = 0; i < count; i++) {
      const hex = SWEAT_COLORS[i % SWEAT_COLORS.length];
      const mesh = this._acquireMesh('sweat', hex);
      mesh.position.copy(this._tmpPos);

      const spread = 0.65;
      const spd = 2.8 + Math.random() * 3.2;
      const vx = (baseX + (Math.random() - 0.5) * spread) * spd;
      const vy = 1.6 + Math.random() * 2.5;
      const vz = (baseZ + (Math.random() - 0.5) * spread) * spd;

      this._tmpLook.set(this._tmpPos.x + vx, this._tmpPos.y + vy, this._tmpPos.z + vz);
      mesh.lookAt(this._tmpLook);

      const maxLife = 0.28 + Math.random() * 0.2;
      this._pushParticle({
        type: 'sweat',
        mesh,
        vx,
        vy,
        vz,
        rx: 0,
        ry: 0,
        rz: 0,
        life: maxLife,
        maxLife,
        gravity: 13.5,
        drag: 1.2,
        bounce: 0,
        alignVel: true,
        baseScale: 0.85 + Math.random() * 0.45,
      });
    }
  }

  update(dt, camera) {
    // 1. Update active solid particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this._releaseParticle(i);
        continue;
      }

      const damp = Math.max(0, 1 - p.drag * dt);
      p.vx *= damp;
      p.vz *= damp;
      p.vy -= p.gravity * dt;

      const pos = p.mesh.position;
      pos.x += p.vx * dt;
      pos.y += p.vy * dt;
      pos.z += p.vz * dt;

      // Subtle floor bounce for splinters & beer foam droplets
      if (p.bounce > 0 && pos.y < 0.025) {
        pos.y = 0.025;
        p.vy = Math.abs(p.vy) * p.bounce;
        p.vx *= 0.68;
        p.vz *= 0.68;
        p.rx *= 0.5;
        p.ry *= 0.5;
        p.rz *= 0.5;
      }

      if (p.alignVel) {
        this._tmpLook.set(pos.x + p.vx, pos.y + p.vy, pos.z + p.vz);
        p.mesh.lookAt(this._tmpLook);
      } else if (p.rx !== 0 || p.ry !== 0 || p.rz !== 0) {
        p.mesh.rotation.x += p.rx * dt;
        p.mesh.rotation.y += p.ry * dt;
        p.mesh.rotation.z += p.rz * dt;
      }

      const frac = p.life / p.maxLife;
      const sc = Math.max(0.05, Math.min(1, frac * 1.45)) * p.baseScale;
      p.mesh.scale.setScalar(sc);
    }

    // 2. Update pooled impact lights
    for (let i = 0; i < this._lightPool.length; i++) {
      const slot = this._lightPool[i];
      if (slot.life <= 0) continue;
      slot.life -= dt;
      if (slot.life <= 0) {
        slot.life = 0;
        slot.light.intensity = 0;
      } else {
        const t = slot.life / slot.maxLife;
        slot.light.intensity = slot.peakIntensity * t * t;
      }
    }

    // 3. Update pooled shockwave rings
    for (let i = 0; i < this._ringPool.length; i++) {
      const r = this._ringPool[i];
      if (r.life <= 0) continue;
      if (r.delay > 0) {
        r.delay -= dt;
        if (r.delay <= 0) {
          r.mesh.visible = true;
          r.mat.opacity = r.startOpacity;
        }
        continue;
      }

      r.life -= dt;
      if (r.life <= 0) {
        r.life = 0;
        r.mesh.visible = false;
        r.mat.opacity = 0;
        continue;
      }

      const t = 1 - r.life / r.maxLife;
      const easeOut = 1 - (1 - t) * (1 - t);
      r.mesh.scale.setScalar(r.startScale + (r.endScale - r.startScale) * easeOut);
      r.mat.opacity = r.startOpacity * (1 - t);
      if (camera) r.mesh.lookAt(camera.position);
    }

    // 4. Update pooled dust puffs
    for (let i = 0; i < this._dustPool.length; i++) {
      const d = this._dustPool[i];
      if (d.life <= 0) continue;
      d.life -= dt;
      if (d.life <= 0) {
        d.life = 0;
        d.mesh.visible = false;
        d.mat.opacity = 0;
        continue;
      }

      const drag = Math.max(0, 1 - 3.2 * dt);
      d.vel.x *= drag;
      d.vel.z *= drag;
      d.vel.y = d.vel.y * Math.max(0, 1 - 2.0 * dt) + 0.25 * dt;

      d.mesh.position.addScaledVector(d.vel, dt);
      d.mesh.rotation.y += d.rotSpeed * dt;

      const t = 1 - d.life / d.maxLife;
      const easeOut = 1 - (1 - t) * (1 - t);
      d.mesh.scale.setScalar(d.startScale + (d.endScale - d.startScale) * easeOut);
      d.mat.opacity = d.startOpacity * (1 - t) * (1 - t);
    }
  }

  /** High-voltage cyan/white electrical spark burst + smoke for smashed jukebox! */
  spawnElectricSparks(pos, count = 18) {
    if (!pos) return;
    this._tmpPos.set(pos.x, pos.y, pos.z);
    this._spawnLight(this._tmpPos, 0x52e0ff, 9.5, 5.2, 0.24);
    this._spawnRing(this._tmpPos, 0x52e0ff, 0.24, 6.2, 0.7, 0.92, 0);

    const sparkPalette = [0x6ce5ff, 0xffffff, 0xffcf4d, 0x38b6ff];
    for (let i = 0; i < count; i++) {
      const mesh = this._acquireMesh('spark', sparkPalette[i % sparkPalette.length]);
      mesh.position.copy(this._tmpPos);
      this._tmpDir
        .set(Math.random() * 0.9 + 0.15, Math.random() * 0.95 + 0.1, (Math.random() - 0.5) * 1.4)
        .normalize();
      const mag = 3.2 + Math.random() * 5.4;
      const vx = this._tmpDir.x * mag;
      const vy = this._tmpDir.y * mag;
      const vz = this._tmpDir.z * mag;
      const maxLife = 0.26 + Math.random() * 0.28;
      this._pushParticle({
        type: 'spark',
        mesh,
        vx,
        vy,
        vz,
        rx: 0,
        ry: 0,
        rz: 0,
        life: maxLife,
        maxLife,
        gravity: 13.5,
        drag: 1.4,
        bounce: 0.45,
        alignVel: true,
        baseScale: 1.25,
      });
    }
    this.spawnDustPuff(this._tmpPos, Math.min(8, Math.ceil(count * 0.45)));
  }
}
