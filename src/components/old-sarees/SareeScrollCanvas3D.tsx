"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Generates luminous champagne-gold & deep crimson-maroon Kanjeevaram silk texture
 * with paisley motifs and ornate zari border so text floats readably on top.
 */
function createSareeTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 1024;
  const col = document.createElement("canvas");
  col.width = size;
  col.height = size;
  const ctx = col.getContext("2d")!;

  const bmp = document.createElement("canvas");
  bmp.width = size;
  bmp.height = size;
  const bctx = bmp.getContext("2d")!;

  // Luminous light antique champagne-gold silk ground for effortless dark ink contrast
  const goldBg = ctx.createLinearGradient(0, 0, size, size);
  goldBg.addColorStop(0, "#F5E5B8");
  goldBg.addColorStop(0.5, "#ECD38F");
  goldBg.addColorStop(1, "#E0BC67");
  ctx.fillStyle = goldBg;
  ctx.fillRect(0, 0, size, size);

  bctx.fillStyle = "#787878";
  bctx.fillRect(0, 0, size, size);

  // Fine silk weave threads
  for (let y = 0; y < size; y += 3) {
    ctx.fillStyle =
      y % 6 === 0 ? "rgba(255, 250, 232, 0.22)" : "rgba(130, 86, 20, 0.06)";
    ctx.fillRect(0, y, size, 1);
    bctx.fillStyle = y % 6 === 0 ? "#8E8E8E" : "#646464";
    bctx.fillRect(0, y, size, 1);
  }

  // Woven paisley (ambi) motifs across gold silk body
  for (let row = 52; row < 740; row += 82) {
    for (let colX = 42; colX < size; colX += 90) {
      const cx = (colX + ((Math.floor(row / 82) % 2) * 45)) % size;
      ctx.save();
      ctx.translate(cx, row);
      ctx.rotate(((row + colX) % 3 - 1) * 0.25);
      ctx.strokeStyle = "rgba(138, 28, 42, 0.24)";
      ctx.fillStyle = "rgba(255, 245, 205, 0.35)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.bezierCurveTo(16, -12, 18, 14, 0, 20);
      ctx.bezierCurveTo(-14, 14, -10, -4, 0, -18);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(1, 5, 4.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      bctx.fillStyle = "#A4A4A4";
      bctx.beginPath();
      bctx.arc(cx, row, 10, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  // Top narrow maroon-gold selvedge trim
  ctx.fillStyle = "#7D162B";
  ctx.fillRect(0, 0, size, 24);
  ctx.fillStyle = "#E5B954";
  ctx.fillRect(0, 20, size, 7);

  // Ornate gold transition band before the lower border
  const bandGrad = ctx.createLinearGradient(0, 818, 0, 878);
  bandGrad.addColorStop(0, "#CE9932");
  bandGrad.addColorStop(0.5, "#F7DC88");
  bandGrad.addColorStop(1, "#BA8324");
  ctx.fillStyle = bandGrad;
  ctx.fillRect(0, 818, size, 60);

  ctx.fillStyle = "#6F1121";
  ctx.fillRect(0, 824, size, 4);
  ctx.fillRect(0, 870, size, 4);

  // Lower crimson-maroon ornate zari border
  const maroonGrad = ctx.createLinearGradient(0, 878, 0, size);
  maroonGrad.addColorStop(0, "#8A1B30");
  maroonGrad.addColorStop(0.6, "#6F1223");
  maroonGrad.addColorStop(1, "#580C1A");
  ctx.fillStyle = maroonGrad;
  ctx.fillRect(0, 878, size, size - 878);

  ctx.strokeStyle = "#ECC25E";
  ctx.fillStyle = "rgba(236, 194, 94, 0.34)";
  ctx.lineWidth = 2.4;
  bctx.strokeStyle = "#C4C4C4";
  bctx.lineWidth = 2.6;
  for (let x = 0; x < size; x += 64) {
    ctx.beginPath();
    ctx.arc(x + 32, 956, 22, Math.PI, 0, false);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x + 32, 952, 8, 0, Math.PI * 2);
    ctx.stroke();

    bctx.beginPath();
    bctx.arc(x + 32, 956, 22, Math.PI, 0, false);
    bctx.stroke();
  }

  ctx.fillStyle = "#E5B954";
  ctx.fillRect(0, 882, size, 5);
  ctx.fillRect(0, 996, size, 5);

  const map = new THREE.CanvasTexture(col);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bmp);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

/**
 * Crimson-maroon silk + center antique copper-gold brocade + charcoal silk tote texture.
 */
function createMaroonCharcoalBagTexture(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 1024;
  const col = document.createElement("canvas");
  col.width = size;
  col.height = size;
  const ctx = col.getContext("2d")!;

  const bmp = document.createElement("canvas");
  bmp.width = size;
  bmp.height = size;
  const bctx = bmp.getContext("2d")!;

  bctx.fillStyle = "#787878";
  bctx.fillRect(0, 0, size, size);

  const leftGrad = ctx.createLinearGradient(0, 0, 320, size);
  leftGrad.addColorStop(0, "#9E2E4D");
  leftGrad.addColorStop(0.5, "#87233F");
  leftGrad.addColorStop(1, "#721A33");
  ctx.fillStyle = leftGrad;
  ctx.fillRect(0, 0, 325, size);

  const rightGrad = ctx.createLinearGradient(690, 0, size, size);
  rightGrad.addColorStop(0, "#554D4B");
  rightGrad.addColorStop(0.5, "#46403E");
  rightGrad.addColorStop(1, "#3A3432");
  ctx.fillStyle = rightGrad;
  ctx.fillRect(695, 0, size - 695, size);

  ctx.fillStyle = "#DFBC7A";
  [
    [130, 260],
    [110, 740],
    [860, 620],
    [890, 240],
  ].forEach(([bx, by]) => {
    ctx.beginPath();
    ctx.moveTo(bx, by - 16);
    ctx.lineTo(bx + 11, by + 6);
    ctx.lineTo(bx, by + 16);
    ctx.lineTo(bx - 11, by + 6);
    ctx.closePath();
    ctx.fill();
  });

  const brocGrad = ctx.createLinearGradient(325, 0, 695, 0);
  brocGrad.addColorStop(0, "#B77D4B");
  brocGrad.addColorStop(0.18, "#E3B079");
  brocGrad.addColorStop(0.5, "#F2C692");
  brocGrad.addColorStop(0.82, "#D8A169");
  brocGrad.addColorStop(1, "#AA7242");
  ctx.fillStyle = brocGrad;
  ctx.fillRect(325, 0, 370, size);

  ctx.fillStyle = "#7D243C";
  ctx.fillRect(325, 0, 12, size);
  ctx.fillRect(683, 0, 12, size);
  ctx.fillStyle = "#F5D9AD";
  ctx.fillRect(341, 0, 5, size);
  ctx.fillRect(674, 0, 5, size);

  ctx.strokeStyle = "rgba(116, 40, 52, 0.52)";
  ctx.fillStyle = "rgba(255, 232, 198, 0.35)";
  ctx.lineWidth = 2.4;
  bctx.strokeStyle = "#AFAFAF";
  bctx.lineWidth = 2;
  for (let y = 32; y < size; y += 72) {
    for (let x = 374; x <= 646; x += 68) {
      ctx.beginPath();
      ctx.ellipse(x, y, 22, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.stroke();

      bctx.beginPath();
      bctx.ellipse(x, y, 22, 26, 0, 0, Math.PI * 2);
      bctx.stroke();
    }
  }

  for (let y = 0; y < size; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.045)";
    ctx.fillRect(0, y, size, 2);
    bctx.fillStyle = y % 8 === 0 ? "#828282" : "#6C6C6C";
    bctx.fillRect(0, y, size, 2);
  }

  const map = new THREE.CanvasTexture(col);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const bumpMap = new THREE.CanvasTexture(bmp);
  bumpMap.anisotropy = 4;
  return { map, bumpMap };
}

function createGoldTrimStrapTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#3F3A39";
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = "#DDA963";
  ctx.fillRect(8, 0, 22, 128);
  ctx.fillRect(98, 0, 22, 128);
  ctx.fillStyle = "#6E2336";
  ctx.fillRect(32, 0, 4, 128);
  ctx.fillRect(92, 0, 4, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createSoftToteGeometry(): THREE.BufferGeometry {
  const geo = new THREE.BoxGeometry(1.88, 1.56, 0.44, 28, 24, 10);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const halfH = 0.78;
  const halfW = 0.94;
  const halfD = 0.22;

  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    const y = pos.getY(i);
    let z = pos.getZ(i);

    const ny = y / halfH;
    const nx = x / halfW;
    const nz = z / halfD;

    const flare = 0.92 + 0.08 * ((ny + 1) * 0.5);
    x *= flare;

    const edgeRound = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(nx), 4)), 0.35);
    const belly = Math.sin(((ny + 1) * 0.5) * Math.PI);
    const depthScale = (0.4 + 0.8 * (1 - (ny + 1) * 0.34)) * edgeRound;
    z = nz * halfD * depthScale + Math.sign(nz || 1) * belly * 0.13 * edgeRound;

    const wrinkle =
      Math.sin(nx * Math.PI * 3.0 + ny * 2.0) * 0.015 +
      Math.cos(ny * 8.0) * 0.01;
    z += Math.sign(nz || 1) * wrinkle;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

function createFlatStrapMesh(
  points: THREE.Vector3[],
  width: number,
  thickness: number,
  mat: THREE.Material
): { mesh: THREE.Mesh; geometry: THREE.ExtrudeGeometry } {
  const curve = new THREE.CatmullRomCurve3(points);
  const shape = new THREE.Shape();
  shape.moveTo(-thickness / 2, -width / 2);
  shape.lineTo(thickness / 2, -width / 2);
  shape.lineTo(thickness / 2, width / 2);
  shape.lineTo(-thickness / 2, width / 2);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    steps: 44,
    bevelEnabled: false,
    extrudePath: curve,
  });
  const mesh = new THREE.Mesh(geometry, mat);
  return { mesh, geometry };
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function SareeScrollCanvas3D() {
  const bgMountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = bgMountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 800;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialAspect = w / h;
    const camera = new THREE.PerspectiveCamera(
      initialAspect < 0.85 ? 46 : 38,
      initialAspect,
      0.1,
      100
    );
    camera.position.set(0, 0.15, 6.2);
    camera.lookAt(0, 0, 0);

    // Warm studio directional lights to accentuate silk pleat ridges & zari sheen
    const ambient = new THREE.AmbientLight(0xfff6e8, 0.92);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff2dc, 2.3);
    keyLight.position.set(4.5, 5.5, 5.0);
    scene.add(keyLight);

    const sidePleatLight = new THREE.DirectionalLight(0xffdc9e, 1.45);
    sidePleatLight.position.set(-5.5, 1.5, 3.2);
    scene.add(sidePleatLight);

    const rimLight = new THREE.PointLight(0xf2b33d, 2.2, 16);
    rimLight.position.set(0, 2.5, -3.5);
    scene.add(rimLight);

    const { map: sareeMap, bumpMap: sareeBump } = createSareeTextures();
    const { map: bagMap, bumpMap: bagBump } = createMaroonCharcoalBagTexture();
    const strapTex = createGoldTrimStrapTexture();

    const sareeMat = new THREE.MeshPhysicalMaterial({
      map: sareeMap,
      bumpMap: sareeBump,
      bumpScale: 0.028,
      roughness: 0.44,
      metalness: 0.1,
      sheen: 0.9,
      sheenRoughness: 0.28,
      sheenColor: new THREE.Color("#FFE8AC"),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1,
    });

    const bagMat = new THREE.MeshPhysicalMaterial({
      map: bagMap,
      bumpMap: bagBump,
      bumpScale: 0.02,
      roughness: 0.56,
      metalness: 0.08,
      sheen: 0.65,
      sheenRoughness: 0.35,
      sheenColor: new THREE.Color("#E8BA84"),
    });

    const strapMat = new THREE.MeshStandardMaterial({
      map: strapTex,
      roughness: 0.68,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xe6ecf2,
      roughness: 0.16,
      metalness: 0.92,
    });

    // 1. Full-viewport 3D unfolding & pleating saree sheet
    const sareeSheetGeo = new THREE.PlaneGeometry(12.2, 7.6, 78, 42);
    const sareeBasePos = new Float32Array(sareeSheetGeo.attributes.position.array);
    const sareeSheetMesh = new THREE.Mesh(sareeSheetGeo, sareeMat);
    sareeSheetMesh.position.set(0, 0, -0.45);
    scene.add(sareeSheetMesh);

    // 2. Golden stitching needle in transition zone
    const stitchGroup = new THREE.Group();
    scene.add(stitchGroup);

    const needleGeo = new THREE.CylinderGeometry(0.016, 0.004, 0.85, 12);
    const needleMesh = new THREE.Mesh(needleGeo, steelMat);
    needleMesh.rotation.z = -0.85;
    stitchGroup.add(needleMesh);

    // 3. Transformed crimson, copper-gold brocade & charcoal saree tote bag
    const bagGroup = new THREE.Group();
    scene.add(bagGroup);

    const bagGeo = createSoftToteGeometry();
    const bagMesh = new THREE.Mesh(bagGeo, bagMat);
    bagMesh.position.set(0, -0.25, 0);
    bagGroup.add(bagMesh);

    const openingGeo = new THREE.BoxGeometry(1.74, 0.04, 0.14);
    const openingMat = new THREE.MeshStandardMaterial({ color: 0x3b121e, roughness: 0.8 });
    const openingMesh = new THREE.Mesh(openingGeo, openingMat);
    openingMesh.position.set(0, 0.53, 0);
    bagGroup.add(openingMesh);

    const { mesh: strapFront, geometry: strapFrontGeo } = createFlatStrapMesh(
      [
        new THREE.Vector3(-0.46, 0.52, 0.16),
        new THREE.Vector3(-0.42, 1.15, 0.18),
        new THREE.Vector3(-0.16, 1.48, 0.16),
        new THREE.Vector3(0.16, 1.48, 0.14),
        new THREE.Vector3(0.42, 1.15, 0.15),
        new THREE.Vector3(0.46, 0.52, 0.16),
      ],
      0.11,
      0.024,
      strapMat
    );
    const { mesh: strapBack, geometry: strapBackGeo } = createFlatStrapMesh(
      [
        new THREE.Vector3(-0.46, 0.52, -0.16),
        new THREE.Vector3(-0.42, 1.12, -0.18),
        new THREE.Vector3(-0.14, 1.44, -0.16),
        new THREE.Vector3(0.18, 1.44, -0.14),
        new THREE.Vector3(0.42, 1.12, -0.15),
        new THREE.Vector3(0.46, 0.52, -0.16),
      ],
      0.11,
      0.024,
      strapMat
    );
    bagGroup.add(strapFront, strapBack);

    const pCount = 45;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 9.5;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 2.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf2c968,
      size: 0.055,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Scroll & pointer/mouse state
    let scrollTarget = 0;
    let scrollCurrent = 0;
    let lastScrollY = window.scrollY;
    let scrollImpulse = 0;

    let mouseTargetX = 0;
    let mouseTargetY = 0;
    let mouseCurrentX = 0;
    let mouseCurrentY = 0;
    let mouseSpeed = 0;

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const next = clamp01(window.scrollY / maxScroll);
      const delta = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollTarget = next;
      scrollImpulse = Math.max(-1.8, Math.min(1.8, scrollImpulse + delta * 0.008));
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      const nx = (clientX / vw) * 2 - 1;
      const ny = (clientY / vh) * 2 - 1;
      const moveDelta = Math.hypot(nx - mouseTargetX, ny - mouseTargetY);
      mouseSpeed = Math.min(1.5, mouseSpeed + moveDelta * 1.4);
      mouseTargetX = Math.max(-1, Math.min(1, nx));
      mouseTargetY = Math.max(-1, Math.min(1, ny));
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    const onResize = () => {
      const nw = window.innerWidth || 1280;
      const nh = window.innerHeight || 800;
      const aspect = nw / nh;
      camera.aspect = aspect;
      camera.fov = aspect < 0.85 ? 46 : 38;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener("resize", onResize);

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let animId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += reducedMotion ? 0 : dt;

      scrollCurrent += (scrollTarget - scrollCurrent) * Math.min(1, dt * 7.5);
      scrollImpulse *= Math.pow(0.06, dt);
      mouseCurrentX += (mouseTargetX - mouseCurrentX) * Math.min(1, dt * 6.0);
      mouseCurrentY += (mouseTargetY - mouseCurrentY) * Math.min(1, dt * 6.0);
      mouseSpeed *= Math.pow(0.12, dt);

      const p = scrollCurrent;
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      const isNarrow = vw < 820;

      // Smooth camera parallax responding to mouse/touch
      camera.position.x = mouseCurrentX * (isNarrow ? 0.2 : 0.42);
      camera.position.y = 0.15 - mouseCurrentY * (isNarrow ? 0.16 : 0.28);
      camera.lookAt(mouseCurrentX * 0.12, -mouseCurrentY * 0.1, 0);

      // Tactile saree pleat deformation + mouse touch brush ripple across the sheet
      const foldCompress = smoothstep(0.0, 0.72, p);
      const gatherToBag = smoothstep(0.62, 0.88, p);
      const pointerWorldX = mouseCurrentX * (isNarrow ? 2.1 : 4.2);
      const pointerWorldY = -mouseCurrentY * (vh > vw ? 2.6 : 2.1);

      const posAttr = sareeSheetGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < posAttr.count; i++) {
        const bx = sareeBasePos[i * 3];
        const by = sareeBasePos[i * 3 + 1];

        const fanAngle =
          bx * (isNarrow ? 1.55 : 1.85 + foldCompress * 1.35) +
          by * (0.45 + foldCompress * 0.55) +
          mouseCurrentX * 0.75;
        const pleatPhase = fanAngle + p * 11.0 + scrollImpulse * 1.1;

        const pleatHeight =
          Math.sin(pleatPhase) * (0.28 + foldCompress * 0.22) +
          Math.cos(pleatPhase * 2.0) * 0.06;

        const scrollRipple =
          Math.sin(by * 1.8 - p * 14.0 + elapsed * 1.2) *
          (0.09 + Math.abs(scrollImpulse) * 0.22);

        // Local cursor brush deformation so user feels the silk respond to pointer movement
        const dx = bx - pointerWorldX;
        const dy = by - pointerWorldY;
        const distSq = dx * dx + dy * dy;
        const brushLift =
          Math.exp(-distSq * 0.28) *
          (0.22 + mouseSpeed * 0.28) *
          Math.cos(distSq * 0.8 - elapsed * 4.0);

        const x = bx * (1 - gatherToBag * 0.78);
        const y = by * (1 - gatherToBag * 0.72) + gatherToBag * -0.15;
        const z =
          (pleatHeight + brushLift) * (1 - gatherToBag * 0.45) +
          scrollRipple -
          0.35;

        posAttr.setXYZ(i, x, y, z);
      }
      posAttr.needsUpdate = true;
      sareeSheetGeo.computeVertexNormals();

      // Rotate saree sheet subtly with mouse so studio highlights glide over gold pleats
      sareeSheetMesh.rotation.y = mouseCurrentX * 0.14;
      sareeSheetMesh.rotation.x = mouseCurrentY * 0.08;
      sareeSheetMesh.rotation.z = isNarrow ? -0.16 : 0;

      sareeMat.opacity = 1 - smoothstep(0.76, 0.91, p);
      sareeSheetMesh.visible = sareeMat.opacity > 0.02;
      sareeMap.offset.x = p * 0.35 + mouseCurrentX * 0.04;

      // Stitching needle transition
      const stitchIn = smoothstep(0.56, 0.68, p);
      const stitchOut = 1 - smoothstep(0.78, 0.9, p);
      const stitchScale = stitchIn * stitchOut;
      stitchGroup.visible = stitchScale > 0.03;
      stitchGroup.scale.setScalar(Math.max(0.01, stitchScale));
      needleMesh.position.set(
        Math.sin(p * 32.0 + elapsed * 2.5) * 1.0 + mouseCurrentX * 0.25,
        0.15 + Math.cos(p * 26.0) * 0.25 - mouseCurrentY * 0.2,
        0.85
      );

      // Transformed Tote Bag with live mouse steering + gentle turntable float
      const bagReveal = smoothstep(0.68, 0.9, p);
      bagGroup.visible = bagReveal > 0.01;
      const bagBaseScale = isNarrow ? 0.56 : 0.9;
      bagGroup.scale.setScalar(Math.max(0.001, bagReveal * bagBaseScale));
      bagGroup.position.set(
        (isNarrow ? 0 : 1.55 * bagReveal) + mouseCurrentX * 0.18,
        (isNarrow ? 0.92 : 0.12) + (1 - bagReveal) * -0.5 - mouseCurrentY * 0.1,
        0.9
      );
      bagGroup.rotation.y =
        -0.18 +
        (1 - bagReveal) * 0.65 +
        mouseCurrentX * 0.52 +
        Math.sin(elapsed * 0.7) * 0.12;
      bagGroup.rotation.x =
        0.06 + mouseCurrentY * 0.26 + Math.sin(elapsed * 1.1) * 0.03;

      const strapRise = smoothstep(0.76, 0.95, p);
      strapFront.scale.y = Math.max(0.01, strapRise);
      strapBack.scale.y = Math.max(0.01, strapRise);

      particles.position.x = mouseCurrentX * 0.28;
      particles.position.y = Math.sin(elapsed * 0.6) * 0.12 - mouseCurrentY * 0.18;
      particleMat.opacity = 0.35 + (1 - p) * 0.3;

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", onResize);

      sareeSheetGeo.dispose();
      needleGeo.dispose();
      bagGeo.dispose();
      openingGeo.dispose();
      strapFrontGeo.dispose();
      strapBackGeo.dispose();
      particleGeo.dispose();

      sareeMap.dispose();
      sareeBump.dispose();
      bagMap.dispose();
      bagBump.dispose();
      strapTex.dispose();

      sareeMat.dispose();
      bagMat.dispose();
      strapMat.dispose();
      steelMat.dispose();
      openingMat.dispose();
      particleMat.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={bgMountRef}
      className="saree-scroll-bg"
      aria-hidden="true"
    />
  );
}
