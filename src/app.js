import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';

/* ============================================================
   0. 基础工具与常量
   ============================================================ */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isSmallScreen = () => window.innerWidth <= 960;

const Y0 = 0.9; // 校园台地顶面高度
const FLOOR_H = 3.7;
// 小学部操场不是地面场：它整体抬升在首层功能用房之上的二层平台（官方效果图可见外挡墙、花池和上操场的大台阶）。
const PODIUM_H = 4.8; // 首层台地高度：操场面比校园地面高约 4.8 米
const FIELD_BASE = Y0 + PODIUM_H; // 操场平台顶面标高

// 小学部地块边界（单位：米；x 向东，z 向南，原点约为地块中心）
const SITE_POLY = [
  [-71.5, -75.0], [28.5, -75.0], [31.5, -66.5], [70.5, -11.5],
  [71.5, 49.5], [69.2, 64.0], [58.0, 74.0], [-62.0, 74.0],
  [-69.0, 72.5], [-71.5, 63.0]
];

const stage = $('#stage');
const canvas = $('#scene');
const labelsLayer = $('#labels');

/* ============================================================
   1. 渲染器 / 场景 / 相机 / 灯光
   ============================================================ */
const renderer = new THREE.WebGLRenderer({
  canvas, antialias: true, alpha: true, powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.03;
renderer.setClearColor(0x000000, 0);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xF0EBE2, 420, 1050);

const camera = new THREE.PerspectiveCamera(33, 1, 0.5, 5000);
camera.position.set(118, 124, 156);

const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 6, -2);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.rotateSpeed = 0.55;
controls.zoomSpeed = 0.75;
controls.panSpeed = 0.8;
controls.minDistance = 24;
controls.maxDistance = 2600;
controls.minPolarAngle = 0.025;
controls.maxPolarAngle = Math.PI * 0.55;
controls.autoRotateSpeed = 0.42;
controls.update();

// 灯光
const hemi = new THREE.HemisphereLight(0xfff8ec, 0x9a907d, 1.55);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xfff1dc, 2.55);
sun.position.set(-92, 150, 102);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -132;
sun.shadow.camera.right = 132;
sun.shadow.camera.top = 132;
sun.shadow.camera.bottom = -132;
sun.shadow.camera.near = 20;
sun.shadow.camera.far = 430;
sun.shadow.bias = -0.00035;
sun.shadow.normalBias = 0.035;
scene.add(sun);
const sunTarget = new THREE.Object3D();
sunTarget.position.set(0, 0, -4);
scene.add(sunTarget);
sun.target = sunTarget;

const fill = new THREE.DirectionalLight(0xcfe2ff, 0.58);
fill.position.set(120, 80, -90);
scene.add(fill);

const ambient = new THREE.AmbientLight(0xfff4e4, 0.28);
scene.add(ambient);

/* ============================================================
   2. 材质与程序化贴图
   ============================================================ */
const std = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.01, ...opts });

const MAT = {
  white: std(0xF6F3EC, { roughness: 0.7 }),
  slab: std(0xF8F5EF, { roughness: 0.66 }),
  whiteWarm: std(0xEAE4D8, { roughness: 0.85 }),
  roof: std(0xE6E0D5, { roughness: 0.92 }),
  roofDeck: std(0xDDD6C9, { roughness: 0.95 }),
  roofDeckDark: std(0xC9C5BA, { roughness: 0.95 }),
  terracotta: std(0xC66A47, { roughness: 0.78 }),
  terracottaDark: std(0xA45134, { roughness: 0.82 }),
  wood: std(0xC68A50, { roughness: 0.75 }),
  woodDark: std(0x8D5E33, { roughness: 0.8 }),
  woodSoffit: std(0xD09255, { roughness: 0.72, emissive: 0x5A2E0C, emissiveIntensity: 0.36, side: THREE.DoubleSide }),
  woodSoffitDark: std(0xA36732, { roughness: 0.78, emissive: 0x3A1C06, emissiveIntensity: 0.34 }),
  burgundy: std(0x7B2E27, { roughness: 0.65 }),
  greenRoof: std(0x8BA972, { roughness: 0.96 }),
  grass: std(0x7FA665, { roughness: 0.97 }),
  lawn: std(0x8EB177, { roughness: 0.97 }),
  field: std(0x5F9D5A, { roughness: 0.98 }),
  fieldLight: std(0x69A862, { roughness: 0.98 }),
  fieldDark: std(0x55934F, { roughness: 0.98 }),
  track: std(0x3B7EDB, { roughness: 0.95 }),
  court: std(0x86B5E6, { roughness: 0.95 }),
  courtDark: std(0x5F92CE, { roughness: 0.95 }),
  asphalt: std(0x70746F, { roughness: 0.96 }),
  asphaltLight: std(0x7C807A, { roughness: 0.96 }),
  sidewalk: std(0xD4CDC1, { roughness: 0.98 }),
  paving: std(0xE8E2D6, { roughness: 0.98 }),
  pavingLight: std(0xEFEAE0, { roughness: 0.98 }),
  pavingWarm: std(0xE1D8C9, { roughness: 0.98 }),
  earth: std(0xD4C4AD, { roughness: 1 }),
  concrete: std(0xC9C3B7, { roughness: 0.94 }),
  metal: std(0x3E474A, { roughness: 0.55, metalness: 0.35 }),
  metalLight: std(0xB8BDBC, { roughness: 0.45, metalness: 0.28 }),
  trunk: std(0x72543E, { roughness: 0.95 }),
  skin: std(0xE8BE9D, { roughness: 0.85 }),
  lineWhite: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 }),
  lineSoft: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.52 }),
  yellowLine: new THREE.MeshBasicMaterial({ color: 0xF2C24B })
};

const GLASS_MAT = new THREE.MeshPhysicalMaterial({
  color: 0xA7D1E4, roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.38,
  depthWrite: false, side: THREE.DoubleSide, clearcoat: 0.6, clearcoatRoughness: 0.15
});
const GLASS_MAT_LIGHT = new THREE.MeshPhysicalMaterial({
  color: 0xBBDFEF, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.46,
  depthWrite: false, side: THREE.DoubleSide, clearcoat: 0.55, clearcoatRoughness: 0.12
});

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return t;
}

/* ---------- 立面贴图：4 个开间 × 1 层 ---------- */
function drawTeachFacade() {
  return canvasTex(1024, 256, (g) => {
    for (let i = 0; i < 4; i++) {
      const x = i * 256;
      const accent = i === 2;
      // 暖白底
      g.fillStyle = '#EFEBE2';
      g.fillRect(x, 0, 256, 256);

      if (accent) {
        // 陶土色窗套开间
        const fg = g.createLinearGradient(x + 12, 0, x + 244, 0);
        fg.addColorStop(0, '#C96E4C'); fg.addColorStop(0.55, '#CB7351'); fg.addColorStop(1, '#A85235');
        g.fillStyle = fg;
        g.fillRect(x + 12, 16, 232, 228);
        // 上下白色线条
        g.fillStyle = '#F7F4EE'; g.fillRect(x, 0, 256, 30);
        g.fillStyle = '#E8DFD4'; g.fillRect(x, 236, 256, 20);
        g.fillStyle = 'rgba(70,30,16,.18)'; g.fillRect(x, 30, 256, 4);
        // 窗洞
        const wg = g.createLinearGradient(x + 48, 50, x + 208, 198);
        wg.addColorStop(0, '#2D404C'); wg.addColorStop(0.48, '#506D7C'); wg.addColorStop(1, '#233642');
        g.fillStyle = wg; g.fillRect(x + 50, 54, 156, 146);
        // 玻璃反光
        g.fillStyle = 'rgba(172,208,222,.23)';
        g.beginPath(); g.moveTo(x + 56, 200); g.lineTo(x + 122, 54); g.lineTo(x + 154, 54); g.lineTo(x + 88, 200); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,255,255,.09)'; g.fillRect(x + 50, 122, 156, 4);
        // 窗框与中梃
        g.strokeStyle = '#7C3B26'; g.lineWidth = 8; g.strokeRect(x + 46, 50, 164, 154);
        g.fillStyle = '#AD5B3D'; g.fillRect(x + 124, 54, 6, 146);
        g.fillRect(x + 50, 122, 156, 5);
        // 两侧百叶凹槽
        g.fillStyle = 'rgba(82,31,18,.28)';
        for (let k = 0; k < 9; k++) {
          g.fillRect(x + 14, 54 + k * 19, 24, 4);
          g.fillRect(x + 218, 54 + k * 19, 24, 4);
        }
      } else {
        // 横向长窗开间
        g.fillStyle = '#F7F4ED'; g.fillRect(x, 0, 256, 46);
        g.fillStyle = 'rgba(24,28,24,.13)'; g.fillRect(x, 46, 256, 5);

        const wg = g.createLinearGradient(x, 46, x, 204);
        wg.addColorStop(0, '#293E4B'); wg.addColorStop(0.42, '#4F6C7C'); wg.addColorStop(0.56, '#39515F'); wg.addColorStop(1, '#223541');
        g.fillStyle = wg; g.fillRect(x + 9, 51, 238, 153);

        // 斜向反光
        g.fillStyle = 'rgba(181,216,229,.21)';
        g.beginPath(); g.moveTo(x + 22, 204); g.lineTo(x + 96, 51); g.lineTo(x + 132, 51); g.lineTo(x + 58, 204); g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,255,255,.08)';
        g.beginPath(); g.moveTo(x + 168, 204); g.lineTo(x + 218, 51); g.lineTo(x + 232, 51); g.lineTo(x + 182, 204); g.closePath(); g.fill();
        g.fillStyle = 'rgba(250,250,245,.12)'; g.fillRect(x + 9, 114, 238, 3);

        // 竖梃
        g.fillStyle = '#DCD7CB';
        for (let m = 0; m < 5; m++) g.fillRect(x + 9 + m * 59, 51, 4, 153);
        g.fillStyle = 'rgba(20,32,40,.48)';
        for (let m = 0; m < 4; m++) g.fillRect(x + 56 + m * 59, 51, 2, 153);
        // 横梃
        g.fillStyle = 'rgba(23,36,44,.58)'; g.fillRect(x + 9, 92, 238, 3);
        // 下部墙裙
        g.fillStyle = '#E8E1D5'; g.fillRect(x, 204, 256, 52);
        g.fillStyle = 'rgba(20,20,14,.16)'; g.fillRect(x, 204, 256, 5);
        g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x, 222, 256, 2);
        // 陶土色窗台点缀
        if (i === 1 || i === 3) {
          g.fillStyle = '#C66A47'; g.fillRect(x + 84, 219, 88, 15);
          g.fillStyle = 'rgba(85,31,17,.22)'; g.fillRect(x + 84, 231, 88, 3);
        }
      }
      // 开间阴影缝
      g.fillStyle = 'rgba(24,26,22,.11)'; g.fillRect(x, 0, 2, 256);
    }
  });
}

function drawContextFacade() {
  return canvasTex(512, 256, (g) => {
    g.fillStyle = '#E5E0D7'; g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 4; i++) {
      const x = i * 128;
      g.fillStyle = '#F0ECE5'; g.fillRect(x, 0, 128, 38);
      g.fillStyle = '#E2DDD4'; g.fillRect(x, 204, 128, 52);
      const wg = g.createLinearGradient(x, 40, x, 204);
      wg.addColorStop(0, '#A7B1B3'); wg.addColorStop(0.5, '#BEC6C5'); wg.addColorStop(1, '#9BA6A8');
      g.fillStyle = wg; g.fillRect(x + 18, 44, 92, 152);
      g.fillStyle = '#D9D4CA'; g.fillRect(x + 61, 44, 5, 152);
      g.fillStyle = 'rgba(80,86,84,.18)'; g.fillRect(x, 38, 128, 4);
      g.fillRect(x, 198, 128, 5);
      g.fillStyle = 'rgba(70,65,55,.08)'; g.fillRect(x, 0, 2, 256);
    }
  });
}

const FACADE_TEX = {
  teach: drawTeachFacade(),
  context: drawContextFacade()
};

function facadeMaterial(lengthMeters, floors, style = 'teach') {
  const t = FACADE_TEX[style].clone();
  t.needsUpdate = true;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const bayGroup = style === 'context' ? 13.5 : 15.0;
  t.repeat.set(Math.max(0.3, lengthMeters / bayGroup), floors);
  return new THREE.MeshStandardMaterial({ map: t, roughness: style === 'context' ? 0.9 : 0.76, metalness: 0.01, color: 0xffffff });
}

/* ---------- 校牌 / 门牌 / LIBRARY 标识 ---------- */
const plaqueTex = canvasTex(320, 1024, (g, w, h) => {
  g.fillStyle = '#7B2D26'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#D7B78A'; g.lineWidth = 7; g.strokeRect(12, 12, w - 24, h - 24);
  g.strokeStyle = 'rgba(240,220,190,.35)'; g.lineWidth = 2; g.strokeRect(26, 26, w - 52, h - 52);
  g.fillStyle = '#F2E4CC';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const drawVertical = (text, cx, size, y0, gap) => {
    g.font = `600 ${size}px "Noto Serif SC","Songti SC",serif`;
    [...text].forEach((ch, i) => g.fillText(ch, cx, y0 + i * gap));
  };
  drawVertical('成都师范附属小学白鹭湾校区', 226, 40, 96, 44);
  drawVertical('四川省成都市七中育才学校白鹭湾校区（小学部）', 92, 28, 72, 39);
});

const addressTex = canvasTex(512, 128, (g, w, h) => {
  g.fillStyle = '#2B5EA8'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '600 62px "Noto Sans SC",sans-serif';
  g.fillText('泰吉路 216', w / 2, h / 2 + 3);
});

const librarySignTex = canvasTex(1280, 360, (g, w, h) => {
  g.clearRect(0, 0, w, h);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(22,48,64,.62)'; g.shadowBlur = 18; g.shadowOffsetY = 5;
  g.fillStyle = 'rgba(255,255,255,.98)';
  g.font = '600 168px "Helvetica Neue","Arial",sans-serif';
  g.fillText('L I B R A R Y', w / 2, 148);
  g.fillText('L I B R A R Y', w / 2, 148);
  g.shadowBlur = 10;
  g.font = '600 46px "Noto Serif SC","Songti SC",serif';
  g.fillStyle = 'rgba(255,255,255,.96)';
  g.fillText('图 书 馆  ·  学 习 中 心', w / 2, 286);
  g.fillText('图 书 馆  ·  学 习 中 心', w / 2, 286);
});

const addressMat = new THREE.MeshBasicMaterial({ map: addressTex, toneMapped: false });
const plaqueMat = new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.62 });
const librarySignMat = new THREE.MeshBasicMaterial({ map: librarySignTex, transparent: true, depthWrite: false, toneMapped: false });

/* ============================================================
   3. 几何工具
   ============================================================ */
function shapeFromXZ(points) {
  const s = new THREE.Shape();
  points.forEach(([x, z], i) => (i === 0 ? s.moveTo(x, -z) : s.lineTo(x, -z)));
  s.closePath();
  return s;
}
function pathFromXZ(points) {
  const p = new THREE.Path();
  points.forEach(([x, z], i) => (i === 0 ? p.moveTo(x, -z) : p.lineTo(x, -z)));
  p.closePath();
  return p;
}
function roundedRectShape(w, d, r) {
  r = Math.min(r, w / 2, d / 2);
  const s = new THREE.Shape();
  const x = -w / 2, y = -d / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r);
  s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d);
  s.quadraticCurveTo(x, y + d, x, y + d - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function roundedSlabGeo(w, d, r, thick) {
  const geo = new THREE.ExtrudeGeometry(roundedRectShape(w, d, r), {
    depth: thick, bevelEnabled: false, curveSegments: 5
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -thick / 2, 0);
  return geo;
}
function stadiumPointsXZ(cx, cz, w, l, seg = 22) {
  const r = w / 2, half = (l - w) / 2;
  const pts = [];
  for (let i = 0; i <= seg; i++) {
    const a = (i / seg) * Math.PI;
    pts.push([cx + Math.cos(a) * r, cz + half + Math.sin(a) * r]);
  }
  for (let i = 0; i <= seg; i++) {
    const a = Math.PI + (i / seg) * Math.PI;
    pts.push([cx + Math.cos(a) * r, cz - half + Math.sin(a) * r]);
  }
  return pts;
}
function flatRect(x1, z1, x2, z2, material, y, receive = true) {
  const w = Math.abs(x2 - x1), d = Math.abs(z2 - z1);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
  m.rotation.x = -Math.PI / 2;
  m.position.set((x1 + x2) / 2, y, (z1 + z2) / 2);
  m.receiveShadow = receive;
  return m;
}
function addBox(parent, w, h, d, mat, x, y, z, cast = true, receive = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = cast; m.receiveShadow = receive;
  parent.add(m);
  return m;
}
// 环形扇区（用于弧形阶梯看台）：r0/r1 为内外半径，角度按 XZ 平面弧度
function addAnnularSector(parent, cx, cz, r0, r1, a0, a1, height, material, y = 0, seg = 40, cast = true, receive = true) {
  const pts = [];
  for (let i = 0; i <= seg; i++) {
    const a = a0 + (a1 - a0) * i / seg;
    pts.push([cx + Math.cos(a) * r1, cz + Math.sin(a) * r1]);
  }
  for (let i = seg; i >= 0; i--) {
    const a = a0 + (a1 - a0) * i / seg;
    pts.push([cx + Math.cos(a) * r0, cz + Math.sin(a) * r0]);
  }
  const geo = new THREE.ExtrudeGeometry(shapeFromXZ(pts), { depth: height, bevelEnabled: false, curveSegments: 1 });
  geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, material);
  m.position.y = y;
  m.castShadow = cast; m.receiveShadow = receive;
  parent.add(m);
  return m;
}
// 两点之间的圆杆（栏杆、斜撑）
function addRod(parent, p1, p2, radius, material, cast = true) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 7), material);
  rod.position.copy(p1).add(p2).multiplyScalar(0.5);
  rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  rod.castShadow = cast; rod.receiveShadow = true;
  parent.add(rod);
  return rod;
}

/* ============================================================
   4. 世界：地形、道路、周边体量
   ============================================================ */
const worldRoot = new THREE.Group();
scene.add(worldRoot);

const PICKABLES = [];
function tagPickable(root, key) {
  root.traverse(o => {
    if (o.isMesh) {
      o.userData.infoKey = key;
      PICKABLES.push(o);
    }
  });
}

function buildBaseTerrain() {
  // 大底板
  const base = new THREE.Mesh(new THREE.CircleGeometry(560, 84), std(0xE8E2D7, { roughness: 1 }));
  base.rotation.x = -Math.PI / 2;
  base.position.y = -0.22;
  base.receiveShadow = true;
  worldRoot.add(base);

  // 柔和的同心“等高线”铺地，增加模型台座感
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xD8D1C5, transparent: true, opacity: 0.34 });
  for (const r of [138, 175, 220, 285, 350, 430, 505]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.9, 96), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.18;
    worldRoot.add(ring);
  }
}

function addRoadX(z, width, x1, x2, opts = {}) {
  const len = x2 - x1, xc = (x1 + x2) / 2;
  const g = new THREE.Group();
  const road = flatRect(x1, z - width / 2, x2, z + width / 2, opts.light ? MAT.asphaltLight : MAT.asphalt, 0.025);
  g.add(road);
  // 人行道
  const swW = 2.4, swH = 0.14;
  addBox(g, len, swH, swW, MAT.sidewalk, xc, swH / 2, z - width / 2 - swW / 2, false, true);
  addBox(g, len, swH, swW, MAT.sidewalk, xc, swH / 2, z + width / 2 + swW / 2, false, true);
  // 中央双黄线
  for (const off of [-0.22, 0.22]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.11), MAT.yellowLine);
    m.rotation.x = -Math.PI / 2; m.position.set(xc, 0.045, z + off); g.add(m);
  }
  // 车道虚线
  const lanes = opts.lanes || (width >= 18 ? 5 : 3);
  const laneW = width / lanes;
  for (let l = 1; l < lanes; l++) {
    if (l === lanes / 2) continue;
    const zz = z - width / 2 + l * laneW;
    for (let x = x1 + 3; x < x2 - 3; x += 9) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.11), MAT.lineSoft);
      dash.rotation.x = -Math.PI / 2; dash.position.set(x + 1.9, 0.047, zz); g.add(dash);
    }
  }
  worldRoot.add(g);
}

function addRoadZ(x, width, z1, z2, opts = {}) {
  const len = z2 - z1, zc = (z1 + z2) / 2;
  const g = new THREE.Group();
  g.add(flatRect(x - width / 2, z1, x + width / 2, z2, opts.light ? MAT.asphaltLight : MAT.asphalt, 0.025));
  const swW = 2.4, swH = 0.14;
  addBox(g, swW, swH, len, MAT.sidewalk, x - width / 2 - swW / 2, swH / 2, zc, false, true);
  addBox(g, swW, swH, len, MAT.sidewalk, x + width / 2 + swW / 2, swH / 2, zc, false, true);
  for (const off of [-0.22, 0.22]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.11, len), MAT.yellowLine);
    m.rotation.x = -Math.PI / 2; m.position.set(x + off, 0.045, zc); g.add(m);
  }
  const lanes = opts.lanes || (width >= 20 ? 5 : 3);
  const laneW = width / lanes;
  for (let l = 1; l < lanes; l++) {
    if (l === lanes / 2) continue;
    const xx = x - width / 2 + l * laneW;
    for (let z = z1 + 3; z < z2 - 3; z += 9) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 3.8), MAT.lineSoft);
      dash.rotation.x = -Math.PI / 2; dash.position.set(xx, 0.047, z + 1.9); g.add(dash);
    }
  }
  worldRoot.add(g);
}

function addCrosswalk(x, z, acrossX, count = 8) {
  // acrossX=true: 斑马线横跨一条南北向道路，条纹沿 x 方向排列
  const g = new THREE.Group();
  if (acrossX) {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 0.6), MAT.lineWhite);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.055, z + (i - (count - 1) / 2) * 1.05);
      g.add(m);
    }
  } else {
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 4.2), MAT.lineWhite);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x + (i - (count - 1) / 2) * 1.05, 0.055, z);
      g.add(m);
    }
  }
  worldRoot.add(g);
}

/* ---------- 低细节周边住宅 ---------- */
function createContextSlab({ x, z, w, d, floors, color = 0xE3DED5, roofColor = 0xCDC7BC, rot = 0 }) {
  const g = new THREE.Group();
  const h = floors * 3.05;
  const lenX = w, lenZ = d;
  const mSideX = facadeMaterial(lenZ, floors, 'context');
  const mSideZ = facadeMaterial(lenX, floors, 'context');
  const roofM = std(roofColor, { roughness: 0.95 });
  const mats = [mSideX, mSideX, roofM, roofM, mSideZ, mSideZ];
  const core = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats);
  core.position.y = h / 2;
  core.castShadow = false; core.receiveShadow = true;
  g.add(core);
  // 屋顶挑板与设备盒
  addBox(g, w + 1.6, 0.35, d + 1.6, MAT.whiteWarm, 0, h + 0.1, 0, false, true);
  addBox(g, w * 0.22, 1.5, d * 0.35, MAT.roofDeckDark, -w * 0.18, h + 0.85, 0, false, true);
  addBox(g, w * 0.14, 1.1, d * 0.25, MAT.roofDeckDark, w * 0.24, h + 0.65, 0, false, true);
  g.position.set(x, 0.05, z);
  g.rotation.y = rot;
  worldRoot.add(g);
  return g;
}

/* ---------- 生研所：只用一片密林示意（西北侧约 1 km，位于北门向左/西方向） ---------- */
function buildShengyansuoGrove() {
  const x0 = -314, x1 = -190, z0 = -158, z1 = -42;
  const groundMat = std(0xAEC2A0, { roughness: 1 });
  worldRoot.add(flatRect(x0, z0, x1, z1, groundMat, 0.022, false));
  // 林下深浅不同的草地斑块与一条林缘小径
  worldRoot.add(flatRect(x0 + 9, z0 + 10, x1 - 10, z1 - 12, std(0xA4B996, { roughness: 1 }), 0.027, false));
  worldRoot.add(flatRect(x1 - 42, -92, x1 + 2, -87.2, std(0xD8D0C0, { roughness: 1 }), 0.034, false));
  worldRoot.add(flatRect(x0 + 24, -112, x1 - 24, -107.5, std(0xCFC7B7, { roughness: 1 }), 0.034, false));

  let seed = 20261219;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const items = [];
  for (let gx = x0 + 5; gx <= x1 - 4; gx += 6.8) {
    for (let gz = z0 + 5; gz <= z1 - 4; gz += 7.0) {
      const x = gx + (rand() - 0.5) * 3.5;
      const z = gz + (rand() - 0.5) * 3.5;
      const edge = Math.min(x - x0, x1 - x, z - z0, z1 - z);
      if (edge < 9 && rand() < 0.4) continue;
      items.push({ x, z, s: 0.95 + rand() * 0.5, rot: rand() * 6.28, c: Math.floor(rand() * 5) });
    }
  }
  const count = items.length;
  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.27, 2.6, 6);
  const crownGeo = new THREE.IcosahedronGeometry(1.95, 1);
  const crownGeoB = new THREE.DodecahedronGeometry(1.35, 0);
  const crownMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.96, flatShading: true });
  const trunkMesh = new THREE.InstancedMesh(trunkGeo, MAT.trunk, count);
  const crownA = new THREE.InstancedMesh(crownGeo, crownMat, count);
  const crownB = new THREE.InstancedMesh(crownGeoB, crownMat, count);
  trunkMesh.castShadow = false; crownA.castShadow = false; crownB.castShadow = false;
  trunkMesh.receiveShadow = true; crownA.receiveShadow = true; crownB.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  const palette = [0x4F7F52, 0x5C8B5A, 0x47774E, 0x689764, 0x548457];
  items.forEach((p, i) => {
    const s = p.s;
    dummy.position.set(p.x, 1.3 * s, p.z); dummy.rotation.set(0, p.rot, 0); dummy.scale.set(s, s, s);
    dummy.updateMatrix(); trunkMesh.setMatrixAt(i, dummy.matrix);
    dummy.position.set(p.x, 4.1 * s, p.z); dummy.rotation.set(0.18, p.rot, 0.12); dummy.scale.set(1.18 * s, 0.95 * s, 1.12 * s);
    dummy.updateMatrix(); crownA.setMatrixAt(i, dummy.matrix); crownA.setColorAt(i, col.setHex(palette[p.c]));
    dummy.position.set(p.x + 1.05 * s, 3.7 * s, p.z - 0.35 * s); dummy.rotation.set(0.4, p.rot + 1.2, 0.2); dummy.scale.setScalar(0.95 * s);
    dummy.updateMatrix(); crownB.setMatrixAt(i, dummy.matrix); crownB.setColorAt(i, col.setHex(palette[(p.c + 2) % palette.length]));
  });
  trunkMesh.instanceMatrix.needsUpdate = true; crownA.instanceMatrix.needsUpdate = true; crownB.instanceMatrix.needsUpdate = true;
  if (crownA.instanceColor) crownA.instanceColor.needsUpdate = true;
  if (crownB.instanceColor) crownB.instanceColor.needsUpdate = true;
  worldRoot.add(trunkMesh, crownA, crownB);
}

function buildContext() {
  buildBaseTerrain();

  // 道路骨架
  addRoadZ(-80.6, 12, -180, 130, { lanes: 3 });        // 国恒街
  addRoadX(85.0, 20, -235, 478, { lanes: 5 });         // 泰吉路（向东延伸经过中学部南侧）
  addRoadZ(-170.0, 24, -200, 150, { lanes: 5, light: true }); // 国维街
  addRoadX(-83.8, 11, -235, 478, { lanes: 3 });        // 北侧支路（向东延伸经过中学部北侧）
  addRoadZ(88.0, 11, -180, 130, { lanes: 3 });         // 小学部与中学部之间的东侧规划路
  addRoadZ(452.0, 18, -180, 150, { lanes: 4 });        // 中学部东侧的城市道路

  addCrosswalk(-7.5, 85, false, 8);   // 泰吉路正对校门的斑马线
  addCrosswalk(-80.6, 86, true, 6);
  addCrosswalk(-170.0, 86, true, 8);
  addCrosswalk(-80.6, -82, true, 5);

  // 东侧中学部（在建）的 3D 方案预览由 buildMiddleSchool() 单独搭建，见 6b 节

  // 西侧：交子峯萃（紧挨学校西界，只隔一条国恒街）
  worldRoot.add(flatRect(-155.2, -68, -87.2, 68, std(0xDAD5CB, { roughness: 1 }), 0.02));
  // 沿国恒街的第一排贴着校园西界，让“紧挨”关系一眼可见
  createContextSlab({ x: -98.2, z: -44, w: 14, d: 38, floors: 10 });
  createContextSlab({ x: -98.2, z: -4, w: 14, d: 36, floors: 10 });
  createContextSlab({ x: -98.2, z: 34, w: 14, d: 40, floors: 9 });
  createContextSlab({ x: -122, z: -44, w: 18, d: 38, floors: 9 });
  createContextSlab({ x: -122, z: -4, w: 18, d: 36, floors: 9 });
  createContextSlab({ x: -122, z: 34, w: 18, d: 40, floors: 8 });
  createContextSlab({ x: -146, z: -30, w: 14, d: 50, floors: 10 });
  createContextSlab({ x: -146, z: 32, w: 14, d: 44, floors: 9 });

  // 北侧：西派交子（隔北侧支路正对学校北面）
  worldRoot.add(flatRect(-138, -149, -6, -93.5, std(0xDDD7CD, { roughness: 1 }), 0.02));
  createContextSlab({ x: -121, z: -104.5, w: 28, d: 11, floors: 10 });
  createContextSlab({ x: -88, z: -104.5, w: 26, d: 11, floors: 10 });
  createContextSlab({ x: -56, z: -104.5, w: 28, d: 11, floors: 9 });
  createContextSlab({ x: -26, z: -104.5, w: 22, d: 11, floors: 9 });
  createContextSlab({ x: -112, z: -128, w: 36, d: 11, floors: 10 });
  createContextSlab({ x: -72, z: -128, w: 30, d: 11, floors: 10 });
  createContextSlab({ x: -34, z: -128, w: 32, d: 11, floors: 9 });
  // 东北角公园与少量体量
  worldRoot.add(flatRect(50, -154, 118, -98, std(0xBFD0AE, { roughness: 1 }), 0.02));
  createContextSlab({ x: 82, z: -128, w: 12, d: 40, floors: 8, rot: Math.PI / 2 });
  createContextSlab({ x: 142, z: -124, w: 34, d: 13, floors: 9 });
  createContextSlab({ x: 146, z: -106, w: 26, d: 10, floors: 7 });

  // 南侧：万科朗拾交子（邻）
  worldRoot.add(flatRect(-74, 105, 62, 168, std(0xDCD6CB, { roughness: 1 }), 0.02));
  createContextSlab({ x: -44, z: 122, w: 42, d: 13, floors: 10 });
  createContextSlab({ x: 4, z: 122, w: 34, d: 13, floors: 10 });
  createContextSlab({ x: -41, z: 146, w: 42, d: 13, floors: 11 });
  createContextSlab({ x: 6, z: 146, w: 34, d: 13, floors: 10 });

  // 西北侧远处：生研所，只用一片密林示意（北门出去一直往左）
  buildShengyansuoGrove();

  // 远处少量背景体量（东、南）
  createContextSlab({ x: 130, z: 132, w: 38, d: 16, floors: 9 });
  createContextSlab({ x: 150, z: 154, w: 30, d: 13, floors: 8 });
}

/* ============================================================
   5. 树木、人物、车辆
   ============================================================ */
const TREE_COLORS = [0x6F905D, 0x7C9E63, 0x5F8758, 0x84A468, 0x6A8D5F];
const treeGeoCache = {
  trunk: new THREE.CylinderGeometry(0.18, 0.3, 2.8, 7),
  crownA: new THREE.IcosahedronGeometry(1.85, 1),
  crownB: new THREE.DodecahedronGeometry(1.35, 0)
};
function makeTree(scale = 1, variant = 0, simple = false) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(treeGeoCache.trunk, MAT.trunk);
  trunk.position.y = 1.4; trunk.castShadow = !simple; trunk.receiveShadow = true;
  g.add(trunk);
  const color = TREE_COLORS[((Math.round(variant) % TREE_COLORS.length) + TREE_COLORS.length) % TREE_COLORS.length];
  const crownMat = std(color, { roughness: 0.95, flatShading: true });
  const s = scale;
  const parts = simple ? [
    [0, 3.9, 0, 1.0], [0.7, 3.4, 0.25, 0.72]
  ] : [
    [0, 4.0, 0, 1.0], [1.05, 3.45, 0.25, 0.72], [-0.85, 3.55, -0.3, 0.68], [0.15, 4.85, -0.2, 0.6]
  ];
  parts.forEach(([x, y, z, sc], i) => {
    const geo = i === 0 ? treeGeoCache.crownA : treeGeoCache.crownB;
    const m = new THREE.Mesh(geo, crownMat);
    m.position.set(x, y, z);
    m.scale.setScalar(sc);
    m.rotation.set(i * 0.7, i * 1.3, i * 0.4);
    m.castShadow = !simple; m.receiveShadow = true;
    g.add(m);
  });
  g.scale.setScalar(scale);
  return g;
}

function addTree(x, z, scale = 1, variant = 0, y = 0.05, simple = false) {
  const t = makeTree(scale, variant, simple);
  t.position.set(x, y, z);
  worldRoot.add(t);
  return t;
}

const PEOPLE_COLORS = [0xE35B4A, 0xF0B43F, 0x3A78D4, 0x4E9B77, 0xEFEADF, 0xD77995, 0x7763C7, 0xF08C45];
function makePerson(color, scale = 1) {
  const g = new THREE.Group();
  const bodyMat = std(color, { roughness: 0.82 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.23, 0.58, 4, 8), bodyMat);
  body.position.y = 0.84; body.castShadow = true;
  g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8), MAT.skin);
  head.position.y = 1.48; head.castShadow = true;
  g.add(head);
  const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.45, 7), std(0x3E4A55, { roughness: 0.9 }));
  legs.position.y = 0.22; legs.castShadow = true;
  g.add(legs);
  g.scale.setScalar(scale);
  return g;
}

const runners = [];
function addRunners() {
  // 跑道中心线：outer w=62,l=136; inner w=44,l=118 → 中线 w=53,l=127
  const w = 53, l = 127, cx = 32, cz = -1;
  const r = w / 2, half = (l - w) / 2;
  const straight = 2 * half, arc = Math.PI * r;
  const total = straight * 2 + arc * 2;
  const pointAt = (s) => {
    s = ((s % total) + total) % total;
    if (s < straight) return [cx + r, cz - half + s];
    s -= straight;
    if (s < arc) { const a = s / r; return [cx + Math.cos(a) * r, cz + half + Math.sin(a) * r]; }
    s -= arc;
    if (s < straight) return [cx - r, cz + half - s];
    s -= straight;
    const a = Math.PI + s / r;
    return [cx + Math.cos(a) * r, cz - half + Math.sin(a) * r];
  };
  const specs = [
    [3, 3.3, 0.86], [50, 2.8, 0.95], [108, 3.6, 0.82], [152, 3.0, 0.9],
    [214, 3.4, 0.88], [270, 2.7, 0.94], [318, 3.1, 0.84]
  ];
  specs.forEach(([s, speed, scale], i) => {
    const p = makePerson(PEOPLE_COLORS[i % PEOPLE_COLORS.length], scale);
    const [x, z] = pointAt(s);
    p.position.set(x, Y0 + 0.17, z);
    const holder = new THREE.Group();
    holder.add(p);
    worldRoot.add(holder);
    runners.push({ holder, s, speed, total, scale, pointAt });
  });
}

function addStaticPeople() {
  const positions = [
    // 足球场
    [28, -20, 0.04, 0.92], [36, -8, 0.82, 1.0], [24, 2, 0.9, 0.86], [41, -24, 2.0, 0.88],
    // 篮球场
    [22, 26, 0.4, 0.95], [24, 34, 2.1, 0.9], [42, 31, 0.9, 0.9], [40, 40, 3.0, 0.86],
    // 看台前
    [31, -43, 0.1, 0.9], [37, -42, 2.6, 0.9],
    // 南院中庭
    [-35, 21, 0.5, 0.95], [-42, 33, 1.8, 0.9], [-29, 31, 0.2, 0.88], [-37, 39, 2.7, 0.9],
    // 北院中庭
    [-40, -44, 1.1, 0.9], [-33, -39, 0.3, 0.9], [-45, -34, 2.2, 0.86],
    // 校门广场
    [-4, 69, 0.4, 0.9], [3, 68.5, 2.4, 0.86], [-13, 67, 1.2, 0.92],
    // 西侧入口
    [-62, -16, 0.3, 0.9], [-59, -10, 2.4, 0.88],
    // 图书馆平台
    [-3, -31, 1.0, 0.86], [2, -28, 2.6, 0.86]
  ];
  positions.forEach(([x, z, ry, sc], i) => {
    const p = makePerson(PEOPLE_COLORS[(i + 2) % PEOPLE_COLORS.length], sc);
    p.position.set(x, Y0 + 0.1, z);
    p.rotation.y = ry;
    worldRoot.add(p);
  });
}

function makeCar(color) {
  const g = new THREE.Group();
  const bodyMat = std(color, { roughness: 0.45, metalness: 0.2 });
  addBox(g, 4.1, 0.72, 1.82, bodyMat, 0, 0.72, 0, true, true);
  addBox(g, 4.25, 0.18, 1.9, std(0x2E3538, { roughness: 0.5 }), 0, 0.42, 0, true, true);
  // 座舱
  const cabin = addBox(g, 2.15, 0.64, 1.62, std(0x334754, { roughness: 0.2, metalness: 0.25 }), -0.15, 1.36, 0, true, true);
  addBox(g, 2.0, 0.14, 1.68, bodyMat, -0.15, 1.72, 0, true, true);
  // 轮子
  const wheelMat = std(0x24282A, { roughness: 0.9 });
  for (const wx of [-1.3, 1.3]) for (const wz of [-0.9, 0.9]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.22, 12), wheelMat);
    w.rotation.x = Math.PI / 2;
    w.position.set(wx, 0.38, wz);
    g.add(w);
  }
  return g;
}

const movingCars = [];
function addCars() {
  const carColors = [0xF1EFE9, 0x2F4A64, 0xC4473B, 0x99A3A4, 0xE6D6B8, 0x40545B];
  // 路边停放
  const parked = [
    [-75.8, 44, Math.PI / 2, 0], [-75.8, 33, Math.PI / 2, 1], [-75.8, 22, Math.PI / 2, 2],
    [-84.5, -44, Math.PI / 2, 3], [-84.5, 4, Math.PI / 2, 4],
    [24, 92.0, 0, 1], [35, 92.0, 0, 5], [-28, 92.0, 0, 4],
    [-161.5, 16, Math.PI / 2, 0], [-161.5, -14, Math.PI / 2, 3]
  ];
  parked.forEach(([x, z, ry, ci]) => {
    const c = makeCar(carColors[ci]);
    c.position.set(x, 0.03, z);
    c.rotation.y = ry;
    worldRoot.add(c);
  });
  // 行驶中的车
  const moving = [
    { axis: 'x', lane: 80.8, from: -230, to: 200, speed: 11.5, color: 0xF1EFE9 },
    { axis: 'x', lane: 89.2, from: 200, to: -230, speed: 9.4, color: 0x3A5266 },
    { axis: 'z', lane: -166.0, from: -190, to: 140, speed: 12.5, color: 0xC4473B },
    { axis: 'z', lane: -174.0, from: 140, to: -190, speed: 10.8, color: 0xD8D2C4 }
  ];
  moving.forEach((m, i) => {
    const c = makeCar(m.color);
    c.rotation.y = m.axis === 'x' ? (m.to > m.from ? 0 : Math.PI) : (m.to > m.from ? -Math.PI / 2 : Math.PI / 2);
    worldRoot.add(c);
    const span = Math.abs(m.to - m.from);
    movingCars.push({ car: c, ...m, span, t: span * (0.12 + i * 0.23) });
  });
}

function addStreetTrees() {
  // 国恒街两侧（西侧行道树贴着交子峯萃临街一侧）
  const westZ = [-66, -52, -38, -24, -10, 4, 18, 32, 46, 60];
  westZ.forEach((z, i) => {
    addTree(-88.9, z, 0.9 + (i % 3) * 0.06, i, 0.14, true);
    if (z < -8 || z > 2) addTree(-73.6, z, 0.82 + (i % 2) * 0.08, i + 2, 0.14, true);
  });
  // 泰吉路两侧
  const southX = [-68, -54, -40, -26, -12, 12, 26, 40, 54];
  southX.forEach((x, i) => {
    addTree(x, 76.0, 0.88 + (i % 3) * 0.05, i + 1, 0.14, true);
  });
  const southX2 = [-60, -42, -24, 12, 30, 48, 66];
  southX2.forEach((x, i) => addTree(x, 94.4, 0.9, i + 3, 0.14, true));
  // 国维街两侧
  for (let z = -120; z <= 120; z += 22) {
    addTree(-156.4, z, 1.0 + ((z / 22) % 2) * 0.08, Math.abs(z / 22), 0.14, true);
    addTree(-185.4, z + 10, 1.0, Math.abs(z / 22) + 2, 0.14, true);
  }
  // 北侧支路
  for (let x = -60; x <= 70; x += 15) addTree(x, -92.0, 0.92, Math.abs(x / 15), 0.14, true);
  // 泰吉路东延段（中学部南侧）与两校之间规划路的行道树
  for (let x = 108; x <= 420; x += 20) {
    addTree(x, 76.0, 0.86 + ((x / 20) % 3) * 0.04, Math.abs(x / 10), 0.14, true);
    addTree(x, 94.4, 0.88, Math.abs(x / 10) + 2, 0.14, true);
  }
  for (const z of [-66, -46, -26, -6, 26, 46, 66]) {
    addTree(95.0, z, 0.82, Math.abs(z / 10), 0.14, true);
    addTree(437.2, z, 0.86, Math.abs(z / 10) + 1, 0.14, true);
  }
}

/* ============================================================
   6. 校园台地与操场
   ============================================================ */
const campusRoot = new THREE.Group();
scene.add(campusRoot);

const buildingsRoot = new THREE.Group();
buildingsRoot.position.y = Y0;

function buildSiteBase() {
  // 台地侧壁 + 顶面
  const shape = shapeFromXZ(SITE_POLY);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: Y0, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.18, bevelSegments: 2 });
  geo.rotateX(-Math.PI / 2);
  const topMat = std(0xE7E1D5, { roughness: 0.98 });
  const sideMat = std(0xD3CABC, { roughness: 0.96 });
  const base = new THREE.Mesh(geo, [topMat, sideMat]);
  base.position.y = 0;
  base.receiveShadow = true;
  base.castShadow = true;
  campusRoot.add(base);

  // 台地浅阴影边线
  const edgePts = SITE_POLY.map(([x, z]) => new THREE.Vector3(x, Y0 + 0.05, z));
  const edge = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(edgePts), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }));
  campusRoot.add(edge);
  const edgeLow = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(SITE_POLY.map(([x, z]) => new THREE.Vector3(x, 0.08, z))), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }));
  campusRoot.add(edgeLow);

  // 铺装分区
  campusRoot.add(flatRect(-71.5, -28, -50.5, -4.2, MAT.pavingWarm, Y0 + 0.025));     // 西入口广场
  campusRoot.add(flatRect(-50.5, -54, -23.5, -29, MAT.paving, Y0 + 0.025));        // 北院中庭
  campusRoot.add(flatRect(-50.5, -28.5, -28.5, -4.2, MAT.pavingLight, Y0 + 0.03)); // 中央庭院
  campusRoot.add(flatRect(-50.5, 9.5, -24, 42.5, MAT.paving, Y0 + 0.025));         // 南院中庭
  campusRoot.add(flatRect(-20, 62, 12, 74.5, MAT.pavingLight, Y0 + 0.03));         // 校门广场
  campusRoot.add(flatRect(-6, 62, 8, 74.5, MAT.pavingWarm, Y0 + 0.035));           // 入口引导铺装

  // 台地外围绿化带（东侧与东北角）
  const greenMat = MAT.lawn;
  campusRoot.add(flatRect(63.5, -58, 70.6, 67, greenMat, Y0 + 0.03));
  campusRoot.add(flatRect(36, -73.4, 63, -67.5, greenMat, Y0 + 0.03));
  campusRoot.add(flatRect(-71.3, -74.5, -3, -71.2, greenMat, Y0 + 0.03));

  // 中央林荫步道（西入口到操场）
  const pathMat = std(0xF1ECE2, { roughness: 0.96 });
  campusRoot.add(flatRect(-71.5, -19.5, -28.5, -15.5, pathMat, Y0 + 0.04));
  campusRoot.add(flatRect(-31.5, -54, -28.5, 42.5, pathMat, Y0 + 0.045));
  // 南院中庭彩色活动圆圈
  const circleMatA = std(0x6FA7DD, { roughness: 0.95 });
  const circleMatB = std(0xE1B15C, { roughness: 0.95 });
  const circleMatC = std(0xC97055, { roughness: 0.95 });
  [[-43, 17, 3.2, circleMatA], [-33, 36, 4.0, circleMatB], [-40, 37, 2.2, circleMatC], [-31.5, 15, 2.0, circleMatC]].forEach(([x, z, r, m]) => {
    const c = new THREE.Mesh(new THREE.CircleGeometry(r, 32), m);
    c.rotation.x = -Math.PI / 2; c.position.set(x, Y0 + 0.055, z); c.receiveShadow = true;
    campusRoot.add(c);
  });
  // 北院中庭的一小块蓝色活动场地
  campusRoot.add(flatRect(-45, -50.5, -33, -41.5, std(0x9CBFD9, { roughness: 0.95 }), Y0 + 0.05));
  const stripeMat = std(0xF5F1E8, { roughness: 0.95 });
  for (let i = 0; i < 4; i++) campusRoot.add(flatRect(-44.2 + i * 3.0, -50.2, -43.4 + i * 3.0, -41.8, stripeMat, Y0 + 0.06));
}


function buildFieldPodium() {
  // 二层平台：把蓝色跑道、足球场、篮球场和看台整体托起来的一层建筑
  const px1 = 0.3, px2 = 65.9, pz1 = -71.9, pz2 = 69.7;
  const w = px2 - px1, d = pz2 - pz1, cx = (px1 + px2) / 2, cz = (pz1 + pz2) / 2;

  // 主体：一层高的圆角白色基座
  const body = new THREE.Mesh(roundedSlabGeo(w, d, 10, PODIUM_H), MAT.whiteWarm);
  body.position.set(cx, Y0 + PODIUM_H / 2, cz);
  body.castShadow = true; body.receiveShadow = true;
  campusRoot.add(body);

  // 台面铺装（操场与平台边缘之间的浅色环形空地）
  const deck = new THREE.Mesh(roundedSlabGeo(w + 0.24, d + 0.24, 10, 0.16), MAT.pavingLight);
  deck.position.set(cx, FIELD_BASE - 0.06, cz);
  deck.receiveShadow = true;
  campusRoot.add(deck);

  // 首层立面：南、东、北和西侧朝中庭的一段用窗墙（其余被建筑和退台挡住）
  const fh = 3.25, fy = Y0 + 2.75;
  const addFacade = (width, x, z, rotY) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(width, fh), facadeMaterial(width, 1, 'teach'));
    m.position.set(x, fy, z); m.rotation.y = rotY; m.receiveShadow = true; campusRoot.add(m);
  };
  addFacade(w - 16, cx, pz2 + 0.035, 0);                 // 南立面（朝泰吉路）
  addFacade(d - 16, px2 + 0.035, cz, Math.PI / 2);       // 东立面（朝东侧绿带）
  addFacade(w - 14, cx, pz1 - 0.035, Math.PI);           // 北立面
  addFacade(60, px1 - 0.035, -36, -Math.PI / 2);         // 西立面（朝中央庭院）

  // 腰线和顶部压顶
  const beltY = Y0 + PODIUM_H * 0.52;
  addBox(campusRoot, w + 0.7, 0.26, 0.5, MAT.white, cx, beltY, pz2 + 0.08, false, true);
  addBox(campusRoot, w + 0.7, 0.26, 0.5, MAT.white, cx, beltY, pz1 - 0.08, false, true);
  addBox(campusRoot, 0.5, 0.26, d + 0.7, MAT.white, px2 + 0.08, beltY, cz, false, true);
  addBox(campusRoot, 0.5, 0.26, d + 0.7, MAT.white, px1 - 0.08, beltY, cz, false, true);

  // 平台四周的女墙
  const parY = FIELD_BASE + 0.3;
  addBox(campusRoot, w + 0.45, 0.6, 0.42, MAT.whiteWarm, cx, parY, pz2 + 0.03, true, true);
  addBox(campusRoot, w + 0.45, 0.6, 0.42, MAT.whiteWarm, cx, parY, pz1 - 0.03, true, true);
  addBox(campusRoot, 0.42, 0.6, d + 0.45, MAT.whiteWarm, px2 + 0.03, parY, cz, true, true);
  addBox(campusRoot, 0.42, 0.6, d + 0.45, MAT.whiteWarm, px1 - 0.03, parY, cz, true, true);

  // 女儿墙上的金属栏杆：能明显读出场地位于“二层平台”
  const railTop = FIELD_BASE + 0.6 + 0.95;
  const addRailRun = (x1, z1, x2, z2) => {
    addRod(campusRoot, new THREE.Vector3(x1, railTop, z1), new THREE.Vector3(x2, railTop, z2), 0.045, MAT.metal, false);
    addRod(campusRoot, new THREE.Vector3(x1, railTop - 0.46, z1), new THREE.Vector3(x2, railTop - 0.46, z2), 0.032, MAT.metal, false);
    const len = Math.hypot(x2 - x1, z2 - z1);
    const n = Math.max(2, Math.round(len / 4.4));
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x1 + (x2 - x1) * t, z = z1 + (z2 - z1) * t;
      addRod(campusRoot, new THREE.Vector3(x, FIELD_BASE + 0.6, z), new THREE.Vector3(x, railTop, z), 0.038, MAT.metal, false);
    }
  };
  addRailRun(px1 + 0.2, pz2 + 0.05, px2 - 0.2, pz2 + 0.05); // 南
  addRailRun(px1 + 0.2, pz1 - 0.05, px2 - 0.2, pz1 - 0.05); // 北
  addRailRun(px2 + 0.05, pz1 + 0.2, px2 + 0.05, pz2 - 0.2); // 东
  addRailRun(px1 - 0.05, pz1 + 0.2, px1 - 0.05, pz2 - 0.2); // 西

  // 东侧与北侧女儿墙内侧的紫叶花池（呼应效果图外围的紫色花带）
  const plA = std(0x8E6A88, { roughness: 0.95 });
  const plB = std(0xA7829D, { roughness: 0.95 });
  for (const [px, pz, lw, ld] of [[px2 - 1.25, -36, 1.1, 22], [px2 - 1.25, 28, 1.1, 22], [34, pz1 + 1.25, 26, 1.1]]) {
    addBox(campusRoot, lw, 0.56, ld, plA, px, FIELD_BASE + 0.3, pz, true, true);
    addBox(campusRoot, lw - 0.16, 0.08, ld - 0.16, plB, px, FIELD_BASE + 0.61, pz, false, true);
  }

  // 西侧的大台阶：从中央庭院直接走上二层操场
  const stairW = 12, stairZ = 1.6, steps = 13, rise = PODIUM_H / steps, tread = 0.42;
  const stepMat = std(0xEDE7DC, { roughness: 0.9 });
  for (let k = 0; k < steps; k++) {
    const top = FIELD_BASE - (k + 1) * rise;
    const x2 = px1 - k * tread, x1 = x2 - tread;
    const h = top - Y0;
    if (h > 0.04) addBox(campusRoot, tread + 0.02, h, stairW, stepMat, (x1 + x2) / 2, Y0 + h / 2, stairZ, true, true);
  }
  // 台阶两侧的金属扶手和立柱
  const stairFootX = px1 - steps * tread;
  for (const zz of [stairZ - stairW / 2 - 0.14, stairZ + stairW / 2 + 0.14]) {
    addRod(campusRoot, new THREE.Vector3(stairFootX, Y0 + 0.95, zz), new THREE.Vector3(px1, FIELD_BASE + 0.95, zz), 0.05, MAT.metal, true);
    for (const f of [0, 0.25, 0.5, 0.75, 1]) {
      const x = stairFootX + (px1 - stairFootX) * f, y = Y0 + (FIELD_BASE - Y0) * f;
      addRod(campusRoot, new THREE.Vector3(x, y, zz), new THREE.Vector3(x, y + 0.95, zz), 0.04, MAT.metal, true);
    }
  }
  // 台阶脚下的落脚铺地
  campusRoot.add(flatRect(stairFootX - 2.2, stairZ - stairW / 2, stairFootX, stairZ + stairW / 2, MAT.pavingWarm, Y0 + 0.035));
}

function buildField() {
  const cx = 32, cz = -1;
  const outer = { w: 62, l: 136 };
  const inner = { w: 44, l: 118 };

  // 跑道（蓝色环形）
  const trackShape = shapeFromXZ(stadiumPointsXZ(cx, cz, outer.w, outer.l));
  trackShape.holes.push(pathFromXZ(stadiumPointsXZ(cx, cz, inner.w, inner.l)));
  const trackGeo = new THREE.ExtrudeGeometry(trackShape, { depth: 0.12, bevelEnabled: false, curveSegments: 6 });
  trackGeo.rotateX(-Math.PI / 2);
  const track = new THREE.Mesh(trackGeo, MAT.track);
  track.position.y = FIELD_BASE + 0.02;
  track.receiveShadow = true;
  campusRoot.add(track);

  // 内场草地
  const innerPts = stadiumPointsXZ(cx, cz, inner.w - 0.2, inner.l - 0.2);
  const infieldGeo = new THREE.ExtrudeGeometry(shapeFromXZ(innerPts), { depth: 0.08, bevelEnabled: false });
  infieldGeo.rotateX(-Math.PI / 2);
  const infield = new THREE.Mesh(infieldGeo, MAT.field);
  infield.position.y = FIELD_BASE + 0.07;
  infield.receiveShadow = true;
  campusRoot.add(infield);

  // 跑道分道线（可见细白线）
  const laneLineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.62 });
  for (const w of [46.3, 50.6, 54.9, 59.2]) {
    const l = 118 + (w - 44) * (136 - 118) / (62 - 44);
    const pts = stadiumPointsXZ(cx, cz, w, l).map(([x, z]) => new THREE.Vector3(x, FIELD_BASE + 0.155, z));
    campusRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), laneLineMat));
  }
  const outerEdgePts = stadiumPointsXZ(cx, cz, outer.w, outer.l).map(([x, z]) => new THREE.Vector3(x, FIELD_BASE + 0.16, z));
  campusRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(outerEdgePts), laneLineMat));
  const innerEdgePts = stadiumPointsXZ(cx, cz, inner.w, inner.l).map(([x, z]) => new THREE.Vector3(x, FIELD_BASE + 0.16, z));
  campusRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(innerEdgePts), laneLineMat));

  // 起点线
  const startLine = flatRect(cx + 21.4, 18.2, cx + 31.0, 18.65, MAT.lineWhite, FIELD_BASE + 0.168);
  campusRoot.add(startLine);

  // ---------- 小足球场（内场中部偏北） ----------
  const fx1 = 15.2, fx2 = 48.8, fz1 = -33.5, fz2 = 13.5;
  const fw = fx2 - fx1;
  // 修剪条纹
  let stripe = 0;
  for (let z = fz1; z < fz2; z += 3.0) {
    const zEnd = Math.min(fz2, z + 3.0);
    campusRoot.add(flatRect(fx1, z, fx2, zEnd, stripe % 2 === 0 ? MAT.fieldLight : MAT.fieldDark, FIELD_BASE + 0.158));
    stripe++;
  }
  const lineY = FIELD_BASE + 0.17;
  const lineW = 0.14;
  // 边线
  campusRoot.add(flatRect(fx1, fz1, fx2, fz1 + lineW, MAT.lineWhite, lineY));
  campusRoot.add(flatRect(fx1, fz2 - lineW, fx2, fz2, MAT.lineWhite, lineY));
  campusRoot.add(flatRect(fx1, fz1, fx1 + lineW, fz2, MAT.lineWhite, lineY));
  campusRoot.add(flatRect(fx2 - lineW, fz1, fx2, fz2, MAT.lineWhite, lineY));
  // 中线与中圈
  const midZ = (fz1 + fz2) / 2;
  campusRoot.add(flatRect(fx1, midZ - lineW / 2, fx2, midZ + lineW / 2, MAT.lineWhite, lineY));
  const circlePts = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    circlePts.push(new THREE.Vector3((fx1 + fx2) / 2 + Math.cos(a) * 5.2, lineY + 0.005, midZ + Math.sin(a) * 5.2));
  }
  campusRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(circlePts), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })));
  // 禁区
  for (const top of [true, false]) {
    const bz = top ? fz1 : fz2;
    const dir = top ? 1 : -1;
    const bx1 = 25.5, bx2 = 38.5, bd = 8.0;
    const zA = Math.min(bz, bz + dir * bd), zB = Math.max(bz, bz + dir * bd);
    campusRoot.add(flatRect(bx1, zA, bx2, zA + lineW, MAT.lineWhite, lineY));
    campusRoot.add(flatRect(bx1, zB - lineW, bx2, zB, MAT.lineWhite, lineY));
    campusRoot.add(flatRect(bx1, zA, bx1 + lineW, zB, MAT.lineWhite, lineY));
    campusRoot.add(flatRect(bx2 - lineW, zA, bx2, zB, MAT.lineWhite, lineY));
    // 球门
    const gz = top ? fz1 + 0.35 : fz2 - 0.35;
    const postMat = MAT.white;
    for (const gx of [29.2, 34.8]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.0, 8), postMat);
      post.position.set(gx, lineY + 1.0, gz); post.castShadow = true; campusRoot.add(post);
    }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 5.6, 8), postMat);
    bar.rotation.z = Math.PI / 2; bar.position.set(32, lineY + 2.0, gz); bar.castShadow = true; campusRoot.add(bar);
  }

  // ---------- 两片篮球场（内场偏南） ----------
  const courtMaterial = MAT.court;
  for (const ccx of [22.2, 41.8]) {
    const cw = 13.2, cl = 23.0, czc = 31.7;
    const x1 = ccx - cw / 2, x2 = ccx + cw / 2, z1 = czc - cl / 2, z2 = czc + cl / 2;
    campusRoot.add(flatRect(x1, z1, x2, z2, courtMaterial, FIELD_BASE + 0.162));
    const cy = FIELD_BASE + 0.174;
    campusRoot.add(flatRect(x1, z1, x2, z1 + lineW, MAT.lineWhite, cy));
    campusRoot.add(flatRect(x1, z2 - lineW, x2, z2, MAT.lineWhite, cy));
    campusRoot.add(flatRect(x1, z1, x1 + lineW, z2, MAT.lineWhite, cy));
    campusRoot.add(flatRect(x2 - lineW, z1, x2, z2, MAT.lineWhite, cy));
    campusRoot.add(flatRect(x1, czc - lineW / 2, x2, czc + lineW / 2, MAT.lineWhite, cy));
    // 中圈 + 罚球圈（简化）
    for (const [r, zz] of [[1.8, czc], [1.8, z1 + 5.6], [1.8, z2 - 5.6]]) {
      const pts = [];
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        pts.push(new THREE.Vector3(ccx + Math.cos(a) * r, cy + 0.005, zz + Math.sin(a) * r));
      }
      campusRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 })));
    }
    // 篮板 + 篮筐
    for (const end of [-1, 1]) {
      const hz = end < 0 ? z1 + 1.0 : z2 - 1.0;
      const board = addBox(campusRoot, 2.1, 1.15, 0.08, MAT.white, ccx, cy + 2.55, hz + end * 0.35, true, true);
      board.rotation.x = 0;
      // 篮筐
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.045, 8, 18), std(0xE76437, { roughness: 0.5 }));
      rim.rotation.x = Math.PI / 2; rim.position.set(ccx, cy + 2.25, hz - end * 0.08); campusRoot.add(rim);
      // 篮架
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 2.7, 8), MAT.metal);
      post.position.set(ccx, cy + 1.35, hz + end * 0.7); post.castShadow = true; campusRoot.add(post);
      addBox(campusRoot, 0.12, 0.12, 0.85, MAT.metal, ccx, cy + 2.6, hz + end * 0.42, true, true);
    }
  }

  // ---------- 北端：白鹭湾操场标志性的弧形阶梯看台 ----------
  // 依据小学部官方效果图 + 卫星影像：不是封闭顶棚，而是嵌在跑道北弯内侧的
  // 多级白色弧形阶梯坐阶，外缘带弧形矮墙和一圈紫叶花池。
  const stand = new THREE.Group();
  campusRoot.add(stand);
  const sc = { x: 32, z: -38.0 }; // 与跑道内圈北弯同心
  const a0 = THREE.MathUtils.degToRad(198);
  const a1 = THREE.MathUtils.degToRad(342);
  const standMatA = std(0xF5F1E8, { roughness: 0.88 });
  const standMatB = std(0xEDE8DD, { roughness: 0.9 });
  const standWood = std(0xD2A777, { roughness: 0.84 });
  const standBaseY = FIELD_BASE + 0.165;
  const standR0 = 12.8, standTread = 1.1, standRise = 0.42, standCount = 5;
  for (let i = 0; i < standCount; i++) {
    const r = standR0 + i * standTread;
    const h = (i + 1) * standRise;
    addAnnularSector(stand, sc.x, sc.z, r, r + standTread, a0, a1, h, i % 2 ? standMatB : standMatA, standBaseY, 44);
    // 每一级踏面上的暖木色坐凳条
    addAnnularSector(stand, sc.x, sc.z, r + 0.14, r + 0.62, a0 + 0.025, a1 - 0.025, 0.045, standWood, standBaseY + h, 40);
  }
  // 看台外缘弧形靠背矮墙 + 紫叶花池（效果图里跑道外圈的一抹紫）
  const standRTop = standR0 + standCount * standTread;
  addAnnularSector(stand, sc.x, sc.z, standRTop, standRTop + 0.42, a0, a1, 2.55, standMatA, standBaseY, 46);
  addAnnularSector(stand, sc.x, sc.z, standRTop + 0.42, standRTop + 1.04, a0 + 0.02, a1 - 0.02, 0.34, std(0x8E6A88, { roughness: 0.95 }), standBaseY, 44, false, true);
  addAnnularSector(stand, sc.x, sc.z, standRTop + 0.47, standRTop + 0.99, a0 + 0.03, a1 - 0.03, 0.08, std(0xA7829D, { roughness: 0.95 }), standBaseY + 0.32, 44, false, true);
  // 三道径向金属扶手，顺着阶梯的坡度向上
  for (const deg of [228, 270, 312]) {
    const a = THREE.MathUtils.degToRad(deg);
    const ex = Math.cos(a), ez = Math.sin(a);
    const rIn = standR0 + 0.15, rOut = standR0 + (standCount - 1) * standTread + 0.58;
    const hIn = standRise, hOut = standCount * standRise;
    const railBase = standBaseY;
    for (const lift of [0.95, 0.5]) {
      addRod(stand,
        new THREE.Vector3(sc.x + ex * rIn, railBase + hIn + lift, sc.z + ez * rIn),
        new THREE.Vector3(sc.x + ex * rOut, railBase + hOut + lift, sc.z + ez * rOut),
        0.045, MAT.metal);
    }
    for (let k = 0; k < 5; k++) {
      const r = rIn + (rOut - rIn) * k / 4;
      const h = hIn + (hOut - hIn) * k / 4;
      addRod(stand,
        new THREE.Vector3(sc.x + ex * r, railBase + h, sc.z + ez * r),
        new THREE.Vector3(sc.x + ex * r, railBase + h + 0.95, sc.z + ez * r),
        0.04, MAT.metal);
    }
  }

  // ---------- 西侧：教学楼与跑道之间的阶梯退台看台 ----------
  // 官方效果图里，足球场西侧是层层跌落的混凝土阶梯看台，中间穿插宽楼梯；
  // 卫星图上正好落在南院东侧教学楼与跑道西直道之间。
  const westTerrace = new THREE.Group();
  campusRoot.add(westTerrace);
  const terraceA = std(0xF3EEE4, { roughness: 0.88 });
  const terraceB = std(0xE7E1D5, { roughness: 0.9 });
  const terraceWood = std(0xD2A777, { roughness: 0.84 });
  const terraceGreen = std(0x7F9E69, { roughness: 0.97 });
  const tBottomX = -2.95, tStepDepth = 1.32, tRise = 0.42, tCount = 4;
  const tDeckH = tCount * tRise + 0.26; // 1.94m
  const tTopX = tBottomX - tCount * tStepDepth; // -8.23
  const tBaseY = FIELD_BASE + 0.03;
  const buildTerraceBank = (z0, z1) => {
    const len = z1 - z0, zc = (z0 + z1) / 2;
    for (let i = 0; i < tCount; i++) {
      const x2 = tBottomX - i * tStepDepth;
      const x1 = x2 - tStepDepth;
      const h = (i + 1) * tRise;
      addBox(westTerrace, tStepDepth, h, len, i % 2 ? terraceB : terraceA, (x1 + x2) / 2, tBaseY + h / 2, zc, true, true);
      addBox(westTerrace, 0.52, 0.055, len - 0.7, terraceWood, x2 - 0.42, tBaseY + h + 0.028, zc, true, true);
    }
    // 顶部观景平台与靠墙绿篱花池（贴着南院东侧教学楼）
    addBox(westTerrace, tTopX - (-10.9), tDeckH, len, terraceA, (tTopX - 10.9) / 2, tBaseY + tDeckH / 2, zc, true, true);
    addBox(westTerrace, 0.55, 0.3, len - 1.0, terraceGreen, -10.42, tBaseY + tDeckH + 0.15, zc, false, true);
  };
  buildTerraceBank(10.5, 21.8);
  buildTerraceBank(26.2, 41.0);
  // 中间 4.4m 宽的大台阶（8 级），把两段看台串起来
  const stairN = 8, stairZ0 = 21.8, stairZ1 = 26.2, stairZC = 24.0;
  const stairTread = (tBottomX - tTopX) / stairN;
  for (let j = 0; j < stairN; j++) {
    const x2 = tBottomX - j * stairTread;
    const x1 = x2 - stairTread;
    const h = (j + 1) * (tDeckH / stairN);
    addBox(westTerrace, stairTread, h, stairZ1 - stairZ0, j % 2 ? terraceB : terraceA, (x1 + x2) / 2, tBaseY + h / 2, stairZC, true, true);
  }
  // 大台阶两侧的金属扶手与立柱
  for (const zz of [stairZ0 + 0.22, stairZ1 - 0.22]) {
    for (const lift of [0.94, 0.5]) {
      addRod(westTerrace,
        new THREE.Vector3(tBottomX, tBaseY + lift, zz),
        new THREE.Vector3(tTopX, tBaseY + tDeckH + lift, zz), 0.045, MAT.metal);
    }
    for (const k of [0, 0.5, 1]) {
      const x = tBottomX + (tTopX - tBottomX) * k;
      const h = tDeckH * k;
      addRod(westTerrace, new THREE.Vector3(x, tBaseY + h, zz), new THREE.Vector3(x, tBaseY + h + 0.94, zz), 0.04, MAT.metal);
    }
  }
}

function buildCampusTrees() {
  // 校内庭院与边界树（不包含屋顶树）
  const sites = [
    // 西入口广场
    [-66.5, -23.5, 1.05], [-62, -8.5, 0.95], [-57.5, -21.5, 0.9],
    // 中央庭院
    [-47, -24, 1.0], [-37, -22, 0.9], [-46.5, -8.5, 0.95], [-34, -9, 0.9],
    // 北院中庭
    [-35, -48, 0.85], [-29.5, -35, 0.95],
    // 南院中庭
    [-46.5, 13.5, 0.95], [-28, 14, 0.85], [-45.5, 37, 0.9], [-28.5, 38.5, 0.95],
    // 校门广场
    [-16, 64, 0.9], [9, 68.5, 0.95], [-15, 71.5, 0.85],
    // 东侧绿带
    [67.2, -40, 0.9], [67.5, -16, 0.85], [67.4, 8, 0.9], [67.3, 32, 0.88], [67.4, 55, 0.9],
    // 东北角
    [46, -70.5, 0.85], [58, -70, 0.8],
    // 西侧沿街
    [-68.8, 32, 0.95], [-68.5, 50, 0.9], [-68.7, 66, 0.88],
    // 南沿街内侧
    [-46, 71.3, 0.85], [-35, 71.3, 0.85], [30, 71.0, 0.88]
  ];
  sites.forEach(([x, z, s], i) => {
    const t = makeTree(s, i, false);
    t.position.set(x, Y0 + 0.03, z);
    campusRoot.add(t);
  });
}


/* ============================================================
   6b. 东侧中学部（在建 · 方案预览）
   依据官方中学效果图、K15 鸟瞰效果图与 2026 卫星影像做低细节方案体量：
   东侧大跑道 + 西侧面向操场逐级退台的教学组团 + 中央草坪/共享中心 + 体育馆；
   不是竣工测绘，只用于“专门点进去浏览”的 3D 方案预览。
   ============================================================ */
let middleRoot = null;
function buildMiddleSchool() {
  middleRoot = new THREE.Group();
  middleRoot.position.y = Y0;
  scene.add(middleRoot);

  const x1 = 95.5, z1 = -78, x2 = 435, z2 = 72;
  // 台地
  const slab = new THREE.Mesh(roundedSlabGeo(340, 150, 10, 0.9), std(0xE6E0D5, { roughness: 0.98 }));
  slab.position.set(265.5, -0.45, -3); slab.receiveShadow = true; slab.castShadow = true; middleRoot.add(slab);
  middleRoot.add(flatRect(x1 + 2, z1 + 2, x2 - 2, z2 - 2, MAT.paving, 0.02));
  // 西入口广场
  middleRoot.add(flatRect(96.5, -26, 112, 26, MAT.pavingWarm, 0.035));
  // 东侧与北侧绿化带
  middleRoot.add(flatRect(424.5, -73, 434, 71, MAT.lawn, 0.035));
  middleRoot.add(flatRect(100, -77.2, 430, -73.2, MAT.lawn, 0.035));
  // 中央草坪（教学组团之间的绿色心脏）
  middleRoot.add(flatRect(157, -25, 331, 30, MAT.lawn, 0.042));
  // 从入口通向中央草坪与跑道的步道
  middleRoot.add(flatRect(111.5, -2.4, 333, 2.4, MAT.pavingLight, 0.06));
  middleRoot.add(flatRect(155, -19, 159, 23, MAT.pavingLight, 0.06));
  // 中央圆形广场
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(12.5, 48), std(0xEFE9DD, { roughness: 0.96 }));
  plaza.rotation.x = -Math.PI / 2; plaza.position.set(262, 0.07, 3); plaza.receiveShadow = true; middleRoot.add(plaza);
  const plazaRing = new THREE.Mesh(new THREE.RingGeometry(9.6, 10.3, 48), std(0xC9A078, { roughness: 0.9 }));
  plazaRing.rotation.x = -Math.PI / 2; plazaRing.position.set(262, 0.085, 3); middleRoot.add(plazaRing);

  // ---------- 中学部大操场：蓝色环形跑道 + 足球场 + 两端橙红球场 ----------
  const tc = { x: 378, z: -2 }, outer = { w: 90, l: 146 }, inner = { w: 64, l: 116 };
  const trackShape = shapeFromXZ(stadiumPointsXZ(tc.x, tc.z, outer.w, outer.l));
  trackShape.holes.push(pathFromXZ(stadiumPointsXZ(tc.x, tc.z, inner.w, inner.l)));
  const trackGeo = new THREE.ExtrudeGeometry(trackShape, { depth: 0.12, bevelEnabled: false, curveSegments: 8 });
  trackGeo.rotateX(-Math.PI / 2);
  const track = new THREE.Mesh(trackGeo, MAT.track); track.position.y = 0.04; track.receiveShadow = true; middleRoot.add(track);
  const inGeo = new THREE.ExtrudeGeometry(shapeFromXZ(stadiumPointsXZ(tc.x, tc.z, inner.w - 0.2, inner.l - 0.2)), { depth: 0.08, bevelEnabled: false, curveSegments: 8 });
  inGeo.rotateX(-Math.PI / 2);
  const infield = new THREE.Mesh(inGeo, MAT.field); infield.position.y = 0.08; infield.receiveShadow = true; middleRoot.add(infield);
  // 分道线
  const laneMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.62 });
  for (const w of [68.6, 73.2, 77.8, 82.4, 86.8]) {
    const l = 116 + (w - 64) * (146 - 116) / (90 - 64);
    const pts = stadiumPointsXZ(tc.x, tc.z, w, l).map(([x, z]) => new THREE.Vector3(x, 0.17, z));
    middleRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), laneMat));
  }
  for (const [w, l] of [[outer.w, outer.l], [inner.w, inner.l]]) {
    const pts = stadiumPointsXZ(tc.x, tc.z, w, l).map(([x, z]) => new THREE.Vector3(x, 0.172, z));
    middleRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), laneMat));
  }
  // 起跑线
  middleRoot.add(flatRect(tc.x - 18.5, tc.z + 34.0, tc.x - 10.5, tc.z + 34.4, MAT.lineWhite, 0.18, false));
  // 内场足球场
  const fx1 = 348, fx2 = 408, fz1 = -50, fz2 = 46, fw = fx2 - fx1;
  let st = 0;
  for (let z = fz1; z < fz2; z += 3.2) {
    const ze = Math.min(fz2, z + 3.2);
    middleRoot.add(flatRect(fx1, z, fx2, ze, st % 2 ? MAT.fieldDark : MAT.fieldLight, 0.165));
    st++;
  }
  const ly = 0.178, lw = 0.16;
  for (const [a, b, c, d] of [[fx1, fz1, fx2, fz1 + lw], [fx1, fz2 - lw, fx2, fz2], [fx1, fz1, fx1 + lw, fz2], [fx2 - lw, fz1, fx2, fz2], [fx1, (fz1 + fz2) / 2 - lw / 2, fx2, (fz1 + fz2) / 2 + lw / 2]]) {
    middleRoot.add(flatRect(a, b, c, d, MAT.lineWhite, ly));
  }
  const midZ = (fz1 + fz2) / 2, circPts = [];
  for (let i = 0; i < 56; i++) { const a = i / 56 * Math.PI * 2; circPts.push(new THREE.Vector3(tc.x + Math.cos(a) * 6.0, ly + 0.005, midZ + Math.sin(a) * 6.0)); }
  middleRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(circPts), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })));
  for (const top of [true, false]) {
    const bz = top ? fz1 : fz2, dir = top ? 1 : -1, bx1 = 364, bx2 = 392, bd = 9.5;
    const zA = Math.min(bz, bz + dir * bd), zB = Math.max(bz, bz + dir * bd);
    for (const [a, b, c, d] of [[bx1, zA, bx2, zA + lw], [bx1, zB - lw, bx2, zB], [bx1, zA, bx1 + lw, zB], [bx2 - lw, zA, bx2, zB]]) middleRoot.add(flatRect(a, b, c, d, MAT.lineWhite, ly));
    const gz = top ? fz1 + 0.4 : fz2 - 0.4;
    for (const gx of [373.2, 382.8]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.1, 8), MAT.white); post.position.set(gx, ly + 1.05, gz); post.castShadow = true; middleRoot.add(post); }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 9.6, 8), MAT.white); bar.rotation.z = Math.PI / 2; bar.position.set(tc.x, ly + 2.1, gz); bar.castShadow = true; middleRoot.add(bar);
  }
  // 两个 D 区的橙红色小篮球场
  const courtMat = std(0xC56A4E, { roughness: 0.92 });
  for (const czc of [-55.0, 51.0]) {
    const cx1 = 367, cx2 = 389, cz1 = czc - 5.2, cz2 = czc + 5.2;
    middleRoot.add(flatRect(cx1, cz1, cx2, cz2, courtMat, 0.168));
    for (const [a, b, c, d] of [[cx1, cz1, cx2, cz1 + 0.14], [cx1, cz2 - 0.14, cx2, cz2], [cx1, cz1, cx1 + 0.14, cz2], [cx2 - 0.14, cz1, cx2, cz2], [cx1, czc - 0.07, cx2, czc + 0.07]]) middleRoot.add(flatRect(a, b, c, d, MAT.lineWhite, 0.18));
  }
  // 跑道西侧直道外的四级小型看台（面向操场）
  const bleA = std(0xF3EEE4, { roughness: 0.9 }), bleB = std(0xE6DFD2, { roughness: 0.9 }), bleWood = std(0xD2A777, { roughness: 0.84 });
  for (let i = 0; i < 4; i++) {
    const rx2 = 332.2 - i * 2.15, rx1 = rx2 - 2.15, h = (i + 1) * 0.46;
    addBox(middleRoot, 2.15, h, 46, i % 2 ? bleB : bleA, (rx1 + rx2) / 2, h / 2 + 0.02, 0, true, true);
    addBox(middleRoot, 0.56, 0.06, 44.6, bleWood, rx2 - 0.46, h + 0.05, 0, true, true);
  }

  // ---------- 教学组团：面向操场层层退台的白色 + 陶土色体量 ----------
  const midWing = (o) => {
    const g = wing(Object.assign({ key: 'middle', overhang: 1.28, roofOverhang: 2.35 }, o));
    middleRoot.add(g); tagPickable(g, 'middle'); return g;
  };
  // 北排：从西侧 8 层塔楼向东逐级降到 2 层屋顶花园
  midWing({ x1: 104, z1: -72, x2: 128, z2: -44, floors: 8, floorH: 3.4, roofGarden: true, overhang: 1.1, roofOverhang: 1.9 });
  midWing({ x1: 132, z1: -70, x2: 164, z2: -26, floors: 5, roofGarden: true });
  midWing({ x1: 166, z1: -68, x2: 198, z2: -26, floors: 4, roofGarden: true });
  midWing({ x1: 200, z1: -66, x2: 232, z2: -28, floors: 3, roofGarden: true });
  midWing({ x1: 234, z1: -62, x2: 292, z2: -34, floors: 2, floorH: 4.1, roofGarden: true, addRoofTrees: true });
  // 南排：同样向东降低，最东侧接体育馆
  midWing({ x1: 104, z1: 44, x2: 128, z2: 72, floors: 7, floorH: 3.4, roofGarden: true, overhang: 1.1, roofOverhang: 1.9 });
  midWing({ x1: 132, z1: 28, x2: 164, z2: 68, floors: 4, roofGarden: true });
  midWing({ x1: 166, z1: 30, x2: 198, z2: 66, floors: 3, roofGarden: true });
  midWing({ x1: 200, z1: 34, x2: 234, z2: 64, floors: 2, floorH: 4.0, roofGarden: true, addRoofTrees: true });
  // 中部共享学习中心 + 图书馆/学习 commons
  midWing({ x1: 106, z1: -12, x2: 156, z2: 14, floors: 3, floorH: 3.8, roofGarden: true });
  midWing({ x1: 160, z1: -8, x2: 214, z2: 10, floors: 2, floorH: 4.2, roofGarden: true, addRoofTrees: true });
  // 体育馆 / 报告厅
  const gym = midWing({ x1: 250, z1: 34, x2: 316, z2: 68, floors: 2, floorH: 6.4, roofGarden: false, overhang: 1.0, roofOverhang: 1.7, roofDeckMat: MAT.roofDeck });
  for (let k = 0; k < 11; k++) addBox(middleRoot, 0.42, 0.95, 29.5, MAT.white, 256 + k * 5.35, 14.1, 51, true, true);
  addBox(middleRoot, 4.8, 0.36, 22, MAT.white, 247.5, 6.2, 51, true, true); // 体育馆西入口雨棚
  for (const zz of [41, 61]) addBox(middleRoot, 0.55, 6.0, 0.55, MAT.white, 247.1, 3.1, zz, true, true);
  // 二、三层遮阳/连廊：共享中心与图书馆之间的玻璃连桥
  const mBridge = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.2, 7.6), GLASS_MAT_LIGHT);
  mBridge.position.set(158, 5.8, 1); mBridge.renderOrder = 11; middleRoot.add(mBridge);
  addBox(middleRoot, 5.2, 0.32, 8.0, MAT.white, 158, 7.55, 1, true, true);
  addBox(middleRoot, 5.2, 0.3, 8.0, MAT.white, 158, 4.15, 1, true, true);
  // 共享中心南北两侧的二层连廊（伸向北排、南排）
  for (const [zc, len] of [[-22, 20], [21, 18]]) {
    addBox(middleRoot, 4.2, 0.36, len, MAT.white, 138, 8.25, zc, true, true);
    const gb = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.9, len - 0.6), GLASS_MAT_LIGHT);
    gb.position.set(138, 6.7, zc); gb.renderOrder = 11; middleRoot.add(gb);
    for (const s of [-1, 1]) addBox(middleRoot, 0.34, 4.2, 0.34, MAT.white, 139.6, 4.1, zc + s * (len / 2 - 0.4), true, true);
  }

  // ---------- 西侧主入口（面向东侧规划路） ----------
  for (const zz of [-6.8, 6.8]) addBox(middleRoot, 1.35, 5.8, 1.35, MAT.white, 97.6, 2.9, zz, true, true);
  addBox(middleRoot, 5.6, 0.42, 16.8, std(0xC76946, { roughness: 0.85 }), 99.2, 5.8, 0, true, true);
  addBox(middleRoot, 4.6, 0.2, 15.2, MAT.whiteWarm, 99.2, 5.55, 0, true, true);

  // ---------- 两座塔吊：提示“在建”，但主体保持方案预览的完整形态 ----------
  const craneMat = std(0xE2A33D, { roughness: 0.72 });
  const craneSteel = std(0xD8D2C6, { roughness: 0.8 });
  const addCrane = (x, z, mastH, jibL, rotY) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); middleRoot.add(g);
    addBox(g, 1.0, mastH, 1.0, craneMat, 0, mastH / 2, 0, true, true);
    for (let yy = 6; yy < mastH; yy += 6) addBox(g, 1.25, 0.35, 1.25, craneSteel, 0, yy, 0, false, true);
    addBox(g, jibL, 0.62, 0.72, craneMat, jibL / 2 - 2.2, mastH + 0.7, 0, true, true);
    addBox(g, 7.6, 0.74, 0.86, craneMat, -5.0, mastH + 0.7, 0, true, true);
    addBox(g, 2.8, 1.7, 2.0, std(0xCFC8BA, { roughness: 0.85 }), -6.4, mastH - 0.35, 0, true, true);
    addBox(g, 1.75, 1.75, 1.75, std(0xF4F1E8, { roughness: 0.8 }), 1.5, mastH - 0.35, 0, true, true);
    addRod(g, new THREE.Vector3(0, mastH + 3.8, 0), new THREE.Vector3(jibL * 0.72, mastH + 1.0, 0), 0.085, craneSteel, false);
    addRod(g, new THREE.Vector3(0, mastH + 3.8, 0), new THREE.Vector3(-7.5, mastH + 1.0, 0), 0.08, craneSteel, false);
    const hx = jibL * 0.62;
    addRod(g, new THREE.Vector3(hx, mastH + 0.45, 0), new THREE.Vector3(hx, mastH - 8.5, 0), 0.055, craneSteel, false);
    addBox(g, 1.1, 0.95, 0.95, craneMat, hx, mastH - 8.8, 0, true, true);
    g.rotation.y = rotY;
    return g;
  };
  addCrane(324, -66, 39, 31, Math.PI * 1.03);
  addCrane(323, 68, 35, 28, Math.PI * 0.95);

  // ---------- 中间庭院与外围的树 ----------
  const spots = [
    [430, -60, 1.05], [430, -38, 0.95], [430, -16, 1.05], [430, 8, 1.0], [430, 32, 1.05], [430, 54, 0.95],
    [104, 24, 0.92], [101, -28, 0.86], [101, 34, 0.86],
    [170, 23, 1.15], [190, 22, 0.98], [196, 26, 1.05], [220, 22, 1.2], [238, 26, 1.05],
    [286, 18, 1.12], [306, 12, 1.0], [294, -22, 1.05], [242, -22, 1.02], [220, -22, 0.95], [182, -21, 0.95],
    [246, 28, 0.95], [278, 26, 1.0], [300, 27, 0.9],
    [160, -36, 0.9], [160, 52, 0.9],
    [240, -72, 0.9], [285, -72, 0.95], [318, -52, 0.92]
  ];
  spots.forEach(([x, z, sc], i) => {
    const t = makeTree(sc, i + 3, false);
    t.position.set(x, 0.05, z);
    middleRoot.add(t);
  });
}

/* ============================================================
   7. 建筑
   ============================================================ */
function wing(o) {
  const {
    x1, z1, x2, z2, floors, floorH = FLOOR_H, style = 'teach', key,
    roofGarden = false, overhang = 1.3, roofOverhang = 2.5,
    ribbedSouthX = null, ribbedSouthZ = null, gateWing = false,
    roofDeckMat = null, addRoofTrees = roofGarden
  } = o;
  const w = Math.abs(x2 - x1), d = Math.abs(z2 - z1);
  const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
  const h = floors * floorH;
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);

  const coreH = h - 0.2;
  const coreMats = [
    facadeMaterial(d, floors, style), facadeMaterial(d, floors, style),
    MAT.roof, MAT.roof,
    facadeMaterial(w, floors, style), facadeMaterial(w, floors, style)
  ];
  const core = new THREE.Mesh(new THREE.BoxGeometry(w - 0.5, coreH, d - 0.5), coreMats);
  core.position.y = 0.22 + coreH / 2;
  core.castShadow = true; core.receiveShadow = true;
  core.userData.infoKey = key;
  g.add(core);

  // 基座
  const plinth = new THREE.Mesh(roundedSlabGeo(w + 0.9, d + 0.9, 1.0, 0.5), MAT.whiteWarm);
  plinth.position.y = 0.25;
  plinth.castShadow = true; plinth.receiveShadow = true;
  g.add(plinth);

  // 楼层挑板
  const slabGeo = roundedSlabGeo(w + overhang * 2, d + overhang * 2, Math.min(1.35, Math.min(w, d) * 0.13), 0.46);
  for (let f = 1; f < floors; f++) {
    const s = new THREE.Mesh(slabGeo, MAT.slab);
    s.position.y = f * floorH;
    s.castShadow = true; s.receiveShadow = true;
    g.add(s);
  }

  // 角柱
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pier = addBox(g, 0.58, h + 0.1, 0.58, MAT.white, sx * (w / 2 - 0.32), (h + 0.1) / 2 + 0.15, sz * (d / 2 - 0.32), true, true);
  }

  // 屋顶大挑板
  const roofGeo = roundedSlabGeo(w + roofOverhang * 2, d + roofOverhang * 2, Math.min(2.1, Math.min(w, d) * 0.17), 0.64);
  const roof = new THREE.Mesh(roofGeo, MAT.slab);
  roof.position.y = h + 0.2;
  roof.castShadow = true; roof.receiveShadow = true;
  g.add(roof);

  // 屋顶面层
  const deckW = w - 1.5, deckD = d - 1.5;
  const deckMat = roofGarden ? MAT.greenRoof : (roofDeckMat || MAT.roofDeck);
  const deck = addBox(g, deckW, 0.16, deckD, deckMat, 0, h + 0.6, 0, false, true);

  if (roofGarden) {
    // 步道
    addBox(g, 1.8, 0.04, deckD - 2.4, MAT.pavingLight, -deckW * 0.18, h + 0.7, 0, false, true);
    addBox(g, deckW - 2.8, 0.04, 1.6, MAT.pavingLight, 0, h + 0.7, deckD * 0.18, false, true);
    // 屋顶树
    if (addRoofTrees) {
      const spots = [
        [deckW * 0.25, -deckD * 0.22, 0.46], [-deckW * 0.25, deckD * 0.24, 0.42], [deckW * 0.26, deckD * 0.18, 0.38]
      ];
      spots.forEach(([tx, tz, sc], i) => {
        const t = makeTree(sc, i + 2, false);
        t.position.set(tx, h + 0.68, tz);
        g.add(t);
      });
    }
    // 白色花池
    for (const [bx, bz] of [[deckW * 0.26, -deckD * 0.22], [-deckW * 0.26, deckD * 0.24]]) {
      addBox(g, 2.6, 0.32, 2.6, MAT.whiteWarm, bx, h + 0.82, bz, true, true);
    }
    // 天窗
    addBox(g, 2.8, 0.25, 1.8, GLASS_MAT_LIGHT, deckW * 0.08, h + 0.8, -deckD * 0.36, false, true);
  } else {
    // 不上人屋面：设备与天窗
    addBox(g, 2.9, 0.42, 1.8, GLASS_MAT_LIGHT, w * 0.14, h + 0.88, -d * 0.2, false, true);
    addBox(g, 3.4, 0.9, 2.2, MAT.roofDeckDark, -w * 0.2, h + 1.12, d * 0.16, true, true);
    addBox(g, 1.3, 0.55, 1.3, MAT.concrete, w * 0.15, h + 0.94, d * 0.22, true, true);
  }

  // 主入口沿街翼：白色横向细线条（实拍立面的标志性细节）
  if (ribbedSouthX) {
    const [rx1, rx2] = ribbedSouthX;
    const lx1 = rx1 - cx, lx2 = rx2 - cx;
    const len = lx2 - lx1, lcx = (lx1 + lx2) / 2;
    const zz = d / 2 + roofOverhang - 0.22;
    for (let f = 0; f < floors; f++) {
      for (const dy of [0.56, 0.8, 1.04]) {
        addBox(g, len, 0.065, 0.26, MAT.white, lcx, f * floorH + dy, d / 2 + 0.28, false, true);
      }
    }
    // 东南角端部再补几条
    for (let f = 0; f < floors; f++) {
      for (const dy of [0.56, 0.8, 1.04]) {
        addBox(g, 0.26, 0.065, 10.5, MAT.white, w / 2 + 0.28, f * floorH + dy, d / 2 - 5.6, false, true);
      }
    }
    // 立面陶土色竖向窗套（增加真实深度）
    for (const xx of [rx1 + 1.8, rx2 - 2.4]) {
      addBox(g, 2.0, floors * floorH - 1.8, 0.26, MAT.terracotta, xx - cx, (floors * floorH - 1.8) / 2 + 1.2, d / 2 + 0.12, true, true);
    }
  }

  g.traverse(m => { if (m.isMesh) m.userData.infoKey = key; });
  return g;
}

function buildLibrary() {
  // 基座体量（1 层）
  buildingsRoot.add(wing({
    x1: -22, z1: -70, x2: 3, z2: -44, floors: 1, floorH: 4.72, key: 'library',
    roofGarden: false, roofOverhang: 2.45, overhang: 1.2, roofDeckMat: MAT.roofDeck
  }));

  const lg = new THREE.Group();
  lg.position.set(-9.5, 0, -53); // 世界中心（x=-9.5, z=-53）

  // 二层厚平台（把玻璃盒子托起来，也盖住前廊）
  const terrace = new THREE.Mesh(roundedSlabGeo(29.4, 38.4, 3.0, 0.52), MAT.slab);
  terrace.position.y = 4.82;
  terrace.castShadow = true; terrace.receiveShadow = true;
  lg.add(terrace);

  // 首层架空柱列
  const colGeo = new THREE.CylinderGeometry(0.42, 0.46, 4.75, 18);
  for (const x of [-12.4, -6.7, -1.0, 4.7, 10.9]) {
    const col = new THREE.Mesh(colGeo, MAT.white);
    col.position.set(x, 2.38, 14.4);
    col.castShadow = true; col.receiveShadow = true;
    lg.add(col);
  }
  // 两根斜撑，形成 V 形
  for (const [x1, x2, key] of [[-12.0, -7.0, 'v1'], [5.0, 10.5, 'v2']]) {
    const p1 = new THREE.Vector3(x1, 0.35, 14.6), p2 = new THREE.Vector3((x1 + x2) / 2 + (x2 - x1) * 0.1, 4.7, 14.6);
    const dir = p2.clone().sub(p1); const len = dir.length();
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, len, 10), MAT.white);
    strut.position.copy(p1.clone().add(p2).multiplyScalar(0.5));
    strut.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    strut.castShadow = true; lg.add(strut);
  }

  // 玻璃体量
  const glassH = 13.2, glassW = 24.4, glassD = 33.2, glassBase = 5.1;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(glassW, glassH, glassD), GLASS_MAT);
  glass.position.set(0, glassBase + glassH / 2, 0);
  glass.renderOrder = 12;
  lg.add(glass);

  // 内部楼板、暖木色核心与白色楼梯
  const floorYs = [5.15, 9.05, 12.95, 16.85];
  floorYs.forEach(y => addBox(lg, glassW - 0.8, 0.24, glassD - 0.8, MAT.white, 0, y, 0, false, true));
  addBox(lg, 5.4, 12.4, 12.5, MAT.wood, -8.6, 11.45, 3.2, true, true);
  addBox(lg, 0.28, 12.4, 12.5, MAT.woodDark, -5.78, 11.45, 3.2, true, true);
  // 书架/展陈色块
  const bookCols = [0x3E6DB0, 0xC86846, 0x6D8C5A, 0xE3B34A, 0x5B8EAA];
  let bi = 0;
  for (const y of [5.5, 9.4, 13.3]) {
    for (const z of [-11, -4, 6, 12.5]) {
      addBox(lg, 0.35, 2.6, 2.0 + (bi % 2) * 0.5, std(bookCols[bi % bookCols.length], { roughness: 0.8 }), -3.3 + (bi % 2) * 1.1, y + 1.4, z, false, true);
      bi++;
    }
  }
  // 白色折跑楼梯（可透过玻璃看到）
  for (let i = 0; i < 8; i++) {
    addBox(lg, 2.8, 0.34, 0.86, MAT.white, 1.6, 5.7 + i * 0.42, -11.8 + i * 0.95, false, true);
  }
  addBox(lg, 2.8, 0.3, 8.4, MAT.white, 1.6, 9.05, -4.8, true, true);

  // 幕墙竖梃与横梁
  const mullionMat = MAT.white;
  for (let i = -5; i <= 5; i++) {
    const x = i * 2.35;
    for (const z of [glassD / 2 + 0.12, -glassD / 2 - 0.12]) {
      addBox(lg, 0.16, glassH + 0.1, 0.18, mullionMat, x, glassBase + glassH / 2, z, false, false);
    }
  }
  for (let i = -7; i <= 7; i++) {
    const z = i * 2.3;
    for (const x of [glassW / 2 + 0.12, -glassW / 2 - 0.12]) {
      addBox(lg, 0.18, glassH + 0.1, 0.16, mullionMat, x, glassBase + glassH / 2, z, false, false);
    }
  }
  for (const y of [5.2, 8.65, 12.1, 15.55, 18.2]) {
    for (const z of [glassD / 2 + 0.14, -glassD / 2 - 0.14]) addBox(lg, glassW + 0.4, 0.16, 0.2, mullionMat, 0, y, z, false, false);
    for (const x of [glassW / 2 + 0.14, -glassW / 2 - 0.14]) addBox(lg, 0.2, 0.16, glassD + 0.4, mullionMat, x, y, 0, false, false);
  }
  // 四个玻璃盒子角柱
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(lg, 0.42, glassH + 0.4, 0.42, MAT.white, sx * glassW / 2, glassBase + glassH / 2, sz * glassD / 2, true, true);
  }

  // 东立面陶红色竖向格栅
  for (let z = -15.6; z <= 15.9; z += 1.84) {
    addBox(lg, 0.44, glassH + 0.35, 0.56, MAT.terracotta, glassW / 2 + 0.5, glassBase + glassH / 2, z, true, true);
  }
  // 南立面东端格栅（效果图里最醒目的一排橙红竖片）
  for (let x = 8.2; x <= 12.2; x += 1.02) {
    addBox(lg, 0.42, glassH + 0.35, 0.58, MAT.terracotta, x, glassBase + glassH / 2, glassD / 2 + 0.55, true, true);
  }
  addBox(lg, 0.55, 0.38, 33.4, MAT.terracottaDark, glassW / 2 + 0.5, glassBase + glassH + 0.16, 0, true, true);

  // 屋顶大挑板与花园
  const libRoof = new THREE.Mesh(roundedSlabGeo(28.2, 37.6, 2.8, 0.66), MAT.slab);
  libRoof.position.set(0, 18.58, 0);
  libRoof.castShadow = true; libRoof.receiveShadow = true;
  lg.add(libRoof);
  addBox(lg, 20.5, 0.16, 29.5, MAT.greenRoof, 0, 18.98, 0, false, true);
  addBox(lg, 1.7, 0.04, 25.5, MAT.pavingLight, -1.5, 19.08, 0, false, true);
  addBox(lg, 16.5, 0.04, 1.5, MAT.pavingLight, 0, 19.08, 4.5, false, true);
  [[-7.5, -8, 0.55], [5.8, -8.4, 0.5], [6.2, 8.5, 0.5]].forEach(([tx, tz, sc], i) => {
    const t = makeTree(sc, i + 1, false);
    t.position.set(tx, 19.05, tz);
    lg.add(t);
  });
  addBox(lg, 5.2, 0.46, 2.4, MAT.whiteWarm, 5.6, 19.26, 10.6, true, true);

  // LIBRARY 字牌
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 3.2), librarySignMat);
  sign.position.set(-1.6, 15.0, glassD / 2 + 0.24);
  sign.renderOrder = 15;
  lg.add(sign);

  // 南侧白色大台阶（平台 → 地面，9 级）
  for (let i = 0; i < 9; i++) {
    const top = 4.78 - i * 0.48;
    const step = addBox(lg, 9.2, top, 0.84, MAT.white, -5.4, top / 2, 17.55 + i * 0.86, true, true);
  }
  // 台阶两侧的矮墙
  for (const sx of [-1, 1]) {
    addBox(lg, 0.34, 1.1, 7.8, MAT.white, -5.4 + sx * 4.75, 2.0, 21.2, true, true);
  }

  lg.traverse(m => { if (m.isMesh) { m.userData.infoKey = 'library'; PICKABLES.push(m); } });
  buildingsRoot.add(lg);
}

function buildGate() {
  const g = new THREE.Group();

  // 雨棚：圆角白板 + 木色格栅吊顶
  const canopy = new THREE.Mesh(roundedSlabGeo(16.8, 8.6, 2.5, 0.86), MAT.slab);
  canopy.position.set(-1.0, 7.45, 62.4);
  canopy.castShadow = true; canopy.receiveShadow = true;
  g.add(canopy);
  const soffit = new THREE.Mesh(new THREE.PlaneGeometry(15.8, 7.9), MAT.woodSoffit);
  soffit.rotation.x = Math.PI / 2;
  soffit.position.set(-1.0, 7.015, 62.4);
  g.add(soffit);
  for (let z = 58.9; z <= 65.9; z += 0.46) {
    addBox(g, 15.7, 0.075, 0.075, MAT.woodSoffitDark, -1.0, 6.97, z, false, false);
  }
  // 雨棚外圈白色线脚
  addBox(g, 16.2, 0.16, 0.2, MAT.white, -1.0, 7.4, 66.66, false, true);
  addBox(g, 0.2, 0.16, 7.8, MAT.white, -9.28, 7.4, 62.4, false, true);

  // 圆角柱
  const col = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 7.05, 40), MAT.white);
  col.position.set(-6.0, 3.525, 63.35);
  col.castShadow = true; col.receiveShadow = true;
  g.add(col);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(2.16, 2.16, 0.22, 40), MAT.slab);
  cap.position.set(-6.0, 7.0, 63.35); g.add(cap);
  // 柱身竖缝
  for (let a = -1.1; a <= 1.1; a += 0.55) {
    addBox(g, 0.035, 6.2, 0.04, std(0xCFC8BB, { roughness: 0.9 }), -6.0 + a, 3.4, 65.38, false, false);
  }

  // 两块竖向校牌
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(1.28, 4.1), plaqueMat);
  plaque.position.set(-6.0, 4.02, 65.48);
  g.add(plaque);

  // 门牌
  const address = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.5), addressMat);
  address.position.set(3.8, 7.45, 66.78);
  g.add(address);

  // 伸缩门（半开：只占右侧）
  const barMat = MAT.metal;
  for (let x = 0.8; x <= 6.2; x += 0.38) {
    addBox(g, 0.075, 1.65, 0.075, barMat, x, 1.02, 66.55, true, true);
  }
  addBox(g, 5.8, 0.1, 0.1, barMat, 3.5, 1.84, 66.55, true, true);
  addBox(g, 5.8, 0.1, 0.1, barMat, 3.5, 0.2, 66.55, true, true);
  addBox(g, 0.38, 1.95, 0.4, barMat, 6.42, 1.0, 66.55, true, true);
  addBox(g, 0.38, 1.95, 0.4, barMat, 0.6, 1.0, 66.55, true, true);

  // 门内小广场的矮墙 / 花池
  addBox(g, 3.2, 0.62, 1.1, MAT.whiteWarm, -15.0, 0.31, 68.0, true, true);
  addBox(g, 3.0, 0.55, 0.9, MAT.greenRoof, -15.0, 0.66, 68.0, false, true);
  addBox(g, 3.6, 0.62, 1.1, MAT.whiteWarm, 9.5, 0.31, 69.0, true, true);
  addBox(g, 3.4, 0.55, 0.9, MAT.greenRoof, 9.5, 0.66, 69.0, false, true);

  g.traverse(m => { if (m.isMesh) { m.userData.infoKey = 'gate'; PICKABLES.push(m); } });
  buildingsRoot.add(g);
}

function buildBuildings() {
  scene.add(buildingsRoot);

  // ---------- 北院教学组团 ----------
  // 西侧沿国恒街的 5 层主楼
  buildingsRoot.add(wing({
    x1: -66, z1: -70, x2: -52, z2: -28, floors: 5, key: 'north', roofGarden: true,
    overhang: 1.35, roofOverhang: 2.6
  }));
  // 北侧 4 层翼楼（朝南屋顶花园）
  buildingsRoot.add(wing({
    x1: -52, z1: -70, x2: -22, z2: -54, floors: 4, key: 'north', roofGarden: true,
    overhang: 1.3, roofOverhang: 2.6
  }));
  // 内侧 4 层退台小翼（把内院做出层次）
  buildingsRoot.add(wing({
    x1: -52, z1: -54, x2: -45.5, z2: -29, floors: 4, key: 'north', roofGarden: true,
    overhang: 1.15, roofOverhang: 2.1
  }));
  // 西翼北端的小退台（5F 屋顶上加一个 3F 的小体量？保持简洁，不加）

  // 图书馆 / 报告厅
  buildLibrary();

  // ---------- 综合楼 / 连廊 ----------
  buildingsRoot.add(wing({
    x1: -28, z1: -28, x2: -8, z2: -9, floors: 3, floorH: 3.95, key: 'link', roofGarden: true,
    overhang: 1.45, roofOverhang: 2.45
  }));
  // 综合楼东立面玻璃幕墙（面向操场）
  const curtain = new THREE.Group();
  const cw = 15.4, ch = 8.8;
  const glassPlane = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), GLASS_MAT_LIGHT);
  glassPlane.rotation.y = Math.PI / 2;
  glassPlane.position.set(-8 + 0.32, 5.65, -18.5);
  glassPlane.renderOrder = 11;
  curtain.add(glassPlane);
  for (let i = 0; i <= 6; i++) addBox(curtain, 0.16, ch + 0.2, 0.16, MAT.white, -8 + 0.42, 5.65, -18.5 - cw / 2 + i * cw / 6, false, false);
  for (const yy of [1.25, 5.65, 10.05]) addBox(curtain, 0.16, 0.16, cw + 0.2, MAT.white, -8 + 0.42, yy, -18.5, false, false);
  curtain.traverse(m => { if (m.isMesh) { m.userData.infoKey = 'link'; PICKABLES.push(m); } });
  buildingsRoot.add(curtain);

  // 通往图书馆的二层玻璃连廊
  const bridge = new THREE.Group();
  addBox(bridge, 4.0, 0.36, 8.2, MAT.white, -7.0, 4.95, -32.0, true, true);
  addBox(bridge, 4.0, 0.32, 8.2, MAT.white, -7.0, 7.9, -32.0, true, true);
  const bridgeGlass = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.7, 7.8), GLASS_MAT_LIGHT);
  bridgeGlass.position.set(-7.0, 6.42, -32.0); bridgeGlass.renderOrder = 11;
  bridge.add(bridgeGlass);
  for (const bx of [-8.8, -5.2]) addBox(bridge, 0.16, 2.8, 0.16, MAT.white, bx, 6.42, -28.2, false, false);
  for (const bx of [-8.8, -5.2]) addBox(bridge, 0.16, 2.8, 0.16, MAT.white, bx, 6.42, -35.8, false, false);
  bridge.traverse(m => { if (m.isMesh) { m.userData.infoKey = 'library'; PICKABLES.push(m); } });
  buildingsRoot.add(bridge);

  // ---------- 南院教学组团 ----------
  // 西侧 5 层主楼
  buildingsRoot.add(wing({
    x1: -66, z1: -4, x2: -50, z2: 58, floors: 5, key: 'south', roofGarden: true,
    overhang: 1.35, roofOverhang: 2.6
  }));
  // 北侧 4 层翼楼
  buildingsRoot.add(wing({
    x1: -50, z1: -4, x2: -24, z2: 10, floors: 4, key: 'south', roofGarden: true,
    overhang: 1.3, roofOverhang: 2.55
  }));
  // 东侧 3 层退台翼楼（面向操场的大露台）
  buildingsRoot.add(wing({
    x1: -24, z1: 11.5, x2: -11.5, z2: 42, floors: 3, floorH: 3.85, key: 'roof', roofGarden: true,
    overhang: 1.25, roofOverhang: 2.5
  }));
  // 沿泰吉路的 5 层主楼（东南角是主入口）
  buildingsRoot.add(wing({
    x1: -66, z1: 42, x2: 4, z2: 62, floors: 5, key: 'south', roofGarden: true,
    overhang: 1.35, roofOverhang: 2.7, ribbedSouthX: [-17, 3], gateWing: true
  }));

  // 南院东南角：校门雨棚、圆角柱、校牌
  buildGate();

  // 南院中庭的玻璃阅读角（低矮的 1 层小盒子）
  buildingsRoot.add(wing({
    x1: -38.5, z1: 21.5, x2: -29.5, z2: 29.0, floors: 1, floorH: 3.4, key: 'south',
    roofGarden: true, overhang: 0.9, roofOverhang: 1.7, addRoofTrees: false
  }));
  // 二层连桥（北院 → 综合楼），让两座院子在视觉上真正连起来
  const link2 = new THREE.Group();
  addBox(link2, 6.0, 0.34, 7.5, MAT.white, -26.5, 4.55, -24.5, true, true);
  addBox(link2, 6.0, 0.3, 7.5, MAT.white, -26.5, 7.55, -24.5, true, true);
  const link2Glass = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.65, 7.1), GLASS_MAT_LIGHT);
  link2Glass.position.set(-26.5, 6.07, -24.5); link2Glass.renderOrder = 11;
  link2.add(link2Glass);
  link2.traverse(m => { if (m.isMesh) { m.userData.infoKey = 'link'; PICKABLES.push(m); } });
  buildingsRoot.add(link2);
}

/* ============================================================
   8. 入口台阶 / 校门外部微场景
   ============================================================ */
function buildSiteEdgeDetails() {
  // 泰吉路主入口台阶（台地 0.9m 降到人行道）
  for (let i = 0; i < 3; i++) {
    addBox(campusRoot, 11.2, 0.3, 0.9, MAT.sidewalk, 1.0, Y0 - 0.15 - i * 0.28, 74.25 + i * 0.85, false, true);
  }
  // 西入口台阶
  for (let i = 0; i < 3; i++) {
    addBox(campusRoot, 0.85, 0.3, 10.0, MAT.sidewalk, -71.7 - i * 0.82, Y0 - 0.15 - i * 0.28, -16.0, false, true);
  }
  // 校门两侧的白色矮墙与花池
  addBox(campusRoot, 10.0, 1.25, 0.45, MAT.whiteWarm, -19.5, Y0 + 0.625, 73.0, true, true);
  addBox(campusRoot, 10.0, 1.25, 0.45, MAT.whiteWarm, 21.0, Y0 + 0.625, 73.0, true, true);
  // 校门内侧的导视矮墙 / 校名景墙
  addBox(campusRoot, 8.6, 1.7, 0.55, MAT.white, 15.0, Y0 + 0.85, 72.0, true, true);
  addBox(campusRoot, 7.6, 0.34, 0.6, MAT.terracotta, 15.0, Y0 + 1.52, 72.02, true, true);
  // 景墙上的小字牌
  const wallSignTex = canvasTex(1024, 160, (g, w, h) => {
    g.fillStyle = '#F5F2EB'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#24342D'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 74px "Noto Serif SC","Songti SC",serif';
    g.fillText('成都师范附属小学白鹭湾校区', w / 2, h / 2 + 4);
  });
  const wallSign = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 1.15), new THREE.MeshStandardMaterial({ map: wallSignTex, roughness: 0.7 }));
  wallSign.position.set(15.0, Y0 + 0.86, 72.31);
  campusRoot.add(wallSign);
}

/* ============================================================
   9. 热点与信息卡
   ============================================================ */
const HOTSPOTS = [
  // ---- 小学部（默认 campus: primary）----
  { key: 'north', label: '北院教学组团', pos: [-48, 20.6, -49] },
  { key: 'library', label: '图书馆 / 报告厅', pos: [-9, 20.8, -53] },
  { key: 'south', label: '南院教学组团', pos: [-35, 20.6, 52] },
  { key: 'gate', label: '校门 · 泰吉路 216 号', pos: [-4.0, 8.5, 67.0], extra: 'gate-label' },
  { key: 'field', label: '二层操场 · 蓝色跑道', pos: [32, 2.2 + PODIUM_H, 26] },
  { key: 'roof', label: '屋顶花园', pos: [-17.8, 13.2, 27], minor: true },
  { key: 'link', label: '综合楼 / 连廊', pos: [-18, 13.5, -18], minor: true },
  { key: 'field', label: '北端弧形阶梯看台', pos: [32, 5.6 + PODIUM_H, -49.5], minor: true },
  { key: 'field', label: '西侧阶梯退台', pos: [-6.5, 4.1 + PODIUM_H, 25.5], minor: true },
  { key: 'field', label: '上操场的大台阶', pos: [-3.6, PODIUM_H + 2.6, 1.6], minor: true },
  // ---- 中学部（在建 · 方案预览）----
  { key: 'middle', label: '中学部 · 在建（方案预览）', pos: [268, 27, 2], campus: 'middle', noOcclude: true, extra: 'mid-label' },
  { key: 'middleField', label: '中学部大操场', pos: [378, 7.5, -2], campus: 'middle', noOcclude: true, minor: true },
  { key: 'middleGym', label: '体育馆 / 报告厅', pos: [283, 19.5, 51], campus: 'middle', noOcclude: true, minor: true },
  { key: 'middle', label: '阶梯退台教学组团', pos: [214, 25, -46], campus: 'middle', noOcclude: true, minor: true },
  // ---- 地图标注（两个校园通用）----
  { map: true, cls: 'road-label', label: '国恒街', pos: [-80.6, 1.2, -12] },
  { map: true, cls: 'road-label', label: '泰吉路', pos: [25, 1.2, 86.2] },
  { map: true, cls: 'road-label', label: '国维街', pos: [-170, 1.2, 31] },
  { map: true, cls: 'road-label', label: '两校之间规划路', pos: [88, 1.2, -46] },
  { map: true, cls: 'context-label', label: '西派交子（北面隔路）', pos: [-72, 35, -116] },
  { map: true, cls: 'context-label', label: '交子峯萃（西侧紧邻）', pos: [-104, 35, 16] },
  { map: true, cls: 'context-label grove-label', label: '生研所 · 一片绿林（西北）', pos: [-252, 17, -100] },
  { map: true, cls: 'warn-label', label: '东侧城市道路', pos: [452, 1.2, 52] }
];

const INFO = {
  overview: {
    kicker: '校园概览 · OVERVIEW',
    title: '小学部已投用，<br>东侧中学部做 <span class="thin">方案预览</span>',
    desc: '这里是成都市七中育才学校白鹭湾校区（K15）：西侧<b>小学部</b>（成都师范附属小学白鹭湾校区）2026 年 9 月已投用，<b>蓝色操场整体抬升在二层平台</b>上；东侧规划 96 班完全中学的<b>中学部</b>还在施工，我们按官方效果图、K15 鸟瞰图和卫星影像做了一个 3D 方案预览。',
    stats: [
      ['2F', '小学操场 · 二层平台'],
      ['30.3<small> 亩</small>', '小学部净用地'],
      ['96<small> 班</small>', '中学部（完全中学规划）'],
      ['在建', '中学部 · 方案预览']
    ],
    chips: ['小学部已投用', '中学部在建', '操场在二层', '方案预览 ≠ 竣工图'],
    note: '方位（上北下南）：西侧紧邻交子峯萃，北面隔路西派交子，西北远处绿林为生研所。点“06 周边”看四邻；点“07 中学部”进入东侧中学部的 3D 方案预览，并可在信息卡里打开“中学部建模材料”逐张浏览效果图与卫星依据。',
    noteType: 'blue'
  },
  north: {
    kicker: '北院 · 教学组团',
    title: '北院，<br>向操场<em>层层退台</em>',
    desc: '5 层主楼沿国恒街与地块北边围出内院，白色水平挑檐和陶土色窗套是它最显眼的立面语言。朝操场一侧逐级降低，屋顶留出花园、步道和小树。',
    stats: [['5F', '沿国恒街主楼'], ['4F', '北侧内院翼楼'], ['4F', '内侧退台小翼'], ['屋顶', '花园与露台']],
    chips: ['白+陶土色', '围合内院', '朝操场退台'],
    note: '从图书馆二层平台可以平视北院屋顶花园；西侧 4 层小翼把内院切出一个有阴影的角落。',
    noteType: 'blue'
  },
  library: {
    kicker: '图书馆 / 报告厅 · LIBRARY',
    title: '悬在操场边的<br><em>玻璃盒子</em>',
    desc: '效果图上直接标着 <b>LIBRARY</b>。它抬在首层架空层之上，正面是通透玻璃幕墙，东侧用一排陶红色竖向格栅收边；白色大台阶把平台和操场连在一起。',
    stats: [['3F', '玻璃体量'], ['首层', '架空 + 白色圆柱'], ['陶红格栅', '东、南立面'], ['屋顶', '花园平台']],
    chips: ['效果图标注 LIBRARY', '公开资料另有报告厅 / 体育馆'],
    note: '模型里的书架、折跑楼梯和展示盒子是示意陈设；玻璃盒子的体量、架空柱和格栅位置按效果图与卫星影像对位。',
    noteType: 'clay'
  },
  south: {
    kicker: '南院 · 教学组团',
    title: '南院，<br>沿泰吉路展开的 <em>C 形</em>',
    desc: '南院由西侧 5 层主楼、北侧 4 层翼楼、东侧 3 层退台翼楼和南侧沿街主楼围出一个院子。东侧降到 3 层，把屋顶还给花园，也让操场视线透进来。',
    stats: [['5F', '西侧 + 沿泰吉路'], ['4F', '北侧翼楼'], ['3F', '东侧退台翼楼'], ['东南角', '主入口']],
    chips: ['C 形围合', '彩色活动圆圈', '中庭阅读角'],
    note: '南院东南角就是实拍里的校门转角：白色圆角柱、木色格栅雨棚和两块竖向校牌都在这里。',
    noteType: 'blue'
  },
  gate: {
    kicker: '主入口 · 泰吉路 216 号',
    title: '白色圆角柱，<br>托着一片<em>木色雨棚</em>',
    desc: '真正的主入口在泰吉路一侧。白色圆角柱和陶木色格栅雨棚是实拍里最有辨识度的一角；柱上挂着两块竖牌——成都师范附属小学白鹭湾校区、四川省成都市七中育才学校白鹭湾校区（小学部）。',
    stats: [['泰吉路 216', '校门门牌'], ['圆角白柱', '柱面挂两块竖牌'], ['木色格栅', '雨棚吊顶'], ['伸缩门', '半开状态']],
    chips: ['实拍校门对位', '沿街 5 层立面'],
    note: '模型用圆角白板 + 实木色吊顶 + 竖向校牌还原校门；校牌文字按实拍照片排版，缩小时看不清可放大视角。',
    noteType: 'clay'
  },
  field: {
    kicker: '二层操场 · SPORTS FIELD',
    title: '抬到二层的操场，<br>蓝色跑道和<em>阶梯看台</em>',
    desc: '小学部的操场不是平地：它整体抬升约 <b>4.8 米</b>，坐在首层功能用房之上的<b>二层平台</b>（官方效果图里能看到外侧挡墙、紫叶花带和从庭院走上操场的大台阶）。平台外圈是蓝色环形跑道；北弯内侧是白色<b>弧形阶梯看台</b>，五级坐阶沿弯道展开；西侧是<b>阶梯退台式看台</b>，两段坐阶夹着一部宽楼梯；内场有条纹小足球场和两片并排篮球场。',
    stats: [['+4.8<small> m</small>', '操场抬升（二层平台）'], ['136 × 62<small> m</small>', '跑道外轮廓（模型）'], ['5 级弧形', '北端阶梯看台'], ['13 级', '西侧入口大台阶']],
    chips: ['操场在二层', '首层功能用房', '蓝色环形跑道', '弧形看台 + 阶梯退台'],
    note: '按现场口径“小学操场在二楼上面”修正：整个操场、看台和球场整体抬高，下面补出首层体量、窗墙、腰线与女儿墙栏杆；西侧 13 级大台阶把中庭和二层操场连起来。看台形态按官方效果图与卫星影像近似，具体以现场为准。',
    noteType: 'blue'
  },
  roof: {
    kicker: '屋顶花园 · ROOF GARDEN',
    title: '把屋顶，<br>还给<em>草地和树</em>',
    desc: '北院、南院和图书馆的屋顶都不是空着的：绿化、步道、小树和天窗被安排在不同标高的露台上。南院东翼退到 3 层，正好形成面向操场的大平台。',
    stats: [['3F', '南院东翼退台'], ['4F', '北院北翼'], ['5F', '主楼屋顶'], ['多处', '屋顶花园']],
    chips: ['可进入露台', '与操场视线连通'],
    note: '屋顶花园的种植与铺装按效果图的“绿色退台”意向示意，具体植物配置以校方实际为准。',
    noteType: 'blue'
  },
  link: {
    kicker: '综合楼 / 连廊 · LINK',
    title: '两组楼之间，<br>一段低层<em>玻璃连接体</em>',
    desc: '南北组团之间由一座 3 层综合楼衔接，东面朝向操场做玻璃立面，屋顶同样是花园。它把两座院子串成一个连续的校园，而不是两栋各管各的楼。',
    stats: [['3F', '综合楼'], ['玻璃立面', '朝操场'], ['屋顶花园', '可俯瞰跑道'], ['二层连廊', '通向图书馆']],
    chips: ['连接南北院', '屋顶平台'],
    note: '综合楼和二层玻璃连廊为空间连接示意；具体房间功能未在公开资料中逐项披露。',
    noteType: 'blue'
  },
  middle: {
    kicker: '中学部 · 在建方案预览',
    title: '东侧中学部，<br>96 班完全中学的 <em>方案预览</em>',
    desc: '中学部在小学部东侧、隔一条规划路，规划为 <b>96 班完全中学（初中 + 高中）</b>，目前仍在施工。这里按<b>官方中学效果图、K15 鸟瞰效果图和 2026 卫星影像</b>搭成 3D 方案预览：东侧是蓝色环形大跑道、中央足球场和两端橙红小场；西侧是面向操场<span class="thin">层层退台</span>的白色 + 陶土色教学组团；中间留出大草坪、圆形广场、共享学习中心，南侧还有带白色屋架肋条的体育馆 / 报告厅。',
    stats: [['96<small> 班</small>', '完全中学（规划）'], ['2–8F', '退台教学组团（示意）'], ['146 × 90<small> m</small>', '大跑道外轮廓（模型）'], ['在建', '方案预览 ≠ 竣工图']],
    chips: ['官方效果图对位', '蓝色大跑道', '阶梯退台教学组团', '两座塔吊表示在建'],
    note: '这是“方案预览”而不是竣工测绘：体量、退台关系、跑道与教学楼位置来自官方中学效果图、K15 鸟瞰效果图和 2026 卫星影像；层数、内部功能、立面细部为示意。点下方“中学部建模材料”可以逐张查看依据图，点“07 中学部”或直接点标签可进入 / 回到这个视角。',
    noteType: 'clay'
  },
  middleField: {
    kicker: '中学部 · 大操场',
    title: '东侧大跑道，<br>球场和小场都<em>装进内场</em>',
    desc: '中学部操场在校园东半侧，是一圈比小学部更大的蓝色环形跑道：中央是带修剪条纹的足球场，南北两个 D 区各放一片橙红色小篮球场；跑道西直道外还有四级面向操场的小看台，体育课从西侧看台和教学组团直接下到场边。',
    stats: [['146 × 90<small> m</small>', '跑道外轮廓（模型）'], ['约 60 × 96<small> m</small>', '中央足球场（示意）'], ['2 片', 'D 区橙红球场'], ['4 级', '西侧小看台']],
    chips: ['蓝色环形跑道', '中央足球场', '橙红 D 区球场', '方案尺寸示意'],
    note: '尺寸按卫星影像中在建大跑道的比例估算，只作方案预览；实际面层、看台和球场配置以建成后为准。',
    noteType: 'blue'
  },
  middleGym: {
    kicker: '中学部 · 体育馆 / 报告厅',
    title: '白色肋条屋顶，<br>压在南侧<em>入口边上</em>',
    desc: '中学部南侧靠近泰吉路和操场的一角，是体量最高的单层大跨建筑：白色屋顶上排了一组南北向肋条，西侧入口有宽雨棚和两根白柱。它和北侧的艺术 / 实验楼一起，把教学组团和东侧大跑道夹在中间。',
    stats: [['2F', '大跨体量（示意）'], ['12.8<small> m</small>', '模型屋脊高度'], ['11 道', '白色屋顶肋条'], ['西侧', '入口雨棚 + 双柱']],
    chips: ['白色肋条屋顶', '大跨空间', '体育馆 / 报告厅（示意）'],
    note: '具体是体育馆、报告厅还是食堂 / 礼堂，公开效果图没有逐项标注；模型按“大跨白色肋条屋顶 + 西侧入口”的体量特征做成中学部体育馆 / 报告厅示意，功能以校方最终公布为准。',
    noteType: 'clay'
  }
};

const VIEWS = {
  // 总览：拉远把西侧小学部与东侧中学部方案预览一起收入画面
  overview: { pos: [300, 420, 700], target: [300, 4, 0] },
  field: { pos: [96, 43, 104], target: [34, 10, -5] },
  gate: { pos: [10, 3.0, 88], target: [-3, 7.0, 61] },
  library: { pos: [35, 27, 12], target: [-8, 13, -45] },
  plan: { pos: [2, 236, 12], target: [0, 0, -1] },
  // 中学部方案预览：从南偏西看向东北，退台组团在左、大跑道在右
  middle: { pos: [210, 245, 470], target: [200, 4, 0] },
  // 周边方位视角：上北下南，把交子峯萃（西）、西派交子（北）和生研所绿林（西北）一起纳入
  around: { pos: [-44, 500, 126], target: [-44, 0, -28] }
};
// 手机竖屏：总览拉得很高，把小学部 + 中学部排成上方一条横带，避开底部信息卡
const MOBILE_OVERVIEW = { pos: [265, 1780, 760], target: [270, 0, 110] };
const MOBILE_MIDDLE = { pos: [236, 1230, 880], target: [236, 0, 200] };
// 手机竖屏横向上很窄，周边视角需要拉得更高才能同时装下西侧交子峯萃和西北角生研所绿林；
// 手机端切换到“周边”时会临时收起底部信息卡，让整幅方位图铺满屏幕。
const MOBILE_AROUND = { pos: [-121, 1120, 320], target: [-121, 0, -28] };
function getView(name) {
  if (isSmallScreen() && name === 'overview') return MOBILE_OVERVIEW;
  if (isSmallScreen() && name === 'middle') return MOBILE_MIDDLE;
  if (isSmallScreen() && name === 'around') return MOBILE_AROUND;
  return VIEWS[name] || VIEWS.overview;
}

/* ============================================================
   10. 标签 / UI 逻辑
   ============================================================ */
const hotspotEls = [];
function createLabels() {
  HOTSPOTS.forEach((h, idx) => {
    const el = document.createElement(h.map ? 'div' : 'button');
    if (!h.map) { el.type = 'button'; el.setAttribute('aria-label', h.label); }
    el.className = 'hotspot ' + (h.map ? 'map-label ' + (h.cls || '') : 'info-label') + (h.extra ? ' ' + h.extra : '');
    el.dataset.idx = String(idx);
    el.innerHTML = `<span class="pin"></span><span class="txt">${h.label}</span>`;
    if (!h.map) el.addEventListener('click', () => {
      // 点总览里的“中学部”标签直接进入专门的中学部预览视角；其余热点仍只切信息卡
      if (h.campus === 'middle' && h.key === 'middle') setView('middle');
      else selectInfo(h.key);
    });
    labelsLayer.appendChild(el);
    hotspotEls.push({ el, data: h, anchor: new THREE.Vector3(h.pos[0], h.pos[1], h.pos[2]) });
  });
}
const _proj = new THREE.Vector3();
const _occDir = new THREE.Vector3();
const occRay = new THREE.Raycaster();
let labelsEnabled = true;
let labelTick = 0;
let activeCampus = 'both'; // 'both' = 总览/周边等；'middle' = 中学部专属预览视角
function updateLabels() {
  if (!labelsEnabled) return;
  labelTick++;
  const w = stage.clientWidth, h = stage.clientHeight;
  const camDist = camera.position.distanceTo(controls.target);
  const projecting = proj.active && proj.progress < 0.98;
  for (const item of hotspotEls) {
    if (projecting) { item.el.classList.remove('visible'); continue; }
    // 中学部专属预览：只保留中学部热点，隐藏小学部热点与周边道路/小区标注
    if (activeCampus === 'middle' && (item.data.map || (item.data.campus || 'primary') !== 'middle')) { item.el.classList.remove('visible'); continue; }
    // 手机端中学部预览：主标签会盖住三个子标签，改用子标签指认组团/操场/体育馆
    if (w <= 960 && activeCampus === 'middle' && item.data.key === 'middle' && !item.data.minor) { item.el.classList.remove('visible'); continue; }
    if (item.data.map && camDist < 110) { item.el.classList.remove('visible'); continue; }
    if (item.data.minor) {
      if (activeCampus === 'middle') { if (camDist < 55 || camDist > 1600) { item.el.classList.remove('visible'); continue; } }
      else if (camDist > 178 || camDist < 55) { item.el.classList.remove('visible'); continue; }
    }
    // 拉近看某一处时，隐藏离得太远的建筑标签，避免浮在近景立面上造成误读
    if (!item.data.map && camDist < 125) {
      const farLimit = camDist < 80 ? 95 : 150;
      if (item.anchor.distanceTo(camera.position) > farLimit) { item.el.classList.remove('visible'); continue; }
    }
    _proj.copy(item.anchor).project(camera);
    if (_proj.z > 1 || _proj.z < -1) { item.el.classList.remove('visible'); continue; }
    const x = (_proj.x * 0.5 + 0.5) * w;
    const y = (-_proj.y * 0.5 + 0.5) * h;
    // 桌面端给信息卡留出安全带：普通视角卡片在右，中学部视角卡片在左
    const topCls = $('#top').classList;
    const desktop = w > 960;
    const panelOnLeft = desktop && topCls.contains('view-middle');
    const leftSafe = desktop ? (panelOnLeft ? 390 : 42) : 42;
    const rightSafe = desktop ? (panelOnLeft ? 42 : 380) : 42;
    if (x < leftSafe || x > w - rightSafe || y < 24 || y > h - 24) { item.el.classList.remove('visible'); continue; }
    // 总览时左上角标题区会盖住左侧，邻地标注避开标题；切到“周边 / 俯视”等聚焦视角后正常显示
    if (item.data.cls === 'context-label' && !topCls.contains('focused') && x < 350 && y < 392) { item.el.classList.remove('visible'); continue; }
    // 桌面总览：左侧是标题与导语，落在标题区里的建筑/道路标签先收起（点 02–07 或 06 周边再看）
    if (activeCampus === 'both' && !topCls.contains('focused') && w > 960 && x < 505 && y < 660) { item.el.classList.remove('visible'); continue; }
    // 建筑热点做遮挡检测：每 3 帧刷新一次，其余帧沿用上次结果
    if (!item.data.map && !item.data.noOcclude) {
      if (labelTick % 3 === 0) {
        _occDir.copy(item.anchor).sub(camera.position);
        const dist = _occDir.length();
        occRay.set(camera.position, _occDir.normalize());
        occRay.far = Math.max(0.1, dist - 3.5);
        const hits = occRay.intersectObjects(PICKABLES, false);
        item.occluded = !!(hits.length && hits[0].object.userData.infoKey && hits[0].object.userData.infoKey !== item.data.key);
      }
      if (item.occluded) { item.el.classList.remove('visible'); continue; }
    }
    item.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
    item.el.classList.add('visible');
  }
}

// 信息卡
const panel = $('#panel');
const panelScroll = $('#panelScroll');
const panelBack = $('#panelBack');
let selectedKey = 'overview';
let selectedOrder = []; // 预留
function setPanel(data, isOverview = false) {
  $('#panelKicker').textContent = data.kicker;
  $('#panelTitle').innerHTML = data.title;
  $('#panelDesc').innerHTML = data.desc;
  $('#panelStats').innerHTML = data.stats.map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join('');
  $('#panelChips').innerHTML = (data.chips || []).map(c => `<span class="chip">${c}</span>`).join('');
  const note = $('#panelNote');
  note.textContent = data.note || '';
  note.className = 'panel-note' + (data.noteType === 'clay' ? ' clay' : '');
  note.style.display = data.note ? '' : 'none';
  panelBack.hidden = isOverview;
  panel.dataset.selected = isOverview ? 'false' : 'true';
  panelScroll.scrollTop = 0;
}
function selectInfo(key, opts = {}) {
  if (!key || !INFO[key]) key = 'overview';
  selectedKey = key;
  setPanel(INFO[key], key === 'overview');
  hotspotEls.forEach(({ el, data }) => {
    if (!data.map) el.classList.toggle('active', data.key === key);
  });
  // 中学部专属视角里的中学部热点：保持“07 中学部”按钮的选中态
  const keepMiddleView = opts.keepView || (activeCampus === 'middle' && key.startsWith('middle'));
  if (key !== 'overview' && !keepMiddleView) {
    $$('.view-btn').forEach(b => b.setAttribute('aria-pressed', 'false'));
  } else if (key === 'overview') {
    const active = $('.view-btn[aria-pressed="true"]');
    if (!active) $('.view-btn[data-view="overview"]').setAttribute('aria-pressed', 'true');
  }
  // 只有中学部相关的信息卡才显示“中学部建模材料”按钮
  const om = $('#openMaterials');
  if (om) om.hidden = !key.startsWith('middle');
  updateSelectionRing();
  panelScroll.scrollTop = 0;
}
panelBack.addEventListener('click', () => selectInfo('overview'));

// 中学部建模材料弹窗（专门的材料浏览入口）
const materialsModal = $('#materialsModal');
const openMaterialsModal = () => {
  if (!materialsModal) return;
  materialsModal.hidden = false;
  void materialsModal.offsetWidth; // 强制回流，确保过渡动画在慢设备上也立即生效
  materialsModal.classList.add('open');
};
const closeMaterialsModal = () => {
  if (!materialsModal) return;
  materialsModal.classList.remove('open');
  setTimeout(() => { materialsModal.hidden = true; }, 220);
};
if (materialsModal) {
  $('#openMaterials').addEventListener('click', openMaterialsModal);
  $('#materialsClose').addEventListener('click', closeMaterialsModal);
  materialsModal.addEventListener('click', e => { if (e.target === materialsModal) closeMaterialsModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !materialsModal.hidden) closeMaterialsModal(); });
  document.querySelectorAll('[data-open-materials]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); openMaterialsModal(); }));
}

// 选中环
const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false });
const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x2f6fd6, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false });
const selRing = new THREE.Mesh(new THREE.RingGeometry(2.0, 2.38, 48), ringMat);
const selRing2 = new THREE.Mesh(new THREE.RingGeometry(2.65, 2.79, 48), ringMat2);
selRing.rotation.x = -Math.PI / 2; selRing2.rotation.x = -Math.PI / 2;
selRing.visible = selRing2.visible = false;
scene.add(selRing, selRing2);
function updateSelectionRing() {
  const h = HOTSPOTS.find(x => x.key === selectedKey && !x.map);
  if (!h) { selRing.visible = selRing2.visible = false; return; }
  selRing.position.set(h.pos[0], h.pos[1] + 0.4, h.pos[2]);
  selRing2.position.copy(selRing.position);
  selRing.visible = selRing2.visible = true;
}

// 视角切换
let camTween = null;
function flyTo(viewName, opts = {}) {
  const v = getView(viewName);
  const endPos = new THREE.Vector3(...v.pos);
  const endTarget = new THREE.Vector3(...v.target);
  if (isSmallScreen() && viewName !== 'overview' && viewName !== 'middle') {
    const off = new THREE.Vector3().subVectors(endPos, endTarget).multiplyScalar(1.16);
    endPos.copy(endTarget).add(off);
  }
  if (reducedMotion) {
    camera.position.copy(endPos); controls.target.copy(endTarget); controls.update(); return;
  }
  camTween = {
    start: performance.now(), dur: opts.dur || 1250,
    fromPos: camera.position.clone(), fromTarget: controls.target.clone(),
    toPos: endPos, toTarget: endTarget
  };
  controls.autoRotate = false; $('#toggleRotate').setAttribute('aria-pressed', 'false');
}
function updateCameraTween(now) {
  if (!camTween) return;
  const t = clamp((now - camTween.start) / camTween.dur);
  const e = easeInOutCubic(t);
  camera.position.lerpVectors(camTween.fromPos, camTween.toPos, e);
  controls.target.lerpVectors(camTween.fromTarget, camTween.toTarget, e);
  if (t >= 1) camTween = null;
}
function setView(viewName) {
  const btn = $(`.view-btn[data-view="${viewName}"]`);
  if (!btn) return;
  $$('.view-btn').forEach(b => b.setAttribute('aria-pressed', 'false'));
  btn.setAttribute('aria-pressed', 'true');
  activeCampus = viewName === 'middle' ? 'middle' : 'both';
  const topEl = $('#top');
  topEl.classList.toggle('focused', viewName !== 'overview');
  topEl.classList.toggle('view-around', viewName === 'around');
  topEl.classList.toggle('view-middle', viewName === 'middle');
  const infoForView = { overview: 'overview', plan: 'overview', around: 'overview', field: 'field', gate: 'gate', library: 'library', middle: 'middle' };
  selectInfo(infoForView[viewName] || 'overview', { keepView: true });
  flyTo(viewName);
}
$$('.view-btn').forEach(btn => btn.addEventListener('click', () => setView(btn.dataset.view)));
controls.addEventListener('start', () => {
  camTween = null;
  if (controls.autoRotate) {
    controls.autoRotate = false;
    $('#toggleRotate').setAttribute('aria-pressed', 'false');
  }
  stage.classList.add('dragging');
});
controls.addEventListener('end', () => stage.classList.remove('dragging'));
canvas.addEventListener('wheel', () => { camTween = null; }, { passive: true });

// 标签开关
$('#toggleLabels').addEventListener('click', (e) => {
  labelsEnabled = !labelsEnabled;
  e.currentTarget.setAttribute('aria-pressed', String(labelsEnabled));
  labelsLayer.style.opacity = labelsEnabled ? '1' : '0';
  if (!labelsEnabled) hotspotEls.forEach(x => x.el.classList.remove('visible'));
});
// 自动旋转
$('#toggleRotate').addEventListener('click', (e) => {
  controls.autoRotate = !controls.autoRotate;
  e.currentTarget.setAttribute('aria-pressed', String(controls.autoRotate));
  camTween = null;
});

// 点击模型：射线检测
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = null;
canvas.addEventListener('pointerdown', e => { downPos = { x: e.clientX, y: e.clientY }; });
canvas.addEventListener('pointerup', e => {
  if (!downPos) return;
  const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
  downPos = null;
  if (moved > 6) return;
  const r = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(PICKABLES, false);
  if (hits.length) {
    let obj = hits[0].object, key = null;
    while (obj && !key) { key = obj.userData.infoKey || null; obj = obj.parent; }
    if (key) selectInfo(key);
  }
});
let hoverRaf = 0;
canvas.addEventListener('pointermove', e => {
  if (e.buttons) return;
  if (hoverRaf) return;
  hoverRaf = requestAnimationFrame(() => {
    hoverRaf = 0;
    const r = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(PICKABLES, false);
    canvas.style.cursor = hits.length ? 'pointer' : '';
  });
});

/* ============================================================
   11. 3D 投影动画
   ============================================================ */
const scanGroup = new THREE.Group();
const scanPlaneMat = new THREE.MeshBasicMaterial({ color: 0x7ED0FF, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
const scanPlane = new THREE.Mesh(new THREE.PlaneGeometry(150, 156), scanPlaneMat);
scanPlane.rotation.x = -Math.PI / 2;
scanGroup.add(scanPlane);
const scanEdgeMat = new THREE.LineBasicMaterial({ color: 0x5AB7FF, transparent: true, opacity: 0.85 });
const scanEdge = new THREE.LineLoop(
  new THREE.BufferGeometry().setFromPoints(SITE_POLY.map(([x, z]) => new THREE.Vector3(x, 0.08, z))),
  scanEdgeMat
);
scanGroup.add(scanEdge);
// 竖向扫描四角 / 光柱
const beamMat = new THREE.MeshBasicMaterial({ color: 0x8ED7FF, transparent: true, opacity: 0.10, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
for (const [x, z] of [[-71, -74], [28, -74], [70, -10], [70, 50], [58, 73], [-62, 73], [-71, 62]]) {
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 28), beamMat);
  beam.position.set(x, 0.1, z);
  scanGroup.add(beam);
}
scanGroup.visible = false;
scanGroup.position.y = Y0;
scene.add(scanGroup);

const proj = {
  active: false, start: 0, dur: 2500, progress: reducedMotion ? 1 : 0, started: false
};
const hud = $('#projectionHud');
const bar = $('#projectionBar');
const pct = $('#projectionPct');
function startProjection(delay = 380, dur = 2500) {
  if (reducedMotion) {
    buildingsRoot.scale.y = 1;
    proj.active = false; proj.progress = 1;
    labelsLayer.classList.remove('projecting');
    hud.classList.remove('show');
    return;
  }
  proj.active = true;
  proj.started = true;
  proj.start = performance.now() + delay;
  proj.dur = dur;
  proj.progress = 0;
  buildingsRoot.scale.y = 0.001;
  scanGroup.visible = true;
  scanGroup.position.y = Y0;
  labelsLayer.classList.add('projecting');
  hud.classList.add('show');
  bar.style.width = '0%';
  pct.textContent = '0%';
}
function updateProjection(now) {
  if (!proj.active) return;
  const p = clamp((now - proj.start) / proj.dur);
  if (p <= 0) { bar.style.width = '0%'; pct.textContent = '0%'; return; }
  const e = easeInOutCubic(p);
  proj.progress = e;
  buildingsRoot.scale.y = Math.max(0.001, e);
  scanGroup.position.y = Y0 + e * 23.5;
  scanPlaneMat.opacity = 0.09 + 0.08 * Math.sin(p * Math.PI);
  scanEdgeMat.opacity = 0.3 + 0.65 * Math.sin(p * Math.PI);
  beamMat.opacity = 0.04 + 0.1 * Math.sin(p * Math.PI);
  bar.style.width = Math.round(p * 100) + '%';
  pct.textContent = Math.round(p * 100) + '%';
  if (p >= 1) {
    proj.active = false;
    proj.progress = 1;
    buildingsRoot.scale.y = 1;
    scanGroup.visible = false;
    labelsLayer.classList.remove('projecting');
    hud.classList.remove('show');
  }
}
$('#replayProjection').addEventListener('click', () => {
  // 重播时回到总览视角，并收起信息卡
  selectInfo('overview');
  $$('.view-btn').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === 'overview' ? 'true' : 'false'));
  $('#top').classList.remove('focused');
  $('#top').classList.remove('view-around');
  $('#top').classList.remove('view-middle');
  activeCampus = 'both';
  flyTo('overview', { dur: 900 });
  startProjection(160, 2400);
});

/* ============================================================
   12. 组装世界
   ============================================================ */
buildContext();
buildSiteBase();
buildFieldPodium();
buildField();
buildMiddleSchool();
buildBuildings();
buildCampusTrees();
buildSiteEdgeDetails();
addStreetTrees();
addStaticPeople();
addRunners();
addCars();
createLabels();
setPanel(INFO.overview, true);

// 轻量地图标注不拦截点击，选中环初始隐藏
updateSelectionRing();

/* ============================================================
   13. 动画循环
   ============================================================ */
const clock = new THREE.Clock();
let introShown = false;

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const mobileBoost = w <= 960 ? 1.18 : 1;
  camera.fov = w <= 560 ? 38 : (w <= 960 ? 35 : 33);
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

// 首次尺寸调整后，把总览视角按屏幕比例适配
function initialView() {
  const v = getView('overview');
  const target = new THREE.Vector3(...v.target);
  const pos = new THREE.Vector3(...v.pos);
  camera.position.copy(pos);
  controls.target.copy(target);
  controls.update();
}
initialView();

// 指北针：让 3D 视图里的北向随相机旋转，避免把“左边”误认成西或东
const compassDial = $('#compassDial');
function updateCompass() {
  if (!compassDial) return;
  const fx = controls.target.x - camera.position.x;
  const fz = controls.target.z - camera.position.z;
  const deg = Math.atan2(-fx, -fz) * 180 / Math.PI;
  compassDial.style.transform = `rotate(${deg.toFixed(1)}deg)`;
}

// 自动旋转：默认关闭；桌面端投影结束后不自动开启，避免和阅读面板抢注意力
if (!reducedMotion) {
  startProjection(480, 2600);
} else {
  buildingsRoot.scale.y = 1;
}

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  updateProjection(now);
  if (!introShown && proj.started && !proj.active) introShown = true;

  updateCameraTween(now);
  controls.update();
  updateCompass();
  // 雾距跟随相机远近：总览保持柔和空气感，“周边”拉远后仍然清晰
  const camDistNow = camera.position.distanceTo(controls.target);
  scene.fog.near = Math.max(420, camDistNow * 1.15);
  scene.fog.far = Math.max(1050, camDistNow * 2.7);
  // 低机位保护：不允许相机钻到地面以下
  if (camera.position.y < 1.6) { camera.position.y = 1.6; camera.lookAt(controls.target); }

  // 跑步的人
  for (const r of runners) {
    r.s = (r.s + r.speed * dt) % r.total;
    const [x, z] = r.pointAt(r.s);
    r.holder.position.set(x, Y0 + 0.17 + Math.abs(Math.sin((r.s + r.speed * 2) * 1.2)) * 0.05, z);
  }
  // 行驶的车
  for (const c of movingCars) {
    c.t = (c.t + c.speed * dt) % c.span;
    const forward = c.to > c.from;
    const pos = c.from + (forward ? c.t : -c.t);
    if (c.axis === 'x') c.car.position.set(pos, 0.03, c.lane);
    else c.car.position.set(c.lane, 0.03, pos);
  }
  // 选中环呼吸
  if (selRing.visible) {
    const s = 1 + Math.sin(t * 3.2) * 0.12;
    selRing.scale.setScalar(s);
    selRing2.scale.setScalar(1 + Math.sin(t * 3.2 + 1.3) * 0.1);
    ringMat.opacity = 0.7 + Math.sin(t * 3.2) * 0.22;
  }

  updateLabels();
  renderer.render(scene, camera);
}

requestAnimationFrame(animate);

// 调试接口（无副作用）：方便在控制台检查模型
window.__campus = { scene, camera, controls, buildingsRoot, selectInfo, flyTo, startProjection };