const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(type) {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  const t = audioCtx.currentTime;

  if (type === 'ak47') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(165, t);
    osc.frequency.exponentialRampToValueAtTime(35, t + 0.09);
    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.09);
    osc.start(t);
    osc.stop(t + 0.09);
  } else if (type === 'm4a1') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(210, t);
    osc.frequency.exponentialRampToValueAtTime(52, t + 0.08);
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.08);
    osc.start(t);
    osc.stop(t + 0.08);
  } else if (type === 'shotgun') {
    osc.type = 'square';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(24, t + 0.24);
    gain.gain.setValueAtTime(0.32, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.24);
    osc.start(t);
    osc.stop(t + 0.24);
  } else if (type === 'awp') {
    osc.type = 'square';
    osc.frequency.setValueAtTime(125, t);
    osc.frequency.exponentialRampToValueAtTime(20, t + 0.32);
    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.32);
    osc.start(t);
    osc.stop(t + 0.32);
  } else if (type === 'deagle') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.13);
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.13);
    osc.start(t);
    osc.stop(t + 0.13);
  } else if (type === 'step') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(95 + Math.random() * 20, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.055);
    gain.gain.setValueAtTime(0.06, t);
    gain.gain.exponentialRampToValueAtTime(0.005, t + 0.055);
    osc.start(t);
    osc.stop(t + 0.055);
  } else if (type === 'headshot') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(950, t);
    osc.frequency.exponentialRampToValueAtTime(1400, t + 0.12);
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);
    osc.start(t);
    osc.stop(t + 0.12);
  } else if (type === 'reload') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(480, t);
    osc.frequency.setValueAtTime(720, t + 0.1);
    gain.gain.setValueAtTime(0.12, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.22);
    osc.start(t);
    osc.stop(t + 0.22);
  } else if (type === 'explosion') {
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(110, t);
    osc.frequency.exponentialRampToValueAtTime(18, t + 0.65);
    gain.gain.setValueAtTime(0.45, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.65);
    osc.start(t);
    osc.stop(t + 0.65);
  } else if (type === 'planted') {
    osc.type = 'square';
    osc.frequency.setValueAtTime(660, t);
    osc.frequency.setValueAtTime(880, t + 0.12);
    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
    osc.start(t);
    osc.stop(t + 0.3);
  } else if (type === 'defused') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.setValueAtTime(780, t + 0.15);
    osc.frequency.setValueAtTime(1040, t + 0.3);
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.5);
    osc.start(t);
    osc.stop(t + 0.5);
  }
}

const DIFFICULTIES = {
  easy:   { label: "Oson",  speedMult: 0.78, shotCooldown: 2500, hitProbMult: 0.65, dmgMult: 0.75 },
  medium: { label: "O'rta", speedMult: 1.0,  shotCooldown: 1950, hitProbMult: 1.0,  dmgMult: 1.0 },
  hard:   { label: "Qiyin", speedMult: 1.25, shotCooldown: 1450, hitProbMult: 1.3,  dmgMult: 1.35 }
};

let currentMapKey = "dust2";
let currentDiffKey = "medium";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0xd8c39e, 18, 85);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 130);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.domElement.id = "gameCanvas";
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const hemiLight = new THREE.HemisphereLight(0xfff5e4, 0x5c4a32, 0.85);
scene.add(hemiLight);
const dirLight = new THREE.DirectionalLight(0xffeedd, 0.9);
dirLight.position.set(25, 45, 20);
dirLight.castShadow = true;
scene.add(dirLight);

function makeTexture(bg, line, pattern) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = bg;
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 800; i++) {
    g.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)";
    g.fillRect(Math.random() * 256, Math.random() * 256, 4, 4);
  }
  g.strokeStyle = line;
  g.lineWidth = 6;
  if (pattern === 'crate') {
    g.strokeRect(4, 4, 248, 248);
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(256, 256);
    g.moveTo(256, 0);
    g.lineTo(0, 256);
    g.stroke();
  } else if (pattern === 'brick') {
    g.lineWidth = 3;
    for (let y = 0; y < 256; y += 32) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(256, y);
      g.stroke();
      for (let x = (y % 64 === 0 ? 0 : 32); x < 256; x += 64) {
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x, y + 32);
        g.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

const sandTex = makeTexture("#c9ad7f", "#b59665", "sand");
sandTex.repeat.set(20, 20);
const yardFloorTex = makeTexture("#586358", "#3f473f", "sand");
yardFloorTex.repeat.set(20, 20);
const wallTex = makeTexture("#bfa074", "#8c7049", "brick");
const yardWallTex = makeTexture("#7d878f", "#4f565c", "brick");
const crateTex = makeTexture("#8b5a2b", "#4a2e12", "crate");

const floorMat = new THREE.MeshStandardMaterial({ map: sandTex });
const wallMat = new THREE.MeshStandardMaterial({ map: wallTex });
const crateMat = new THREE.MeshStandardMaterial({ map: crateTex });

const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), floorMat);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const mapGroup = new THREE.Group();
scene.add(mapGroup);

const colliders = [];
const surfaceMeshes = [floor];

function addBox(x, y, z, w, h, d, isCrate = false) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), isCrate ? crateMat : wallMat);
  mesh.position.set(x, y + h / 2, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mapGroup.add(mesh);
  surfaceMeshes.push(mesh);
  colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, topY: y + h });
}

function buildMap(mapKey) {
  currentMapKey = mapKey;
  while (mapGroup.children.length > 0) {
    mapGroup.remove(mapGroup.children[0]);
  }
  colliders.length = 0;
  surfaceMeshes.length = 0;
  surfaceMeshes.push(floor);

  if (mapKey === "yard") {
    scene.background = new THREE.Color(0x6c879c);
    scene.fog = new THREE.Fog(0x7c8f9e, 20, 88);
    floorMat.map = yardFloorTex;
    wallMat.map = yardWallTex;
    document.getElementById("mapLabel").innerText = "TACTICAL YARD";
    document.getElementById("radarLabel").innerText = "YARD RADAR";

    addBox(0, 0, -35, 72, 6, 2);
    addBox(0, 0, 35, 72, 6, 2);
    addBox(-35, 0, 0, 2, 6, 72);
    addBox(35, 0, 0, 2, 6, 72);

    // Qo'rg'on / Bunker devorlari va to'siqlari
    addBox(-10, 0, -10, 12, 5, 3);
    addBox(10, 0, -10, 12, 5, 3);
    addBox(-10, 0, 10, 12, 5, 3);
    addBox(10, 0, 10, 12, 5, 3);
    addBox(0, 0, -20, 8, 4.5, 4);
    addBox(0, 0, 0, 5, 4, 5, true);

    addBox(-5, 0, -2, 2.2, 1.3, 2.2, true);
    addBox(5, 0, -2, 2.2, 1.3, 2.2, true);
    addBox(-16, 0, -22, 2.4, 1.4, 2.4, true);
    addBox(16, 0, -22, 2.4, 1.4, 2.4, true);
  } else {
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.Fog(0xd8c39e, 18, 85);
    floorMat.map = sandTex;
    wallMat.map = wallTex;
    document.getElementById("mapLabel").innerText = "DUST2";
    document.getElementById("radarLabel").innerText = "DUST2 RADAR";

    addBox(0, 0, -35, 72, 6, 2);
    addBox(0, 0, 35, 72, 6, 2);
    addBox(-35, 0, 0, 2, 6, 72);
    addBox(35, 0, 0, 2, 6, 72);

    addBox(-12, 0, -14, 10, 5, 4);
    addBox(12, 0, -14, 10, 5, 4);
    addBox(0, 0, -6, 6, 4.5, 6);
    addBox(-14, 0, 8, 8, 5, 4);
    addBox(14, 0, 8, 8, 5, 4);

    addBox(-4, 0, 4, 2.2, 1.3, 2.2, true);
    addBox(-4, 1.3, 4, 1.8, 1.3, 1.8, true);
    addBox(6, 0, -14, 2.2, 1.4, 2.2, true);
    addBox(-7, 0, -18, 2.4, 1.5, 2.4, true);
    addBox(10, 0, 16, 2.2, 1.4, 2.2, true);
  }
  floorMat.needsUpdate = true;
  wallMat.needsUpdate = true;
}

function selectMap(mapKey, btnEl) {
  document.querySelectorAll('[data-map]').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  buildMap(mapKey);
}

function selectDifficulty(diffKey, btnEl) {
  currentDiffKey = diffKey;
  document.querySelectorAll('[data-diff]').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
}

const BOMB_SITES = {
  A: new THREE.Vector3(-22, 0.05, -23),
  B: new THREE.Vector3(22, 0.05, -23)
};

function createSiteRing(pos, color) {
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(2.1, 2.45, 32),
    new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.copy(pos);
  scene.add(ring);
  return ring;
}
createSiteRing(BOMB_SITES.A, 0xe74c3c);
createSiteRing(BOMB_SITES.B, 0xf39c12);

const c4Group = new THREE.Group();
const c4Pack = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.32), new THREE.MeshStandardMaterial({ color: 0x3b4d3b }));
const c4Led = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff0000 }));
c4Led.position.set(0, 0.11, 0);
const c4Beacon = new THREE.Mesh(
  new THREE.CylinderGeometry(0.04, 0.04, 7, 8),
  new THREE.MeshBasicMaterial({ color: 0xff2222, transparent: true, opacity: 0.35 })
);
c4Beacon.position.y = 3.5;
c4Group.add(c4Pack, c4Led, c4Beacon);
c4Group.visible = false;
scene.add(c4Group);

const MAX_ENEMIES_PER_GAME = 15;
let totalSpawnedInGame = 0;

const bombState = {
  site: "A",
  pos: BOMB_SITES.A.clone(),
  timeLeft: 45.0,
  defuseProgress: 0,
  defuseRequired: 3.0,
  planted: false,
  plantedOnceInGame: false,
  exploded: false
};

function setBannerNeutral() {
  const banner = document.getElementById("bombBanner");
  banner.classList.remove("planted");
  banner.innerText = bombState.plantedOnceInGame
    ? "BOMBA QO'YILGAN (1 MARTALIK LIMIT BAJARILGAN) — DUSHMANLARNI YO'Q QILING"
    : "BOMBA 1 MARTA QO'YILADI — TERRORISTLAR NUQTAGA BORMOQDA";
}

function resetBombForRound(roundNum) {
  bombState.planted = false;
  bombState.exploded = false;
  bombState.timeLeft = 45.0;
  bombState.defuseProgress = 0;
  c4Group.visible = false;
  setBannerNeutral();
  document.getElementById("defuseBox").style.display = "none";
}

function plantBombByTerrorist(siteKey, pos) {
  if (bombState.planted || bombState.plantedOnceInGame) return;
  bombState.plantedOnceInGame = true;
  bombState.site = siteKey;
  bombState.pos.set(pos.x, 0.08, pos.z);
  bombState.timeLeft = 45.0;
  bombState.defuseProgress = 0;
  bombState.planted = true;
  c4Group.visible = true;
  c4Group.position.copy(bombState.pos);
  playSound('planted');
  addKillFeed(`<b style="color:#ff4d4d;">[DIQQAT!]</b> Terroristlar <b>[${siteKey}]</b> nuqtaga C4 bomba o'rnatdi (1 martalik)!`);
  const banner = document.getElementById("bombBanner");
  banner.classList.add("planted");
  banner.innerHTML = `C4 BOMBA [${siteKey}] NUQTADA O'RNATILDI! VAQT: <span id="bombTimer">45.0</span>s`;
}

const tracers = [];
const bulletHoles = [];
const sparks = [];
const grenades = [];
const explosions = [];

const holeGeo = new THREE.CircleGeometry(0.065, 12);
const holeMat = new THREE.MeshBasicMaterial({ color: 0x161412, side: THREE.DoubleSide });
const sparkGeo = new THREE.BoxGeometry(0.04, 0.04, 0.04);
const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffb703 });

function spawnBulletTracer(startPos, endPos) {
  const dist = startPos.distanceTo(endPos);
  if (dist < 0.2) return;
  const geo = new THREE.CylinderGeometry(0.012, 0.012, dist, 6);
  geo.rotateX(Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.9 });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(startPos).lerp(endPos, 0.5);
  mesh.lookAt(endPos);
  scene.add(mesh);
  tracers.push({ mesh, mat, life: 1.0 });
}

function spawnBulletHole(hitPoint, hitNormal) {
  const hole = new THREE.Mesh(holeGeo, holeMat);
  hole.position.copy(hitPoint).addScaledVector(hitNormal, 0.012);
  hole.lookAt(hole.position.clone().add(hitNormal));
  scene.add(hole);
  bulletHoles.push(hole);
  if (bulletHoles.length > 80) scene.remove(bulletHoles.shift());

  for (let i = 0; i < 4; i++) {
    const sp = new THREE.Mesh(sparkGeo, sparkMat);
    sp.position.copy(hitPoint).addScaledVector(hitNormal, 0.02);
    const vel = hitNormal.clone().multiplyScalar(3.2 + Math.random() * 3.5);
    vel.x += (Math.random() - 0.5) * 4.5;
    vel.y += Math.random() * 4.0;
    vel.z += (Math.random() - 0.5) * 4.5;
    scene.add(sp);
    sparks.push({ mesh: sp, vel, life: 1.0 });
  }
}

function throwGrenade() {
  if (!isPlaying || buyOpen || player.grenades <= 0) return;
  player.grenades--;
  updateHUD();

  const grenMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0x2d4c2b, metalness: 0.5, roughness: 0.4 })
  );
  const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
  grenMesh.position.copy(camera.position).addScaledVector(dir, 0.7);
  scene.add(grenMesh);

  const vel = dir.multiplyScalar(22);
  vel.y += 6.5;
  grenades.push({ mesh: grenMesh, vel, fuse: 2.2 });
}

function triggerExplosion(pos) {
  playSound('explosion');

  const sphereGeo = new THREE.SphereGeometry(0.6, 16, 16);
  const sphereMat = new THREE.MeshBasicMaterial({ color: 0xff6b00, transparent: true, opacity: 0.9 });
  const sphere = new THREE.Mesh(sphereGeo, sphereMat);
  sphere.position.copy(pos);
  scene.add(sphere);
  explosions.push({ mesh: sphere, mat: sphereMat, life: 1.0 });

  for (let i = 0; i < 24; i++) {
    const p = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.14, 0.14),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xff9f1c : 0x333333 })
    );
    p.position.copy(pos);
    const vel = new THREE.Vector3(
      (Math.random() - 0.5) * 18,
      4 + Math.random() * 14,
      (Math.random() - 0.5) * 18
    );
    scene.add(p);
    sparks.push({ mesh: p, vel, life: 1.3 });
  }

  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    const dist = e.mesh.position.distanceTo(pos);
    if (dist < 9.5) {
      const dmg = Math.round((1 - dist / 9.5) * 180);
      e.hp -= dmg;
      if (e.hp <= 0) {
        scene.remove(e.mesh);
        enemies.splice(i, 1);
        player.kills++;
        player.money += 350;
        addKillFeed(`Siz <b style="color:#ff9f1c;">[HE GRANATA]</b> Terrorist (+$350)`);
      }
    }
  }
  updateHUD();
}

const weaponHolder = new THREE.Group();
camera.add(weaponHolder);
scene.add(camera);

function createAK47() {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0x1e1e22, metalness: 0.7, roughness: 0.3 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.6 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.2 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.09, 0.55), metal);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.35), metal);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.02, -0.42);
  const handguard = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.22), wood);
  handguard.position.set(0, 0.0, -0.25);
  const mag = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.09), metal);
  mag.position.set(0, -0.12, -0.05);
  mag.rotation.x = 0.25;
  const trim = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.015, 0.3), gold);
  trim.position.set(0, 0.048, -0.05);

  g.add(body, barrel, handguard, mag, trim);
  g.position.set(0.28, -0.26, -0.55);
  return g;
}

function createAWP() {
  const g = new THREE.Group();
  const green = new THREE.MeshStandardMaterial({ color: 0x1e4d2b, roughness: 0.5 });
  const black = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.2 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.1, 0.65), green);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.55), black);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.02, -0.55);
  const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.025, 0.32), black);
  scope.rotation.x = Math.PI / 2;
  scope.position.set(0, 0.085, -0.08);

  g.add(body, barrel, scope);
  g.position.set(0.28, -0.26, -0.6);
  return g;
}

function createDeagle() {
  const g = new THREE.Group();
  const chrome = new THREE.MeshStandardMaterial({ color: 0xd0d7de, metalness: 0.9, roughness: 0.15 });
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a });

  const slide = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.07, 0.28), chrome);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.07), gripMat);
  grip.position.set(0, -0.08, 0.08);
  grip.rotation.x = -0.2;

  g.add(slide, grip);
  g.position.set(0.26, -0.25, -0.48);
  return g;
}

function createM4A1() {
  const g = new THREE.Group();
  const tactical = new THREE.MeshStandardMaterial({ color: 0x2c353d, metalness: 0.75, roughness: 0.25 });
  const accent = new THREE.MeshStandardMaterial({ color: 0x95a5a6, metalness: 0.6, roughness: 0.3 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.085, 0.54), tactical);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.36), tactical);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.02, -0.42);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.02, 0.26), accent);
  rail.position.set(0, 0.05, -0.08);

  g.add(body, barrel, rail);
  g.position.set(0.28, -0.26, -0.55);
  return g;
}

function createShotgun() {
  const g = new THREE.Group();
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x18191c, metalness: 0.8, roughness: 0.3 });
  const walnut = new THREE.MeshStandardMaterial({ color: 0x5c3317, roughness: 0.65 });

  const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.45), darkMetal);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.48), darkMetal);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.025, -0.44);
  const pump = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.075, 0.22), walnut);
  pump.position.set(0, -0.02, -0.32);

  g.add(receiver, barrel, pump);
  g.position.set(0.28, -0.26, -0.54);
  return g;
}

const weaponModels = {
  1: createAK47(),
  2: createAWP(),
  3: createDeagle(),
  4: createM4A1(),
  5: createShotgun()
};
Object.values(weaponModels).forEach(m => weaponHolder.add(m));

const flashMesh = new THREE.Mesh(
  new THREE.SphereGeometry(0.08, 8, 8),
  new THREE.MeshBasicMaterial({ color: 0xffdd44 })
);
flashMesh.position.set(0.28, -0.23, -1.15);
flashMesh.visible = false;
weaponHolder.add(flashMesh);

const WEAPONS = {
  1: { name: "AK-47",        ammo: 30, maxAmmo: 30, reserve: 90,  bodyDamage: 25, headDamage: 50,  rate: 110, auto: true,  sound: "ak47" },
  2: { name: "AWP",          ammo: 5,  maxAmmo: 5,  reserve: 20,  bodyDamage: 50, headDamage: 100, rate: 900, auto: false, sound: "awp" },
  3: { name: "DESERT EAGLE", ammo: 7,  maxAmmo: 7,  reserve: 35,  bodyDamage: 25, headDamage: 50,  rate: 250, auto: false, sound: "deagle" },
  4: { name: "M4A1",         ammo: 30, maxAmmo: 30, reserve: 120, bodyDamage: 28, headDamage: 55,  rate: 95,  auto: true,  sound: "m4a1" },
  5: { name: "SHOTGUN",      ammo: 8,  maxAmmo: 8,  reserve: 32,  bodyDamage: 48, headDamage: 95,  rate: 620, auto: false, sound: "shotgun" }
};

const MAX_HP = 250;
const JUMP_SPEED = 6.8;
const GRAVITY_UP = 18.0;
const GRAVITY_DOWN = 13.5;

const player = {
  pos: new THREE.Vector3(0, 1.7, 26),
  vel: new THREE.Vector3(),
  yaw: 0,
  pitch: 0,
  hp: MAX_HP,
  maxHp: MAX_HP,
  armor: 100,
  grenades: 4,
  money: 1000,
  kills: 0,
  round: 1,
  weapon: 1,
  reloading: false,
  grounded: true,
  jumpLock: false,
  crouching: false,
  peeking: false,
  thirdPerson: false
};

const playerModel = new THREE.Group();
const ctBody = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.1, 0.45), new THREE.MeshStandardMaterial({ color: 0x1f4e78 }));
ctBody.position.y = 0.85;
const ctHead = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), new THREE.MeshStandardMaterial({ color: 0x2c3e50 }));
ctHead.position.y = 1.62;
playerModel.add(ctBody, ctHead);
playerModel.visible = false;
scene.add(playerModel);

const enemies = [];
function updateSpawnCounterHUD() {
  document.getElementById("spawnCount").innerText = `${totalSpawnedInGame}/${MAX_ENEMIES_PER_GAME}`;
}

function spawnEnemy() {
  if (totalSpawnedInGame >= MAX_ENEMIES_PER_GAME || enemies.length >= 6 || !isPlaying) return;
  const diff = DIFFICULTIES[currentDiffKey];
  const spawns = [
    new THREE.Vector3(-24, 0, -25), new THREE.Vector3(24, 0, -25),
    new THREE.Vector3(0, 0, -29), new THREE.Vector3(-27, 0, -4),
    new THREE.Vector3(27, 0, -4), new THREE.Vector3(-18, 0, -20),
    new THREE.Vector3(18, 0, -20)
  ];
  const validSpawns = spawns.filter(sp =>
    sp.distanceTo(player.pos) > 15 &&
    enemies.every(e => e.mesh.position.distanceTo(sp) > 5)
  );
  if (validSpawns.length === 0) return;
  const sp = validSpawns[Math.floor(Math.random() * validSpawns.length)].clone();

  totalSpawnedInGame++;
  updateSpawnCounterHUD();

  const hasCarrier = enemies.some(e => e.isBomber);
  const isBomber = !bombState.planted && !bombState.plantedOnceInGame && !hasCarrier;
  const targetSite = Math.random() < 0.5 ? "A" : "B";

  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: isBomber ? 0xb03a2e : 0x8b261d });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xd2b48c });
  const maskMat = new THREE.MeshStandardMaterial({ color: 0x111111 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.15, 0.45), bodyMat);
  body.position.y = 0.85;
  body.userData = { isHead: false };

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), headMat);
  head.position.y = 1.65;
  head.userData = { isHead: true };

  const glasses = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.12, 0.44), maskMat);
  glasses.position.y = 1.68;

  const gun = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.6), maskMat);
  gun.position.set(0.3, 1.1, 0.3);

  group.add(body, head, glasses, gun);

  if (isBomber) {
    const backpack = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.5, 0.24),
      new THREE.MeshStandardMaterial({ color: 0xe74c3c })
    );
    backpack.position.set(0, 1.0, -0.32);
    group.add(backpack);
  }

  group.position.copy(sp);
  scene.add(group);

  enemies.push({
    mesh: group,
    body,
    head,
    hp: 100,
    isBomber,
    targetSite,
    plantTimer: 0,
    speed: (2.8 + Math.min(player.kills * 0.08, 1.2)) * diff.speedMult,
    preferredRange: 14 + Math.random() * 9,
    strafeDir: Math.random() < 0.5 ? 1 : -1,
    nextStrafeChange: Date.now() + 1500 + Math.random() * 2000,
    lastShot: Date.now() + 1400
  });
}

let keys = {};
let isPlaying = false;
let isMouseDown = false;
let isRightMouseDown = false;
let lastShot = 0;
let recoil = 0;
let peekAmount = 0;
let currentFov = 75;
let buyOpen = false;
let stepAccumulator = 0;

function syncAimMode() {
  const activePeek = isRightMouseDown && !player.reloading && !player.thirdPerson && isPlaying && !buyOpen;
  player.peeking = activePeek;
  const isAwpPeek = activePeek && player.weapon === 2;

  document.getElementById("peekIndicator").style.display = activePeek ? "block" : "none";
  document.getElementById("scopeOverlay").style.display = isAwpPeek ? "block" : "none";
  document.getElementById("crosshair").style.display = isAwpPeek ? "none" : "block";
  weaponHolder.visible = !player.thirdPerson && !isAwpPeek;
}

function switchWeapon(num) {
  if (player.reloading || !WEAPONS[num]) return;
  player.weapon = num;
  Object.keys(weaponModels).forEach(k => weaponModels[k].visible = (Number(k) === num));
  syncAimMode();
  updateHUD();
}

function updateHUD() {
  const w = WEAPONS[player.weapon];
  document.getElementById("hp").innerText = Math.max(0, Math.ceil(player.hp));
  document.getElementById("armor").innerText = Math.max(0, Math.ceil(player.armor));
  document.getElementById("grenades").innerText = player.grenades;
  document.getElementById("money").innerText = "$" + player.money;
  document.getElementById("kills").innerText = player.kills;
  document.getElementById("wName").innerText = w.name;
  document.getElementById("ammo").innerText = player.reloading ? "RELOAD..." : `${w.ammo} / ${w.reserve}`;
  updateSpawnCounterHUD();
}

function addKillFeed(text) {
  const div = document.createElement("div");
  div.className = "kill-msg";
  div.innerHTML = text;
  document.getElementById("killFeed").appendChild(div);
  setTimeout(() => div.remove(), 3200);
}

function buyItem(type) {
  if (type === 'armor' && player.money >= 650) { player.money -= 650; player.armor += 150; }
  else if (type === 'medkit' && player.money >= 400) { player.money -= 400; player.hp = Math.min(player.maxHp, player.hp + 100); }
  else if (type === 'awp' && player.money >= 1500) { player.money -= 1500; WEAPONS[2].ammo = 5; WEAPONS[2].reserve = 25; switchWeapon(2); }
  else if (type === 'ammo' && player.money >= 300) {
    player.money -= 300;
    WEAPONS[1].reserve = 90;
    WEAPONS[2].reserve = 25;
    WEAPONS[3].reserve = 35;
    WEAPONS[4].reserve = 120;
    WEAPONS[5].reserve = 32;
  } else if (type === 'grenade' && player.money >= 300) {
    player.money -= 300;
    player.grenades++;
  }
  updateHUD();
}

function openBuyMenu() {
  if (!isPlaying || buyOpen) return;
  buyOpen = true;
  isMouseDown = false;
  isRightMouseDown = false;
  syncAimMode();
  document.getElementById("buyBackdrop").style.display = "flex";
  if (document.pointerLockElement === renderer.domElement) document.exitPointerLock();
}

function closeBuyMenu() {
  if (!buyOpen) return;
  buyOpen = false;
  isMouseDown = false;
  isRightMouseDown = false;
  syncAimMode();
  document.getElementById("buyBackdrop").style.display = "none";
  if (isPlaying) renderer.domElement.requestPointerLock();
}

function handleBackdropClick(event) {
  if (event.target.id === "buyBackdrop") closeBuyMenu();
}

function toggleBuyMenu() {
  if (!isPlaying) return;
  if (buyOpen) closeBuyMenu();
  else openBuyMenu();
}

function reload() {
  const w = WEAPONS[player.weapon];
  if (player.reloading || w.ammo === w.maxAmmo || w.reserve <= 0) return;
  player.reloading = true;
  syncAimMode();
  playSound('reload');
  updateHUD();

  setTimeout(() => {
    const need = w.maxAmmo - w.ammo;
    const take = Math.min(need, w.reserve);
    w.ammo += take;
    w.reserve -= take;
    player.reloading = false;
    syncAimMode();
    updateHUD();
  }, 1100);
}

const raycaster = new THREE.Raycaster();
function shoot() {
  if (!isPlaying || buyOpen || player.reloading) return;
  const w = WEAPONS[player.weapon];
  const now = Date.now();
  if (now - lastShot < w.rate) return;

  if (w.ammo <= 0) { reload(); return; }

  lastShot = now;
  w.ammo--;
  recoil = player.weapon === 2 ? 0.14 : (player.peeking ? 0.03 : 0.06);
  flashMesh.visible = true;
  setTimeout(() => flashMesh.visible = false, 45);
  playSound(w.sound);
  updateHUD();

  const muzzleWorld = new THREE.Vector3();
  flashMesh.getWorldPosition(muzzleWorld);
  if (player.thirdPerson || !weaponHolder.visible) {
    muzzleWorld.copy(camera.position).add(new THREE.Vector3(0, -0.15, -0.5).applyQuaternion(camera.quaternion));
  }

  raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
  const enemyParts = [];
  enemies.forEach(e => enemyParts.push(e.body, e.head));
  const allTargets = [...enemyParts, ...surfaceMeshes];

  const hits = raycaster.intersectObjects(allTargets, false);
  let tracerEnd = raycaster.ray.origin.clone().addScaledVector(raycaster.ray.direction, 65);

  if (hits.length > 0) {
    const firstHit = hits[0];
    tracerEnd = firstHit.point.clone();

    const enemy = enemies.find(e => e.body === firstHit.object || e.head === firstHit.object);
    if (enemy) {
      const isHeadshot = firstHit.object.userData.isHead;
      const distFactor = player.weapon === 5 ? Math.max(0.35, 1 - firstHit.distance / 28) : 1;
      const dmg = Math.round((isHeadshot ? w.headDamage : w.bodyDamage) * distFactor);
      enemy.hp -= dmg;

      if (isHeadshot) {
        playSound('headshot');
        enemy.head.material.emissive.setHex(0x881100);
        setTimeout(() => { if (enemy.head) enemy.head.material.emissive.setHex(0x000000); }, 120);
      } else {
        enemy.body.material.emissive.setHex(0x550000);
        setTimeout(() => { if (enemy.body) enemy.body.material.emissive.setHex(0x000000); }, 100);
      }

      if (enemy.hp <= 0) {
        const wasBomber = enemy.isBomber;
        scene.remove(enemy.mesh);
        enemies.splice(enemies.indexOf(enemy), 1);
        player.kills++;
        player.money += isHeadshot ? 450 : 300;
        if (wasBomber) {
          addKillFeed(`Siz <b style="color:#f1c40f;">[C4 TASHUVCHINI]</b> yo'q qildingiz! (+$450)`);
        } else if (isHeadshot) {
          addKillFeed(`Siz <b style="color:#e74c3c;">[HEADSHOT]</b> Terrorist (+$450)`);
        } else {
          addKillFeed(`Siz [${w.name}] Terrorist (+$300)`);
        }
        updateHUD();
      }
    } else if (firstHit.face) {
      const worldNormal = firstHit.face.normal.clone().transformDirection(firstHit.object.matrixWorld).normalize();
      spawnBulletHole(firstHit.point, worldNormal);
    }
  }

  spawnBulletTracer(muzzleWorld, tracerEnd);
}

function endGame(title, desc) {
  isPlaying = false;
  isRightMouseDown = false;
  syncAimMode();
  document.getElementById("defuseBox").style.display = "none";
  document.exitPointerLock();
  document.getElementById("screenTitle").innerText = title;
  document.getElementById("screenDesc").innerHTML = desc;
  document.getElementById("startBtn").innerText = "QAYTA O'YNASH";
  document.getElementById("startScreen").style.display = "flex";
}

document.getElementById("startBtn").addEventListener("click", () => {
  document.getElementById("startScreen").style.display = "none";
  const allCleared = totalSpawnedInGame >= MAX_ENEMIES_PER_GAME && enemies.length === 0;
  if (player.hp <= 0 || bombState.exploded || allCleared) resetGame();
  lastFrameTime = performance.now();
  isPlaying = true;
  renderer.domElement.requestPointerLock();
});

window.addEventListener("keydown", e => {
  const wasDown = Boolean(keys[e.code]);
  keys[e.code] = true;
  if (buyOpen) {
    if (e.code === "KeyB") closeBuyMenu();
    return;
  }
  if (e.code === "Digit1") switchWeapon(1);
  if (e.code === "Digit2") switchWeapon(2);
  if (e.code === "Digit3") switchWeapon(3);
  if (e.code === "Digit4") switchWeapon(4);
  if (e.code === "Digit5") switchWeapon(5);
  if (e.code === "KeyR") reload();
  if (e.code === "KeyG" && !wasDown) throwGrenade();
  if (e.code === "KeyB" && !wasDown) toggleBuyMenu();
  if (e.code === "KeyV" && !wasDown) {
    player.thirdPerson = !player.thirdPerson;
    playerModel.visible = player.thirdPerson;
    syncAimMode();
  }
  if (e.code === "Space" && !wasDown && player.grounded && !player.jumpLock && isPlaying) {
    player.vel.y = JUMP_SPEED;
    player.grounded = false;
    player.jumpLock = true;
  }
});

window.addEventListener("keyup", e => {
  keys[e.code] = false;
  if (e.code === "Space") player.jumpLock = false;
});

window.addEventListener("mousedown", e => {
  if (!isPlaying || buyOpen) return;
  if (document.pointerLockElement !== renderer.domElement) {
    renderer.domElement.requestPointerLock();
    return;
  }
  if (e.button === 0) { isMouseDown = true; shoot(); }
  if (e.button === 2) {
    isRightMouseDown = true;
    syncAimMode();
  }
});

window.addEventListener("mouseup", e => {
  if (e.button === 0) isMouseDown = false;
  if (e.button === 2) {
    isRightMouseDown = false;
    syncAimMode();
  }
});

window.addEventListener("contextmenu", e => e.preventDefault());

window.addEventListener("mousemove", e => {
  if (!isPlaying || buyOpen || document.pointerLockElement !== renderer.domElement) return;
  const sens = player.peeking ? (player.weapon === 2 ? 0.00055 : 0.00085) : 0.0018;
  player.yaw -= e.movementX * sens;
  player.pitch -= e.movementY * sens;
  player.pitch = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, player.pitch));
});

function checkCollision(nx, nz, y) {
  const r = 0.55;
  for (let c of colliders) {
    if (nx + r > c.minX && nx - r < c.maxX && nz + r > c.minZ && nz - r < c.maxZ) {
      if (y - 1.5 < c.topY) return true;
    }
  }
  return false;
}

function resetGame() {
  buyOpen = false;
  isRightMouseDown = false;
  document.getElementById("buyBackdrop").style.display = "none";
  player.pos.set(0, 1.7, 26);
  player.vel.set(0, 0, 0);
  player.grounded = true;
  player.jumpLock = false;
  player.hp = player.maxHp;
  player.armor = 100;
  player.grenades = 4;
  player.money = 1000;
  player.kills = 0;
  player.round = 1;
  totalSpawnedInGame = 0;
  bombState.plantedOnceInGame = false;
  enemies.forEach(e => scene.remove(e.mesh));
  enemies.length = 0;
  bulletHoles.forEach(h => scene.remove(h));
  bulletHoles.length = 0;
  WEAPONS[1].ammo = 30; WEAPONS[1].reserve = 90;
  WEAPONS[2].ammo = 5;  WEAPONS[2].reserve = 20;
  WEAPONS[3].ammo = 7;  WEAPONS[3].reserve = 35;
  WEAPONS[4].ammo = 30; WEAPONS[4].reserve = 120;
  WEAPONS[5].ammo = 8;  WEAPONS[5].reserve = 32;
  resetBombForRound(1);
  switchWeapon(1);
  updateHUD();
}

const radarCtx = document.getElementById("radarCanvas").getContext("2d");
function drawRadar() {
  const w = 156, h = 156, cx = w / 2, cy = h / 2;
  const scale = 2.1;
  radarCtx.clearRect(0, 0, w, h);

  radarCtx.strokeStyle = "rgba(212, 175, 55, 0.25)";
  radarCtx.lineWidth = 1;
  [25, 50, 74].forEach(r => {
    radarCtx.beginPath();
    radarCtx.arc(cx, cy, r, 0, Math.PI * 2);
    radarCtx.stroke();
  });

  radarCtx.save();
  radarCtx.translate(cx, cy);
  radarCtx.rotate(player.yaw);

  radarCtx.fillStyle = "rgba(180, 160, 130, 0.35)";
  for (let c of colliders) {
    const rx = (c.minX - player.pos.x) * scale;
    const rz = (c.minZ - player.pos.z) * scale;
    const rw = (c.maxX - c.minX) * scale;
    const rd = (c.maxZ - c.minZ) * scale;
    radarCtx.fillRect(rx, rz, rw, rd);
  }

  if (!bombState.plantedOnceInGame) {
    ["A", "B"].forEach(siteKey => {
      const sPos = BOMB_SITES[siteKey];
      const sx = (sPos.x - player.pos.x) * scale;
      const sz = (sPos.z - player.pos.z) * scale;
      radarCtx.strokeStyle = "rgba(241, 196, 15, 0.5)";
      radarCtx.beginPath();
      radarCtx.arc(sx, sz, 5, 0, Math.PI * 2);
      radarCtx.stroke();
      radarCtx.fillStyle = "rgba(241, 196, 15, 0.85)";
      radarCtx.font = "bold 9px sans-serif";
      radarCtx.fillText(siteKey, sx + 6, sz + 3);
    });
  }

  if (bombState.planted) {
    const bx = (bombState.pos.x - player.pos.x) * scale;
    const bz = (bombState.pos.z - player.pos.z) * scale;
    radarCtx.fillStyle = Math.floor(Date.now() / 220) % 2 === 0 ? "#ff3b30" : "#ffffff";
    radarCtx.beginPath();
    radarCtx.arc(bx, bz, 5.5, 0, Math.PI * 2);
    radarCtx.fill();
  }

  for (let e of enemies) {
    const ex = (e.mesh.position.x - player.pos.x) * scale;
    const ez = (e.mesh.position.z - player.pos.z) * scale;
    radarCtx.fillStyle = e.isBomber ? "#f1c40f" : "#ff4d4d";
    radarCtx.beginPath();
    radarCtx.arc(ex, ez, e.isBomber ? 4.8 : 4, 0, Math.PI * 2);
    radarCtx.fill();
  }

  radarCtx.restore();

  radarCtx.fillStyle = "#3498db";
  radarCtx.beginPath();
  radarCtx.moveTo(cx, cy - 7);
  radarCtx.lineTo(cx - 5, cy + 5);
  radarCtx.lineTo(cx + 5, cy + 5);
  radarCtx.closePath();
  radarCtx.fill();
}

let walkTime = 0;
let lastFrameTime = performance.now();
setInterval(spawnEnemy, 2600);

function animate() {
  requestAnimationFrame(animate);
  const nowPerf = performance.now();
  const dt = Math.min((nowPerf - lastFrameTime) / 1000, 0.05);
  lastFrameTime = nowPerf;
  const diff = DIFFICULTIES[currentDiffKey];

  for (let i = tracers.length - 1; i >= 0; i--) {
    tracers[i].life -= dt * 4.8;
    tracers[i].mat.opacity = Math.max(0, tracers[i].life * 0.9);
    if (tracers[i].life <= 0) {
      scene.remove(tracers[i].mesh);
      tracers[i].mesh.geometry.dispose();
      tracers[i].mat.dispose();
      tracers.splice(i, 1);
    }
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.vel.y -= 14 * dt;
    s.mesh.position.addScaledVector(s.vel, dt);
    s.life -= dt * 2.8;
    s.mesh.scale.setScalar(Math.max(0.01, s.life));
    if (s.life <= 0) {
      scene.remove(s.mesh);
      sparks.splice(i, 1);
    }
  }

  for (let i = explosions.length - 1; i >= 0; i--) {
    const ex = explosions[i];
    ex.life -= dt * 3.0;
    ex.mesh.scale.addScalar(32 * dt);
    ex.mat.opacity = Math.max(0, ex.life * 0.85);
    if (ex.life <= 0) {
      scene.remove(ex.mesh);
      ex.mesh.geometry.dispose();
      ex.mat.dispose();
      explosions.splice(i, 1);
    }
  }

  if (!isPlaying || buyOpen) {
    drawRadar();
    renderer.render(scene, camera);
    return;
  }

  for (let i = grenades.length - 1; i >= 0; i--) {
    const g = grenades[i];
    g.vel.y -= 28 * dt;
    const stepX = g.vel.x * dt;
    const stepZ = g.vel.z * dt;
    if (checkCollision(g.mesh.position.x + stepX, g.mesh.position.z, g.mesh.position.y)) g.vel.x *= -0.5;
    else g.mesh.position.x += stepX;
    if (checkCollision(g.mesh.position.x, g.mesh.position.z + stepZ, g.mesh.position.y)) g.vel.z *= -0.5;
    else g.mesh.position.z += stepZ;

    g.mesh.position.y += g.vel.y * dt;
    if (g.mesh.position.y <= 0.14) {
      g.mesh.position.y = 0.14;
      g.vel.y = Math.abs(g.vel.y) * 0.4;
      g.vel.x *= 0.72;
      g.vel.z *= 0.72;
    }
    g.mesh.rotation.x += 9 * dt;
    g.mesh.rotation.z += 7 * dt;
    g.fuse -= dt;
    if (g.fuse <= 0) {
      const boomPos = g.mesh.position.clone();
      scene.remove(g.mesh);
      grenades.splice(i, 1);
      triggerExplosion(boomPos);
    }
  }

  if (bombState.planted) {
    bombState.timeLeft -= dt;
    c4Led.visible = Math.floor(bombState.timeLeft * 4) % 2 === 0;
    const timerEl = document.getElementById("bombTimer");
    if (timerEl) timerEl.innerText = Math.max(0, bombState.timeLeft).toFixed(1);

    const distToBomb = Math.hypot(player.pos.x - bombState.pos.x, player.pos.z - bombState.pos.z);
    const defuseBox = document.getElementById("defuseBox");
    if (distToBomb < 3.0) {
      defuseBox.style.display = "block";
      if (keys["KeyE"]) {
        bombState.defuseProgress += dt;
        document.getElementById("defuseText").innerHTML = "ZARARSIZLANTIRILMOQDA...";
        document.getElementById("defuseBar").style.width = Math.min(100, (bombState.defuseProgress / bombState.defuseRequired) * 100) + "%";
        if (bombState.defuseProgress >= bombState.defuseRequired) {
          playSound('defused');
          player.money += 800;
          player.round++;
          addKillFeed(`<b style="color:#2ecc71;">[BOMB DEFUSED]</b> Bomba zararsizlantirildi! (+$800)`);
          resetBombForRound(player.round);
          updateHUD();
        }
      } else {
        bombState.defuseProgress = 0;
        document.getElementById("defuseText").innerHTML = "<b>[E]</b> TUGMASINI BOSIB TURING — ZARARSIZLANTIRISH";
        document.getElementById("defuseBar").style.width = "0%";
      }
    } else {
      bombState.defuseProgress = 0;
      defuseBox.style.display = "none";
    }

    if (bombState.timeLeft <= 0) {
      bombState.planted = false;
      bombState.exploded = true;
      triggerExplosion(bombState.pos);
      endGame("C4 BOMBA PORTLADI!", `Daraja: <b style="color:#d4af37;">${diff.label}</b> &nbsp;|&nbsp; Yo'q qilingan dushmanlar: <b style="color:#d4af37;">${player.kills}</b>`);
      return;
    }
  }

  if (totalSpawnedInGame >= MAX_ENEMIES_PER_GAME && enemies.length === 0 && !bombState.planted) {
    endGame("COUNTER-TERRORISTS WIN!", `Daraja: <b style="color:#d4af37;">${diff.label}</b> &nbsp;|&nbsp; Barcha <b>${MAX_ENEMIES_PER_GAME}</b> ta dushman yo'q qilindi! &nbsp;|&nbsp; Pul: <b style="color:#2ecc71;">$${player.money}</b>`);
    return;
  }

  if (isMouseDown && WEAPONS[player.weapon].auto) shoot();
  recoil *= Math.pow(0.12, dt);

  const targetFov = player.peeking ? (player.weapon === 2 ? 22 : 38) : 75;
  if (Math.abs(currentFov - targetFov) > 0.1) {
    currentFov += (targetFov - currentFov) * Math.min(1, dt * 13);
    camera.fov = currentFov;
    camera.updateProjectionMatrix();
  }

  const targetPeek = player.peeking ? 1 : 0;
  peekAmount += (targetPeek - peekAmount) * Math.min(1, dt * 13);

  player.crouching = Boolean(keys["KeyC"] || keys["ControlLeft"] || keys["ControlRight"]);
  const eyeHeight = player.crouching ? 1.1 : 1.7;

  const forward = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
  const right = new THREE.Vector3(Math.cos(player.yaw), 0, -Math.sin(player.yaw));
  const move = new THREE.Vector3();

  if (keys["KeyW"] || keys["ArrowUp"]) move.add(forward);
  if (keys["KeyS"] || keys["ArrowDown"]) move.sub(forward);
  if (keys["KeyD"] || keys["ArrowRight"]) move.add(right);
  if (keys["KeyA"] || keys["ArrowLeft"]) move.sub(right);

  const speed = player.peeking ? 5.8 : (player.crouching ? 6.6 : 12.5);
  if (move.lengthSq() > 0) {
    move.normalize().multiplyScalar(speed * dt);
    walkTime += 13 * dt;
    if (!checkCollision(player.pos.x + move.x, player.pos.z, player.pos.y)) player.pos.x += move.x;
    if (!checkCollision(player.pos.x, player.pos.z + move.z, player.pos.y)) player.pos.z += move.z;

    if (player.grounded && !player.crouching) {
      stepAccumulator += speed * dt;
      if (stepAccumulator >= 4.4) {
        stepAccumulator = 0;
        playSound('step');
      }
    }
  } else {
    stepAccumulator = 2.5;
  }

  const gravity = player.vel.y < 0 ? GRAVITY_DOWN : GRAVITY_UP;
  player.vel.y -= gravity * dt;
  player.pos.y += player.vel.y * dt;

  if (player.pos.y <= eyeHeight) {
    player.pos.y = eyeHeight;
    player.vel.y = 0;
    player.grounded = true;
  }

  camera.rotation.order = "YXZ";
  camera.rotation.y = player.yaw;
  camera.rotation.x = player.pitch + recoil;
  camera.rotation.z = 0;

  if (player.thirdPerson) {
    playerModel.position.set(player.pos.x, player.pos.y - eyeHeight, player.pos.z);
    playerModel.rotation.y = player.yaw + Math.PI;
    playerModel.rotation.z = 0;
    const camOffset = new THREE.Vector3(0, 1.2, 3.8).applyAxisAngle(new THREE.Vector3(0, 1, 0), player.yaw);
    camera.position.copy(player.pos).add(camOffset);
  } else {
    const peekOffset = right.clone().multiplyScalar(peekAmount * 0.25);
    camera.position.copy(player.pos).add(peekOffset);
    weaponHolder.position.x = -peekAmount * 0.04;
    weaponHolder.position.y = Math.sin(walkTime) * 0.012 - recoil * 0.2 - peekAmount * 0.02;
    weaponHolder.position.z = recoil * 0.4;
  }

  const now = Date.now();
  for (let e of enemies) {
    const toPlayer = new THREE.Vector3().subVectors(player.pos, e.mesh.position);
    toPlayer.y = 0;
    const distToPlayer = toPlayer.length();

    if (e.isBomber && !bombState.planted && !bombState.plantedOnceInGame) {
      const sitePos = BOMB_SITES[e.targetSite];
      const toSite = new THREE.Vector3().subVectors(sitePos, e.mesh.position);
      toSite.y = 0;
      const distToSite = toSite.length();

      if (distToSite > 1.3) {
        e.mesh.lookAt(sitePos.x, 0, sitePos.z);
        const moveSite = toSite.normalize().multiplyScalar(e.speed * 1.15 * dt);
        if (!checkCollision(e.mesh.position.x + moveSite.x, e.mesh.position.z, 1.5)) e.mesh.position.x += moveSite.x;
        if (!checkCollision(e.mesh.position.x, e.mesh.position.z + moveSite.z, 1.5)) e.mesh.position.z += moveSite.z;
      } else {
        e.mesh.lookAt(player.pos.x, 0, player.pos.z);
        e.plantTimer += dt;
        if (e.plantTimer >= 3.5) {
          e.isBomber = false;
          plantBombByTerrorist(e.targetSite, e.mesh.position);
        }
      }
    } else {
      e.mesh.lookAt(player.pos.x, 0, player.pos.z);

      if (now > e.nextStrafeChange) {
        e.strafeDir *= -1;
        e.nextStrafeChange = now + 1800 + Math.random() * 2200;
      }

      const dirNorm = toPlayer.clone().normalize();
      const sideDir = new THREE.Vector3(-dirNorm.z, 0, dirNorm.x).multiplyScalar(e.strafeDir);
      const moveVec = new THREE.Vector3();

      if (distToPlayer > e.preferredRange + 2) moveVec.add(dirNorm);
      else if (distToPlayer < e.preferredRange - 3) moveVec.sub(dirNorm);
      else moveVec.add(sideDir.multiplyScalar(0.65));

      for (let other of enemies) {
        if (other === e) continue;
        const sep = new THREE.Vector3().subVectors(e.mesh.position, other.mesh.position);
        sep.y = 0;
        const sepDist = sep.length();
        if (sepDist > 0 && sepDist < 4.5) {
          moveVec.add(sep.normalize().multiplyScalar((4.5 - sepDist) * 0.4));
        }
      }

      if (moveVec.lengthSq() > 0) {
        moveVec.normalize().multiplyScalar(e.speed * dt);
        if (!checkCollision(e.mesh.position.x + moveVec.x, e.mesh.position.z, 1.5)) e.mesh.position.x += moveVec.x;
        if (!checkCollision(e.mesh.position.x, e.mesh.position.z + moveVec.z, 1.5)) e.mesh.position.z += moveVec.z;
      }
    }

    if (distToPlayer < 32 && now - e.lastShot > diff.shotCooldown) {
      e.lastShot = now;
      const baseProb = player.peeking ? 0.25 : (player.crouching ? 0.35 : 0.52);
      const hitProb = Math.min(0.88, baseProb * diff.hitProbMult);
      if (Math.random() < hitProb) {
        let dmg = Math.round(12 * diff.dmgMult);
        if (player.armor > 0) {
          player.armor = Math.max(0, player.armor - Math.round(8 * diff.dmgMult));
          dmg = Math.max(1, Math.round(3 * diff.dmgMult));
        }
        player.hp -= dmg;
        document.getElementById("damageFlash").style.opacity = "1";
        setTimeout(() => document.getElementById("damageFlash").style.opacity = "0", 160);
        updateHUD();

        if (player.hp <= 0) {
          endGame("TERRORISTS WIN", `Daraja: <b style="color:#d4af37;">${diff.label}</b> &nbsp;|&nbsp; Yo'q qilingan dushmanlar: <b style="color:#d4af37;">${player.kills}</b>`);
          return;
        }
      }
    }
  }

  drawRadar();
  renderer.render(scene, camera);
}

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

buildMap("dust2");
resetBombForRound(1);
switchWeapon(1);
updateHUD();
animate();