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
  addRoadZ(-80.6, 12, -180, 130, { lanes: 3 });        // 国恒街（小学部西侧）
  addRoadX(85.0, 20, -235, 478, { lanes: 5 });         // 泰吉路（经过小学部、中学部南侧）
  addRoadZ(-170.0, 24, -200, 150, { lanes: 5, light: true }); // 国维街
  addRoadX(-83.8, 11, -235, 76.4, { lanes: 3 });       // 小学部北侧支路（到两校间规划路为止）
  addRoadX(-211.0, 20, 76.4, 478, { lanes: 5 });       // 中学部北侧 20m 规划路
  addRoadZ(83.4, 14, -228, 138, { lanes: 3 });         // 两校之间规划路（向北延伸到中学部北界）
  addRoadZ(449.0, 40, -262, 162, { lanes: 7, light: true }); // 东侧锦阳大道（红线 54m，模型压缩为 40m）

  addCrosswalk(-7.5, 85, false, 8);   // 泰吉路正对小学部校门的斑马线
  addCrosswalk(182, 85, false, 8);    // 泰吉路正对中学部南入口
  addCrosswalk(-80.6, 86, true, 6);
  addCrosswalk(-170.0, 86, true, 8);
  addCrosswalk(-80.6, -82, true, 5);
  addCrosswalk(83.4, -60, true, 5);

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
  // 锦阳大道以东与中学部北侧的城市背景体量（原东北角已属于中学部用地）
  createContextSlab({ x: 492, z: -186, w: 38, d: 18, floors: 10 });
  createContextSlab({ x: 496, z: -144, w: 34, d: 16, floors: 8 });
  createContextSlab({ x: 490, z: -92, w: 36, d: 18, floors: 11 });
  createContextSlab({ x: 498, z: -46, w: 32, d: 16, floors: 9 });
  createContextSlab({ x: 492, z: 6, w: 38, d: 18, floors: 10 });
  createContextSlab({ x: 498, z: 52, w: 34, d: 18, floors: 8 });
  createContextSlab({ x: 172, z: -242, w: 62, d: 18, floors: 10 });
  createContextSlab({ x: 248, z: -244, w: 54, d: 18, floors: 12 });
  createContextSlab({ x: 324, z: -242, w: 58, d: 18, floors: 9 });
  createContextSlab({ x: 392, z: -240, w: 48, d: 16, floors: 8 });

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
  // 跑道中心线：outer w=68,l=134; inner w=54,l=106 → 中线 w=61,l=120
  const w = 61, l = 120, cx = 32, cz = 0;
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
    p.position.set(x, FIELD_BASE + 0.18, z);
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
    [24, 35, 0.4, 0.95], [30, 31.5, 2.1, 0.9], [40, 39, 0.9, 0.9], [37, 33, 3.0, 0.86],
    // 北 D 区下沉小院
    [29, -38, 0.1, 0.9], [35, -37.5, 2.6, 0.9],
    // 南院日字内院
    [-36, 32, 0.5, 0.95], [-41, 40, 1.8, 0.9], [-29, 36, 0.2, 0.88], [-38, 48, 2.7, 0.9],
    // 北院日字内院
    [-40, -44, 1.1, 0.9], [-28, -39, 0.3, 0.9], [-45, -36, 2.2, 0.86],
    // 校门广场
    [-4, 69, 0.4, 0.9], [3, 68.5, 2.4, 0.86], [-13, 67, 1.2, 0.92],
    // 中央庭院
    [-45, -1, 0.3, 0.9], [-30, 4, 2.4, 0.88],
    // 图书馆平台
    [-11, -48, 1.0, 0.86], [-5, -46, 2.6, 0.86]
  ];
  positions.forEach(([x, z, ry, sc], i) => {
    const p = makePerson(PEOPLE_COLORS[(i + 2) % PEOPLE_COLORS.length], sc);
    const onField = x > 5 && x < 62 && z > -55 && z < 55;
    p.position.set(x, onField ? FIELD_BASE + 0.18 : Y0 + 0.1, z);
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
    if (z < -8 || z > 2) addTree(-73.2, z, 0.82 + (i % 2) * 0.08, i + 2, 0.14, true);
  });
  // 泰吉路两侧：小学部段
  const southX = [-68, -54, -40, -26, -12, 12, 26, 40, 54];
  southX.forEach((x, i) => addTree(x, 76.0, 0.88 + (i % 3) * 0.05, i + 1, 0.14, true));
  const southX2 = [-60, -42, -24, 12, 30, 48, 66];
  southX2.forEach((x, i) => addTree(x, 94.4, 0.9, i + 3, 0.14, true));
  // 泰吉路北侧：中学部段（避开南入口广场）
  for (let x = 108; x <= 420; x += 18) {
    if (x > 150 && x < 212) continue;
    addTree(x, 72.0, 0.84 + ((x / 18) % 3) * 0.04, Math.abs(x / 9), 0.14, true);
  }
  for (let x = 104; x <= 430; x += 20) addTree(x, 94.4, 0.88, Math.abs(x / 10) + 2, 0.14, true);
  // 国维街两侧
  for (let z = -120; z <= 120; z += 22) {
    addTree(-156.4, z, 1.0 + ((z / 22) % 2) * 0.08, Math.abs(z / 22), 0.14, true);
    addTree(-185.4, z + 10, 1.0, Math.abs(z / 22) + 2, 0.14, true);
  }
  // 小学部北侧支路
  for (let x = -60; x <= 70; x += 15) addTree(x, -92.0, 0.92, Math.abs(x / 15), 0.14, true);
  // 两校之间规划路东侧 + 锦阳大道西侧树列
  for (let z = -186; z <= 68; z += 18) addTree(92.5, z, 0.8, Math.abs(z / 12), 0.14, true);
  for (let z = -238; z <= 72; z += 22) addTree(431.0, z, 0.88, Math.abs(z / 14), 0.14, true);
  // 中学部北侧规划路
  for (let x = 108; x <= 426; x += 20) addTree(x, -199.8, 0.86, Math.abs(x / 12), 0.14, true);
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
  campusRoot.add(flatRect(-54.5, -55, -24, -31, MAT.pavingWarm, Y0 + 0.025));  // 北院日字内院
  campusRoot.add(flatRect(-54.5, 26, -25, 55, MAT.pavingWarm, Y0 + 0.025));    // 南院日字内院
  campusRoot.add(flatRect(-54.5, -14, -12, 10, MAT.pavingLight, Y0 + 0.03));   // 中央庭院
  campusRoot.add(flatRect(-18, 55, 12, 74.4, MAT.pavingLight, Y0 + 0.03));     // 校门广场
  campusRoot.add(flatRect(-6, 62, 8, 74.4, MAT.pavingWarm, Y0 + 0.035));       // 入口引导铺装
  campusRoot.add(flatRect(-26, -71.5, -0.5, -53.0, MAT.paving, Y0 + 0.025));   // 图书馆前区

  // 台地外围绿化带（东侧与北侧）
  const greenMat = MAT.lawn;
  campusRoot.add(flatRect(68.0, -67.5, 71.3, 68, greenMat, Y0 + 0.03));
  campusRoot.add(flatRect(-71.3, -74.6, -27, -72.0, greenMat, Y0 + 0.03));
  campusRoot.add(flatRect(0.5, -74.6, 60, -71.5, greenMat, Y0 + 0.03));

  // 中央林荫步道
  const pathMat = std(0xF1ECE2, { roughness: 0.96 });
  campusRoot.add(flatRect(-54.5, -2.0, -11.0, 2.0, pathMat, Y0 + 0.04));
  // 庭院里的彩色活动圆圈（北院偏蓝、南院多彩）
  const circleMatA = std(0x6FA7DD, { roughness: 0.95 });
  const circleMatB = std(0xE1B15C, { roughness: 0.95 });
  const circleMatC = std(0xC97055, { roughness: 0.95 });
  [[-41, 35, 4.2, circleMatB], [-30, 40, 3.2, circleMatA], [-39, 46, 2.4, circleMatC], [-35, 30, 1.8, circleMatC],
   [-42, -43, 4.0, circleMatA], [-30, -38, 2.6, circleMatB]].forEach(([x, z, r, m]) => {
    const c = new THREE.Mesh(new THREE.CircleGeometry(r, 32), m);
    c.rotation.x = -Math.PI / 2; c.position.set(x, Y0 + 0.055, z); c.receiveShadow = true;
    campusRoot.add(c);
  });
  // 中央庭院的一块淡蓝色活动场地
  campusRoot.add(flatRect(-49, 1.0, -40, 8.5, std(0x9CBFD9, { roughness: 0.95 }), Y0 + 0.05));
  const stripeMat = std(0xF5F1E8, { roughness: 0.95 });
  for (let i = 0; i < 3; i++) campusRoot.add(flatRect(-48.2 + i * 2.7, 1.3, -47.4 + i * 2.7, 8.2, stripeMat, Y0 + 0.06));
}


function buildFieldPodium() {
  // 二层平台：把蓝色跑道、足球场、篮球场和下沉小院整体托起来的一层建筑
  const px1 = -3.4, px2 = 67.5, pz1 = -68.1, pz2 = 68.1;
  const w = px2 - px1, d = pz2 - pz1, cx = (px1 + px2) / 2, cz = (pz1 + pz2) / 2;

  // 主体：一层高的圆角白色基座
  const body = new THREE.Mesh(roundedSlabGeo(w, d, 11, PODIUM_H), MAT.whiteWarm);
  body.position.set(cx, Y0 + PODIUM_H / 2, cz);
  body.castShadow = true; body.receiveShadow = true;
  campusRoot.add(body);

  // 台面铺装（操场与平台边缘之间的浅色环形空地）
  const deck = new THREE.Mesh(roundedSlabGeo(w + 0.24, d + 0.24, 11, 0.16), MAT.pavingLight);
  deck.position.set(cx, FIELD_BASE - 0.06, cz);
  deck.receiveShadow = true;
  campusRoot.add(deck);

  // 首层立面：南、东、北和西侧朝中庭的一段用窗墙
  const fh = 3.25, fy = Y0 + 2.75;
  const addFacade = (width, x, z, rotY) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(width, fh), facadeMaterial(width, 1, 'teach'));
    m.position.set(x, fy, z); m.rotation.y = rotY; m.receiveShadow = true; campusRoot.add(m);
  };
  addFacade(w - 18, cx, pz2 + 0.035, 0);                 // 南立面（朝泰吉路）
  addFacade(d - 18, px2 + 0.035, cz, Math.PI / 2);       // 东立面（朝东侧绿带）
  addFacade(w - 16, cx, pz1 - 0.035, Math.PI);           // 北立面
  addFacade(d - 24, px1 - 0.035, cz, -Math.PI / 2);      // 西立面（朝中央庭院）

  // 腰线和顶部压顶
  const beltY = Y0 + PODIUM_H * 0.52;
  addBox(campusRoot, w + 0.7, 0.26, 0.5, MAT.white, cx, beltY, pz2 + 0.08, false, true);
  addBox(campusRoot, w + 0.7, 0.26, 0.5, MAT.white, cx, beltY, pz1 - 0.08, false, true);
  addBox(campusRoot, 0.5, 0.26, d + 0.7, MAT.white, px2 + 0.08, beltY, cz, false, true);
  addBox(campusRoot, 0.5, 0.26, d + 0.7, MAT.white, px1 - 0.08, beltY, cz, false, true);

  // 平台四周的女墙（西侧在中央台阶、北院阶梯、南院阶梯三处留口）
  const parY = FIELD_BASE + 0.3;
  const westGaps = [[-47.75, -38.25], [-8.2, 6.2], [35.75, 45.25]]; // 与下面三座阶梯同宽
  const westRuns = [];
  let cur = pz1;
  for (const [g1, g2] of westGaps) { westRuns.push([cur, g1]); cur = g2; }
  westRuns.push([cur, pz2]);
  addBox(campusRoot, w + 0.45, 0.6, 0.42, MAT.whiteWarm, cx, parY, pz2 + 0.03, true, true);
  addBox(campusRoot, w + 0.45, 0.6, 0.42, MAT.whiteWarm, cx, parY, pz1 - 0.03, true, true);
  addBox(campusRoot, 0.42, 0.6, d + 0.45, MAT.whiteWarm, px2 + 0.03, parY, cz, true, true);
  for (const [r1, r2] of westRuns) {
    if (r2 - r1 < 0.5) continue;
    addBox(campusRoot, 0.42, 0.6, r2 - r1, MAT.whiteWarm, px1 - 0.03, parY, (r1 + r2) / 2, true, true);
  }

  // 女儿墙上的金属栏杆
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
  addRailRun(px1 + 3, pz2 + 0.05, px2 - 3, pz2 + 0.05); // 南
  addRailRun(px1 + 3, pz1 - 0.05, px2 - 3, pz1 - 0.05); // 北
  addRailRun(px2 + 0.05, pz1 + 3, px2 + 0.05, pz2 - 3); // 东
  for (const [r1, r2] of westRuns) {
    if (r2 - r1 < 1.2) continue;
    addRailRun(px1 - 0.05, r1 + 0.25, px1 - 0.05, r2 - 0.25); // 西侧分段栏杆，阶梯口断开
  }

  // 东侧与北侧女儿墙内侧的紫叶花池（呼应效果图外围的紫色花带）
  const plA = std(0x8E6A88, { roughness: 0.95 });
  const plB = std(0xA7829D, { roughness: 0.95 });
  for (const [px, pz, lw, ld] of [[px2 - 1.3, -28, 1.1, 30], [px2 - 1.3, 32, 1.1, 30], [18, pz1 + 1.3, 22, 1.1], [50, pz1 + 1.3, 18, 1.1]]) {
    addBox(campusRoot, lw, 0.56, ld, plA, px, FIELD_BASE + 0.3, pz, true, true);
    addBox(campusRoot, lw - 0.16, 0.08, ld - 0.16, plB, px, FIELD_BASE + 0.61, pz, false, true);
  }

  // 西侧三座上操场的宽台阶：①中央庭院主台阶 ②北院日字楼东翼前阶梯 ③南院日字楼东翼前阶梯
  const steps = 10, rise = PODIUM_H / steps, tread = 0.72;
  const stepMat = std(0xD8CEBC, { roughness: 0.9 });
  const addWestStair = (stairZ, stairW) => {
    for (let k = 0; k < steps; k++) {
      const top = FIELD_BASE - (k + 1) * rise;
      const x2 = px1 - k * tread, x1 = x2 - tread;
      const h = top - Y0;
      if (h > 0.04) {
        addBox(campusRoot, tread + 0.02, h, stairW, stepMat, (x1 + x2) / 2, Y0 + h / 2, stairZ, true, true);
        addBox(campusRoot, 0.06, 0.05, stairW, MAT.white, x2 - 0.03, top - 0.025, stairZ, false, true);
      }
    }
    const stairFootX = px1 - steps * tread;
    for (const zz of [stairZ - stairW / 2 - 0.14, stairZ + stairW / 2 + 0.14]) {
      addRod(campusRoot, new THREE.Vector3(stairFootX, Y0 + 0.95, zz), new THREE.Vector3(px1, FIELD_BASE + 0.95, zz), 0.05, MAT.metal, true);
      for (const f of [0, 0.25, 0.5, 0.75, 1]) {
        const x = stairFootX + (px1 - stairFootX) * f, y = Y0 + (FIELD_BASE - Y0) * f;
        addRod(campusRoot, new THREE.Vector3(x, y, zz), new THREE.Vector3(x, y + 0.95, zz), 0.04, MAT.metal, true);
      }
    }
    campusRoot.add(flatRect(stairFootX - 2.4, stairZ - stairW / 2, stairFootX, stairZ + stairW / 2, MAT.pavingWarm, Y0 + 0.035));
    // 台阶顶端的白色压边，强调与平台交接
    addBox(campusRoot, 0.34, 0.12, stairW + 0.5, MAT.white, px1 - 0.15, FIELD_BASE - 0.02, stairZ, false, true);
  };
  addWestStair(-43.0, 9.5);   // 北院教学楼东翼 → 二层操场
  addWestStair(-1.0, 13.5);   // 中央庭院宽台阶
  addWestStair(40.5, 9.5);    // 南院教学楼东翼 → 二层操场
}

function buildField() {
  const cx = 32, cz = 0;
  const outer = { w: 68, l: 134 };
  const inner = { w: 54, l: 106 };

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

  // 跑道分道线
  const laneLineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.62 });
  for (const w of [56.6, 59.2, 61.8, 64.4]) {
    const l = inner.l + (w - inner.w) * (outer.l - inner.l) / (outer.w - inner.w);
    const pts = stadiumPointsXZ(cx, cz, w, l).map(([x, z]) => new THREE.Vector3(x, FIELD_BASE + 0.155, z));
    campusRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), laneLineMat));
  }
  for (const [w, l] of [[outer.w, outer.l], [inner.w, inner.l]]) {
    const pts = stadiumPointsXZ(cx, cz, w, l).map(([x, z]) => new THREE.Vector3(x, FIELD_BASE + 0.16, z));
    campusRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), laneLineMat));
  }
  // 东直道起跑线
  campusRoot.add(flatRect(cx + 27.7, 12.0, cx + 33.2, 12.45, MAT.lineWhite, FIELD_BASE + 0.168));

  // ---------- 小足球场（内场中部） ----------
  const fx1 = 13.0, fx2 = 51.0, fz1 = -25.5, fz2 = 25.5;
  let stripe = 0;
  for (let z = fz1; z < fz2; z += 3.0) {
    const zEnd = Math.min(fz2, z + 3.0);
    campusRoot.add(flatRect(fx1, z, fx2, zEnd, stripe % 2 === 0 ? MAT.fieldLight : MAT.fieldDark, FIELD_BASE + 0.158));
    stripe++;
  }
  const lineY = FIELD_BASE + 0.17;
  const lineW = 0.14;
  campusRoot.add(flatRect(fx1, fz1, fx2, fz1 + lineW, MAT.lineWhite, lineY));
  campusRoot.add(flatRect(fx1, fz2 - lineW, fx2, fz2, MAT.lineWhite, lineY));
  campusRoot.add(flatRect(fx1, fz1, fx1 + lineW, fz2, MAT.lineWhite, lineY));
  campusRoot.add(flatRect(fx2 - lineW, fz1, fx2, fz2, MAT.lineWhite, lineY));
  const midZ = (fz1 + fz2) / 2;
  campusRoot.add(flatRect(fx1, midZ - lineW / 2, fx2, midZ + lineW / 2, MAT.lineWhite, lineY));
  const circlePts = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    circlePts.push(new THREE.Vector3((fx1 + fx2) / 2 + Math.cos(a) * 5.0, lineY + 0.005, midZ + Math.sin(a) * 5.0));
  }
  campusRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(circlePts), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })));
  for (const top of [true, false]) {
    const bz = top ? fz1 : fz2;
    const dir = top ? 1 : -1;
    const bx1 = 25.0, bx2 = 39.0, bd = 7.2;
    const zA = Math.min(bz, bz + dir * bd), zB = Math.max(bz, bz + dir * bd);
    campusRoot.add(flatRect(bx1, zA, bx2, zA + lineW, MAT.lineWhite, lineY));
    campusRoot.add(flatRect(bx1, zB - lineW, bx2, zB, MAT.lineWhite, lineY));
    campusRoot.add(flatRect(bx1, zA, bx1 + lineW, zB, MAT.lineWhite, lineY));
    campusRoot.add(flatRect(bx2 - lineW, zA, bx2, zB, MAT.lineWhite, lineY));
    for (const gx of [29.4, 34.6]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.0, 8), MAT.white);
      post.position.set(gx, lineY + 1.0, top ? fz1 + 0.3 : fz2 - 0.3); post.castShadow = true; campusRoot.add(post);
    }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 5.2, 8), MAT.white);
    bar.rotation.z = Math.PI / 2; bar.position.set(32, lineY + 2.0, top ? fz1 + 0.3 : fz2 - 0.3); bar.castShadow = true; campusRoot.add(bar);
  }

  // ---------- 南 D 区：一整片蓝灰色篮球场（实拍卫星图是一整块，不是两片分开的小场） ----------
  const apronMat = std(0xB9C4D2, { roughness: 0.94 });
  const courtBlue = std(0x6F95D4, { roughness: 0.94 });
  campusRoot.add(flatRect(15.2, 28.2, 48.8, 46.6, apronMat, FIELD_BASE + 0.158));
  campusRoot.add(flatRect(18.0, 30.4, 46.0, 44.4, courtBlue, FIELD_BASE + 0.164));
  const cy = FIELD_BASE + 0.176;
  const ccx = 32, ccz = 37.4;
  for (const [a, b, c, d] of [[18, 30.4, 46, 30.54], [18, 44.26, 46, 44.4], [18, 30.4, 18.14, 44.4], [45.86, 30.4, 46, 44.4]]) {
    campusRoot.add(flatRect(a, b, c, d, MAT.lineWhite, cy));
  }
  campusRoot.add(flatRect(31.93, 30.4, 32.07, 44.4, MAT.lineWhite, cy));
  for (const [rx, rz, r] of [[32, 37.4, 1.9], [23.3, 37.4, 1.8], [40.7, 37.4, 1.8]]) {
    const pts = [];
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      pts.push(new THREE.Vector3(rx + Math.cos(a) * r, cy + 0.005, rz + Math.sin(a) * r));
    }
    campusRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 })));
  }
  for (const end of [-1, 1]) {
    const hx = ccx + end * 14.3;
    addBox(campusRoot, 0.09, 1.15, 1.9, MAT.white, hx, cy + 2.55, ccz, true, true);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.045, 8, 18), std(0xE76437, { roughness: 0.5 }));
    rim.rotation.x = Math.PI / 2; rim.position.set(hx - end * 0.42, cy + 2.25, ccz); campusRoot.add(rim);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 2.7, 8), MAT.metal);
    post.position.set(hx + end * 0.75, cy + 1.35, ccz); post.castShadow = true; campusRoot.add(post);
    addBox(campusRoot, 0.85, 0.12, 0.12, MAT.metal, hx + end * 0.4, cy + 2.6, ccz, true, true);
  }

  // ---------- 北 D 区：白色弧形下沉小院 + 两片玻璃采光顶（按 2025 官方效果图与卫星影像） ----------
  const northD = new THREE.Group();
  campusRoot.add(northD);
  const nBase = FIELD_BASE + 0.165;
  // 下沉小院铺地
  const pitFloor = new THREE.Mesh(new THREE.CircleGeometry(5.4, 36), std(0xD9CDB9, { roughness: 0.95 }));
  pitFloor.rotation.x = -Math.PI / 2; pitFloor.position.set(32, nBase + 0.012, -42.0); pitFloor.receiveShadow = true; northD.add(pitFloor);
  // 三级弧形坐阶（开口朝南，面向足球场）
  const deg = THREE.MathUtils.degToRad;
  const tierA = std(0xF4F0E7, { roughness: 0.9 });
  const tierB = std(0xE8E1D4, { roughness: 0.9 });
  const tierWood = std(0xD2A777, { roughness: 0.84 });
  for (let i = 0; i < 3; i++) {
    const r0 = 5.3 + i * 0.72, r1 = r0 + 0.72, h = 0.34 * (i + 1);
    addAnnularSector(northD, 32, -42.6, r0, r1, deg(198), deg(342), h, i % 2 ? tierB : tierA, nBase - 0.02, 36);
    addAnnularSector(northD, 32, -42.6, r0 + 0.12, r0 + 0.52, deg(202), deg(338), 0.05, tierWood, nBase - 0.02 + h, 32, false, true);
  }
  // 外圈白色弧形雨棚/矮墙：从顶上看就是卫星图里的白色月牙
  addAnnularSector(northD, 32, -42.6, 7.9, 9.15, deg(192), deg(348), 0.34, MAT.white, nBase + 2.35, 44);
  addAnnularSector(northD, 32, -42.6, 8.25, 9.05, deg(198), deg(342), 0.05, MAT.whiteWarm, nBase + 2.69, 40, false, true);
  for (const d of [206, 237, 270, 303, 334]) {
    const a = deg(d), rr = 8.35;
    addRod(northD, new THREE.Vector3(32 + Math.cos(a) * rr, nBase, -42.6 + Math.sin(a) * rr), new THREE.Vector3(32 + Math.cos(a) * rr, nBase + 2.35, -42.6 + Math.sin(a) * rr), 0.07, MAT.white);
  }
  for (const d of [210, 250, 290, 330]) {
    const a = deg(d), rr = 8.9;
    addRod(northD, new THREE.Vector3(32 + Math.cos(a) * rr, nBase + 0.95, -42.6 + Math.sin(a) * rr), new THREE.Vector3(32 + Math.cos(a) * rr, nBase + 1.85, -42.6 + Math.sin(a) * rr), 0.035, MAT.metal, false);
  }
  const dTree = makeTree(0.62, 3, false);
  dTree.position.set(32, nBase + 0.02, -40.6); northD.add(dTree);
  // 两片淡蓝色玻璃采光顶
  for (const sx of [19.4, 44.6]) {
    addBox(northD, 10.6, 0.42, 6.2, MAT.whiteWarm, sx, FIELD_BASE + 0.26, -33.2, true, true);
    addBox(northD, 9.7, 0.2, 5.3, GLASS_MAT_LIGHT, sx, FIELD_BASE + 0.51, -33.2, false, true);
    for (let k = -1; k <= 1; k++) addBox(northD, 0.14, 0.16, 5.4, MAT.white, sx + k * 2.4, FIELD_BASE + 0.6, -33.2, false, true);
    addBox(northD, 9.8, 0.14, 0.14, MAT.white, sx, FIELD_BASE + 0.6, -33.2, false, true);
  }
  northD.traverse(m => { if (m.isMesh) m.userData.infoKey = 'field'; });
}

function buildCampusTrees() {
  // 校内庭院与边界树（不包含屋顶树）
  const sites = [
    // 西入口广场与中央林荫步道
    [-66.5, -21.5, 1.0], [-62, -8.5, 0.9], [-59.5, 4.5, 0.92], [-66.5, 2.0, 0.86],
    // 中央庭院（南北日字楼之间，粉花树集中在这里）
    [-48.5, -5.5, 0.95], [-27.0, -7.5, 0.92], [-25.0, 4.5, 0.88],
    // 北院日字内院
    [-44.5, -45.5, 0.88], [-27.5, -48.5, 0.92], [-35.5, -33.0, 0.82],
    // 南院日字内院
    [-46.0, 33.5, 0.95], [-31.0, 28.5, 0.85], [-28.5, 44.5, 0.92], [-44.5, 48.5, 0.86],
    // 校门广场
    [-16, 65.5, 0.9], [9.5, 68.5, 0.95], [-17, 72.0, 0.85],
    // 东侧绿带（平台外侧）
    [70.4, -42, 0.86], [70.5, -12, 0.82], [70.4, 22, 0.86], [70.4, 48, 0.84],
    // 北侧绿化带
    [-58, -73.6, 0.86], [-40, -73.6, 0.82], [-10, -73.8, 0.85], [14, -73.5, 0.8], [34, -73.6, 0.82], [54, -73.4, 0.85],
    // 西侧沿街
    [-73.2, 28, 0.9], [-73.1, 46, 0.88], [-73.2, 64, 0.84],
    // 南沿街内侧
    [-48, 73.3, 0.82], [-33, 73.3, 0.84], [52, 72.6, 0.82]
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

  // 用地条件（锐理 2024-02）：地块一 308.43m（东西）× 274.32m（南北），小学正东隔 20m 规划路
  const X1 = 94.0, X2 = 402.4, Z1 = -197.0, Z2 = 73.3;
  const PW = X2 - X1, PD = Z2 - Z1, PCX = (X1 + X2) / 2, PCZ = (Z1 + Z2) / 2;

  // 台地与基础铺装
  const slab = new THREE.Mesh(roundedSlabGeo(PW, PD, 12, 0.9), std(0xE6E0D5, { roughness: 0.98 }));
  slab.position.set(PCX, -0.45, PCZ); slab.receiveShadow = true; slab.castShadow = true; middleRoot.add(slab);
  middleRoot.add(flatRect(X1 + 1.2, Z1 + 1.2, X2 - 1.2, Z2 - 1.2, MAT.paving, 0.02));

  // 周边绿化与铺装
  middleRoot.add(flatRect(X1 + 2, -196.2, X2 - 2, -192.0, MAT.lawn, 0.03));
  middleRoot.add(flatRect(156, 46, 206, 72.0, MAT.pavingWarm, 0.035));       // 南入口广场
  middleRoot.add(flatRect(96.5, -196, 108.5, 72, MAT.sidewalk, 0.03));        // 西侧沿规划路绿带/人行带
  // 中央绿色客厅（教学组团与西侧文体建筑之间）
  middleRoot.add(flatRect(154, -124, 202, -2, MAT.lawn, 0.045));
  middleRoot.add(flatRect(174, -124, 180, -2, MAT.pavingLight, 0.055));
  const parkPlaza = new THREE.Mesh(new THREE.CircleGeometry(11.5, 40), MAT.pavingLight);
  parkPlaza.rotation.x = -Math.PI / 2; parkPlaza.position.set(178, 0.06, -60); parkPlaza.receiveShadow = true; middleRoot.add(parkPlaza);
  const parkRing = new THREE.Mesh(new THREE.RingGeometry(8.8, 9.5, 40), std(0xC9A078, { roughness: 0.9 }));
  parkRing.rotation.x = -Math.PI / 2; parkRing.position.set(178, 0.072, -60); middleRoot.add(parkRing);
  // 教学组团之间的三处东西向内院
  for (const zc of [-80, -36, 8]) {
    middleRoot.add(flatRect(204, zc - 4.5, 300, zc + 4.5, MAT.paving, 0.035));
    middleRoot.add(flatRect(204, zc - 1.8, 300, zc + 1.8, MAT.lawn, 0.042));
  }

  // ---------- 东侧 400m 标准跑道 + 完整足球场（不再放 D 区橙红小场） ----------
  const tc = { x: 354, z: -27 }, outer = { w: 88, l: 176 }, inner = { w: 68, l: 136 };
  const trackShape = shapeFromXZ(stadiumPointsXZ(tc.x, tc.z, outer.w, outer.l));
  trackShape.holes.push(pathFromXZ(stadiumPointsXZ(tc.x, tc.z, inner.w, inner.l)));
  const trackGeo = new THREE.ExtrudeGeometry(trackShape, { depth: 0.13, bevelEnabled: false, curveSegments: 8 });
  trackGeo.rotateX(-Math.PI / 2);
  const track = new THREE.Mesh(trackGeo, MAT.track); track.position.y = 0.05; track.receiveShadow = true; middleRoot.add(track);
  const inGeo = new THREE.ExtrudeGeometry(shapeFromXZ(stadiumPointsXZ(tc.x, tc.z, inner.w - 0.2, inner.l - 0.2)), { depth: 0.09, bevelEnabled: false, curveSegments: 8 });
  inGeo.rotateX(-Math.PI / 2);
  const infield = new THREE.Mesh(inGeo, MAT.field); infield.position.y = 0.09; infield.receiveShadow = true; middleRoot.add(infield);
  // 分道线
  const laneMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.64 });
  for (const w of [70.8, 73.6, 76.4, 79.2, 82.0, 84.8]) {
    const l = inner.l + (w - inner.w) * (outer.l - inner.l) / (outer.w - inner.w);
    const pts = stadiumPointsXZ(tc.x, tc.z, w, l).map(([x, z]) => new THREE.Vector3(x, 0.19, z));
    middleRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), laneMat));
  }
  for (const [w, l] of [[outer.w, outer.l], [inner.w, inner.l]]) {
    const pts = stadiumPointsXZ(tc.x, tc.z, w, l).map(([x, z]) => new THREE.Vector3(x, 0.192, z));
    middleRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), laneMat));
  }
  // 西直道起跑线
  middleRoot.add(flatRect(tc.x - 42.6, -8.0, tc.x - 37.2, -7.55, MAT.lineWhite, 0.195, false));

  // 内场完整 11 人制足球场（约 100 × 62m）
  const fx1 = 323, fx2 = 385, fz1 = -78, fz2 = 22;
  let st = 0;
  for (let z = fz1; z < fz2; z += 3.2) {
    const ze = Math.min(fz2, z + 3.2);
    middleRoot.add(flatRect(fx1, z, fx2, ze, st % 2 ? MAT.fieldDark : MAT.fieldLight, 0.18));
    st++;
  }
  const ly = 0.193, lw = 0.16;
  for (const [a, b, c, d] of [[fx1, fz1, fx2, fz1 + lw], [fx1, fz2 - lw, fx2, fz2], [fx1, fz1, fx1 + lw, fz2], [fx2 - lw, fz1, fx2, fz2], [fx1, (fz1 + fz2) / 2 - lw / 2, fx2, (fz1 + fz2) / 2 + lw / 2]]) {
    middleRoot.add(flatRect(a, b, c, d, MAT.lineWhite, ly));
  }
  const midZ = (fz1 + fz2) / 2;
  const circPts = [];
  for (let i = 0; i < 56; i++) { const a = i / 56 * Math.PI * 2; circPts.push(new THREE.Vector3(tc.x + Math.cos(a) * 6.6, ly + 0.005, midZ + Math.sin(a) * 6.6)); }
  middleRoot.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(circPts), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })));
  for (const top of [true, false]) {
    const bz = top ? fz1 : fz2, dir = top ? 1 : -1, bx1 = 338, bx2 = 370, bd = 10.5;
    const zA = Math.min(bz, bz + dir * bd), zB = Math.max(bz, bz + dir * bd);
    for (const [a, b, c, d] of [[bx1, zA, bx2, zA + lw], [bx1, zB - lw, bx2, zB], [bx1, zA, bx1 + lw, zB], [bx2 - lw, zA, bx2, zB]]) middleRoot.add(flatRect(a, b, c, d, MAT.lineWhite, ly));
    const gz = top ? fz1 + 0.35 : fz2 - 0.35;
    for (const gx of [350.2, 357.8]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.3, 8), MAT.white);
      post.position.set(gx, ly + 1.15, gz); post.castShadow = true; middleRoot.add(post);
    }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 7.8, 8), MAT.white);
    bar.rotation.z = Math.PI / 2; bar.position.set(tc.x, ly + 2.3, gz); bar.castShadow = true; middleRoot.add(bar);
    // 球网（简化的斜背网面）
    for (let k = 0; k < 6; k++) {
      const gx = 350.4 + k * 1.44;
      const rod = addRod(middleRoot, new THREE.Vector3(gx, ly, gz + dir * 1.5), new THREE.Vector3(gx, ly + 2.2, gz), 0.025, MAT.metalLight, false);
    }
  }

  // 跑道西侧直道外的低矮阶梯看台（衔接教学组团与操场）
  const bleA = std(0xF3EEE4, { roughness: 0.9 }), bleB = std(0xE6DFD2, { roughness: 0.9 }), bleWood = std(0xD2A777, { roughness: 0.84 });
  for (let i = 0; i < 4; i++) {
    const rx2 = 309.0 - i * 1.45, rx1 = rx2 - 1.45, h = (i + 1) * 0.44;
    addBox(middleRoot, 1.45, h, 42, i % 2 ? bleB : bleA, (rx1 + rx2) / 2, h / 2 + 0.04, -38, true, true);
    addBox(middleRoot, 0.52, 0.06, 40.6, bleWood, rx2 - 0.38, h + 0.07, -38, true, true);
  }

  // ---------- 教学组团：4 条东西向平行阶梯退台“长条”，自西向东由 7F 降到 3F，面向操场 ----------
  const midWing = (o) => {
    const g = wing(Object.assign({ key: 'middleTeach', overhang: 1.05, roofOverhang: 1.65, floorH: 3.42 }, o));
    middleRoot.add(g); tagPickable(g, o.key || 'middleTeach'); return g;
  };
  const barZ = [-102, -58, -14, 30];
  const segs = [
    { x1: 204, x2: 232, floors: 7 },
    { x1: 232, x2: 258, floors: 5 },
    { x1: 258, x2: 280, floors: 4 },
    { x1: 280, x2: 300, floors: 3, floorH: 3.7 }
  ];
  barZ.forEach((zc, bi) => {
    const z1 = zc - 12, z2 = zc + 12;
    segs.forEach((sg, si) => {
      midWing({
        x1: sg.x1, z1, x2: sg.x2, z2, floors: sg.floors, floorH: sg.floorH || 3.42,
        roofGarden: true, addRoofTrees: si >= 2 ? true : false, style: 'teach',
        overhang: 1.0, roofOverhang: 1.55
      });
    });
    // 西端高处的白色“蝴蝶”折板雨棚（官方效果图里最醒目的屋顶符号）
    const topY = 7 * 3.42 + 0.55;
    const bf = new THREE.Group(); bf.position.set(216.5, topY, zc);
    for (const s of [-1, 1]) {
      const half = new THREE.Mesh(new THREE.BoxGeometry(29.5, 0.38, 14.4), MAT.white);
      half.position.set(0, 0.62, s * 3.55);
      half.rotation.x = -s * 0.16;
      half.castShadow = true; half.receiveShadow = true;
      bf.add(half);
      // 折板下的细柱
      for (const xx of [-11, 11]) {
        addRod(bf, new THREE.Vector3(xx, 0, s * 1.5), new THREE.Vector3(xx, 0.55, s * 3.4), 0.1, MAT.white, false);
      }
    }
    addBox(bf, 29.0, 0.45, 0.5, MAT.white, 0, 0.45, 0, true, true);
    bf.traverse(m => { if (m.isMesh) { m.userData.infoKey = 'middleTeach'; PICKABLES.push(m); } });
    middleRoot.add(bf);
    // 连接条带之间的 2 层玻璃中庭（每两排一组，形成 C 形组合）
    if (bi % 2 === 0 && bi < 3) {
      const zGapC = zc + 22; // 20m 间距的中心
      const gb = new THREE.Mesh(new THREE.BoxGeometry(10.5, 5.2, 16.0), GLASS_MAT_LIGHT);
      gb.position.set(236, 4.0, zGapC); gb.renderOrder = 11; middleRoot.add(gb);
      addBox(middleRoot, 11.2, 0.4, 16.8, MAT.white, 236, 6.75, zGapC, true, true);
      addBox(middleRoot, 11.2, 0.36, 16.8, MAT.white, 236, 1.35, zGapC, true, true);
      for (const xx of [231, 241]) for (const zz of [zGapC - 8, zGapC + 8]) addBox(middleRoot, 0.42, 6.3, 0.42, MAT.white, xx, 4.1, zz, true, true);
    }
  });

  // 退台长条南向立面的陶土色竖向窗带（给白模加一点官方效果图的暖色）
  for (const zc of barZ) {
    for (let f = 0; f < 3; f++) {
      addBox(middleRoot, 20.0, 1.55, 0.36, MAT.terracotta, 250, f * 3.42 + 2.35, zc + 12 + 0.2, true, true);
      addBox(middleRoot, 13.0, 1.55, 0.36, MAT.terracottaDark, 271, f * 3.42 + 2.35, zc + 12 + 0.2, true, true);
    }
  }

  // ---------- 北侧高层：学生宿舍 / 综合楼（约 10F，白色方格立面 + 橙色窗带） ----------
  midWing({ key: 'middleDorm', x1: 218, z1: -190, x2: 310, z2: -134, floors: 10, floorH: 3.3, roofGarden: true, addRoofTrees: true, overhang: 1.0, roofOverhang: 1.8 });
  midWing({ key: 'middleDorm', x1: 204, z1: -188, x2: 220, z2: -142, floors: 6, floorH: 3.3, roofGarden: true, addRoofTrees: false, overhang: 1.0, roofOverhang: 1.6 });
  // 南立面白色方格 + 陶土色竖带
  for (let k = 0; k <= 9; k++) {
    const x = 223 + k * 9.2;
    addBox(middleRoot, 0.55, 29.5, 0.42, MAT.white, x, 16.5, -133.5, true, true);
  }
  for (let f = 1; f <= 9; f++) addBox(middleRoot, 86, 0.5, 0.4, MAT.white, 264, f * 3.3 + 0.2, -133.5, true, true);
  for (let k = 0; k < 5; k++) addBox(middleRoot, 2.0, 27.5, 0.5, MAT.terracotta, 230 + k * 16.6, 16.2, -133.42, true, true);
  // 屋顶设备与太阳能板
  for (const xx of [236, 256, 276, 296]) addBox(middleRoot, 4.4, 0.95, 10.5, std(0x5B7185, { roughness: 0.35, metalness: 0.3 }), xx, 34.9, -162, true, true);

  // ---------- 中部圆形“鼓楼”：推测为科学艺术馆 / 多功能厅（效果图里螺旋绿化屋面 + 斜切采光顶） ----------
  const drum = new THREE.Group(); middleRoot.add(drum);
  const dc = { x: 128, z: -74 };
  const drumRadii = [18.2, 17.5, 16.7, 15.9];
  drumRadii.forEach((rr, i) => {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(rr - 0.35, rr, 3.45, 40), i % 2 ? std(0xE9E1D5, { roughness: 0.88 }) : MAT.whiteWarm);
    body.position.set(dc.x, 0.3 + i * 3.45 + 1.72, dc.z); body.castShadow = true; body.receiveShadow = true; drum.add(body);
    // 每层玻璃带
    const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(rr - 0.12, rr - 0.12, 1.8, 40, 1, true), GLASS_MAT_LIGHT);
    ribbon.position.set(dc.x, 0.3 + i * 3.45 + 2.0, dc.z); ribbon.renderOrder = 10; drum.add(ribbon);
    // 白色挑檐环
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(rr + 0.85, rr + 0.85, 0.32, 40), MAT.slab);
    ring.position.set(dc.x, 0.3 + (i + 1) * 3.45, dc.z); ring.castShadow = true; ring.receiveShadow = true; drum.add(ring);
    // 竖向陶土格栅
    const n = 22;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + i * 0.11;
      addBox(drum, 0.42, 3.45, 0.5, MAT.terracotta, dc.x + Math.cos(a) * (rr + 0.05), 0.3 + i * 3.45 + 1.72, dc.z + Math.sin(a) * (rr + 0.05), true, true).rotation.y = -a + Math.PI / 2;
    }
  });
  // 屋顶花园圆盘
  const drumTop = new THREE.Mesh(new THREE.CylinderGeometry(15.2, 15.5, 0.28, 40), MAT.slab);
  drumTop.position.set(dc.x, 14.2, dc.z); drumTop.castShadow = true; drumTop.receiveShadow = true; drum.add(drumTop);
  const drumGreen = new THREE.Mesh(new THREE.CylinderGeometry(14.2, 14.2, 0.18, 40), MAT.greenRoof);
  drumGreen.position.set(dc.x, 14.42, dc.z); drumGreen.receiveShadow = true; drum.add(drumGreen);
  // 斜切玻璃采光顶
  const skyDisc = new THREE.Mesh(new THREE.CircleGeometry(8.2, 36), GLASS_MAT_LIGHT);
  skyDisc.rotation.x = -Math.PI / 2 + 0.28; skyDisc.rotation.z = 0.2;
  skyDisc.scale.set(1.0, 0.72, 1.0); skyDisc.position.set(dc.x + 2.2, 14.95, dc.z + 1.2); skyDisc.renderOrder = 12; drum.add(skyDisc);
  const skyFrame = new THREE.Mesh(new THREE.TorusGeometry(8.2, 0.28, 10, 40), MAT.white);
  skyFrame.rotation.x = Math.PI / 2 - 0.28; skyFrame.rotation.z = 0.2; skyFrame.scale.set(1.0, 0.72, 1.0); skyFrame.position.copy(skyDisc.position); drum.add(skyFrame);
  for (let k = -2; k <= 2; k++) {
    addBox(drum, 0.22, 0.22, 16.1, MAT.white, dc.x + 2.2, 14.99 + k * 0.02, dc.z + 1.2 + k * 2.1, false, false).rotation.y = 0.2;
  }
  tagPickable(drum, 'middleDrum');

  // ---------- 西南角体育馆 / 游泳馆（风雨操场）：白色肋条坡屋顶 + 锈红色大框入口 ----------
  const gym = new THREE.Group(); middleRoot.add(gym);
  const gymWing = midWing({ key: 'middleGym', x1: 108, z1: 6, x2: 164, z2: 62, floors: 2, floorH: 6.6, roofGarden: false, overhang: 1.0, roofOverhang: 1.5, roofDeckMat: MAT.roofDeck });
  // 两片坡屋面（屋脊南北向）
  const eaveX1 = 104.0, eaveX2 = 168.0, ridgeX = 136.0, eaveY = 14.0, ridgeY = 18.6, gz1 = 3.2, gz2 = 64.8;
  const halfW = (eaveX2 - eaveX1) / 2, slopeLen = Math.hypot(halfW, ridgeY - eaveY), ang = Math.atan2(ridgeY - eaveY, halfW);
  for (const s of [-1, 1]) {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.42, gz2 - gz1), MAT.slab);
    panel.position.set(ridgeX + s * halfW / 2, (eaveY + ridgeY) / 2 + 0.45, (gz1 + gz2) / 2);
    panel.rotation.z = -s * ang; panel.castShadow = true; panel.receiveShadow = true; gym.add(panel);
  }
  const ridge = addBox(gym, 2.2, 0.55, gz2 - gz1 + 0.4, MAT.white, ridgeX, ridgeY + 0.65, (gz1 + gz2) / 2, true, true);
  // 白色屋架肋条（坡面上成排）
  for (let k = 0; k <= 12; k++) {
    const z = gz1 + 1.2 + k * ((gz2 - gz1 - 2.4) / 12);
    for (const s of [-1, 1]) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(slopeLen + 0.5, 0.46, 0.42), MAT.white);
      rib.position.set(ridgeX + s * halfW / 2, (eaveY + ridgeY) / 2 + 0.78, z);
      rib.rotation.z = -s * ang; rib.castShadow = true; gym.add(rib);
    }
  }
  // 屋脊两端山墙玻璃
  for (const zz of [gz1 - 0.15, gz2 + 0.15]) {
    const triShape = new THREE.Shape();
    triShape.moveTo(-halfW, 0); triShape.lineTo(halfW, 0); triShape.lineTo(0, ridgeY - eaveY); triShape.closePath();
    const tri = new THREE.Mesh(new THREE.ShapeGeometry(triShape), GLASS_MAT_LIGHT);
    tri.position.set(ridgeX, eaveY + 0.2, zz); tri.renderOrder = 10; gym.add(tri);
  }
  // 西南角锈红色大框入口（官方街景图里的标志性门廊）
  const rust = std(0xB45736, { roughness: 0.78 });
  const px = 104.6;
  for (const zz of [14, 50]) addBox(gym, 1.75, 17.2, 1.75, rust, px, 8.6, zz, true, true);
  addBox(gym, 1.95, 2.0, 39.7, rust, px, 17.1, 32, true, true);
  addBox(gym, 1.75, 14.3, 1.3, rust, px, 8.4, 32, true, true);
  for (let k = 0; k < 9; k++) addBox(gym, 0.45, 0.5, 34.0, std(0x9C472B, { roughness: 0.8 }), px + 0.1, 14.0 + k * 0.42, 32, true, true);
  // 大框内侧的竖向百叶
  for (let k = 0; k < 12; k++) addBox(gym, 0.32, 12.6, 0.32, MAT.terracottaDark, px + 0.35, 8.1, 16.5 + k * 2.8, true, true);
  // 入口前的台阶与铺地
  for (let i = 0; i < 3; i++) addBox(gym, 2.4, 0.3, 38.0, MAT.whiteWarm, px - 2.2 - i * 2.3, 0.85 - i * 0.28, 32, true, true);
  tagPickable(gym, 'middleGym');

  // ---------- 南入口：蓝色玻璃采光顶 + 白色弧形雨棚 + 下沉广场 + 宽台阶 ----------
  const gateG = new THREE.Group(); middleRoot.add(gateG);
  // 采光顶
  addBox(gateG, 24.0, 0.55, 13.2, MAT.white, 182, 0.5, 60.5, true, true);
  addBox(gateG, 22.4, 0.22, 11.8, GLASS_MAT_LIGHT, 182, 0.86, 60.5, false, true);
  for (let k = -4; k <= 4; k++) addBox(gateG, 0.18, 0.2, 12.2, MAT.white, 182 + k * 2.75, 0.94, 60.5, false, true);
  for (let k = -2; k <= 2; k++) addBox(gateG, 22.8, 0.2, 0.18, MAT.white, 182, 0.94, 60.5 + k * 2.85, false, true);
  // 白色弧形雨棚（弧形带 + 细柱）
  addAnnularSector(gateG, 181, 75.5, 19.5, 24.0, THREE.MathUtils.degToRad(232), THREE.MathUtils.degToRad(308), 0.48, MAT.white, 7.35, 40);
  for (const d of [238, 252, 270, 288, 302]) {
    const a = THREE.MathUtils.degToRad(d), rr = 21.7;
    addRod(gateG, new THREE.Vector3(181 + Math.cos(a) * rr, 0.2, 75.5 + Math.sin(a) * rr), new THREE.Vector3(181 + Math.cos(a) * rr, 7.35, 75.5 + Math.sin(a) * rr), 0.24, MAT.white);
  }
  // 弧形雨棚下的玻璃门厅
  const lobbyGlass = new THREE.Mesh(new THREE.BoxGeometry(23.5, 5.8, 6.2), GLASS_MAT_LIGHT);
  lobbyGlass.position.set(182, 3.2, 52.0); lobbyGlass.renderOrder = 11; gateG.add(lobbyGlass);
  addBox(gateG, 24.6, 0.42, 7.0, MAT.white, 182, 6.25, 52.0, true, true);
  for (let k = -5; k <= 5; k++) addBox(gateG, 0.18, 5.9, 0.22, MAT.white, 182 + k * 2.25, 3.2, 55.15, false, false);
  // 两侧白色矮墙 + 入口景墙
  addBox(gateG, 1.0, 1.0, 22, MAT.white, 158, 0.5, 60, true, true);
  addBox(gateG, 1.0, 1.0, 22, MAT.white, 206, 0.5, 60, true, true);
  // 南侧宽台阶（5 级，朝泰吉路）
  for (let i = 0; i < 5; i++) addBox(gateG, 32 - i * 1.6, 0.19, 1.0, MAT.sidewalk, 182, 0.78 - i * 0.19, 68.0 + i * 1.0, false, true);
  // 入口校名景墙
  const gateSignTex = canvasTex(1024, 160, (g, w, h) => {
    g.fillStyle = '#F5F2EB'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#4C5B52'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 62px "Noto Serif SC","Songti SC",serif';
    g.fillText('成都市七中育才学校白鹭湾校区（中学部）', w / 2, h / 2 + 4);
    g.fillStyle = '#B45736'; g.fillRect(w * 0.31, h - 22, w * 0.38, 6);
  });
  const gateSign = new THREE.Mesh(new THREE.PlaneGeometry(15.2, 2.1), new THREE.MeshStandardMaterial({ map: gateSignTex, roughness: 0.72 }));
  gateSign.position.set(182, 2.15, 72.25); gateG.add(gateSign);
  addBox(gateG, 16.0, 2.55, 0.6, MAT.whiteWarm, 182, 1.25, 72.1, true, true);
  tagPickable(gateG, 'middleGate');

  // ---------- 中央公园的曲线白色连桥（串联鼓楼、教学组团与南入口） ----------
  const bridge = new THREE.Group(); middleRoot.add(bridge);
  const curvePts = [[146, 6.4, -68], [163, 6.8, -55], [180, 7.1, -64], [197, 7.4, -52], [207, 7.7, -44]];
  for (let i = 0; i < curvePts.length - 1; i++) {
    const a = curvePts[i], b = curvePts[i + 1];
    const dx = b[0] - a[0], dz = b[2] - a[2], len = Math.hypot(dx, dz) + 1.2;
    const seg = new THREE.Mesh(new THREE.BoxGeometry(len, 0.36, 3.6), MAT.white);
    seg.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    seg.rotation.y = -Math.atan2(dz, dx); seg.castShadow = true; seg.receiveShadow = true; bridge.add(seg);
    const railA = new THREE.Mesh(new THREE.BoxGeometry(len, 0.9, 0.12), GLASS_MAT_LIGHT);
    railA.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.55, (a[2] + b[2]) / 2);
    // 两侧栏杆沿局部 z 偏移
    for (const s of [-1, 1]) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(len, 0.85, 0.1), GLASS_MAT_LIGHT);
      r.position.set((a[0] + b[0]) / 2 - Math.sin(seg.rotation.y) * s * 1.72, (a[1] + b[1]) / 2 + 0.55, (a[2] + b[2]) / 2 - Math.cos(seg.rotation.y) * s * 1.72);
      r.rotation.y = seg.rotation.y; r.renderOrder = 11; bridge.add(r);
    }
  }
  for (const [bx, bz] of [[162, -57], [180, -60], [197, -51]]) {
    addBox(bridge, 0.7, 6.7, 0.7, MAT.white, bx, 3.35, bz, true, true);
  }
  tagPickable(bridge, 'middleBridge');

  // ---------- 两座塔吊：提示“在建”，主体仍保持完整方案形态 ----------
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
  addCrane(330, 50, 43, 32, Math.PI * 0.96);
  addCrane(262, -120, 46, 33, Math.PI * 1.04);

  // ---------- 庭院、公园与外围的树 ----------
  const spots = [
    // 西侧沿规划路
    [99.5, -170, 0.9], [99.0, -132, 0.95], [99.2, -104, 0.86], [99.0, -44, 0.9], [99.2, -14, 0.86], [99.5, 4, 0.82],
    // 中央公园
    [160, -110, 1.0], [190, -112, 1.05], [162, -88, 0.95], [194, -86, 1.0], [162, -40, 0.95], [196, -34, 1.0],
    [164, -12, 0.92], [194, -10, 0.96], [168, -62, 1.05], [188, -64, 1.02],
    // 教学条带之间的内院
    [212, -80, 0.9], [288, -80, 0.95], [212, -36, 0.88], [288, -36, 0.92], [212, 8, 0.86], [288, 8, 0.9],
    // 北侧高层周边与北边界
    [206, -128, 0.92], [312, -128, 0.95], [330, -150, 1.0], [330, -180, 0.95], [250, -195, 0.95], [290, -195, 0.9],
    // 南入口两侧
    [150, 56, 0.9], [150, 66, 0.86], [212, 58, 0.88], [214, 68, 0.86],
    // 跑道东北、东南角外围
    [404 - 6, -128, 0.9], [380, -122, 0.85], [394, 66, 0.85]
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
  // 位置按卫星与效果图校准到小学部北侧偏西：北接规划路绿带，南面朝二层操场
  const cx = -13.5, cz = -62.0;
  // 基座体量（1 层）
  buildingsRoot.add(wing({
    x1: -26.5, z1: -71.5, x2: -0.5, z2: -53.0, floors: 1, floorH: 4.72, key: 'library',
    roofGarden: false, roofOverhang: 1.9, overhang: 1.0, roofDeckMat: MAT.roofDeck
  }));

  const lg = new THREE.Group();
  lg.position.set(cx, 0, cz);

  // 二层厚平台（把玻璃盒子托起来，也盖住前廊）
  const terrace = new THREE.Mesh(roundedSlabGeo(26.2, 19.2, 2.4, 0.5), MAT.slab);
  terrace.position.y = 4.82;
  terrace.castShadow = true; terrace.receiveShadow = true;
  lg.add(terrace);

  // 首层架空柱列（南面）
  const glassH = 12.4, glassW = 22.2, glassD = 15.0, glassBase = 5.08;
  const colGeo = new THREE.CylinderGeometry(0.38, 0.42, 4.72, 18);
  for (const x of [-9.6, -5.0, 0, 5.0, 9.6]) {
    const col = new THREE.Mesh(colGeo, MAT.white);
    col.position.set(x, 2.36, glassD / 2 - 0.9);
    col.castShadow = true; col.receiveShadow = true;
    lg.add(col);
  }
  // 两组斜撑
  for (const [x1, x2] of [[-9.4, -5.4], [5.4, 9.4]]) {
    const p1 = new THREE.Vector3(x1, 0.35, glassD / 2 - 0.75), p2 = new THREE.Vector3((x1 + x2) / 2 + (x2 - x1) * 0.1, 4.65, glassD / 2 - 0.75);
    const dir = p2.clone().sub(p1); const len = dir.length();
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, len, 10), MAT.white);
    strut.position.copy(p1.clone().add(p2).multiplyScalar(0.5));
    strut.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    strut.castShadow = true; lg.add(strut);
  }

  // 玻璃体量
  const glass = new THREE.Mesh(new THREE.BoxGeometry(glassW, glassH, glassD), GLASS_MAT);
  glass.position.set(0, glassBase + glassH / 2, 0);
  glass.renderOrder = 12;
  lg.add(glass);

  // 内部楼板、暖木色核心与白色楼梯
  const floorYs = [5.15, 9.2, 13.2, 17.15];
  floorYs.forEach(y => addBox(lg, glassW - 0.8, 0.22, glassD - 0.8, MAT.white, 0, y, 0, false, true));
  addBox(lg, 4.6, 11.7, 5.6, MAT.wood, -7.4, 11.4, 1.4, true, true);
  addBox(lg, 0.26, 11.7, 5.6, MAT.woodDark, -4.98, 11.4, 1.4, true, true);
  const bookCols = [0x3E6DB0, 0xC86846, 0x6D8C5A, 0xE3B34A, 0x5B8EAA];
  let bi = 0;
  for (const y of [5.45, 9.5, 13.5]) {
    for (const z of [-5.4, -2.2, 2.6, 5.2]) {
      addBox(lg, 0.32, 2.3, 1.6 + (bi % 2) * 0.4, std(bookCols[bi % bookCols.length], { roughness: 0.8 }), -3.2 + (bi % 2) * 1.0, y + 1.2, z, false, true);
      bi++;
    }
  }
  // 白色折跑楼梯
  for (let i = 0; i < 7; i++) addBox(lg, 2.3, 0.3, 0.72, MAT.white, 1.4, 5.6 + i * 0.42, -5.8 + i * 0.8, false, true);
  addBox(lg, 2.3, 0.28, 5.2, MAT.white, 1.4, 9.2, -2.3, true, true);

  // 幕墙竖梃与横梁
  const mullionMat = MAT.white;
  for (let i = -5; i <= 5; i++) {
    const x = i * 2.16;
    for (const z of [glassD / 2 + 0.12, -glassD / 2 - 0.12]) {
      addBox(lg, 0.15, glassH + 0.1, 0.18, mullionMat, x, glassBase + glassH / 2, z, false, false);
    }
  }
  for (let i = -3; i <= 3; i++) {
    const z = i * 2.1;
    for (const x of [glassW / 2 + 0.12, -glassW / 2 - 0.12]) {
      addBox(lg, 0.18, glassH + 0.1, 0.15, mullionMat, x, glassBase + glassH / 2, z, false, false);
    }
  }
  for (const y of [5.2, 8.6, 12.0, 15.4, 17.4]) {
    for (const z of [glassD / 2 + 0.14, -glassD / 2 - 0.14]) addBox(lg, glassW + 0.4, 0.15, 0.2, mullionMat, 0, y, z, false, false);
    for (const x of [glassW / 2 + 0.14, -glassW / 2 - 0.14]) addBox(lg, 0.2, 0.15, glassD + 0.4, mullionMat, x, y, 0, false, false);
  }
  // 四个玻璃盒子角柱
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(lg, 0.4, glassH + 0.4, 0.4, MAT.white, sx * glassW / 2, glassBase + glassH / 2, sz * glassD / 2, true, true);
  }

  // 东立面陶红色竖向格栅（效果图最醒目的橙红竖片）
  for (let z = -6.6; z <= 6.9; z += 1.7) {
    addBox(lg, 0.42, glassH + 0.3, 0.55, MAT.terracotta, glassW / 2 + 0.52, glassBase + glassH / 2, z, true, true);
  }
  // 南立面东端的格栅收边
  for (let x = 7.0; x <= 11.0; x += 1.0) {
    addBox(lg, 0.4, glassH + 0.3, 0.55, MAT.terracotta, x, glassBase + glassH / 2, glassD / 2 + 0.5, true, true);
  }
  addBox(lg, 0.52, 0.36, glassD + 0.2, MAT.terracottaDark, glassW / 2 + 0.52, glassBase + glassH + 0.15, 0, true, true);

  // 屋顶大挑板与花园
  const libRoof = new THREE.Mesh(roundedSlabGeo(26.0, 18.8, 2.3, 0.62), MAT.slab);
  libRoof.position.set(0, 17.78, 0);
  libRoof.castShadow = true; libRoof.receiveShadow = true;
  lg.add(libRoof);
  addBox(lg, 19.2, 0.16, 14.2, MAT.greenRoof, 0, 18.16, 0, false, true);
  addBox(lg, 1.5, 0.04, 12.6, MAT.pavingLight, -1.2, 18.26, 0, false, true);
  addBox(lg, 15.6, 0.04, 1.4, MAT.pavingLight, 0, 18.26, 3.2, false, true);
  [[-7.0, -4.2, 0.5], [5.2, -4.4, 0.46], [5.6, 4.0, 0.46]].forEach(([tx, tz, sc], i) => {
    const t = makeTree(sc, i + 1, false);
    t.position.set(tx, 18.23, tz);
    lg.add(t);
  });
  addBox(lg, 4.4, 0.42, 2.0, MAT.whiteWarm, 4.6, 18.44, 4.8, true, true);

  // LIBRARY 字牌（朝南，面向操场）
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(9.8, 2.7), librarySignMat);
  sign.position.set(-1.6, 13.85, glassD / 2 + 0.23);
  sign.renderOrder = 15;
  lg.add(sign);

  // 南侧白色台阶（基座平台 → 地面，7 级）
  for (let i = 0; i < 7; i++) {
    const top = 4.55 - i * 0.62;
    addBox(lg, 7.2, top, 0.78, MAT.white, -4.6, top / 2, glassD / 2 + 2.0 + i * 0.8, true, true);
  }
  for (const sx of [-1, 1]) {
    addBox(lg, 0.32, 0.95, 6.2, MAT.white, -4.6 + sx * 3.7, 1.85, glassD / 2 + 4.6, true, true);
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

function makeBlossomTree(scale = 1, variant = 0) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 2.7, 7), MAT.trunk);
  trunk.position.y = 1.35; trunk.castShadow = true; g.add(trunk);
  const mats = [std(0xE7B5C4, { roughness: 0.95, flatShading: true }), std(0xDDA3B7, { roughness: 0.95, flatShading: true })];
  const parts = [[0, 3.9, 0, 1.05], [0.9, 3.45, 0.2, 0.78], [-0.8, 3.5, -0.25, 0.72], [0.1, 4.7, -0.15, 0.62]];
  parts.forEach(([x, y, z, sc], i) => {
    const m = new THREE.Mesh(i === 0 ? treeGeoCache.crownA : treeGeoCache.crownB, mats[i % 2]);
    m.position.set(x, y, z); m.scale.setScalar(sc); m.rotation.set(i * 0.7, i * 1.3, i * 0.4);
    m.castShadow = true; m.receiveShadow = true; g.add(m);
  });
  g.scale.setScalar(scale);
  return g;
}

function ringTeaching(o) {
  // 单栋“日字/回字”教学楼：四面墙与内院一次成形，水平挑板、屋顶板为连续环形，转角不再重叠
  const { x1, z1, x2, z2, hx1, hz1, hx2, hz2, floors = 4, key, ribbedSouthX = null, trees = [], upper = null } = o;
  const g = new THREE.Group();
  const floorH = FLOOR_H;
  const h = floors * floorH;
  const coreH = h - 0.2;

  const addWall = (wx1, wz1, wx2, wz2, fl, baseY, hh) => {
    const w = wx2 - wx1, d = wz2 - wz1;
    const mats = [
      facadeMaterial(d, fl, 'teach'), facadeMaterial(d, fl, 'teach'),
      MAT.roof, MAT.roof,
      facadeMaterial(w, fl, 'teach'), facadeMaterial(w, fl, 'teach')
    ];
    const m = new THREE.Mesh(new THREE.BoxGeometry(w - 0.02, hh, d - 0.02), mats);
    m.position.set((wx1 + wx2) / 2, baseY + hh / 2, (wz1 + wz2) / 2);
    m.castShadow = true; m.receiveShadow = true; g.add(m);
    return m;
  };
  const extrudePoly = (pts, baseY, depth, mat, cast = true, receive = true) => {
    const geo = new THREE.ExtrudeGeometry(shapeFromXZ(pts), { depth, bevelEnabled: false, curveSegments: 1 });
    geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, mat);
    m.position.y = baseY; m.castShadow = cast; m.receiveShadow = receive; g.add(m);
    return m;
  };
  const ringPoly = (ox1, oz1, ox2, oz2, ix1, iz1, ix2, iz2, baseY, depth, mat, cast = true) => {
    const sh = shapeFromXZ([[ox1, oz1], [ox2, oz1], [ox2, oz2], [ox1, oz2]]);
    if (ix2 > ix1 + 0.1 && iz2 > iz1 + 0.1) sh.holes.push(pathFromXZ([[ix1, iz1], [ix2, iz1], [ix2, iz2], [ix1, iz2]]));
    const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 1 });
    geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, mat);
    m.position.y = baseY; m.castShadow = cast; m.receiveShadow = true; g.add(m);
    return m;
  };

  // 基座（环形，沿外墙和内院各出 0.45m）
  ringPoly(x1 - 0.45, z1 - 0.45, x2 + 0.45, z2 + 0.45, hx1 + 0.45, hz1 + 0.45, hx2 - 0.45, hz2 - 0.45, 0, 0.5, MAT.whiteWarm);

  // 四面外墙（边对边拼接，不互相穿插）
  addWall(x1, z1, x2, hz1, floors, 0.22, coreH);      // 北翼
  addWall(x1, hz2, x2, z2, floors, 0.22, coreH);      // 南翼
  addWall(x1, hz1, hx1, hz2, floors, 0.22, coreH);    // 西翼
  addWall(hx2, hz1, x2, hz2, floors, 0.22, coreH);    // 东翼（临操场封口）

  // 连续环形楼层挑板（外挑 + 内院挑出）
  const ov = 1.35;
  for (let f = 1; f < floors; f++) {
    ringPoly(x1 - ov, z1 - ov, x2 + ov, z2 + ov, hx1 + ov, hz1 + ov, hx2 - ov, hz2 - ov,
      f * floorH - 0.23, 0.46, MAT.slab);
  }
  // 连续环形屋顶大挑板
  const rov = 2.5;
  ringPoly(x1 - rov, z1 - rov, x2 + rov, z2 + rov, hx1 + rov, hz1 + rov, hx2 - rov, hz2 - rov,
    h + 0.2 - 0.32, 0.64, MAT.slab);
  // 屋顶环形绿化 + 步道
  ringPoly(x1 + 0.8, z1 + 0.8, x2 - 0.8, z2 - 0.8, hx1 - 0.35, hz1 - 0.35, hx2 + 0.35, hz2 + 0.35,
    h + 0.6, 0.16, MAT.greenRoof, false, true);
  const wcx = (x1 + hx1) / 2, ecx = (hx2 + x2) / 2, ncz = (z1 + hz1) / 2, scz = (hz2 + z2) / 2;
  addBox(g, 1.7, 0.04, (z2 - z1) - 4.4, MAT.pavingLight, wcx, h + 0.70, (z1 + z2) / 2, false, true);
  addBox(g, 1.7, 0.04, (z2 - z1) - 4.4, MAT.pavingLight, ecx, h + 0.70, (z1 + z2) / 2, false, true);
  addBox(g, (hx2 - hx1) - 2.0, 0.04, 1.6, MAT.pavingLight, (hx1 + hx2) / 2, h + 0.70, ncz, false, true);
  addBox(g, (hx2 - hx1) - 2.0, 0.04, 1.6, MAT.pavingLight, (hx1 + hx2) / 2, h + 0.70, scz, false, true);

  // 角柱
  for (const px of [x1 + 0.32, x2 - 0.32]) for (const pz of [z1 + 0.32, z2 - 0.32]) {
    addBox(g, 0.58, h + 0.1, 0.58, MAT.white, px, (h + 0.1) / 2 + 0.15, pz, true, true);
  }

  // 4 层屋顶上的小树
  for (const [tx, tz, ts] of trees) {
    const t = makeTree(ts, 1, false); t.position.set(tx, h + 0.68, tz); g.add(t);
    addBox(g, 2.6, 0.32, 2.6, MAT.whiteWarm, tx, h + 0.82, tz, true, true);
  }

  // 西侧 5 层主楼（在北/南 4 层围合体之上加一层，不共用同一标高的屋面）
  if (upper) {
    const ub = floors * floorH, uh = FLOOR_H, topH = ub + uh;
    for (const [ux1, uz1, ux2, uz2] of upper.walls) addWall(ux1, uz1, ux2, uz2, 1, ub, uh);
    extrudePoly(upper.roof, topH + 0.2 - 0.32, 0.64, MAT.slab);
    extrudePoly(upper.deck, topH + 0.52, 0.16, MAT.greenRoof, false, true);
    for (const [sx1, sz1, sx2, sz2] of (upper.paths || [])) {
      addBox(g, Math.abs(sx2 - sx1), 0.04, Math.abs(sz2 - sz1), MAT.pavingLight, (sx1 + sx2) / 2, topH + 0.70, (sz1 + sz2) / 2, false, true);
    }
    for (const [tx, tz, ts] of (upper.trees || [])) {
      const t = makeTree(ts, 2, false); t.position.set(tx, topH + 0.68, tz); g.add(t);
      addBox(g, 2.8, 0.32, 2.8, MAT.whiteWarm, tx, topH + 0.82, tz, true, true);
    }
  }

  // 北立面陶土色竖向点缀
  if (key === 'north') {
    for (const xx of [-42, -28]) addBox(g, 3.4, 12.2, 0.5, MAT.terracotta, xx, 6.6, z1 - 0.15, true, true);
  }
  // 南院沿泰吉路：白色横向线条 + 陶土色窗套
  if (ribbedSouthX) {
    const [rx1, rx2] = ribbedSouthX, len = rx2 - rx1, lcx = (rx1 + rx2) / 2;
    for (let f = 0; f < floors + 1; f++) {
      for (const dy of [0.56, 0.8, 1.04]) {
        addBox(g, len, 0.065, 0.26, MAT.white, lcx, f * floorH + dy, z2 + 0.32, false, true);
      }
    }
    for (const xx of [rx1 + 1.8, rx2 - 2.4]) {
      addBox(g, 2.0, (floors + 1) * floorH - 1.8, 0.26, MAT.terracotta, xx, ((floors + 1) * floorH - 1.8) / 2 + 1.2, z2 + 0.14, true, true);
    }
  }

  g.traverse(m => { if (m.isMesh) m.userData.infoKey = key; });
  return g;
}

function buildBuildings() {
  scene.add(buildingsRoot);
  buildingsRoot.position.y = Y0;

  // ---------- 北院教学楼：日字形（四边封口的回字内院），东侧临操场一侧封口 ----------
  buildingsRoot.add(ringTeaching({
    x1: -70.5, z1: -72, x2: -16, z2: -14,
    hx1: -54.5, hz1: -55, hx2: -24, hz2: -31,
    floors: 4, key: 'north',
    trees: [[-38, -63.4, 0.44], [-21, -43.2, 0.4], [-37, -22.6, 0.43]],
    upper: {
      walls: [[-70.5, -72, -54.5, -14]],
      roof: [[-73.1, -74.6], [-52.0, -74.6], [-52.0, -11.4], [-73.1, -11.4]],
      deck: [[-69.75, -71.25], [-55.25, -71.25], [-55.25, -14.75], [-69.75, -14.75]],
      paths: [[-63.4, -69, -61.8, -17]],
      trees: [[-64.5, -65, 0.48], [-64.5, -45, 0.44], [-64.5, -23, 0.48]]
    }
  }));

  // 图书馆 / 报告厅（北侧偏西）
  buildLibrary();

  // ---------- 中央连接体与跨院连桥 ----------
  // 西侧 2 层综合连接体，把南北两栋日字楼在首层串起来
  buildingsRoot.add(wing({
    x1: -70.5, z1: -14, x2: -56, z2: 10, floors: 2, floorH: 4.05, key: 'link', roofGarden: true,
    overhang: 1.2, roofOverhang: 2.1, addRoofTrees: false
  }));
  // 南北院之间的二层玻璃连桥（跨过中央庭院）
  const bridge = new THREE.Group();
  addBox(bridge, 5.2, 0.34, 25.0, MAT.white, -36, 4.55, -2, true, true);
  addBox(bridge, 5.2, 0.3, 25.0, MAT.white, -36, 7.75, -2, true, true);
  const bridgeGlass = new THREE.Mesh(new THREE.BoxGeometry(4.8, 2.7, 24.2), GLASS_MAT_LIGHT);
  bridgeGlass.position.set(-36, 6.15, -2); bridgeGlass.renderOrder = 11;
  bridge.add(bridgeGlass);
  for (const bz of [-13.8, 9.8]) for (const bx of [-38.2, -33.8]) addBox(bridge, 0.16, 2.8, 0.16, MAT.white, bx, 6.15, bz, false, false);
  for (let k = -10; k <= 8; k += 3) addBox(bridge, 5.0, 0.12, 0.12, MAT.white, -36, 7.92, k, false, false);
  bridge.traverse(m => { if (m.isMesh) { m.userData.infoKey = 'link'; PICKABLES.push(m); } });
  buildingsRoot.add(bridge);

  // ---------- 南院教学楼：日字形（四边封口的回字内院），东侧临操场一侧封口 ----------
  buildingsRoot.add(ringTeaching({
    x1: -70.5, z1: 10, x2: -17, z2: 72,
    hx1: -54.5, hz1: 26, hx2: -25, hz2: 55,
    floors: 4, key: 'south', ribbedSouthX: [-54, -21],
    trees: [[-39, 18.5, 0.44], [-21.5, 39, 0.4], [-39, 63.2, 0.44], [-28, 63.2, 0.4]],
    upper: {
      walls: [[-70.5, 10, -54.5, 72], [-54.5, 55, -18, 72]],
      roof: [[-73.1, 7.4], [-52.0, 7.4], [-52.0, 52.2], [-15.4, 52.2], [-15.4, 74.6], [-73.1, 74.6]],
      deck: [[-69.75, 10.75], [-55.25, 10.75], [-55.25, 55.75], [-18.75, 55.75], [-18.75, 71.25], [-69.75, 71.25]],
      paths: [[-63.3, 12, -61.7, 51], [-52, 62.2, -22, 63.8]],
      trees: [[-64.5, 19, 0.48], [-64.5, 41, 0.44], [-64.5, 65, 0.48], [-38, 63.5, 0.44], [-23.5, 63.5, 0.42]]
    }
  }));

  // 南院东南角：校门雨棚、圆角柱、校牌
  buildGate();

  // ---------- 日字形内院的粉花树（效果图里最醒目的庭院特征） ----------
  const blossoms = [
    // 北院内院
    [-41.5, -43.5, 0.95], [-29.5, -47.0, 0.88], [-34.5, -36.0, 0.8],
    // 南院内院
    [-42.5, 35.0, 0.98], [-30.5, 31.0, 0.88], [-34.0, 45.5, 0.95], [-45.5, 46.0, 0.82],
    // 中央庭院
    [-49.0, -6.5, 0.86], [-25.0, -8.0, 0.92], [-24.0, 5.0, 0.86]
  ];
  blossoms.forEach(([x, z, sc], i) => {
    const t = makeBlossomTree(sc, i);
    t.position.set(x, 0.06, z);
    buildingsRoot.add(t);
  });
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
  { key: 'north', label: '北院教学楼（日字形）', pos: [-42, 20.6, -41] },
  { key: 'library', label: '图书馆 · 玻璃盒子', pos: [-13.5, 19.8, -62] },
  { key: 'south', label: '南院教学楼（日字形）', pos: [-40, 20.6, 40] },
  { key: 'gate', label: '校门 · 泰吉路 216 号', pos: [-4.0, 8.7, 67.0], extra: 'gate-label' },
  { key: 'field', label: '二层操场 · 蓝色跑道', pos: [32, 9.6, 6] },
  { key: 'field', label: '北 D 区 · 白色弧形下沉小院', pos: [32, 8.9, -43.5], minor: true },
  { key: 'field', label: '南 D 区 · 篮球场', pos: [32, 7.6, 37.5], minor: true },
  { key: 'roof', label: '屋顶花园', pos: [-42, 14.8, -63.5], minor: true },
  { key: 'link', label: '中央连桥与庭院', pos: [-36, 9.0, -2], minor: true },
  // ---- 中学部（在建 · 方案预览）----
  { key: 'middle', label: '中学部 · 在建（方案预览）', pos: [318, 30, -82], campus: 'middle', noOcclude: true, extra: 'mid-label' },
  { key: 'middleTeach', label: '4 条东西向退台教学楼', pos: [222, 27, -58], campus: 'middle', noOcclude: true, minor: true },
  { key: 'middleField', label: '400m 大操场 · 足球场', pos: [354, 10, -27], campus: 'middle', noOcclude: true, minor: true },
  { key: 'middleDorm', label: '学生宿舍 / 综合楼 · 约 10F', pos: [264, 42, -160], campus: 'middle', noOcclude: true, minor: true },
  { key: 'middleGym', label: '体育馆 / 游泳馆', pos: [124, 21.5, 34], campus: 'middle', noOcclude: true, minor: true },
  { key: 'middleDrum', label: '圆厅 · 科学艺术馆（推测）', pos: [128, 20.0, -74], campus: 'middle', noOcclude: true, minor: true },
  { key: 'middleGate', label: '南入口 · 采光顶与弧形雨棚', pos: [182, 10.2, 56], campus: 'middle', noOcclude: true, minor: true },
  { key: 'middleBridge', label: '白色曲线连桥', pos: [180, 10.4, -58], campus: 'middle', noOcclude: true, minor: true },
  // ---- 地图标注（两个校园通用）----
  { map: true, cls: 'road-label', label: '国恒街', pos: [-80.6, 1.2, -12] },
  { map: true, cls: 'road-label', label: '泰吉路', pos: [25, 1.2, 86.2] },
  { map: true, cls: 'road-label', label: '国维街', pos: [-170, 1.2, 31] },
  { map: true, cls: 'road-label', label: '两校之间规划路', pos: [83.4, 1.2, -46] },
  { map: true, cls: 'road-label', label: '锦阳大道（东侧 54m）', pos: [449, 1.2, -96] },
  { map: true, cls: 'road-label', label: '北侧 20m 规划路', pos: [248, 1.2, -211] },
  { map: true, cls: 'context-label', label: '西派交子（北面隔路）', pos: [-72, 35, -116] },
  { map: true, cls: 'context-label', label: '交子峯萃（西侧紧邻）', pos: [-104, 35, 16] },
  { map: true, cls: 'context-label grove-label', label: '生研所 · 一片绿林（西北）', pos: [-252, 17, -100] }
];

const INFO = {
  overview: {
    kicker: '校园概览 · OVERVIEW',
    title: '小学部已投用，<br>东侧中学部做 <span class="thin">方案预览</span>',
    desc: '这里是成都市七中育才学校白鹭湾校区（K15）：西侧<b>小学部</b>（成都师范附属小学白鹭湾校区）2026 年 9 月已投用，<b>蓝色操场整体抬升在二层平台</b>上；东侧<b>中学部</b>还在施工，按用地条件图、官方效果图、K15 鸟瞰图和 2026 卫星影像做成 3D 方案预览。本轮又补了设计方基准方中方案、施工航拍与 2026 专项债等公开资料，把中学地块深度、4 条东西向退台教学楼、400m 跑道、北侧高层和小学两栋日字形教学楼一起重新校准。',
    stats: [
      ['2F', '小学操场 · 二层平台'],
      ['30.3<small> 亩</small>', '小学部净用地'],
      ['308 × 274<small> m</small>', '中学部地块（用地条件图）'],
      ['在建', '中学部 · 方案预览']
    ],
    chips: ['小学部已投用', '中学部在建', '操场在二层', '方案预览 ≠ 竣工图'],
    note: '方位（上北下南）：西侧紧邻交子峯萃，北面隔路西派交子，西北远处绿林为生研所。点“07 中学部”进入东侧中学部预览；点导航“建模材料”可逐张翻看两轮收集的官方效果图、用地条件图、航拍与卫星依据。',
    noteType: 'blue'
  },
  north: {
    kicker: '北院 · 教学组团',
    title: '北院，<br>四边封口的 <em>日字教学楼</em>',
    desc: '北院不是开口朝操场的 C 字楼，而是西侧 5 层主楼 + 北、南、东三面 4 层翼楼围成的 <b>日字形（完整回字内院）</b>：<b>靠近操场的东侧同样封口</b>，内院约 30×24m，种着效果图里标志性的粉花树。白色水平挑板、陶土色窗套和屋顶花园沿立面展开；东翼外侧留出宽阶梯，直上二层操场。',
    stats: [['5F', '西侧沿国恒街主楼'], ['4F', '北、南、东三翼'], ['日字形', '四边封口 · 东侧临操场'], ['9.5m 宽', '东翼前阶梯上操场']],
    chips: ['白 + 陶土色', '日字形围合', '东侧封口', '阶梯直上操场'],
    note: '按 2026 建成航拍、卫星图与现场观察校准：两栋楼分列操场西北、西南，临操场一侧都是封口的，整体像“日”字形；操场西侧在中央庭院和两栋楼东翼前共留了三座阶梯。',
    noteType: 'blue'
  },
  library: {
    kicker: '图书馆 / 报告厅 · LIBRARY',
    title: '悬在操场北侧的<br><em>玻璃盒子</em>',
    desc: '效果图上直接标着 <b>LIBRARY</b>。它落在校园北侧偏西、跑道北弯外侧：首层架空由白色圆柱和 V 形斜撑托起，上部是通透玻璃幕墙，东端用一排陶红色竖向格栅收边，屋顶仍是花园。',
    stats: [['3F', '玻璃体量（约 12.4m 高）'], ['22 × 15<small> m</small>', '玻璃盒子平面（模型）'], ['首层', '架空柱 + V 形斜撑'], ['陶红格栅', '东立面与东南角']],
    chips: ['效果图标注 LIBRARY', '北侧偏西落位', '白色圆柱架空'],
    note: '模型里的书架、折跑楼梯为示意陈设；玻璃盒子、架空柱、格栅与朝向按官方效果图和卫星影像对位。',
    noteType: 'clay'
  },
  south: {
    kicker: '南院 · 教学组团',
    title: '南院，<br>沿泰吉路展开的 <em>日字教学楼</em>',
    desc: '南院与北院同构：西侧 5 层主楼、北侧 4 层翼楼、东侧临操场 4 层翼楼、南侧沿泰吉路 5 层主楼围成一个<b>四边封口的日字形内院</b>。南侧沿街立面用白色横向线条和陶土色窗套收边，内院里是彩色活动圆圈和粉花树；东翼前留出宽阶梯通往二层操场，校门紧贴在南院东南角。',
    stats: [['5F', '西侧 + 沿泰吉路主楼'], ['4F', '北侧 + 东侧翼楼'], ['日字形', '四边封口 · 东侧临操场'], ['9.5m 宽', '东翼前阶梯上操场']],
    chips: ['日字形围合', '东侧封口', '沿泰吉路白线条立面', '阶梯直上操场'],
    note: '旧版曾把这里做成东侧开口的 C 字楼；按现场观察和 2026 建成航拍纠正——临操场一侧是封口的，东翼前留阶梯上二层操场。',
    noteType: 'blue'
  },
  gate: {
    kicker: '主入口 · 泰吉路 216 号',
    title: '白色圆角柱，<br>托着一片<em>木色雨棚</em>',
    desc: '真正的主入口在泰吉路一侧，位于南院东南角、二层平台西南角之间。白色圆角柱和陶木色格栅雨棚是实拍里最有辨识度的一角；柱上挂着两块竖牌——成都师范附属小学白鹭湾校区、四川省成都市七中育才学校白鹭湾校区（小学部）。',
    stats: [['泰吉路 216', '采购公告门牌'], ['圆角白柱', '柱面挂两块竖牌'], ['木色格栅', '雨棚吊顶'], ['伸缩门', '半开状态']],
    chips: ['实拍校门对位', '平台下方入口'],
    note: '另有物业/厨房采购公告写“国恒街 125 号”，两个地址口径并存；模型按现场实拍的泰吉路一侧校门还原。',
    noteType: 'clay'
  },
  field: {
    kicker: '二层操场 · SPORTS FIELD',
    title: '抬到二层的操场，<br>蓝色跑道 + <em>下沉小院与篮球场</em>',
    desc: '小学部操场整体抬升约 <b>4.8 米</b>，坐在首层功能用房之上（红星新闻 2026-08 提到运动场下方藏着游泳馆、报告厅、室内篮球馆和食堂）。平台外圈是南北向蓝色环形跑道；<b>北 D 区</b>是白色弧形雨棚罩着的三级下沉小院，配两片淡蓝色玻璃采光顶；<b>南 D 区</b>是一整片蓝灰色篮球场；内场中部是条纹足球场；西侧由三座宽阶梯上台：中央庭院主台阶，以及北院、南院日字楼东翼前的两座阶梯——<b>操场与教学楼就是靠这些楼梯连接</b>。',
    stats: [['+4.8<small> m</small>', '操场抬升（二层平台）'], ['134 × 68<small> m</small>', '跑道外轮廓（模型）'], ['3 级弧形', '北 D 区下沉小院'], ['1 片标准', '南 D 区篮球场']],
    chips: ['操场在二层', '首层功能用房', '北端下沉小院 + 采光顶', '南端整片篮球场'],
    note: '本轮按 2025-12 官方小学效果图 + 卫星影像纠正了旧版误读：删掉了虚构的“西侧退台看台、13 级入口大台阶、北端五级阶梯看台、两片篮球场”，改为真实的白月牙形下沉小院、两片采光顶和一整片篮球场。',
    noteType: 'blue'
  },
  roof: {
    kicker: '屋顶花园 · ROOF GARDEN',
    title: '把屋顶，<br>还给<em>草地和树</em>',
    desc: '北院、南院和图书馆的屋顶都不是空着的：白色挑檐围出的屋面上铺了绿化、步道和小树，层层退台让低层的屋顶变成可进入的露台，也让操场方向的视线更通透。',
    stats: [['5F', '主楼屋顶'], ['4F', '翼楼屋顶'], ['3F', '图书馆玻璃盒屋顶'], ['多处', '屋顶花园']],
    chips: ['可进入露台', '与操场视线连通'],
    note: '屋顶花园的种植与铺装按效果图的“绿色退台”意向示意，具体植物配置以校方实际为准。',
    noteType: 'blue'
  },
  link: {
    kicker: '中央连接体 / 连桥 · LINK',
    title: '两栋日字楼之间，<br>一座小连接体和<em>二层玻璃连桥</em>',
    desc: '南北两栋日字楼之间留出一座中央庭院：西端用 2 层连接体把两楼串起来，中间一条 24m 长的二层玻璃连桥跨过庭院，东端接上操场的中央宽台阶；两栋楼各自的东翼前也各有一座阶梯直上操场。庭院里有粉花树、彩色活动场地和一块淡蓝色小活动场。',
    stats: [['2F', '西侧连接体'], ['约 24<small> m</small>', '跨院玻璃连桥'], ['宽台阶', '庭院 → 二层操场'], ['中央庭院', '粉花树 + 活动场地']],
    chips: ['连接南北日字楼', '玻璃连桥', '上操场的宽台阶'],
    note: '连桥与连接体为空间关系示意，具体房间功能未在公开资料中逐项披露。',
    noteType: 'blue'
  },
  middle: {
    kicker: '中学部 · 在建方案预览',
    title: '东侧中学部，<br>96 班完全中学的 <em>方案预览</em>',
    desc: '中学部在小学部正东、隔 20m 规划路，用地条件图给出 <b>308.43m × 274.32m</b>（约 122 亩），2026 专项债披露总建筑面积 <b>170,338㎡</b>，目前仍在施工。本轮按官方中学效果图、K15 鸟瞰图、基准方中方案和卫星图重做：<b>4 条东西向阶梯退台教学楼</b>沿南北排成一列，从西侧 7 层逐级退到东侧 3 层；北端是约 10 层的学生宿舍 / 综合楼；中部是圆形科学艺术馆（推测）与曲线连桥；西南角是带白色肋条坡屋顶和锈红大框的体育馆；南侧是玻璃采光顶 + 白色弧形雨棚的主入口；东侧是 400m 跑道和完整足球场。',
    stats: [['308 × 274<small> m</small>', '地块（用地条件图）'], ['17.03<small> 万㎡</small>', '总建筑面积（2026 专项债）'], ['96<small> 班</small>', '完全中学（2024 用地条件）'], ['预计 2027', '投用（以官方为准）']],
    chips: ['4 条东西向退台教学楼', '400m 跑道 + 足球场', '约 10F 宿舍 / 综合楼', '在建 · 方案预览'],
    note: '旧版把中学地块压成 340×150m，只有真实深度的一半；本轮已按 308×274m 重做。班级数存在口径差异：2024 用地条件为初高中 96 班 / 4500 人，2026 专项债写 138 个教学班 / 6900 学位；时间上主体结构 2026 年已封顶、装修中，计划 2027 年投用（以官方为准）。圆厅、体育馆等具体功能为按效果图与官微设施清单推测，点导航“建模材料”可看依据。',
    noteType: 'clay'
  },
  middleTeach: {
    kicker: '中学部 · 阶梯退台教学楼',
    title: '4 条东西向“长条”，<br>从 7 层降到 <em>3 层</em>',
    desc: '教学组团不是南北两排楼，而是 <b>4 条平行的东西向长条</b>，自北向南排成一列，每条约 96m 长、24m 进深。每条都从西端 7 层向东逐级退到 5 层、4 层、3 层，面向操场的一侧最低；白色水平挑板、陶土色窗带和屋顶花园层层叠叠，西端高处立着白色蝴蝶形折板雨棚。相邻长条之间留约 20m 庭院，两两一组由 2 层玻璃中庭串联。',
    stats: [['4 条', '东西向平行长条'], ['96 × 24<small> m</small>', '单条平面（模型）'], ['7F → 3F', '自西向东逐级退台'], ['约 20<small> m</small>', '条带之间庭院']],
    chips: ['阶梯退台', '蝴蝶折板雨棚', '屋顶花园', '玻璃中庭'],
    note: '按 2026 K15 俯视效果图、官方中学效果图与封顶航拍反推；具体各栋层数与内部功能未逐栋公布，模型为体量示意。',
    noteType: 'clay'
  },
  middleDorm: {
    kicker: '中学部 · 学生宿舍 / 综合楼',
    title: '北端高层，<br>约 10 层的<em>方格立面</em>',
    desc: '地块北端是一栋约 92 × 56m、10 层的高层体量，白色方格立面配陶土色竖带，屋顶有绿化与太阳能板。五冶披露中学建设内容包含<b>学生宿舍、综合楼</b>，2026 专项债列学生宿舍 54,046㎡、综合楼 19,652㎡，与这栋高层的规模吻合；西侧接一栋 6 层附楼。',
    stats: [['约 10F', '北端高层'], ['92 × 56<small> m</small>', '主楼平面（模型）'], ['学生宿舍', '专项债 54,046㎡'], ['综合楼', '专项债 19,652㎡']],
    chips: ['白色方格立面', '陶土色竖带', '屋顶绿化'],
    note: '具体哪部分是宿舍、哪部分是综合楼未在效果图中标注，模型按体量与公开建设内容合并示意为“学生宿舍 / 综合楼”。',
    noteType: 'clay'
  },
  middleField: {
    kicker: '中学部 · 400m 大操场',
    title: '东侧 400m 跑道，<br>包住一整块<em>足球场</em>',
    desc: '中学部操场在地块东侧、紧靠锦阳大道，是南北向的 400m 标准跑道（模型外轮廓 176 × 88m）。内场是一整块带修剪条纹的 11 人制足球场（约 100 × 62m），两端 D 区不再放橙红小篮球场；跑道西侧直道外有四级低矮看台衔接教学组团。',
    stats: [['176 × 88<small> m</small>', '跑道外轮廓（模型）'], ['136 × 68<small> m</small>', '跑道内场'], ['约 100 × 62<small> m</small>', '足球场（示意）'], ['4 级', '西侧看台']],
    chips: ['南北向 400m 跑道', '完整足球场', '无 D 区小场'],
    note: '按 2026 俯视效果图与卫星影像校准：旧版把内场切成足球场 + 两片橙红小场是误读，已删除。',
    noteType: 'blue'
  },
  middleGym: {
    kicker: '中学部 · 体育馆 / 游泳馆（推测）',
    title: '西南角体育馆：<br>白色肋条坡屋顶 + <em>锈红大框</em>',
    desc: '地块西南角是一栋约 56 × 56m 的大跨建筑：白色双坡屋顶上排着南北向肋条，西侧立面套着一座 17m 高的锈红色大框门廊，中间是竖向百叶。五冶披露中学含<b>风雨操场、游泳池</b>，官微提到<b>恒温游泳池</b>；结合基准方中街景效果图，这里是最合理的体育馆 / 游泳馆位置。',
    stats: [['约 56 × 56<small> m</small>', '大跨体量（模型）'], ['约 18.6<small> m</small>', '屋脊高度'], ['17<small> m</small>', '锈红大框门廊'], ['风雨操场', '含游泳池（公开建设内容）']],
    chips: ['白色肋条坡屋顶', '锈红大框入口', '体育馆 / 游泳馆（推测）'],
    note: '效果图没有逐栋标注功能，模型把五冶/官微披露的体育馆、游泳池、风雨操场合并为这一处示意；也有可能是多功能厅 / 食堂，以校方最终公布为准。',
    noteType: 'clay'
  },
  middleDrum: {
    kicker: '中学部 · 中央圆厅（功能推测）',
    title: '公园旁的圆厅，<br>绿化屋面 + <em>斜切玻璃采光顶</em>',
    desc: '中央公园西侧有一栋直径约 36m、4 层的圆形“鼓楼”：每层有白色挑檐环与陶土色竖向格栅，屋顶是绿化圆盘，上面斜切一块椭圆玻璃采光顶；白色曲线连桥把圆厅、教学组团 2 层和南入口串起来。七中育才官微列出的中学设施含演艺中心、学术报告厅、科学艺术馆、STEAM 创新中心，圆厅很可能是其中之一。',
    stats: [['4F', '圆厅层数'], ['约 36<small> m</small>', '直径'], ['绿化屋面', '+ 斜切采光顶'], ['功能', '推测为科学艺术馆 / 报告厅类']],
    chips: ['圆形鼓楼', '螺旋绿化屋面', '曲线连桥'],
    note: '该建筑的官方名称没有在公开资料中逐栋对应；模型按 2026 俯视效果图的圆形轮廓、层数与采光顶特征还原，功能仅作推测。',
    noteType: 'clay'
  },
  middleGate: {
    kicker: '中学部 · 南入口',
    title: '南入口：<br>蓝色玻璃采光顶 + 白色<em>弧形雨棚</em>',
    desc: '中学部主入口朝南面向泰吉路：一片约 24 × 13m 的蓝色玻璃采光顶嵌在下沉广场里，北侧是白色弧形雨棚和玻璃门厅，南侧用五级宽台阶下到人行道；西侧紧挨体育馆的锈红色大框，东侧连教学组团，形成官方效果图里那条完整的入口轴线。',
    stats: [['24 × 13<small> m</small>', '玻璃采光顶（模型）'], ['弧形', '白色雨棚'], ['5 级', '入口宽台阶'], ['朝南', '面向泰吉路']],
    chips: ['玻璃采光顶', '白色弧形雨棚', '下沉广场', '泰吉路主入口'],
    note: '按官方入口效果图 `middle_launch_plaza`、K15 鸟瞰图与卫星影像对位；广场下沉深度与具体标高为示意。',
    noteType: 'clay'
  },
  middleBridge: {
    kicker: '中学部 · 曲线连桥',
    title: '越过中央公园的<br><em>白色曲线连桥</em>',
    desc: '几段白色曲线步道从圆厅出发，穿过中央公园，接到教学组团二层露台与南入口，把原本被院落切开的几个组团缝在一起。桥面和栏板都用白色，在绿色草坪上很醒目。',
    stats: [['2F', '标高（示意）'], ['曲线', '平面线形'], ['3 处', '白色支柱'], ['串联', '圆厅 / 教学楼 / 南入口']],
    chips: ['曲线造型', '串联各组团', '方案示意'],
    note: '连桥在效果图中可见，但具体落位和结构做法未公开，模型按视觉关系示意。',
    noteType: 'clay'
  }
};

const VIEWS = {
  // 总览：把西侧小学部与东侧中学部（含向北延伸 274m 的完整地块）一起收入画面
  overview: { pos: [215, 555, 840], target: [215, 0, -58] },
  field: { pos: [88, 42, 100], target: [28, 10, -2] },
  gate: { pos: [10, 3.0, 88], target: [-3, 7.0, 61] },
  library: { pos: [22, 26, -6], target: [-12, 13, -58] },
  plan: { pos: [0, 236, 32], target: [0, 0, -2] },
  // 中学部方案预览：从南偏西看完整地块，入口/体育馆近景、退台组团居中、400m 跑道在右、北侧高层在最后
  middle: { pos: [70, 340, 580], target: [188, 4, -58] },
  // 周边方位视角：上北下南，把交子峯萃（西）、西派交子（北）和生研所绿林（西北）一起纳入
  around: { pos: [-44, 500, 126], target: [-44, 0, -28] }
};
// 手机竖屏：总览拉高，把小学部 + 中学部完整收入一条竖带
const MOBILE_OVERVIEW = { pos: [170, 2550, 560], target: [170, 0, 430] };
const MOBILE_MIDDLE = { pos: [215, 1550, 420], target: [215, 0, 185] };
// 手机竖屏下方信息卡会占掉屏幕一半，把主场景整体往上推，避免球场/建筑被卡片挡住
const MOBILE_FIELD = { pos: [88, 42, 118], target: [28, 10, 16] };
const MOBILE_LIBRARY = { pos: [22, 26, 6], target: [-12, 13, -46] };
const MOBILE_GATE = { pos: [10, 3.0, 96], target: [-3, 7.0, 69] };
const MOBILE_PLAN = { pos: [0, 255, 92], target: [0, 0, 62] };
// 手机竖屏横向上很窄，周边视角需要拉得更高才能同时装下西侧交子峯萃和西北角生研所绿林；
// 手机端切换到“周边”时会临时收起底部信息卡，让整幅方位图铺满屏幕。
const MOBILE_AROUND = { pos: [-121, 1120, 320], target: [-121, 0, -28] };
function getView(name) {
  if (isSmallScreen() && name === 'overview') return MOBILE_OVERVIEW;
  if (isSmallScreen() && name === 'middle') return MOBILE_MIDDLE;
  if (isSmallScreen() && name === 'field') return MOBILE_FIELD;
  if (isSmallScreen() && name === 'library') return MOBILE_LIBRARY;
  if (isSmallScreen() && name === 'gate') return MOBILE_GATE;
  if (isSmallScreen() && name === 'plan') return MOBILE_PLAN;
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
    const topFocused = $('#top').classList.contains('focused');
    // 中学部专属预览：只保留中学部热点，隐藏小学部热点与周边道路/小区标注
    if (activeCampus === 'middle' && (item.data.map || (item.data.campus || 'primary') !== 'middle')) { item.el.classList.remove('visible'); continue; }
    // 手机端总览：标题和底部卡片之间只剩一小块画面，隐藏全部热点标签避免互相压住
    if (w <= 960 && activeCampus === 'both' && !topFocused) { item.el.classList.remove('visible'); continue; }
    // 手机端中学部预览：隐藏主标签和次要标签，保留四个组团标签即可
    if (w <= 960 && activeCampus === 'middle') {
      if (item.data.key === 'middle' && !item.data.minor) { item.el.classList.remove('visible'); continue; }
      if (['middleDrum', 'middleBridge'].includes(item.data.key)) { item.el.classList.remove('visible'); continue; }
    }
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
  if (isSmallScreen() && viewName !== 'overview' && viewName !== 'middle' && viewName !== 'field' && viewName !== 'library' && viewName !== 'gate' && viewName !== 'plan') {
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