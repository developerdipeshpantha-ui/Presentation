// ============================================================================
// Simple 3D Prism Explorer (6 Prism Shapes + Open-Box Net + Inside Slice)
// Author: Chandra Maya Mishra
// ============================================================================

(function () {
  const canvas = document.getElementById("prism-3d-canvas");
  const ctx = canvas.getContext("2d");

  const sUnfold = document.getElementById("s-unfold");
  const sSlice = document.getElementById("s-slice");
  const sA = document.getElementById("s-a");
  const sB = document.getElementById("s-b");
  const sC = document.getElementById("s-c");
  const sH = document.getElementById("s-H");
  const rowB = document.getElementById("row-b");
  const rowC = document.getElementById("row-c");

  const btnAutoSpin = document.getElementById("btn-auto-spin");
  const btnReset = document.getElementById("btn-reset-view");
  const btnTheme = document.getElementById("btn-theme");
  const btnFullscreen = document.getElementById("btn-fullscreen");

  let prismType = "tri"; // "tri" | "rect" | "sq" | "trap" | "pent" | "hex"
  let highlightMode = "all"; // "all" | "lsa" | "tsa" | "vol"
  let rotX = 0.42;
  let rotY = -0.55;
  let autoSpin = true;
  let dragging = false;
  let lastX = 0, lastY = 0;

  btnTheme.addEventListener("click", () => {
    const html = document.documentElement;
    html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
  });
  btnFullscreen.addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "f") btnFullscreen.click();
  });

  const savedPfp = localStorage.getItem("cdc_g9_pfp");
  if (savedPfp) {
    const img = document.getElementById("author-pfp-img");
    const ini = document.getElementById("author-initials");
    img.src = savedPfp;
    img.style.display = "block";
    ini.style.display = "none";
  }

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    autoSpin = false;
    btnAutoSpin.textContent = "Spin: OFF";
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    rotY += (e.clientX - lastX) * 0.008;
    rotX += (e.clientY - lastY) * 0.008;
    rotX = Math.max(-1.4, Math.min(1.4, rotX));
    lastX = e.clientX;
    lastY = e.clientY;
  });
  canvas.addEventListener("pointerup", () => (dragging = false));

  btnAutoSpin.addEventListener("click", () => {
    autoSpin = !autoSpin;
    btnAutoSpin.textContent = `Spin: ${autoSpin ? "ON" : "OFF"}`;
  });
  btnReset.addEventListener("click", () => {
    rotX = 0.42;
    rotY = -0.55;
    sUnfold.value = 0;
    sSlice.value = 50;
    updateMathReadout();
  });

  document.querySelectorAll("#prism-type-btns .shape-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#prism-type-btns .shape-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      prismType = b.dataset.type;
      rowB.style.display = prismType === "sq" || prismType === "pent" || prismType === "hex" ? "none" : "flex";
      rowC.style.display = prismType === "trap" ? "flex" : "none";
      updateMathReadout();
    });
  });

  document.querySelectorAll("#highlight-cards .ans-card").forEach((c) => {
    c.addEventListener("click", () => {
      document.querySelectorAll("#highlight-cards .ans-card").forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
      highlightMode = c.dataset.hl;
    });
  });

  [sUnfold, sSlice, sA, sB, sC, sH].forEach((el) => el.addEventListener("input", updateMathReadout));

  function getBasePolygon(a, b, c) {
    if (prismType === "tri") {
      return [
        { x: -a / 2, z: b / 3 },
        { x: a / 2, z: b / 3 },
        { x: 0, z: -(2 * b) / 3 }
      ];
    }
    if (prismType === "rect") {
      return [
        { x: -a / 2, z: -b / 2 },
        { x: a / 2, z: -b / 2 },
        { x: a / 2, z: b / 2 },
        { x: -a / 2, z: b / 2 }
      ];
    }
    if (prismType === "sq") {
      return [
        { x: -a / 2, z: -a / 2 },
        { x: a / 2, z: -a / 2 },
        { x: a / 2, z: a / 2 },
        { x: -a / 2, z: a / 2 }
      ];
    }
    if (prismType === "trap") {
      return [
        { x: -a / 2, z: b / 2 },
        { x: a / 2, z: b / 2 },
        { x: c / 2, z: -b / 2 },
        { x: -c / 2, z: -b / 2 }
      ];
    }
    const sides = prismType === "pent" ? 5 : 6;
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const ang = (i * 2 * Math.PI) / sides;
      pts.push({ x: a * Math.cos(ang), z: a * Math.sin(ang) });
    }
    return pts;
  }

  function updateMathReadout() {
    const a = +sA.value;
    const b = +sB.value;
    const c = +sC.value;
    const H = +sH.value;
    const unfold = +sUnfold.value;
    const slice = +sSlice.value;

    document.getElementById("v-unfold").textContent = `${unfold}%`;
    document.getElementById("v-slice").textContent = `${slice}%`;
    document.getElementById("v-a").textContent = `${a} cm`;
    document.getElementById("v-b").textContent = `${b} cm`;
    document.getElementById("v-c").textContent = `${c} cm`;
    document.getElementById("v-H").textContent = `${H} cm`;

    let areaBase = 0, perim = 0, step1 = "";
    if (prismType === "tri") {
      areaBase = 0.5 * a * b;
      const side = Math.sqrt((a / 2) * (a / 2) + b * b);
      perim = a + 2 * side;
      step1 = `Flat Triangle End = ½ × ${a} × ${b} = <strong>${areaBase.toFixed(1)} cm²</strong>`;
    } else if (prismType === "rect") {
      areaBase = a * b;
      perim = 2 * (a + b);
      step1 = `Flat Rectangle End = ${a} × ${b} = <strong>${areaBase.toFixed(1)} cm²</strong>`;
    } else if (prismType === "sq") {
      areaBase = a * a;
      perim = 4 * a;
      step1 = `Flat Square End = ${a} × ${a} = <strong>${areaBase.toFixed(1)} cm²</strong>`;
    } else if (prismType === "trap") {
      areaBase = 0.5 * (a + c) * b;
      const slant = Math.sqrt(Math.pow((a - c) / 2, 2) + b * b);
      perim = a + c + 2 * slant;
      step1 = `Flat Trapezium End = ½ × (${a} + ${c}) × ${b} = <strong>${areaBase.toFixed(1)} cm²</strong>`;
    } else if (prismType === "pent") {
      const side = 2 * a * Math.sin(Math.PI / 5);
      areaBase = 0.25 * Math.sqrt(5 * (5 + 2 * Math.sqrt(5))) * side * side;
      perim = 5 * side;
      step1 = `Flat Pentagon End (5 sides) = <strong>${areaBase.toFixed(1)} cm²</strong>`;
    } else {
      areaBase = ((3 * Math.sqrt(3)) / 2) * a * a;
      perim = 6 * a;
      step1 = `Flat Hexagon End (6 sides) = <strong>${areaBase.toFixed(1)} cm²</strong>`;
    }

    const lsa = perim * H;
    const tsa = lsa + 2 * areaBase;
    const vol = areaBase * H;

    document.getElementById("out-base").textContent = `${areaBase.toFixed(1)} cm²`;
    document.getElementById("out-lsa").textContent = `${lsa.toFixed(1)} cm²`;
    document.getElementById("out-tsa").textContent = `${tsa.toFixed(1)} cm²`;
    document.getElementById("out-vol").textContent = `${vol.toFixed(1)} cm³`;

    document.getElementById("live-eq-box").innerHTML = `
      <strong>Step 1 (Flat End):</strong> ${step1}<br/>
      <strong>Step 2 (Side Walls):</strong> Edge around (${perim.toFixed(1)} cm) × Tallness (${H} cm) = <strong>${lsa.toFixed(1)} cm²</strong><br/>
      <strong>Step 3 (Whole Outside):</strong> Side Walls (${lsa.toFixed(1)}) + 2 Ends (2 × ${areaBase.toFixed(1)}) = <strong>${tsa.toFixed(1)} cm²</strong><br/>
      <strong>Step 4 (Space Inside):</strong> Flat End (${areaBase.toFixed(1)}) × Tallness (${H}) = <strong>${vol.toFixed(1)} cm³</strong>
    `;
  }

  function rotate3D(p) {
    const cy = Math.cos(rotY), sy = Math.sin(rotY);
    const cx = Math.cos(rotX), sx = Math.sin(rotX);
    const x1 = p.x * cy - p.z * sy;
    const z1 = p.x * sy + p.z * cy;
    const y2 = p.y * cx - z1 * sx;
    const z2 = p.y * sx + z1 * cx;
    return { x: x1, y: y2, z: z2 };
  }

  function project(p) {
    const scale = 17;
    const fov = 550;
    const zOff = 38;
    const factor = fov / (fov + p.z * scale + zOff);
    return {
      x: canvas.width / 2 + p.x * scale * factor,
      y: canvas.height / 2 + p.y * scale * factor,
      z: p.z
    };
  }

  function rotateAroundEdge(pt, edgeA, edgeB, angle) {
    const ux = edgeB.x - edgeA.x, uy = edgeB.y - edgeA.y, uz = edgeB.z - edgeA.z;
    const len = Math.hypot(ux, uy, uz) || 1;
    const kx = ux / len, ky = uy / len, kz = uz / len;
    const vx = pt.x - edgeA.x, vy = pt.y - edgeA.y, vz = pt.z - edgeA.z;
    const c = Math.cos(angle), s = Math.sin(angle);
    const dot = kx * vx + ky * vy + kz * vz;
    const cx = ky * vz - kz * vy;
    const cy = kz * vx - kx * vz;
    const cz = kx * vy - ky * vx;
    return {
      x: edgeA.x + vx * c + cx * s + kx * dot * (1 - c),
      y: edgeA.y + vy * c + cy * s + ky * dot * (1 - c),
      z: edgeA.z + vz * c + cz * s + kz * dot * (1 - c)
    };
  }

  function render() {
    if (autoSpin && !dragging) rotY += 0.005;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const a = +sA.value;
    const b = +sB.value;
    const c = +sC.value;
    const H = +sH.value;
    const unfold = +sUnfold.value / 100;
    const slice = +sSlice.value / 100;

    const base2D = getBasePolygon(a, b, c);
    const n = base2D.length;
    const halfH = H / 2;
    const faces = [];

    const e0Top = { x: base2D[0].x, y: -halfH, z: base2D[0].z };
    const e1Top = { x: base2D[1].x, y: -halfH, z: base2D[1].z };
    const e0Bot = { x: base2D[0].x, y: halfH, z: base2D[0].z };
    const e1Bot = { x: base2D[1].x, y: halfH, z: base2D[1].z };

    const topPts = base2D.map((v) =>
      rotateAroundEdge({ x: v.x, y: -halfH, z: v.z }, e0Top, e1Top, -unfold * (Math.PI / 2))
    );
    const botPts = base2D.map((v) =>
      rotateAroundEdge({ x: v.x, y: halfH, z: v.z }, e0Bot, e1Bot, unfold * (Math.PI / 2))
    );

    const baseColor = highlightMode === "lsa" ? "rgba(148,163,184,0.2)" : "rgba(79, 70, 229, 0.56)";
    faces.push({ pts: topPts, fill: baseColor, stroke: "#4f46e5", kind: "base" });
    faces.push({ pts: botPts, fill: baseColor, stroke: "#4f46e5", kind: "base" });

    const chainPts = [];
    for (let i = 0; i < n; i++) {
      const p1 = base2D[i];
      const p2 = base2D[(i + 1) % n];
      chainPts.push({
        p1,
        len: Math.hypot(p2.x - p1.x, p2.z - p1.z),
        origAng: Math.atan2(p2.z - p1.z, p2.x - p1.x)
      });
    }

    const latBaseAng = chainPts[0].origAng;
    let curX = chainPts[0].p1.x;
    let curZ = chainPts[0].p1.z;
    for (let i = 0; i < n; i++) {
      const seg = chainPts[i];
      const ang = seg.origAng * (1 - unfold) + latBaseAng * unfold;
      const nx = curX + seg.len * Math.cos(ang);
      const nz = curZ + seg.len * Math.sin(ang);

      const quad = [
        { x: curX, y: -halfH, z: curZ },
        { x: nx, y: -halfH, z: nz },
        { x: nx, y: halfH, z: nz },
        { x: curX, y: halfH, z: curZ }
      ];
      const latColor =
        highlightMode === "lsa" || highlightMode === "tsa"
          ? "rgba(16, 185, 129, 0.58)"
          : "rgba(14, 165, 233, 0.36)";
      faces.push({ pts: quad, fill: latColor, stroke: "#059669", kind: "lat" });

      curX = nx;
      curZ = nz;
    }

    if (unfold < 0.2) {
      const sliceY = halfH - slice * H;
      const slicePts = base2D.map((v) => ({ x: v.x, y: sliceY, z: v.z }));
      faces.push({
        pts: slicePts,
        fill: highlightMode === "vol" ? "rgba(245, 158, 11, 0.72)" : "rgba(16, 185, 129, 0.65)",
        stroke: "#f59e0b",
        kind: "slice"
      });
    }

    const projected = faces.map((f) => {
      const rPts = f.pts.map(rotate3D);
      const avgZ = rPts.reduce((s, p) => s + p.z, 0) / rPts.length;
      return { ...f, p2d: rPts.map(project), avgZ };
    });
    projected.sort((a, b) => b.avgZ - a.avgZ);

    projected.forEach((f) => {
      ctx.beginPath();
      f.p2d.forEach((pt, idx) => {
        if (idx === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.closePath();
      ctx.fillStyle = f.fill;
      ctx.fill();
      ctx.strokeStyle = f.stroke;
      ctx.lineWidth = f.kind === "slice" ? 3 : 2;
      ctx.stroke();
    });

    requestAnimationFrame(render);
  }

  updateMathReadout();
  requestAnimationFrame(render);
})();
