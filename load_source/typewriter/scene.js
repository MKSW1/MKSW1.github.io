// THE IMPACT No. 01 · procedural 3D typewriter scene for the contact page.
// Warm desk, brass + enamel machine, typed paper, dust and a slow breathing
// camera. Uses only three.js core (no addons) and adapts to phones.

import * as THREE from 'three';

const canvas = document.getElementById('tw-view');
const wrap = canvas ? canvas.parentElement : null;
const coarse = window.matchMedia('(pointer: coarse)').matches;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !coarse,
  alpha: false,
  powerPreference: 'high-performance',
  stencil: false,
});
let pixelCap = coarse ? 1.15 : 1.55;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelCap));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.94;
let shadowsEnabled = !coarse;
renderer.shadowMap.enabled = shadowsEnabled;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080604);
scene.fog = new THREE.Fog(0x080604, 38, 95);

function makeEnvironment() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const ctx = c.getContext('2d');
  const base = ctx.createLinearGradient(0, 0, 0, 256);
  base.addColorStop(0, '#1a2232');
  base.addColorStop(0.45, '#0b0c10');
  base.addColorStop(1, '#1c1008');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 256);
  const glow = ctx.createRadialGradient(150, 90, 4, 150, 90, 130);
  glow.addColorStop(0, 'rgba(255, 214, 160, .95)');
  glow.addColorStop(0.35, 'rgba(255, 180, 100, .28)');
  glow.addColorStop(1, 'rgba(255, 180, 100, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 256);
  const cool = ctx.createRadialGradient(400, 70, 4, 400, 70, 150);
  cool.addColorStop(0, 'rgba(140, 190, 255, .55)');
  cool.addColorStop(1, 'rgba(140, 190, 255, 0)');
  ctx.fillStyle = cool;
  ctx.fillRect(0, 0, 512, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
scene.environment = makeEnvironment();
scene.environmentIntensity = 0.55;

const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 220);
const camTarget = new THREE.Vector3(0, 6.8, 0);
const camBase = new THREE.Vector3(9.5, 13.5, 25.5);
const camScale = new THREE.Vector3();

/* ------------------------------------------------------------ materials */
const M = {
  enamel: new THREE.MeshStandardMaterial({ color: 0x162320, roughness: 0.3, metalness: 0.6 }),
  enamelDark: new THREE.MeshStandardMaterial({ color: 0x0b1210, roughness: 0.42, metalness: 0.5 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xb08d57, roughness: 0.28, metalness: 1 }),
  brassDim: new THREE.MeshStandardMaterial({ color: 0x7d6136, roughness: 0.4, metalness: 0.9 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0xcfc9bc, roughness: 0.18, metalness: 1 }),
  cream: new THREE.MeshStandardMaterial({ color: 0xd8cab0, roughness: 0.66, metalness: 0.04 }),
  keyRing: new THREE.MeshStandardMaterial({ color: 0x181411, roughness: 0.55, metalness: 0.45 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x161310, roughness: 0.9, metalness: 0.05 }),
  ribbon: new THREE.MeshStandardMaterial({ color: 0x1b1410, roughness: 0.85, metalness: 0.1 }),
  wood: null,
  paper: null,
};

/* ------------------------------------------------------------ helpers */
function roundedBoxGeometry(w, d, h, r) {
  const shape = new THREE.Shape();
  const x = -w / 2, y = -d / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + d - r);
  shape.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  shape.lineTo(x + r, y + d);
  shape.quadraticCurveTo(x, y + d, x, y + d - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: true,
    bevelSize: 0.07,
    bevelThickness: 0.07,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function mesh(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = !coarse;
  m.receiveShadow = !coarse;
  return m;
}

function cylinderBetween(a, b, radius, mat) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius, len, 8);
  const m = new THREE.Mesh(geo, mat);
  m.position.copy(a).addScaledVector(dir, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  m.castShadow = !coarse;
  return m;
}

function makeWoodTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2b1810';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 240; i++) {
    const y = Math.random() * 512;
    const alpha = 0.02 + Math.random() * 0.06;
    ctx.strokeStyle = 'rgba(' + (90 + Math.random() * 60) + ',' + (48 + Math.random() * 30) + ',22,' + alpha + ')';
    ctx.lineWidth = 0.6 + Math.random() * 2.2;
    ctx.beginPath();
    for (let x = 0; x <= 512; x += 16) {
      const yy = y + Math.sin((x / 512) * Math.PI * (1 + Math.random() * 2) + i) * (2 + Math.random() * 7);
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

function makePaperTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 660;
  const ctx = c.getContext('2d');

  // warm paper base + fiber noise
  ctx.fillStyle = '#efe4cd';
  ctx.fillRect(0, 0, 512, 660);
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = 'rgba(' + (110 + Math.random() * 70) + ',' + (90 + Math.random() * 60) + ',60,' + (Math.random() * 0.05) + ')';
    ctx.fillRect(Math.random() * 512, Math.random() * 660, 1.2, 1.2);
  }
  ctx.strokeStyle = 'rgba(150, 60, 50, .28)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(64, 0);
  ctx.lineTo(64, 660);
  ctx.stroke();

  ctx.fillStyle = '#2a2118';
  ctx.textBaseline = 'top';
  ctx.font = '600 23px "Courier New", monospace';
  ctx.fillText('THE IMPACT No. 01', 90, 46);
  ctx.font = '11px "Courier New", monospace';
  ctx.fillStyle = 'rgba(42,33,24,.62)';
  ctx.fillText('A LETTER FROM THE DESK', 90, 80);
  ctx.fillStyle = 'rgba(42,33,24,.35)';
  ctx.fillText('2026 / 12 / 01', 380, 46);

  const lines = [
    '', 'DEAR VISITOR,', '', 'THIS LETTER IS TYPED',
    'ON A MACHINE THAT NEVER', 'LEAVES THE DESK.', '',
    'IF YOU WANT TO TALK ABOUT', 'AI, SECURITY, HARDWARE,',
    'OR BUILDING THINGS THAT', 'ACTUALLY RUN —', '',
    'PRESS A KEY.', '',
    'EVERY LETTER TAKES', 'THE SLOW ROAD.',
  ];
  ctx.font = '15px "Courier New", monospace';
  ctx.fillStyle = 'rgba(42,33,24,.86)';
  lines.forEach((line, i) => {
    const jitter = (Math.random() - 0.5) * 0.5;
    ctx.save();
    ctx.translate(90, 126 + i * 25);
    ctx.rotate(jitter * 0.004);
    ctx.fillText(line, 0, 0);
    ctx.restore();
  });

  ctx.strokeStyle = 'rgba(42,33,24,.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(90, 560);
  ctx.lineTo(300, 560);
  ctx.stroke();
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText('Maxwell’s Demon', 90, 574);
  ctx.font = '10px "Courier New", monospace';
  ctx.fillStyle = 'rgba(42,33,24,.5)';
  ctx.fillText('TYPED, NOT PRINTED', 90, 600);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

function makeKeyTexture(letter) {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.fillStyle = 'rgba(34,25,17,.96)';
  ctx.font = '700 76px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(letter, 64, 70);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeScaleTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 48;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 48);
  ctx.fillStyle = 'rgba(12, 18, 16, .92)';
  ctx.fillRect(0, 0, 1024, 48);
  ctx.strokeStyle = 'rgba(216, 196, 155, .7)';
  ctx.fillStyle = 'rgba(216, 196, 155, .7)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 84; i++) {
    const x = 8 + i * 12;
    const tall = i % 10 === 0;
    ctx.beginPath();
    ctx.moveTo(x, 48);
    ctx.lineTo(x, tall ? 12 : 30);
    ctx.stroke();
    if (tall) {
      ctx.font = '9px "Courier New", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(i), x, 9);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makePlaqueTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0d1412';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = 'rgba(176,141,87,.7)';
  ctx.lineWidth = 3;
  ctx.strokeRect(8, 8, 496, 112);
  ctx.fillStyle = '#d8c49b';
  ctx.font = '600 32px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('THE IMPACT', 256, 56);
  ctx.font = '18px "Courier New", monospace';
  ctx.fillStyle = 'rgba(216,196,155,.65)';
  ctx.fillText('No. 01 · MANUSCRIPT MACHINE', 256, 92);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ------------------------------------------------------------ desk */
M.wood = new THREE.MeshStandardMaterial({ map: makeWoodTexture(), color: 0x6b4430, roughness: 0.68, metalness: 0.05 });
M.paper = new THREE.MeshStandardMaterial({ map: makePaperTexture(), color: 0xb9aa90, roughness: 0.96, metalness: 0.0, side: THREE.DoubleSide });

const desk = mesh(new THREE.BoxGeometry(88, 1.8, 54), M.wood, 0, -0.9, 0);
desk.receiveShadow = !coarse;
scene.add(desk);

const deskInset = mesh(new THREE.BoxGeometry(60, 0.08, 38), M.enamelDark, 0, 0.02, -1);
deskInset.receiveShadow = !coarse;
scene.add(deskInset);

/* ------------------------------------------------------------ machine */
const machine = new THREE.Group();
machine.position.y = 0.15;
scene.add(machine);

// feet
for (const x of [-4.6, 4.6]) {
  for (const z of [-2.9, 2.9]) {
    const foot = mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.3, 16), M.rubber, x, 0.15, z);
    machine.add(foot);
  }
}

const base = mesh(roundedBoxGeometry(11.6, 7.4, 1.7, 0.6), M.enamel, 0, 0.3, 0);
machine.add(base);

const lowerTrim = mesh(roundedBoxGeometry(11.8, 7.6, 0.18, 0.62), M.brassDim, 0, 0.28, 0);
machine.add(lowerTrim);

const deckGroup = new THREE.Group();
deckGroup.position.set(0, 1.9, 1.25);
deckGroup.rotation.x = -0.1;
machine.add(deckGroup);

const deck = mesh(roundedBoxGeometry(10.8, 4.2, 0.42, 0.28), M.enamelDark, 0, -0.05, 0);
deckGroup.add(deck);

const keyRows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM', '1234567'];
const keyCount = keyRows.reduce((n, row) => n + row.length, 0);
const keyGeom = new THREE.CylinderGeometry(0.4, 0.43, 0.28, 20);
const ringGeom = new THREE.TorusGeometry(0.43, 0.048, 6, 20);
const stemGeom = new THREE.CylinderGeometry(0.11, 0.13, 0.34, 8);
const labelGeom = new THREE.CircleGeometry(0.365, 24);

// One draw call per key part instead of 100+ individual meshes.
const capMesh = new THREE.InstancedMesh(keyGeom, M.cream, keyCount);
const ringMesh = new THREE.InstancedMesh(ringGeom, M.keyRing, keyCount);
const stemMesh = new THREE.InstancedMesh(stemGeom, M.brassDim, keyCount);
[capMesh, ringMesh, stemMesh].forEach((m) => {
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  m.castShadow = shadowsEnabled;
  m.frustumCulled = false;
  deckGroup.add(m);
});

const keyData = [];
const keyByLetter = {};
const keyDummy = new THREE.Object3D();

function setKeyMatrices(key, pressOffset) {
  keyDummy.rotation.set(0, 0, 0);
  keyDummy.position.set(key.x, 0.31 - pressOffset, key.z);
  keyDummy.updateMatrix();
  capMesh.setMatrixAt(key.index, keyDummy.matrix);

  keyDummy.rotation.set(Math.PI / 2, 0, 0);
  keyDummy.position.set(key.x, 0.44 - pressOffset, key.z);
  keyDummy.updateMatrix();
  ringMesh.setMatrixAt(key.index, keyDummy.matrix);

  keyDummy.rotation.set(0, 0, 0);
  keyDummy.position.set(key.x, 0.04 - pressOffset, key.z);
  keyDummy.updateMatrix();
  stemMesh.setMatrixAt(key.index, keyDummy.matrix);

  key.label.position.y = 0.452 - pressOffset;
}

let keyIndex = 0;
keyRows.forEach((row, rowIndex) => {
  const spacing = rowIndex === 3 ? 0.99 : 0.96;
  const baseZ = 1.35 - rowIndex * 0.9;
  row.split('').forEach((letter, i) => {
    const x = (i - (row.length - 1) / 2) * spacing;
    // A gentle banked arc, like a real typewriter keyboard.
    const z = baseZ - Math.abs(x) * 0.035;
    const label = new THREE.Mesh(labelGeom, new THREE.MeshBasicMaterial({
      map: makeKeyTexture(letter), transparent: true, depthWrite: false,
    }));
    label.rotation.x = -Math.PI / 2;
    label.position.set(x, 0.452, z);
    label.renderOrder = 2;
    deckGroup.add(label);

    const key = { letter, x, z, index: keyIndex, label, press: -1 };
    keyByLetter[letter] = key;
    keyData.push(key);
    setKeyMatrices(key, 0);
    keyIndex += 1;
  });
});
capMesh.instanceMatrix.needsUpdate = true;
ringMesh.instanceMatrix.needsUpdate = true;
stemMesh.instanceMatrix.needsUpdate = true;

// space bar
const space = mesh(new THREE.BoxGeometry(3.2, 0.16, 0.32), M.cream, 0, 0.3, 2.02);
space.userData.baseY = 0.3;
space.userData.press = -1;
deckGroup.add(space);

// side rails
for (const side of [-1, 1]) {
  const rail = mesh(new THREE.BoxGeometry(0.22, 0.26, 4.3), M.brassDim, side * 5.45, 0.12, 0);
  deckGroup.add(rail);

  // rounded enamel cheeks and a thin brass pinstripe
  const cheek = mesh(roundedBoxGeometry(0.52, 6.7, 1.35, 0.2), M.enamel, side * 5.62, 0.72, 0);
  machine.add(cheek);
  const stripe = mesh(new THREE.BoxGeometry(0.035, 0.55, 6.15), M.brass, side * 5.89, 1.22, 0);
  machine.add(stripe);
}

// front lip, corner screws and a small maker badge
const frontLip = mesh(new THREE.BoxGeometry(11.2, 0.1, 0.12), M.brassDim, 0, 2.02, 3.7);
machine.add(frontLip);
for (const x of [-4.9, 4.9]) {
  const screw = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 12), M.brass, x, 1.62, 3.73);
  screw.rotation.x = Math.PI / 2;
  machine.add(screw);
}

// rear housing
const housing = mesh(roundedBoxGeometry(11.1, 2.3, 1.5, 0.3), M.enamel, 0, 1.95, -2.15);
machine.add(housing);

const housingTop = mesh(roundedBoxGeometry(10.9, 2.1, 0.18, 0.28), M.brassDim, 0, 3.45, -2.15);
machine.add(housingTop);

// keyboard pivot bar
const bar = mesh(new THREE.CylinderGeometry(0.1, 0.1, 10.2, 12), M.brass, 0, 2.05, 2.95);
bar.rotation.z = Math.PI / 2;
machine.add(bar);

// typebar fan: each bar pivots from the basket and lifts on a keystroke
const typebarPivot = new THREE.Vector3(0, 2.1, 0.2);
const typebars = [];
for (let i = 0; i < 15; i++) {
  const t = (i / 14 - 0.5) * 1.6;
  const end = new THREE.Vector3(t * 2.5, 4.12, -1.35 + Math.abs(t) * 0.15).sub(typebarPivot);
  const barGroup = new THREE.Group();
  barGroup.position.copy(typebarPivot);
  const rod = cylinderBetween(new THREE.Vector3(0, 0, 0), end, 0.028, M.chrome);
  barGroup.add(rod);
  machine.add(barGroup);
  typebars.push({ group: barGroup, hit: -1, side: t });
}

// carriage
const carriage = new THREE.Group();
machine.add(carriage);

const platen = mesh(new THREE.CylinderGeometry(0.72, 0.72, 9.8, 28), M.rubber, 0, 3.55, -0.95);
platen.rotation.z = Math.PI / 2;
carriage.add(platen);

for (const x of [-5.05, 5.05]) {
  const knob = mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.44, 22), M.brass, x, 3.55, -0.95);
  knob.rotation.z = Math.PI / 2;
  carriage.add(knob);
  const knobCap = mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.5, 22), M.enamelDark, x, 3.55, -0.95);
  knobCap.rotation.z = Math.PI / 2;
  carriage.add(knobCap);
}

const carriageRail = mesh(new THREE.BoxGeometry(10.6, 0.12, 0.5), M.chrome, 0, 2.82, -0.7);
carriage.add(carriageRail);

// paper
const paperMesh = mesh(new THREE.PlaneGeometry(7.2, 9.2), M.paper, 0, 7.25, -1.32);
paperMesh.rotation.x = -0.12;
paperMesh.castShadow = false;
carriage.add(paperMesh);

// paper bail rods
for (const y of [4.35, 4.72]) {
  const rod = mesh(new THREE.CylinderGeometry(0.045, 0.045, 7.1, 8), M.chrome, 0, y, -0.52);
  rod.rotation.z = Math.PI / 2;
  carriage.add(rod);
}

// ribbon spools
for (const side of [-1, 1]) {
  const spool = mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.26, 22), M.ribbon, side * 3.85, 3.0, -1.85);
  carriage.add(spool);
  const spoolRim = mesh(new THREE.TorusGeometry(0.92, 0.06, 6, 22), M.brass, side * 3.85, 3.14, -1.85);
  spoolRim.rotation.x = Math.PI / 2;
  carriage.add(spoolRim);
}

const ribbonBridge = mesh(new THREE.BoxGeometry(7.7, 0.1, 0.1), M.ribbon, 0, 3.18, -1.85);
carriage.add(ribbonBridge);

// carriage scale, bail rollers and ribbon vibrator
const scale = new THREE.Mesh(
  new THREE.PlaneGeometry(9.4, 0.26),
  new THREE.MeshBasicMaterial({ map: makeScaleTexture(), transparent: true })
);
scale.position.set(0, 3.03, -0.28);
carriage.add(scale);

for (const side of [-1, 1]) {
  const roller = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.44, 12), M.rubber, side * 2.55, 4.54, -0.5);
  roller.rotation.z = Math.PI / 2;
  carriage.add(roller);
}

const vibrator = mesh(new THREE.BoxGeometry(0.55, 0.3, 0.16), M.enamelDark, 0, 3.18, -1.08);
carriage.add(vibrator);
const vibratorPin = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.38, 8), M.brass, 0, 3.32, -1.08);
vibratorPin.rotation.z = Math.PI / 2;
carriage.add(vibratorPin);

// carriage return lever on the left, like the original machine
const returnLever = cylinderBetween(
  new THREE.Vector3(-5.55, 3.55, -0.72),
  new THREE.Vector3(-7.15, 5.35, -1.35),
  0.055,
  M.chrome
);
carriage.add(returnLever);
const leverGrip = mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.85, 12), M.brass, -7.2, 5.48, -1.38);
leverGrip.rotation.z = -0.35;
carriage.add(leverGrip);

// bell
const bell = mesh(new THREE.SphereGeometry(0.48, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), M.brass, -3.9, 2.5, -2.75);
carriage.add(bell);

// front plaque
const plaque = new THREE.Mesh(
  new THREE.PlaneGeometry(3.4, 0.85),
  new THREE.MeshStandardMaterial({ map: makePlaqueTexture(), roughness: 0.55, metalness: 0.3 })
);
plaque.position.set(0, 1.05, 3.72);
machine.add(plaque);

// lamp
const lamp = new THREE.Group();
lamp.position.set(-15, 0, -5);
const lampBase = mesh(new THREE.CylinderGeometry(2.1, 2.7, 1.4, 18), M.enamelDark, 0, 0.7, 0);
lamp.add(lampBase);
const lampArm = mesh(new THREE.CylinderGeometry(0.26, 0.26, 15, 10), M.enamelDark, 1.8, 7.6, -0.6);
lampArm.rotation.z = -0.32;
lamp.add(lampArm);
const shade = mesh(new THREE.ConeGeometry(3.2, 3.4, 24, 1, true), M.enamelDark, 4.3, 14.6, -1.3);
shade.rotation.z = -0.32;
shade.material = new THREE.MeshStandardMaterial({ color: 0x20201f, roughness: 0.35, metalness: 0.8, side: THREE.DoubleSide });
lamp.add(shade);
const bulb = new THREE.Mesh(
  new THREE.SphereGeometry(0.62, 16, 12),
  new THREE.MeshBasicMaterial({ color: 0xffd9a0 })
);
bulb.position.set(4.3, 13.2, -1.3);
lamp.add(bulb);
// The shade crops into a hard black shape in the portrait hero; keep its warm
// point light but leave the desk visually clean.
lamp.visible = false;
scene.add(lamp);

/* ------------------------------------------------------------ lighting */
scene.add(new THREE.AmbientLight(0x4a3c2c, 0.62));
const hemi = new THREE.HemisphereLight(0x36465c, 0x1b1209, 0.45);
scene.add(hemi);

const keyLight = new THREE.SpotLight(0xffd9a6, 1180, 80, 0.72, 0.62, 1.4);
keyLight.position.set(-9, 22, 13);
keyLight.target.position.set(0, 5, 0);
if (!coarse) {
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(768, 768);
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.camera.near = 8;
  keyLight.shadow.camera.far = 60;
}
scene.add(keyLight, keyLight.target);

const fillLight = new THREE.SpotLight(0xffe9c9, 520, 70, 0.95, 0.9, 1.5);
fillLight.position.set(17, 14, 20);
fillLight.target.position.set(0, 6, 0);
scene.add(fillLight, fillLight.target);

const rimLight = new THREE.DirectionalLight(0xa9bed8, 1.1);
rimLight.position.set(8, 16, -22);
scene.add(rimLight);

const lampLight = new THREE.PointLight(0xffc883, 42, 42, 2);
lampLight.position.set(4.3, 13.2, -1.3);
scene.add(lampLight);

/* ------------------------------------------------------------ dust */
const dustCount = coarse ? 40 : 80;
const dustGeo = new THREE.BufferGeometry();
const dustPos = new Float32Array(dustCount * 3);
for (let i = 0; i < dustCount; i++) {
  dustPos[i * 3] = (Math.random() - 0.5) * 40;
  dustPos[i * 3 + 1] = 2 + Math.random() * 20;
  dustPos[i * 3 + 2] = (Math.random() - 0.5) * 24;
}
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
  color: 0xffd9a6, size: 0.055, transparent: true, opacity: 0.45, depthWrite: false,
}));
scene.add(dust);

/* ------------------------------------------------------------ camera fit */
function resize() {
  if (!wrap) return;
  const w = Math.max(1, wrap.clientWidth);
  const h = Math.max(1, wrap.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelCap));
  renderer.setSize(w, h, false);
  renderer.shadowMap.needsUpdate = true;
  camera.aspect = w / h;
  const aspect = w / h;
  const scale = aspect < 0.75 ? 1.38 : aspect < 1.05 ? 1.2 : aspect < 1.55 ? 1.02 : 0.94;
  camScale.copy(camBase).multiplyScalar(scale);
  camera.position.copy(camScale);
  camera.lookAt(camTarget);
  camera.updateProjectionMatrix();
}
resize();
if ('ResizeObserver' in window && wrap) {
  let resizeRaf = 0;
  new ResizeObserver(() => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(resize);
  }).observe(wrap);
}
window.addEventListener('orientationchange', () => setTimeout(resize, 180));

/* ------------------------------------------------------------ interaction */
let targetRotY = 0;
let targetTiltX = 0;
let currentRotY = 0;
let currentTiltX = 0;

if (!coarse && !reduced) {
  window.addEventListener('pointermove', (e) => {
    targetRotY = ((e.clientX / window.innerWidth) - 0.5) * 0.28;
    targetTiltX = ((e.clientY / window.innerHeight) - 0.5) * 0.07;
  }, { passive: true });
}

/* ------------------------------------------------------------ animation */
const clock = new THREE.Clock();
let active = true;
let raf = 0;
let lastFrame = 0;
let elapsed = 0;
let nextKey = 2.2;
let pressCounter = 0;
let carriageOffset = 0;
let maxFps = reduced ? 16 : (coarse ? 26 : 45);
let perfFrames = 0;
let perfStamp = performance.now();
let lowPower = false;
let shadowTick = 0;

const paperBaseY = paperMesh.position.y;
const carriageBaseX = carriage.position.x;
const spaceBaseY = space.position.y;

renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;

function strikeBar() {
  const bar = typebars[Math.floor(Math.random() * typebars.length)];
  if (bar) bar.hit = 0;
}

function bumpCarriage(amount) {
  carriageOffset += amount;
  if (carriageOffset > 1.35) {
    carriageOffset = 0;
    bell.rotation.z = 0.18;
  }
}

function pickKey(letter) {
  const named = letter ? keyByLetter[String(letter).toUpperCase()] : null;
  const key = named || keyData[Math.floor(Math.random() * keyData.length)];
  if (!key) return;
  key.press = 0;
  strikeBar();
  pressCounter += 1;
  platen.rotation.x += 0.06;
  bumpCarriage(0.018);
}

function typeKey(char) {
  if (!active) return;
  if (char === '\n' || char === '\r') {
    carriageOffset = 0;
    bell.rotation.z = 0.2;
    return;
  }
  if (char === ' ' || char === '　') {
    space.userData.press = 0;
    strikeBar();
    pressCounter += 1;
    platen.rotation.x += 0.04;
    bumpCarriage(0.026);
    return;
  }
  const key = keyByLetter[String(char || '').toUpperCase()];
  if (!key) {
    pickKey();
    return;
  }
  key.press = 0;
  strikeBar();
  pressCounter += 1;
  platen.rotation.x += 0.05;
  bumpCarriage(0.016);
}

function animate(now) {
  raf = requestAnimationFrame(animate);
  if (!active || document.hidden) return;
  if (now - lastFrame < 1000 / maxFps) return;
  lastFrame = now;

  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;

  // Graceful degradation if the device cannot keep up (wall-clock based).
  perfFrames += 1;
  const perfNow = performance.now();
  if (perfNow - perfStamp >= 2000) {
    const fps = (perfFrames * 1000) / (perfNow - perfStamp);
    if (fps < (coarse ? 21 : 27) && !lowPower) {
      lowPower = true;
      pixelCap = coarse ? 1 : 1.05;
      shadowsEnabled = false;
      renderer.shadowMap.enabled = false;
      keyLight.castShadow = false;
      dust.visible = false;
      maxFps = coarse ? 20 : 30;
      resize();
    }
    perfFrames = 0;
    perfStamp = perfNow;
  }

  currentRotY += (targetRotY - currentRotY) * Math.min(1, dt * 2.4);
  currentTiltX += (targetTiltX - currentTiltX) * Math.min(1, dt * 2.4);
  machine.rotation.y = currentRotY + Math.sin(elapsed * 0.12) * 0.012;
  machine.rotation.x = currentTiltX;

  camera.position.copy(camScale);
  if (!reduced) {
    camera.position.y += Math.sin(elapsed * 0.32) * 0.14;
    camera.position.x += Math.sin(elapsed * 0.21) * 0.07;
  }
  camera.lookAt(camTarget);

  if (!reduced) {
    machine.position.y = 0.15 + Math.sin(elapsed * 0.7) * 0.012;
    dust.rotation.y = elapsed * 0.01;
    dust.position.y = Math.sin(elapsed * 0.15) * 0.4;

    nextKey -= dt;
    if (nextKey <= 0) {
      pickKey();
      nextKey = 1.4 + Math.random() * 2.4;
    }
  }

  // Key press easing (instanced caps / rings / stems, plus labels).
  let keyDirty = false;
  for (const key of keyData) {
    if (key.press >= 0) {
      key.press += dt;
      const t = Math.min(key.press / 0.16, 1);
      setKeyMatrices(key, Math.sin(t * Math.PI) * 0.12);
      keyDirty = true;
      if (t >= 1) {
        key.press = -1;
        setKeyMatrices(key, 0);
      }
    }
  }
  if (keyDirty) {
    capMesh.instanceMatrix.needsUpdate = true;
    ringMesh.instanceMatrix.needsUpdate = true;
    stemMesh.instanceMatrix.needsUpdate = true;
  }

  // Space bar.
  if (space.userData.press >= 0) {
    space.userData.press += dt;
    const t = Math.min(space.userData.press / 0.16, 1);
    space.position.y = spaceBaseY - Math.sin(t * Math.PI) * 0.09;
    if (t >= 1) space.userData.press = -1;
  } else {
    space.position.y += (spaceBaseY - space.position.y) * 0.3;
  }

  // Typebar lift.
  for (const bar of typebars) {
    if (bar.hit >= 0) {
      bar.hit += dt;
      const t = Math.min(bar.hit / 0.18, 1);
      bar.group.rotation.x = -0.55 * Math.sin(t * Math.PI);
      if (t >= 1) {
        bar.hit = -1;
        bar.group.rotation.x = 0;
      }
    }
  }

  // Paper feed, carriage drift, bell recovery.
  paperMesh.position.y += (paperBaseY - 0.06 - paperMesh.position.y) * 0.002;
  if (Math.abs(paperMesh.position.y - (paperBaseY - 0.06)) < 0.005) paperMesh.position.y = paperBaseY;
  carriage.position.x += ((carriageBaseX - carriageOffset) - carriage.position.x) * Math.min(1, dt * 3);
  bell.rotation.z += (0 - bell.rotation.z) * Math.min(1, dt * 5);

  if (shadowsEnabled) {
    shadowTick += 1;
    if (shadowTick === 1 || shadowTick % 4 === 0) renderer.shadowMap.needsUpdate = true;
  }

  renderer.render(scene, camera);
}

function start() {
  if (raf) return;
  clock.getDelta();
  lastFrame = performance.now();
  perfFrames = 0;
  perfStamp = performance.now();
  raf = requestAnimationFrame(animate);
}

function stop() {
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

if ('IntersectionObserver' in window && wrap) {
  new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      active = entry.isIntersecting;
      if (active) start();
      else stop();
    });
  }, { threshold: 0.02 }).observe(wrap);
} else {
  start();
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) start();
});

start();
window.__typewriterScene = {
  renderer,
  scene,
  camera,
  typeKey,
  pressRandom: () => pickKey(),
};
