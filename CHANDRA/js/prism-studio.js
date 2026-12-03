// ============================================================================
// Three.js 3D Solids & Formula Derivation Studio (Fixed & Enhanced)
// Covers: 6 Prisms, Cylinder, Cone (1/3 Proof), Sphere (4/3 Proof)
// Author: Chandra Maya Mishra
// ============================================================================

(function () {
  const container = document.getElementById("three-container");
  const controlsPanel = document.getElementById("controls-panel");
  const simActions = document.getElementById("sim-actions");
  const answerCards = document.getElementById("answer-cards");
  const derivationBox = document.getElementById("derivation-box");

  // Theme & Fullscreen
  document.getElementById("btn-theme").addEventListener("click", () => {
    const html = document.documentElement;
    html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
  });
  document.getElementById("btn-fullscreen").addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  });

  // Load saved PFP & click-to-preview
  const authorBadge = document.getElementById("author-badge");
  const pfpInput = document.getElementById("pfp-upload-input");
  const pfpImg = document.getElementById("author-pfp-img");
  const pfpIni = document.getElementById("author-initials");
  const savedPfp = localStorage.getItem("cdc_g9_pfp");
  if (savedPfp && pfpImg) {
    pfpImg.src = savedPfp;
    pfpImg.style.display = "block";
    pfpIni.style.display = "none";
  }
  if (authorBadge && pfpInput) {
    authorBadge.addEventListener("click", () => pfpInput.click());
    pfpInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        pfpImg.src = reader.result;
        pfpImg.style.display = "block";
        pfpIni.style.display = "none";
        try { localStorage.setItem("cdc_g9_pfp", reader.result); } catch (_) {}
      };
      reader.readAsDataURL(file);
    });
  }

  if (typeof THREE === "undefined") {
    container.innerHTML = `<div style="padding:40px;text-align:center;font-weight:700;color:#ef4444">3D Engine (Three.js) requires an internet connection to load. Please check your connection and refresh.</div>`;
    return;
  }

  // ==================== THREE.JS SCENE SETUP ====================
  const width = container.clientWidth || 720;
  const height = container.clientHeight || 420;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (err) {
    container.innerHTML = `<div style="padding:40px;text-align:center;font-weight:700;color:#ef4444">WebGL 3D is not available in this browser: ${err.message}</div>`;
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  container.appendChild(renderer.domElement);

  // Studio Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.8));
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
  dirLight.position.set(10, 18, 12);
  scene.add(dirLight);
  const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.5);
  fillLight.position.set(-10, -6, -8);
  scene.add(fillLight);

  const grid = new THREE.GridHelper(28, 28, 0x94a3b8, 0xcbd5e1);
  grid.position.y = -4.5;
  grid.material.opacity = 0.3;
  grid.material.transparent = true;
  scene.add(grid);

  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  // Smooth Spherical Orbit Camera
  let camTheta = 0.65;
  let camPhi = 1.12;
  let camDist = 17;
  let autoSpin = true;
  let dragging = false;
  let prevX = 0, prevY = 0;

  function updateCamera() {
    camera.position.x = camDist * Math.sin(camPhi) * Math.sin(camTheta);
    camera.position.y = camDist * Math.cos(camPhi);
    camera.position.z = camDist * Math.sin(camPhi) * Math.cos(camTheta);
    camera.lookAt(0, 0, 0);
  }
  updateCamera();

  container.addEventListener("pointerdown", (e) => {
    dragging = true;
    autoSpin = false;
    prevX = e.clientX;
    prevY = e.clientY;
    container.setPointerCapture(e.pointerId);
  });
  container.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    camTheta -= (e.clientX - prevX) * 0.008;
    camPhi = Math.max(0.25, Math.min(Math.PI - 0.25, camPhi - (e.clientY - prevY) * 0.008));
    prevX = e.clientX;
    prevY = e.clientY;
    updateCamera();
  });
  container.addEventListener("pointerup", () => (dragging = false));
  container.addEventListener("wheel", (e) => {
    e.preventDefault();
    camDist = Math.max(8, Math.min(30, camDist + e.deltaY * 0.01));
    updateCamera();
  }, { passive: false });

  window.addEventListener("resize", () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // ==================== STATE ====================
  let currentSolid = "prism"; // "prism" | "cylinder" | "cone" | "sphere"
  let prismShape = "tri";     // "tri" | "rect" | "sq" | "trap" | "pent" | "hex"
  let hlMode = "all";         // "all" | "base" | "lsa" | "tsa" | "vol"

  let pA = 4.5, pB = 3.5, pC = 2.8, pH = 5.5;
  let explodeAmt = 0;         // 0..1
  let fillPct = 1.0;          // 0.1..1.0
  let unrollAmt = 0;          // 0..1
  let conePours = 0;          // 0..3
  let sphereTargetFill = 0;   // 0 or 1
  let animFill = 0;

  // Materials
  const matBase = new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.35, metalness: 0.08, side: THREE.DoubleSide });
  const matSide = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.35, metalness: 0.08, side: THREE.DoubleSide });
  const matGlass = new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.22, roughness: 0.15, side: THREE.DoubleSide, depthWrite: false });
  const matSideGlass = new THREE.MeshStandardMaterial({ color: 0x10b981, transparent: true, opacity: 0.22, roughness: 0.2, side: THREE.DoubleSide, depthWrite: false });
  const matWater = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.85, roughness: 0.18 });
  const matDim = new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
  const lineMat = new THREE.LineBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.45 });

  function clearSceneGroup() {
    while (rootGroup.children.length) {
      const obj = rootGroup.children[0];
      rootGroup.remove(obj);
      if (obj.geometry) obj.geometry.dispose();
    }
  }

  function addWithEdges(mesh) {
    rootGroup.add(mesh);
    const edges = new THREE.EdgesGeometry(mesh.geometry);
    const wire = new THREE.LineSegments(edges, lineMat);
    wire.position.copy(mesh.position);
    wire.rotation.copy(mesh.rotation);
    rootGroup.add(wire);
  }

  function getPrism2DPoints(a, b, c) {
    if (prismShape === "tri") {
      return [new THREE.Vector2(-a / 2, b / 3), new THREE.Vector2(a / 2, b / 3), new THREE.Vector2(0, (-2 * b) / 3)];
    }
    if (prismShape === "rect") {
      return [new THREE.Vector2(-a / 2, -b / 2), new THREE.Vector2(a / 2, -b / 2), new THREE.Vector2(a / 2, b / 2), new THREE.Vector2(-a / 2, b / 2)];
    }
    if (prismShape === "sq") {
      return [new THREE.Vector2(-a / 2, -a / 2), new THREE.Vector2(a / 2, -a / 2), new THREE.Vector2(a / 2, a / 2), new THREE.Vector2(-a / 2, a / 2)];
    }
    if (prismShape === "trap") {
      return [new THREE.Vector2(-a / 2, b / 2), new THREE.Vector2(a / 2, b / 2), new THREE.Vector2(c / 2, -b / 2), new THREE.Vector2(-c / 2, -b / 2)];
    }
    const sides = prismShape === "pent" ? 5 : 6;
    const r = a * 0.6;
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const ang = (i * 2 * Math.PI) / sides;
      pts.push(new THREE.Vector2(r * Math.cos(ang), r * Math.sin(ang)));
    }
    return pts;
  }

  // ==================== BUILD 3D GEOMETRY ====================
  function rebuild3D() {
    clearSceneGroup();

    const showVol = hlMode === "vol" || (currentSolid !== "cone" && currentSolid !== "sphere" && fillPct < 0.99);
    const useBaseMat = hlMode === "lsa" ? matDim : showVol ? matGlass : matBase;
    const useSideMat = hlMode === "base" ? matDim : showVol ? matSideGlass : matSide;

    if (currentSolid === "prism") {
      const pts = getPrism2DPoints(pA, pB, pC);
      const shape = new THREE.Shape(pts);
      const halfH = pH / 2;
      const exp = explodeAmt * 2.2;

      const capGeo = new THREE.ShapeGeometry(shape);
      capGeo.rotateX(Math.PI / 2);

      const topCap = new THREE.Mesh(capGeo, useBaseMat);
      topCap.position.y = halfH + exp;
      addWithEdges(topCap);

      const botCap = new THREE.Mesh(capGeo.clone(), useBaseMat);
      botCap.position.y = -halfH - exp;
      addWithEdges(botCap);

      for (let i = 0; i < pts.length; i++) {
        const p1 = pts[i];
        const p2 = pts[(i + 1) % pts.length];
        const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        const mx = (p1.x + p2.x) / 2;
        const mz = (p1.y + p2.y) / 2;
        const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);

        const wallGeo = new THREE.PlaneGeometry(len, pH);
        const wall = new THREE.Mesh(wallGeo, useSideMat);
        const nx = Math.sin(ang);
        const nz = -Math.cos(ang);
        wall.position.set(mx + nx * exp, 0, mz + nz * exp);
        wall.rotation.y = -ang;
        addWithEdges(wall);
      }

      if (showVol) {
        const layers = Math.max(1, Math.round(fillPct * 8));
        const layerH = (pH * fillPct) / layers;
        const extGeo = new THREE.ExtrudeGeometry(shape, { depth: layerH * 0.84, bevelEnabled: false });
        extGeo.rotateX(Math.PI / 2);
        for (let k = 0; k < layers; k++) {
          const slice = new THREE.Mesh(extGeo, matWater);
          slice.scale.set(0.95, 1, 0.95);
          slice.position.y = -halfH + (k + 1) * layerH;
          rootGroup.add(slice);
        }
      }
    } else if (currentSolid === "cylinder") {
      const r = pA * 0.45;
      const halfH = pH / 2;
      const exp = unrollAmt * 1.8;

      const discGeo = new THREE.CircleGeometry(r, 40);
      discGeo.rotateX(-Math.PI / 2);

      const topDisc = new THREE.Mesh(discGeo, useBaseMat);
      topDisc.position.y = halfH + exp * 0.7;
      topDisc.rotation.x = -unrollAmt * 0.85;
      rootGroup.add(topDisc);

      const botDisc = new THREE.Mesh(discGeo.clone(), useBaseMat);
      botDisc.position.y = -halfH - exp * 0.7;
      botDisc.rotation.x = Math.PI + unrollAmt * 0.85;
      rootGroup.add(botDisc);

      // Smoothly unroll cylinder wall into flat rectangle of width 2πr without radius explosion
      const segs = 44;
      const circ = 2 * Math.PI * r;
      const alpha = 2 * Math.PI * (1 - unrollAmt);
      const curvedGeo = new THREE.BufferGeometry();
      const verts = [];
      const indices = [];

      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        let cx, cz;
        if (alpha < 0.05) {
          cx = (t - 0.5) * circ;
          cz = r;
        } else {
          const R = circ / alpha;
          const zCenter = r - R;
          const theta = (t - 0.5) * alpha;
          cx = R * Math.sin(theta);
          cz = zCenter + R * Math.cos(theta);
        }
        verts.push(cx, halfH, cz);
        verts.push(cx, -halfH, cz);
      }
      for (let i = 0; i < segs; i++) {
        const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
      curvedGeo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
      curvedGeo.setIndex(indices);
      curvedGeo.computeVertexNormals();
      rootGroup.add(new THREE.Mesh(curvedGeo, useSideMat));

      if (showVol) {
        const wH = Math.max(0.1, pH * fillPct);
        const wMesh = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.94, r * 0.94, wH, 32), matWater);
        wMesh.position.y = -halfH + wH / 2;
        rootGroup.add(wMesh);
      }
    } else if (currentSolid === "cone") {
      const r = pA * 0.42;
      const halfH = pH / 2;

      const coneGlass = new THREE.Mesh(new THREE.ConeGeometry(r, pH, 36), matGlass);
      coneGlass.position.set(-3.2, 0, 0);
      rootGroup.add(coneGlass);

      const coneWater = new THREE.Mesh(new THREE.ConeGeometry(r * 0.9, pH * 0.9, 32), matWater);
      coneWater.position.set(-3.2, -0.1, 0);
      rootGroup.add(coneWater);

      const cylGlass = new THREE.Mesh(new THREE.CylinderGeometry(r, r, pH, 36), matGlass);
      cylGlass.position.set(3.2, 0, 0);
      rootGroup.add(cylGlass);

      if (animFill > 0.01) {
        const wH = pH * animFill;
        const cylWater = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.93, r * 0.93, wH, 32), matWater);
        cylWater.position.set(3.2, -halfH + wH / 2, 0);
        rootGroup.add(cylWater);
      }
    } else if (currentSolid === "sphere") {
      const r = pA * 0.42;
      const cylH = 2 * r;

      const sphMesh = new THREE.Mesh(new THREE.SphereGeometry(r, 36, 24), matSide);
      sphMesh.position.set(-3.2, 0, 0);
      rootGroup.add(sphMesh);

      const cylGlass = new THREE.Mesh(new THREE.CylinderGeometry(r, r, cylH, 36), matGlass);
      cylGlass.position.set(3.2, 0, 0);
      rootGroup.add(cylGlass);

      if (animFill > 0.01) {
        const wH = cylH * animFill;
        const cylWater = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.93, r * 0.93, wH, 32), matWater);
        cylWater.position.set(3.2, -cylH / 2 + wH / 2, 0);
        rootGroup.add(cylWater);
      }
    }
  }

  // ==================== UI & DERIVATION TEXT ====================
  function buildControls() {
    if (currentSolid === "prism") {
      controlsPanel.innerHTML = `
        <div>
          <div style="font-size:0.84rem;font-weight:800;margin-bottom:6px">1. Pick Prism Shape</div>
          <div class="shape-grid" id="prism-shape-btns">
            <button class="shape-btn ${prismShape === "tri" ? "active" : ""}" data-s="tri">Triangle</button>
            <button class="shape-btn ${prismShape === "rect" ? "active" : ""}" data-s="rect">Rectangle</button>
            <button class="shape-btn ${prismShape === "sq" ? "active" : ""}" data-s="sq">Square</button>
            <button class="shape-btn ${prismShape === "trap" ? "active" : ""}" data-s="trap">Trapezium</button>
            <button class="shape-btn ${prismShape === "pent" ? "active" : ""}" data-s="pent">Pentagon</button>
            <button class="shape-btn ${prismShape === "hex" ? "active" : ""}" data-s="hex">Hexagon</button>
          </div>
        </div>
        <div class="control-row">
          <label>2. Separate Parts (See TSA = Base + Top + Walls) <span id="v-exp">${Math.round(explodeAmt * 100)}%</span></label>
          <input type="range" id="in-exp" min="0" max="100" value="${Math.round(explodeAmt * 100)}" />
        </div>
        <div class="control-row">
          <label>3. Stack Volume Layers <span id="v-fill">${Math.round(fillPct * 100)}%</span></label>
          <input type="range" id="in-fill" min="10" max="100" value="${Math.round(fillPct * 100)}" />
        </div>
        <div class="control-row">
          <label>Base Width (a) <span id="v-a">${pA.toFixed(1)} cm</span></label>
          <input type="range" id="in-a" min="2.5" max="7" step="0.5" value="${pA}" />
        </div>
        <div class="control-row" style="display:${prismShape === "sq" || prismShape === "pent" || prismShape === "hex" ? "none" : "flex"}">
          <label>Base Depth (b) <span id="v-b">${pB.toFixed(1)} cm</span></label>
          <input type="range" id="in-b" min="2.5" max="7" step="0.5" value="${pB}" />
        </div>
        <div class="control-row" style="display:${prismShape === "trap" ? "flex" : "none"}">
          <label>Top Parallel Side (c) <span id="v-c">${pC.toFixed(1)} cm</span></label>
          <input type="range" id="in-c" min="1.5" max="5" step="0.5" value="${pC}" />
        </div>
        <div class="control-row">
          <label>Prism Height (H) <span id="v-h">${pH.toFixed(1)} cm</span></label>
          <input type="range" id="in-h" min="3" max="9" step="0.5" value="${pH}" />
        </div>
      `;

      controlsPanel.querySelectorAll("#prism-shape-btns .shape-btn").forEach((b) => {
        b.addEventListener("click", () => {
          prismShape = b.dataset.s;
          buildControls();
          updateAll();
        });
      });
      controlsPanel.querySelector("#in-exp").addEventListener("input", (e) => { explodeAmt = +e.target.value / 100; updateAll(); });
      controlsPanel.querySelector("#in-fill").addEventListener("input", (e) => { fillPct = +e.target.value / 100; updateAll(); });
      controlsPanel.querySelector("#in-a").addEventListener("input", (e) => { pA = +e.target.value; updateAll(); });
      controlsPanel.querySelector("#in-b").addEventListener("input", (e) => { pB = +e.target.value; updateAll(); });
      controlsPanel.querySelector("#in-c").addEventListener("input", (e) => { pC = +e.target.value; updateAll(); });
      controlsPanel.querySelector("#in-h").addEventListener("input", (e) => { pH = +e.target.value; updateAll(); });

      simActions.innerHTML = `
        <button class="sim-btn" id="act-spin">Spin: ${autoSpin ? "ON" : "OFF"}</button>
        <button class="sim-btn secondary" id="act-reset">Reset 3D View</button>
      `;
    } else if (currentSolid === "cylinder") {
      controlsPanel.innerHTML = `
        <div class="control-row">
          <label>1. Unroll Curved Wall (See Rectangle 2πr × H) <span id="v-unroll">${Math.round(unrollAmt * 100)}%</span></label>
          <input type="range" id="in-unroll" min="0" max="100" value="${Math.round(unrollAmt * 100)}" />
        </div>
        <div class="control-row">
          <label>2. Stack Circular Discs (Volume) <span id="v-fill">${Math.round(fillPct * 100)}%</span></label>
          <input type="range" id="in-fill" min="10" max="100" value="${Math.round(fillPct * 100)}" />
        </div>
        <div class="control-row">
          <label>Radius (r) <span id="v-a">${(pA * 0.45).toFixed(1)} cm</span></label>
          <input type="range" id="in-a" min="3" max="7" step="0.5" value="${pA}" />
        </div>
        <div class="control-row">
          <label>Height (H) <span id="v-h">${pH.toFixed(1)} cm</span></label>
          <input type="range" id="in-h" min="3" max="9" step="0.5" value="${pH}" />
        </div>
      `;
      controlsPanel.querySelector("#in-unroll").addEventListener("input", (e) => { unrollAmt = +e.target.value / 100; updateAll(); });
      controlsPanel.querySelector("#in-fill").addEventListener("input", (e) => { fillPct = +e.target.value / 100; updateAll(); });
      controlsPanel.querySelector("#in-a").addEventListener("input", (e) => { pA = +e.target.value; updateAll(); });
      controlsPanel.querySelector("#in-h").addEventListener("input", (e) => { pH = +e.target.value; updateAll(); });
      simActions.innerHTML = `<button class="sim-btn" id="act-spin">Spin: ${autoSpin ? "ON" : "OFF"}</button>`;
    } else if (currentSolid === "cone") {
      controlsPanel.innerHTML = `
        <div class="control-row">
          <label>Radius (r) — Same for Both <span id="v-a">${(pA * 0.42).toFixed(1)} cm</span></label>
          <input type="range" id="in-a" min="3" max="7" step="0.5" value="${pA}" />
        </div>
        <div class="control-row">
          <label>Height (H) — Same for Both <span id="v-h">${pH.toFixed(1)} cm</span></label>
          <input type="range" id="in-h" min="3" max="9" step="0.5" value="${pH}" />
        </div>
      `;
      controlsPanel.querySelector("#in-a").addEventListener("input", (e) => { pA = +e.target.value; updateAll(); });
      controlsPanel.querySelector("#in-h").addEventListener("input", (e) => { pH = +e.target.value; updateAll(); });
      simActions.innerHTML = `
        <button class="sim-btn" id="act-pour">Pour 1 Cone → Cylinder (${conePours}/3)</button>
        <button class="sim-btn secondary" id="act-empty">Empty Cylinder</button>
      `;
      simActions.querySelector("#act-pour").addEventListener("click", () => {
        conePours = conePours >= 3 ? 0 : conePours + 1;
        updateAll();
      });
      simActions.querySelector("#act-empty").addEventListener("click", () => {
        conePours = 0;
        updateAll();
      });
    } else if (currentSolid === "sphere") {
      controlsPanel.innerHTML = `
        <div class="control-row">
          <label>Sphere Radius (r) <span id="v-a">${(pA * 0.42).toFixed(1)} cm</span></label>
          <input type="range" id="in-a" min="3" max="7" step="0.5" value="${pA}" />
        </div>
      `;
      controlsPanel.querySelector("#in-a").addEventListener("input", (e) => { pA = +e.target.value; updateAll(); });
      simActions.innerHTML = `
        <button class="sim-btn" id="act-sph-pour">${sphereTargetFill ? "Empty Cylinder" : "Pour Sphere Water → Cylinder (H = 2r)"}</button>
      `;
      simActions.querySelector("#act-sph-pour").addEventListener("click", () => {
        sphereTargetFill = sphereTargetFill ? 0 : 1;
        updateAll();
      });
    }

    const spinBtn = simActions.querySelector("#act-spin");
    if (spinBtn) {
      spinBtn.addEventListener("click", () => {
        autoSpin = !autoSpin;
        spinBtn.textContent = `Spin: ${autoSpin ? "ON" : "OFF"}`;
      });
    }
    const rstBtn = simActions.querySelector("#act-reset");
    if (rstBtn) {
      rstBtn.addEventListener("click", () => {
        camTheta = 0.65; camPhi = 1.12; camDist = 17; explodeAmt = 0; fillPct = 1; hlMode = "all";
        buildControls(); updateAll();
      });
    }
  }

  function updateAll() {
    if (currentSolid === "prism") {
      const vExp = document.getElementById("v-exp");
      const vFill = document.getElementById("v-fill");
      if (vExp) vExp.textContent = `${Math.round(explodeAmt * 100)}%`;
      if (vFill) vFill.textContent = `${Math.round(fillPct * 100)}%`;
      document.getElementById("v-a").textContent = `${pA.toFixed(1)} cm`;
      const vb = document.getElementById("v-b");
      if (vb) vb.textContent = `${pB.toFixed(1)} cm`;
      const vc = document.getElementById("v-c");
      if (vc) vc.textContent = `${pC.toFixed(1)} cm`;
      document.getElementById("v-h").textContent = `${pH.toFixed(1)} cm`;

      const pts = getPrism2DPoints(pA, pB, pC);
      let area = 0, perim = 0;
      for (let i = 0; i < pts.length; i++) {
        const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
        perim += Math.hypot(p2.x - p1.x, p2.y - p1.y);
        area += (p1.x * p2.y - p2.x * p1.y) / 2;
      }
      area = Math.abs(area);
      const lsa = perim * pH;
      const tsa = lsa + 2 * area;
      const vol = area * pH;

      renderCards([
        { id: "base", title: "1. Base (Bottom/Top)", sub: "One flat end", val: `${area.toFixed(1)} cm²` },
        { id: "lsa", title: "2. Side Walls (LSA)", sub: "Perimeter × Height", val: `${lsa.toFixed(1)} cm²` },
        { id: "tsa", title: "3. Whole Outside (TSA)", sub: "Walls + Top + Bottom", val: `${tsa.toFixed(1)} cm²` },
        { id: "vol", title: "4. Space Inside (Vol)", sub: "Base × Height", val: `${vol.toFixed(1)} cm³` }
      ]);
      derivationBox.innerHTML = `
        <strong>How TSA is Made:</strong> Whole Outside = <strong>Bottom Base</strong> (${area.toFixed(1)}) + <strong>Top Base</strong> (${area.toFixed(1)}) + <strong>Side Walls</strong> (${perim.toFixed(1)} × ${pH.toFixed(1)} = ${lsa.toFixed(1)}) = <strong>${tsa.toFixed(1)} cm²</strong>.<br/>
        <strong>How Volume is Made:</strong> Stack flat layers of area <strong>${area.toFixed(1)} cm²</strong> up to height <strong>${pH.toFixed(1)} cm</strong> → <strong>${vol.toFixed(1)} cm³</strong>!
      `;
    } else if (currentSolid === "cylinder") {
      const r = pA * 0.45;
      document.getElementById("v-unroll").textContent = `${Math.round(unrollAmt * 100)}%`;
      document.getElementById("v-fill").textContent = `${Math.round(fillPct * 100)}%`;
      document.getElementById("v-a").textContent = `${r.toFixed(1)} cm`;
      document.getElementById("v-h").textContent = `${pH.toFixed(1)} cm`;

      const base = Math.PI * r * r;
      const csa = 2 * Math.PI * r * pH;
      const tsa = csa + 2 * base;
      const vol = base * pH;

      renderCards([
        { id: "base", title: "Circle End (πr²)", sub: "Top or bottom", val: `${base.toFixed(1)} cm²` },
        { id: "lsa", title: "Curved Wall (2πrH)", sub: "Unrolls to rectangle!", val: `${csa.toFixed(1)} cm²` },
        { id: "tsa", title: "Whole Outside (TSA)", sub: "2πrH + 2πr²", val: `${tsa.toFixed(1)} cm²` },
        { id: "vol", title: "Space Inside (πr²H)", sub: "Stacked discs", val: `${vol.toFixed(1)} cm³` }
      ]);
      derivationBox.innerHTML = `
        <strong>Why CSA = 2πrH?</strong> Unroll the curved wall → it becomes a flat rectangle with width = circumference (<strong>2πr</strong>) and height = <strong>H</strong>!<br/>
        <strong>Why TSA = 2πrH + 2πr²?</strong> Curved Wall (${csa.toFixed(1)}) + Top Circle (${base.toFixed(1)}) + Bottom Circle (${base.toFixed(1)}) = <strong>${tsa.toFixed(1)} cm²</strong>.
      `;
    } else if (currentSolid === "cone") {
      const r = pA * 0.42;
      document.getElementById("v-a").textContent = `${r.toFixed(1)} cm`;
      document.getElementById("v-h").textContent = `${pH.toFixed(1)} cm`;
      const cylVol = Math.PI * r * r * pH;
      const coneVol = cylVol / 3;
      const l = Math.sqrt(r * r + pH * pH);
      const tsa = Math.PI * r * l + Math.PI * r * r;

      const btnPour = document.getElementById("act-pour");
      if (btnPour) btnPour.textContent = `Pour 1 Cone → Cylinder (${conePours}/3)`;

      renderCards([
        { id: "all", title: "Cone Volume (1/3 πr²H)", sub: "1/3 of Cylinder", val: `${coneVol.toFixed(1)} cm³` },
        { id: "vol", title: "Cylinder Volume (πr²H)", sub: "Same r & H", val: `${cylVol.toFixed(1)} cm³` },
        { id: "tsa", title: "Cone TSA (πrl + πr²)", sub: `Slant l = ${l.toFixed(1)} cm`, val: `${tsa.toFixed(1)} cm²` }
      ]);
      derivationBox.innerHTML = `
        <strong>Why is Cone Volume = 1/3 πr²H?</strong> Click <strong>"Pour 1 Cone → Cylinder"</strong> above!<br/>
        It takes exactly <strong>3 full cones</strong> to fill <strong>1 cylinder</strong> of the same radius &amp; height (${conePours}/3 filled = <strong>${((conePours / 3) * 100).toFixed(0)}%</strong>). So 1 Cone = <strong>1/3</strong> of Cylinder!
      `;
    } else if (currentSolid === "sphere") {
      const r = pA * 0.42;
      document.getElementById("v-a").textContent = `${r.toFixed(1)} cm`;
      const cylVol = 2 * Math.PI * r * r * r;
      const sphVol = (4 / 3) * Math.PI * r * r * r;
      const sphTSA = 4 * Math.PI * r * r;

      const btnSph = document.getElementById("act-sph-pour");
      if (btnSph) btnSph.textContent = sphereTargetFill ? "Empty Cylinder" : "Pour Sphere Water → Cylinder (H = 2r)";

      renderCards([
        { id: "all", title: "Sphere Volume (4/3 πr³)", sub: "2/3 of Cylinder(2r)", val: `${sphVol.toFixed(1)} cm³` },
        { id: "vol", title: "Cylinder Vol (2πr³)", sub: "Height = 2r", val: `${cylVol.toFixed(1)} cm³` },
        { id: "tsa", title: "Sphere Surface (4πr²)", sub: "4 flat circles", val: `${sphTSA.toFixed(1)} cm²` }
      ]);
      derivationBox.innerHTML = `
        <strong>Where does 4/3 come from?</strong> A cylinder with radius <strong>r</strong> and height <strong>2r</strong> has Volume = πr²(2r) = <strong>2πr³</strong>.<br/>
        A sphere's water fills exactly <strong>2/3</strong> of that cylinder → <strong>(2/3) × 2πr³ = 4/3 πr³</strong>!
      `;
    }

    rebuild3D();
  }

  function renderCards(items) {
    answerCards.innerHTML = items
      .map(
        (it) => `
      <div class="ans-card ${hlMode === it.id ? "active" : ""}" data-hl="${it.id}">
        <div class="ans-title">${it.title}</div>
        <div class="ans-sub">${it.sub}</div>
        <div class="ans-val">${it.val}</div>
      </div>`
      )
      .join("");
    answerCards.querySelectorAll(".ans-card").forEach((c) => {
      c.addEventListener("click", () => {
        hlMode = c.dataset.hl;
        updateAll();
      });
    });
  }

  document.querySelectorAll("#solid-tabs .mode-tab").forEach((t) => {
    t.addEventListener("click", () => {
      document.querySelectorAll("#solid-tabs .mode-tab").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      currentSolid = t.dataset.solid;
      hlMode = "all";
      animFill = 0;
      conePours = 0;
      sphereTargetFill = 0;
      buildControls();
      updateAll();
    });
  });

  function animate() {
    requestAnimationFrame(animate);
    if (autoSpin && !dragging) {
      camTheta += 0.004;
      updateCamera();
    }

    const target =
      currentSolid === "cone"
        ? conePours / 3
        : currentSolid === "sphere"
        ? (sphereTargetFill ? 2 / 3 : 0)
        : 0;

    if (Math.abs(animFill - target) > 0.004) {
      animFill += (target - animFill) * 0.1;
      rebuild3D();
    }

    renderer.render(scene, camera);
  }

  buildControls();
  updateAll();
  animate();
})();
