import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Instant 0.5ms 2D equirectangular studio softbox environment texture
 * (replaces expensive 6-face PMREMGenerator cubemap render on boot).
 */
function createCulinaryStudioEnv() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  // Base warm studio gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 128);
  bg.addColorStop(0, '#FFFDF9');
  bg.addColorStop(0.45, '#F4EAE0');
  bg.addColorStop(1, '#D5C3AE');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 128);

  // Overhead crisp softbox highlight
  const topBox = ctx.createRadialGradient(128, 22, 4, 128, 22, 58);
  topBox.addColorStop(0, 'rgba(255, 255, 255, 1)');
  topBox.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = topBox;
  ctx.fillRect(40, 0, 176, 80);

  // Warm tangerine right studio bounce
  const rightBox = ctx.createRadialGradient(204, 62, 4, 204, 62, 48);
  rightBox.addColorStop(0, 'rgba(255, 208, 166, 0.95)');
  rightBox.addColorStop(1, 'rgba(255, 208, 166, 0)');
  ctx.fillStyle = rightBox;
  ctx.fillRect(140, 14, 116, 96);

  // Cool daylight window left fill
  const leftBox = ctx.createRadialGradient(48, 56, 4, 48, 56, 48);
  leftBox.addColorStop(0, 'rgba(226, 249, 236, 0.9)');
  leftBox.addColorStop(1, 'rgba(226, 249, 236, 0)');
  ctx.fillStyle = leftBox;
  ctx.fillRect(0, 10, 110, 96);

  const tex = new THREE.CanvasTexture(canvas);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Fine bone-china micro-glaze texture.
 */
function createPorcelainTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FFFDF9';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 240; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(224, 212, 198, 0.14)' : 'rgba(255, 255, 255, 0.35)';
    ctx.beginPath();
    ctx.arc(Math.random() * 256, Math.random() * 256, 0.7 + Math.random() * 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Rich toasted brioche color + bump maps with pale sliced crumb skirt.
 */
function createBriocheTextures() {
  const cCanvas = document.createElement('canvas');
  cCanvas.width = 256;
  cCanvas.height = 256;
  const ctx = cCanvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#9E4612');
  grad.addColorStop(0.28, '#C8661D');
  grad.addColorStop(0.65, '#DF8B36');
  grad.addColorStop(0.86, '#F2CA8A'); // light toasted cut edge
  grad.addColorStop(1, '#F6DFB6');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const bCanvas = document.createElement('canvas');
  bCanvas.width = 256;
  bCanvas.height = 256;
  const bCtx = bCanvas.getContext('2d');
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 450; i += 1) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 1 + Math.random() * 4;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 206, 138, 0.08)' : 'rgba(84, 34, 8, 0.09)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    bCtx.fillStyle = i % 2 === 0 ? 'rgba(195, 195, 195, 0.14)' : 'rgba(65, 65, 65, 0.14)';
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
  }

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bCanvas);
  return { map, bumpMap };
}

/**
 * Char-seared artisan patty color + bump maps.
 */
function createPattyTextures() {
  const cCanvas = document.createElement('canvas');
  cCanvas.width = 256;
  cCanvas.height = 256;
  const ctx = cCanvas.getContext('2d');
  ctx.fillStyle = '#4B2415';
  ctx.fillRect(0, 0, 256, 256);

  const bCanvas = document.createElement('canvas');
  bCanvas.width = 256;
  bCanvas.height = 256;
  const bCtx = bCanvas.getContext('2d');
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(20, 8, 4, 0.78)';
  ctx.lineWidth = 10;
  bCtx.strokeStyle = '#303030';
  bCtx.lineWidth = 10;
  for (let i = -256; i < 512; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 150, 256);
    ctx.stroke();

    bCtx.beginPath();
    bCtx.moveTo(i, 0);
    bCtx.lineTo(i + 150, 256);
    bCtx.stroke();
  }

  for (let i = 0; i < 800; i += 1) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(138, 76, 46, 0.28)' : 'rgba(24, 9, 5, 0.32)';
    ctx.fillRect(x, y, 2.5, 2.5);
    bCtx.fillStyle = i % 2 === 0 ? 'rgba(225, 225, 225, 0.24)' : 'rgba(35, 35, 35, 0.24)';
    bCtx.fillRect(x, y, 2.5, 2.5);
  }

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bCanvas);
  return { map, bumpMap };
}

function createTomatoTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#D92A20';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#B21B14';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(128, 128, 118, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2;
    ctx.save();
    ctx.translate(128, 128);
    ctx.rotate(a);
    ctx.fillStyle = '#9A1811';
    ctx.beginPath();
    ctx.ellipse(54, 0, 32, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F7DF8D';
    for (let s = 0; s < 5; s += 1) {
      ctx.beginPath();
      ctx.ellipse(38 + s * 8, s % 2 === 0 ? -6 : 6, 3.5, 2, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLettuceTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, '#C5F084');
  grad.addColorStop(0.58, '#5AB542');
  grad.addColorStop(1, '#317626');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(232, 254, 194, 0.5)';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 18; i += 1) {
    const a = (i / 18) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(128 + Math.cos(a) * 124, 128 + Math.sin(a) * 124);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCremaTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, '#D49A62');
  grad.addColorStop(0.55, '#8A4E28');
  grad.addColorStop(1, '#4A2411');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#F6EAD9';
  for (let i = 0; i < 5; i += 1) {
    const y = 78 + i * 22;
    const w = 44 - Math.abs(2 - i) * 10;
    ctx.beginPath();
    ctx.ellipse(128, y, w, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Adds organic bakery/grill irregularity to cylindrical/lathe geometry so food never looks synthetic.
 */
function applyOrganicNoise(geo, ampRadial = 0.025, ampY = 0.01) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.25) {
      const a = Math.atan2(z, x);
      const n = Math.sin(a * 4 + y * 6) * 0.6 + Math.cos(a * 7 - y * 4) * 0.4;
      pos.setX(i, x * (1 + n * ampRadial));
      pos.setZ(i, z * (1 + n * ampRadial));
      pos.setY(i, y + n * ampY);
    }
  }
  geo.computeVertexNormals();
}

function enableShadows(obj) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

function buildRealisticPlateAndCutlery(mats) {
  const plateGroup = new THREE.Group();

  const profile = [
    new THREE.Vector2(0.0, -0.74),
    new THREE.Vector2(1.08, -0.74),
    new THREE.Vector2(1.12, -0.79),
    new THREE.Vector2(1.18, -0.79),
    new THREE.Vector2(1.24, -0.72),
    new THREE.Vector2(1.48, -0.66),
    new THREE.Vector2(2.18, -0.52),
    new THREE.Vector2(2.27, -0.49),
    new THREE.Vector2(2.25, -0.46),
    new THREE.Vector2(2.15, -0.48),
    new THREE.Vector2(1.48, -0.62),
    new THREE.Vector2(0.0, -0.64),
  ];
  const plateMesh = new THREE.Mesh(new THREE.LatheGeometry(profile, 72), mats.porcelain);
  plateMesh.receiveShadow = true;
  plateGroup.add(plateMesh);

  // Thin brushed-gold china inlay rings
  const outerRim = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.012, 12, 96), mats.brass);
  outerRim.rotation.x = Math.PI / 2;
  outerRim.position.y = -0.474;
  plateGroup.add(outerRim);

  const innerRim = new THREE.Mesh(new THREE.TorusGeometry(1.49, 0.009, 12, 96), mats.brass);
  innerRim.rotation.x = Math.PI / 2;
  innerRim.position.y = -0.614;
  plateGroup.add(innerRim);

  // Folded fresh-mint linen napkin & polished stainless fork
  const napkin = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.055, 1.85), mats.sageLinen);
  napkin.position.set(2.48, -0.68, 0.1);
  napkin.rotation.y = -0.14;
  napkin.receiveShadow = true;
  napkin.castShadow = true;
  plateGroup.add(napkin);

  const forkGroup = new THREE.Group();
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.044, 1.15, 16),
    mats.steel
  );
  handle.rotation.x = Math.PI / 2;
  handle.position.z = 0.28;
  forkGroup.add(handle);

  const shoulder = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.08), mats.steel);
  shoulder.position.z = -0.3;
  forkGroup.add(shoulder);

  for (let t = -1.5; t <= 1.5; t += 1) {
    const tine = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.014, 0.32, 8),
      mats.steel
    );
    tine.rotation.x = Math.PI / 2;
    tine.position.set(t * 0.045, 0, -0.48);
    forkGroup.add(tine);
  }
  forkGroup.position.set(2.48, -0.63, 0.1);
  forkGroup.rotation.y = -0.14;
  enableShadows(forkGroup);
  plateGroup.add(forkGroup);

  return plateGroup;
}

function buildHyperRealisticBurger(mats) {
  const dish = new THREE.Group();

  // 1. Toasted bottom brioche bun
  const botGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.0, -0.6),
      new THREE.Vector2(0.92, -0.6),
      new THREE.Vector2(1.06, -0.53),
      new THREE.Vector2(1.11, -0.41),
      new THREE.Vector2(1.07, -0.33),
      new THREE.Vector2(0.0, -0.33),
    ],
    48
  );
  applyOrganicNoise(botGeo, 0.018, 0.008);
  const bottomBun = new THREE.Mesh(botGeo, mats.brioche);
  dish.add(bottomBun);

  // 2. Crisp butterhead lettuce with wavy frills
  const lettuceGeo = new THREE.CylinderGeometry(1.26, 1.22, 0.055, 64, 2);
  const lPos = lettuceGeo.attributes.position;
  for (let i = 0; i < lPos.count; i += 1) {
    const x = lPos.getX(i);
    const z = lPos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.62) {
      const a = Math.atan2(z, x);
      const wave = Math.sin(a * 13) * 0.08 + Math.cos(a * 8) * 0.04;
      lPos.setY(i, lPos.getY(i) + wave);
      lPos.setX(i, x * (1 + Math.sin(a * 11) * 0.055));
      lPos.setZ(i, z * (1 + Math.cos(a * 11) * 0.055));
    }
  }
  lettuceGeo.computeVertexNormals();
  dish.add(new THREE.Mesh(lettuceGeo, mats.lettuce)).position.set(0, -0.26, 0);

  // 3. Hand-pressed char-seared patty
  const pattyGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.0, -0.19),
      new THREE.Vector2(1.08, -0.19),
      new THREE.Vector2(1.18, -0.12),
      new THREE.Vector2(1.19, 0.02),
      new THREE.Vector2(1.12, 0.09),
      new THREE.Vector2(0.0, 0.09),
    ],
    56
  );
  applyOrganicNoise(pattyGeo, 0.032, 0.012);
  dish.add(new THREE.Mesh(pattyGeo, mats.patty));

  // 4. Overlapping melted aged cheddar slices
  [0.2, Math.PI / 4 + 0.15].forEach((rotY, idx) => {
    const cheeseGeo = new THREE.BoxGeometry(1.86, 0.05, 1.86, 18, 1, 18);
    const cPos = cheeseGeo.attributes.position;
    for (let i = 0; i < cPos.count; i += 1) {
      const x = cPos.getX(i);
      const z = cPos.getZ(i);
      const dist = Math.hypot(x, z);
      if (dist > 0.86) {
        const droop = Math.pow(dist - 0.86, 1.55) * (0.45 + idx * 0.08);
        cPos.setY(i, cPos.getY(i) - droop);
      }
    }
    cheeseGeo.computeVertexNormals();
    const cheese = new THREE.Mesh(cheeseGeo, mats.meltedCheese);
    cheese.position.y = 0.11 + idx * 0.02;
    cheese.rotation.y = rotY;
    dish.add(cheese);
  });

  // 5. Juicy heirloom tomato slices
  [
    { x: -0.34, z: 0.28, y: 0.18, rz: 0.05 },
    { x: 0.34, z: -0.22, y: 0.2, rz: -0.04 },
  ].forEach((tCfg) => {
    const tomato = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.08, 36), mats.tomato);
    tomato.position.set(tCfg.x, tCfg.y, tCfg.z);
    tomato.rotation.z = tCfg.rz;
    dish.add(tomato);
  });

  // 6. Crisp purple onion rings
  [
    { x: -0.24, z: -0.28, r: 0.44 },
    { x: 0.28, z: 0.24, r: 0.38 },
  ].forEach((oCfg) => {
    const onion = new THREE.Mesh(new THREE.TorusGeometry(oCfg.r, 0.04, 12, 32), mats.onion);
    onion.rotation.x = Math.PI / 2;
    onion.position.set(oCfg.x, 0.25, oCfg.z);
    dish.add(onion);
  });

  // 7. Sculpted glossy brioche crown
  const topBunGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.0, 0.26),
      new THREE.Vector2(1.06, 0.26),
      new THREE.Vector2(1.13, 0.33),
      new THREE.Vector2(1.12, 0.48),
      new THREE.Vector2(0.95, 0.72),
      new THREE.Vector2(0.58, 0.92),
      new THREE.Vector2(0.0, 1.0),
    ],
    56
  );
  applyOrganicNoise(topBunGeo, 0.02, 0.01);
  dish.add(new THREE.Mesh(topBunGeo, mats.brioche));

  // 8. 80 instanced 3D toasted sesame seeds across crown
  const seedGeo = new THREE.SphereGeometry(0.032, 8, 6);
  seedGeo.scale(1.55, 0.55, 0.85);
  const seedCount = 80;
  const seedsMesh = new THREE.InstancedMesh(seedGeo, mats.sesame, seedCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < seedCount; i += 1) {
    const t = (i + 0.5) / seedCount;
    const phi = Math.acos(1 - t * 0.62);
    const theta = i * 2.3999632;
    const rx = 1.08 * Math.sin(phi);
    const y = 0.28 + 0.72 * Math.cos(phi);
    const x = rx * Math.cos(theta);
    const z = rx * Math.sin(theta);

    dummy.position.set(x, y, z);
    dummy.lookAt(x * 2, y + 0.65, z * 2);
    dummy.rotateX(Math.PI / 2);
    dummy.rotateZ(theta);
    dummy.updateMatrix();
    seedsMesh.setMatrixAt(i, dummy.matrix);
  }
  seedsMesh.instanceMatrix.needsUpdate = true;
  dish.add(seedsMesh);

  dish.scale.setScalar(0.84);
  dish.position.set(0, -0.08, -0.14);
  enableShadows(dish);
  return dish;
}

/**
 * Side accompaniments (crispy golden fries, ceramic dip ramekin & fresh basil sprig)
 * anchored directly on the porcelain plate so they stay prominently visible when the cloche lifts.
 */
function buildPlateAccompaniments(mats) {
  const sideGroup = new THREE.Group();

  // Crispy golden fries fanned on front-left well
  [
    { x: -1.16, y: -0.54, z: 0.68, rx: 0.35, ry: 0.45, rz: 1.08 },
    { x: -1.24, y: -0.52, z: 0.5, rx: -0.18, ry: 0.75, rz: 0.94 },
    { x: -1.06, y: -0.56, z: 0.82, rx: 0.5, ry: -0.25, rz: 1.2 },
    { x: -1.22, y: -0.53, z: 0.3, rx: 0.15, ry: 0.4, rz: 1.06 },
    { x: -1.28, y: -0.55, z: 0.62, rx: 0.25, ry: -0.5, rz: 1.14 },
  ].forEach((f) => {
    const fry = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.62, 0.09), mats.crust);
    fry.position.set(f.x, f.y, f.z);
    fry.rotation.set(f.rx, f.ry, f.rz);
    sideGroup.add(fry);
  });

  // Ceramic dip ramekin with creamy tangerine house dip on front-right well
  const ramekinGroup = new THREE.Group();
  const ramekinCup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.26, 0.26, 24),
    mats.porcelain
  );
  const dipSurface = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.28, 0.04, 24),
    mats.tangerineGlaze
  );
  dipSurface.position.y = 0.1;
  ramekinGroup.add(ramekinCup, dipSurface);
  ramekinGroup.position.set(1.16, -0.51, 0.64);
  sideGroup.add(ramekinGroup);

  // Fresh green herb sprig beside the ramekin
  for (let h = 0; h < 4; h += 1) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), mats.basil);
    leaf.scale.set(1.5, 0.35, 0.8);
    leaf.position.set(0.75 + h * 0.08, -0.58, 0.92 - (h % 2) * 0.09);
    leaf.rotation.y = h * 0.6;
    sideGroup.add(leaf);
  }

  enableShadows(sideGroup);
  return sideGroup;
}

/**
 * Full-viewport fixed WebGL 3D Culinary Stage with PCFSoftShadowMap and custom softbox lighting.
 */
export default function Scene3D({ scrollStateRef, onReady }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.95, 9.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    // Detect software WebGL (e.g. headless SwiftShader) to avoid CPU shader/shadow stall
    const gl = renderer.getContext();
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const glRendererName = [
      gl.getParameter(gl.RENDERER),
      debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : '',
    ]
      .filter(Boolean)
      .join(' ');
    const isSoftwareWebGL = /swiftshader|llvmpipe|software/i.test(glRendererName);

    renderer.shadowMap.enabled = !isSoftwareWebGL;
    if (!isSoftwareWebGL) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.shadowMap.autoUpdate = false;
      renderer.shadowMap.needsUpdate = true;
    }
    container.appendChild(renderer.domElement);

    const envTexture = isSoftwareWebGL ? null : createCulinaryStudioEnv();
    if (envTexture) {
      scene.environment = envTexture;
    }

    // Shadow-casting studio key light + soft fill
    const hemiLight = new THREE.HemisphereLight('#FFFDF9', '#E6D5C0', isSoftwareWebGL ? 1.55 : 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFF6E8', isSoftwareWebGL ? 1.65 : 2.3);
    keyLight.position.set(4.5, 7.5, 5.5);
    if (!isSoftwareWebGL) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(512, 512);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -4.0;
      keyLight.shadow.camera.right = 4.0;
      keyLight.shadow.camera.top = 4.0;
      keyLight.shadow.camera.bottom = -4.0;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.025;
      keyLight.shadow.radius = 2.5;
    }
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#FF884D', 7.5, 24, 1.4);
    rimLight.position.set(-4.5, 3.2, 4.5);
    scene.add(rimLight);

    const porcelainTex = createPorcelainTexture();
    const briocheTex = createBriocheTextures();
    const pattyTex = createPattyTextures();
    const tomatoTex = createTomatoTexture();
    const lettuceTex = createLettuceTexture();
    let cremaTex = null;

    const mats = {
      silverCloche: new THREE.MeshStandardMaterial({
        color: '#F2ECE4',
        metalness: isSoftwareWebGL ? 0.55 : 0.92,
        roughness: 0.22,
        envMapIntensity: 1.35,
      }),
      brass: new THREE.MeshStandardMaterial({
        color: '#DDA958',
        metalness: isSoftwareWebGL ? 0.5 : 0.9,
        roughness: 0.2,
        envMapIntensity: 1.35,
      }),
      steel: new THREE.MeshStandardMaterial({
        color: '#EBECEE',
        metalness: isSoftwareWebGL ? 0.55 : 0.94,
        roughness: 0.16,
        envMapIntensity: 1.35,
      }),
      porcelain: new THREE.MeshStandardMaterial({
        map: porcelainTex,
        metalness: 0.04,
        roughness: 0.12,
        envMapIntensity: 1.25,
      }),
      sageLinen: new THREE.MeshStandardMaterial({
        color: '#A7E3B8',
        roughness: 0.9,
      }),
      castIron: new THREE.MeshStandardMaterial({
        color: '#2B2220',
        metalness: 0.45,
        roughness: 0.55,
      }),
      tangerineGlaze: new THREE.MeshStandardMaterial({
        color: '#FF6B2B',
        metalness: 0.08,
        roughness: 0.18,
        envMapIntensity: 1.2,
      }),
      brioche: new THREE.MeshStandardMaterial({
        map: briocheTex.map,
        bumpMap: isSoftwareWebGL ? null : briocheTex.bumpMap,
        bumpScale: 0.024,
        roughness: 0.34,
        envMapIntensity: 1.15,
      }),
      sesame: new THREE.MeshStandardMaterial({
        color: '#FBF0D2',
        roughness: 0.42,
      }),
      patty: new THREE.MeshStandardMaterial({
        map: pattyTex.map,
        bumpMap: isSoftwareWebGL ? null : pattyTex.bumpMap,
        bumpScale: 0.04,
        roughness: 0.62,
      }),
      lettuce: new THREE.MeshStandardMaterial({
        map: lettuceTex,
        roughness: 0.38,
        side: THREE.DoubleSide,
      }),
      meltedCheese: new THREE.MeshStandardMaterial({
        color: '#F5B027',
        roughness: 0.14,
        envMapIntensity: 1.25,
      }),
      tomato: new THREE.MeshStandardMaterial({
        map: tomatoTex,
        roughness: 0.12,
        envMapIntensity: 1.3,
      }),
      onion: new THREE.MeshStandardMaterial({
        color: '#BD6087',
        roughness: 0.28,
      }),
      crust: new THREE.MeshStandardMaterial({
        color: '#E5A243',
        roughness: 0.55,
      }),
      sauce: new THREE.MeshStandardMaterial({
        color: '#C22E22',
        roughness: 0.22,
      }),
      mozzarella: new THREE.MeshStandardMaterial({
        color: '#FFF9EC',
        roughness: 0.18,
      }),
      basil: new THREE.MeshStandardMaterial({
        color: '#34A853',
        roughness: 0.4,
        side: THREE.DoubleSide,
      }),
      crema: null,
    };

    const worldRig = new THREE.Group();
    scene.add(worldRig);

    // ASSEMBLY 1: Built immediately on mount for instant Hero render
    const clocheAssembly = new THREE.Group();
    worldRig.add(clocheAssembly);
    clocheAssembly.add(buildRealisticPlateAndCutlery(mats));
    clocheAssembly.add(buildPlateAccompaniments(mats));
    const realisticBurger = buildHyperRealisticBurger(mats);
    clocheAssembly.add(realisticBurger);

    const clocheDomeGroup = new THREE.Group();
    clocheDomeGroup.position.y = -0.58;
    clocheAssembly.add(clocheDomeGroup);

    const clocheProfile = [];
    for (let i = 0; i <= 24; i += 1) {
      const theta = (i / 24) * (Math.PI / 2);
      clocheProfile.push(new THREE.Vector2(1.7 * Math.cos(theta), 1.65 * Math.sin(theta)));
    }
    const domeShell = new THREE.Mesh(
      new THREE.LatheGeometry(clocheProfile, 56),
      mats.silverCloche
    );
    domeShell.castShadow = true;
    clocheDomeGroup.add(domeShell);

    const domeFlange = new THREE.Mesh(
      new THREE.TorusGeometry(1.72, 0.052, 18, 72),
      mats.brass
    );
    domeFlange.rotation.x = Math.PI / 2;
    clocheDomeGroup.add(domeFlange);

    const finialCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.15, 0.16, 24),
      mats.brass
    );
    finialCollar.position.y = 1.7;
    clocheDomeGroup.add(finialCollar);

    const finialKnob = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 24), mats.brass);
    finialKnob.position.y = 1.88;
    clocheDomeGroup.add(finialKnob);

    // Lazy Assemblies 2..5 built only when user begins scrolling past Hero
    let extraBuilt = false;
    let fondueAssembly = null;
    let cheesePool = null;
    let fondueSkewers = [];
    let pizzaAssembly = null;
    let loungeAssembly = null;
    let cafeAssembly = null;

    const ensureExtraAssemblies = () => {
      if (extraBuilt) return;
      extraBuilt = true;

      cremaTex = createCremaTexture();
      mats.crema = new THREE.MeshStandardMaterial({
        map: cremaTex,
        roughness: 0.18,
      });

      // ASSEMBLY 2: CHEESE FONDUE POT
      fondueAssembly = new THREE.Group();
      worldRig.add(fondueAssembly);
      const fonduePlate = new THREE.Mesh(
        new THREE.CylinderGeometry(2.1, 1.8, 0.1, 48),
        mats.porcelain
      );
      fonduePlate.position.y = -0.84;
      fonduePlate.receiveShadow = true;
      fondueAssembly.add(fonduePlate);

      const caquelonPot = new THREE.Mesh(
        new THREE.CylinderGeometry(1.38, 1.12, 0.9, 40),
        mats.castIron
      );
      caquelonPot.position.y = -0.18;
      caquelonPot.castShadow = true;
      fondueAssembly.add(caquelonPot);

      const potRim = new THREE.Mesh(
        new THREE.TorusGeometry(1.38, 0.06, 14, 48),
        mats.tangerineGlaze
      );
      potRim.rotation.x = Math.PI / 2;
      potRim.position.y = 0.27;
      fondueAssembly.add(potRim);

      cheesePool = new THREE.Mesh(
        new THREE.CylinderGeometry(1.29, 1.29, 0.1, 36),
        mats.meltedCheese
      );
      cheesePool.position.y = 0.22;
      fondueAssembly.add(cheesePool);

      fondueSkewers = [];
      [
        { x: -0.45, z: 0.22, rz: 0.42, rx: -0.25 },
        { x: 0.42, z: -0.28, rz: -0.48, rx: 0.28 },
      ].forEach((cfg) => {
        const skewerGroup = new THREE.Group();
        const rod = new THREE.Mesh(
          new THREE.CylinderGeometry(0.025, 0.025, 2.05, 10),
          mats.steel
        );
        rod.position.y = 0.9;
        skewerGroup.add(rod);
        const breadCube = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.46), mats.crust);
        breadCube.position.y = 0.35;
        skewerGroup.add(breadCube);
        skewerGroup.position.set(cfg.x, 0.35, cfg.z);
        skewerGroup.rotation.set(cfg.rx, 0, cfg.rz);
        fondueSkewers.push(skewerGroup);
        fondueAssembly.add(skewerGroup);
      });

      // ASSEMBLY 3: WOOD-FIRED ARTISAN PIZZA
      pizzaAssembly = new THREE.Group();
      worldRig.add(pizzaAssembly);
      const pizzaBoard = new THREE.Mesh(
        new THREE.CylinderGeometry(2.08, 2.04, 0.12, 48),
        mats.porcelain
      );
      pizzaBoard.position.y = -0.15;
      pizzaBoard.receiveShadow = true;
      pizzaAssembly.add(pizzaBoard);

      const pizzaCrustRim = new THREE.Mesh(
        new THREE.TorusGeometry(1.66, 0.19, 16, 56),
        mats.crust
      );
      pizzaCrustRim.rotation.x = Math.PI / 2;
      pizzaCrustRim.position.y = 0.02;
      pizzaAssembly.add(pizzaCrustRim);

      const pizzaSauceBase = new THREE.Mesh(
        new THREE.CylinderGeometry(1.62, 1.62, 0.08, 40),
        mats.sauce
      );
      pizzaSauceBase.position.y = -0.02;
      pizzaAssembly.add(pizzaSauceBase);

      for (let i = 0; i < 8; i += 1) {
        const angle = (i / 8) * Math.PI * 2;
        const dist = i % 2 === 0 ? 0.98 : 0.62;
        const mozz = new THREE.Mesh(
          new THREE.CylinderGeometry(0.24, 0.26, 0.06, 16),
          mats.mozzarella
        );
        mozz.position.set(Math.cos(angle) * dist, 0.04, Math.sin(angle) * dist);
        pizzaAssembly.add(mozz);

        const basil = new THREE.Mesh(new THREE.CircleGeometry(0.16, 10), mats.basil);
        basil.rotation.x = -Math.PI / 2 + 0.2;
        basil.rotation.z = angle;
        basil.position.set(Math.cos(angle + 0.3) * 0.85, 0.075, Math.sin(angle + 0.3) * 0.85);
        pizzaAssembly.add(basil);
      }

      // ASSEMBLY 4: PATISSERIE DESSERT TIER
      loungeAssembly = new THREE.Group();
      worldRig.add(loungeAssembly);
      loungeAssembly.add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 1.85, 16), mats.brass));
      const lowerPlate = new THREE.Mesh(
        new THREE.CylinderGeometry(1.75, 1.5, 0.1, 36),
        mats.porcelain
      );
      lowerPlate.position.y = -0.45;
      loungeAssembly.add(lowerPlate);
      const upperPlate = new THREE.Mesh(
        new THREE.CylinderGeometry(1.18, 1.0, 0.09, 36),
        mats.porcelain
      );
      upperPlate.position.y = 0.45;
      loungeAssembly.add(upperPlate);

      for (let i = 0; i < 6; i += 1) {
        const a = (i / 6) * Math.PI * 2;
        const macGroup = new THREE.Group();
        const shellMat = i % 2 === 0 ? mats.tangerineGlaze : mats.basil;
        const shellTop = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.1, 16), shellMat);
        shellTop.position.y = 0.08;
        const filling = new THREE.Mesh(
          new THREE.CylinderGeometry(0.23, 0.23, 0.06, 16),
          mats.mozzarella
        );
        const shellBot = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.24, 0.1, 16), shellMat);
        shellBot.position.y = -0.08;
        macGroup.add(shellTop, filling, shellBot);
        macGroup.position.set(Math.cos(a) * 1.05, -0.25, Math.sin(a) * 1.05);
        loungeAssembly.add(macGroup);
      }

      // ASSEMBLY 5: ESPRESSO CUP & LATTE ART SAUCER
      cafeAssembly = new THREE.Group();
      worldRig.add(cafeAssembly);
      const saucer = new THREE.Mesh(
        new THREE.CylinderGeometry(1.65, 1.15, 0.12, 36),
        mats.porcelain
      );
      saucer.position.y = -0.48;
      cafeAssembly.add(saucer);
      const cupBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 0.65, 0.92, 36),
        mats.porcelain
      );
      cupBody.position.y = 0.04;
      cafeAssembly.add(cupBody);
      const cupHandle = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.065, 12, 24, Math.PI),
        mats.porcelain
      );
      cupHandle.rotation.z = -Math.PI / 2;
      cupHandle.position.set(0.92, 0.08, 0);
      cafeAssembly.add(cupHandle);
      const coffeeSurface = new THREE.Mesh(
        new THREE.CylinderGeometry(0.88, 0.88, 0.04, 32),
        mats.crema
      );
      coffeeSurface.position.y = 0.46;
      cafeAssembly.add(coffeeSurface);
    };

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let smoothProgress = 0;
    let smoothVelocity = 0;
    let accumSpin = 0;
    let rafId = 0;
    let isLoopRunning = false;
    let lastFrameTime = performance.now();

    const setAssemblyVisibility = (group, weight, offsetY = 0) => {
      const clamped = Math.max(0, Math.min(1, weight));
      group.visible = clamped > 0.02;
      if (!group.visible) return;
      const eased = clamped * clamped * (3 - 2 * clamped);
      group.scale.setScalar(0.35 + eased * 0.65);
      group.position.y = offsetY * (1 - eased);
    };

    const rangeWeight = (p, start, end) => {
      if (p <= start || p >= end) return 0;
      const mid = (start + end) / 2;
      const half = (end - start) / 2;
      const dist = Math.abs(p - mid);
      return Math.cos((dist / half) * (Math.PI / 2));
    };

    const renderFrame = (now) => {
      const delta = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;
      const elapsed = now * 0.001;

      const targetProgress = scrollStateRef.current?.progress ?? 0;
      const targetVelocity = scrollStateRef.current?.velocity ?? 0;

      const prevProgress = smoothProgress;
      smoothProgress += (targetProgress - smoothProgress) * 0.16;
      smoothVelocity += (targetVelocity - smoothVelocity) * 0.14;
      accumSpin += smoothVelocity * 0.0025 + delta * 0.08;

      pointer.x += (pointer.targetX - pointer.x) * 0.09;
      pointer.y += (pointer.targetY - pointer.y) * 0.09;

      const vw = window.innerWidth;
      const isDesktop = vw >= 1024;

      const rigTargetX = isDesktop ? 2.32 - Math.sin(smoothProgress * Math.PI * 1.4) * 0.42 : 0;
      const rigTargetY = isDesktop ? 0.1 : smoothProgress < 0.14 ? 2.05 : -0.25;
      const rigTargetZ = isDesktop
        ? -0.2 - Math.min(1.5, smoothProgress * 1.7)
        : smoothProgress < 0.14
          ? -0.85
          : -2.8;
      const rigScale = isDesktop ? 0.96 : 0.72;

      worldRig.position.x += (rigTargetX - worldRig.position.x) * 0.1;
      worldRig.position.y += (rigTargetY - worldRig.position.y) * 0.1;
      worldRig.position.z += (rigTargetZ - worldRig.position.z) * 0.1;
      worldRig.scale.setScalar(rigScale);
      worldRig.rotation.y = pointer.x * 0.22 + accumSpin * 0.35;
      worldRig.rotation.x = 0.25 + pointer.y * 0.09 + smoothVelocity * 0.004;

      camera.position.z = 9.5 - Math.sin(smoothProgress * Math.PI) * 0.55;
      camera.lookAt(isDesktop ? 0.45 : 0, 0, 0);

      // Update shadow map only when scroll/cloche state actually moves
      if (Math.abs(smoothProgress - prevProgress) > 0.0004 || Math.abs(smoothVelocity) > 0.05) {
        renderer.shadowMap.needsUpdate = true;
      }

      // Sequential non-overlapping transitions
      const w1 = smoothProgress < 0.11 ? 1 : rangeWeight(smoothProgress, -0.02, 0.22);
      setAssemblyVisibility(clocheAssembly, w1, 2.2);
      if (clocheAssembly.visible) {
        const openRatio = Math.max(0, Math.min(1, smoothProgress / 0.075));
        clocheDomeGroup.position.y = -0.58 + openRatio * 2.35;
        clocheDomeGroup.rotation.z = openRatio * 0.36;
        clocheDomeGroup.position.x = openRatio * 0.5;
        realisticBurger.rotation.y = accumSpin * 0.35;
      }

      if (smoothProgress > 0.14) {
        ensureExtraAssemblies();
      }

      if (fondueAssembly) {
        const w2 = rangeWeight(smoothProgress, 0.22, 0.46);
        setAssemblyVisibility(fondueAssembly, w2, -2.0);
        if (fondueAssembly.visible) {
          fondueAssembly.rotation.y = accumSpin * 0.45;
          cheesePool.scale.y = 1 + Math.sin(elapsed * 2.5) * 0.06;
          fondueSkewers.forEach((sk, i) => {
            sk.position.y = 0.35 + Math.sin(elapsed * 1.6 + i * Math.PI) * 0.1;
          });
        }
      }

      if (pizzaAssembly) {
        const w3 = rangeWeight(smoothProgress, 0.46, 0.69);
        setAssemblyVisibility(pizzaAssembly, w3, 2.0);
        if (pizzaAssembly.visible) {
          pizzaAssembly.rotation.x = 0.42 + Math.sin(smoothProgress * Math.PI * 2) * 0.16;
          pizzaAssembly.rotation.y = accumSpin * 0.5;
        }
      }

      if (loungeAssembly) {
        const w4 = rangeWeight(smoothProgress, 0.69, 0.86);
        setAssemblyVisibility(loungeAssembly, w4, -1.8);
        if (loungeAssembly.visible) {
          loungeAssembly.rotation.y = accumSpin * 0.55;
        }
      }

      if (cafeAssembly) {
        const w5 = smoothProgress > 0.93 ? 1 : rangeWeight(smoothProgress, 0.86, 1.04);
        setAssemblyVisibility(cafeAssembly, w5, 1.6);
        if (cafeAssembly.visible) {
          cafeAssembly.rotation.y = accumSpin * 0.4;
        }
      }

      renderer.render(scene, camera);
    };

    const tickLoop = (now) => {
      if (document.hidden) {
        isLoopRunning = false;
        return;
      }
      renderFrame(now);

      const targetProgress = scrollStateRef.current?.progress ?? 0;
      const targetVelocity = scrollStateRef.current?.velocity ?? 0;
      const stillSettling =
        Math.abs(targetProgress - smoothProgress) > 0.0005 ||
        Math.abs(targetVelocity) > 0.04 ||
        Math.abs(smoothVelocity) > 0.04 ||
        Math.abs(pointer.targetX - pointer.x) > 0.002 ||
        Math.abs(pointer.targetY - pointer.y) > 0.002;

      if (stillSettling) {
        rafId = requestAnimationFrame(tickLoop);
      } else {
        isLoopRunning = false;
      }
    };

    const wakeLoop = () => {
      if (isLoopRunning) return;
      isLoopRunning = true;
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(tickLoop);
    };

    const handlePointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
      wakeLoop();
    };
    const handleScrollWake = () => wakeLoop();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.shadowMap.needsUpdate = true;
      renderFrame(performance.now());
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScrollWake, { passive: true });
    window.addEventListener('resize', handleResize);

    // Snap initial desktop/mobile framing and render 1 crisp studio frame on next animation frame
    const isDesktopInit = window.innerWidth >= 1024;
    worldRig.position.set(isDesktopInit ? 2.32 : 0, isDesktopInit ? 0.1 : 2.05, isDesktopInit ? -0.2 : -0.85);
    rafId = requestAnimationFrame(() => {
      renderFrame(performance.now());
      if (onReady) onReady();
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScrollWake);
      window.removeEventListener('resize', handleResize);
      porcelainTex.dispose();
      briocheTex.map.dispose();
      briocheTex.bumpMap.dispose();
      pattyTex.map.dispose();
      pattyTex.bumpMap.dispose();
      tomatoTex.dispose();
      lettuceTex.dispose();
      cremaTex?.dispose();
      envTexture?.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollStateRef, onReady]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
