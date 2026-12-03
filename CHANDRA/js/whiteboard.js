// ============================================================================
// Classroom Whiteboard Pen Overlay (Mouse + Touch Support)
// ============================================================================

(function () {
  const canvas = document.getElementById("whiteboard-canvas");
  const toolbar = document.getElementById("whiteboard-toolbar");
  const btnPen = document.getElementById("btn-pen");
  const btnEraser = document.getElementById("wb-eraser");
  const btnClear = document.getElementById("wb-clear");
  const btnClose = document.getElementById("wb-close");
  const ctx = canvas.getContext("2d");

  let active = false;
  let drawing = false;
  let color = "#ef4444";
  let erasing = false;

  function resize() {
    const imgData = canvas.width > 0 ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    if (imgData) ctx.putImageData(imgData, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  function togglePen(force) {
    active = typeof force === "boolean" ? force : !active;
    canvas.classList.toggle("active", active);
    toolbar.classList.toggle("hidden", !active);
    btnPen.classList.toggle("active", active);
  }

  btnPen.addEventListener("click", () => togglePen());
  btnClose.addEventListener("click", () => togglePen(false));
  btnClear.addEventListener("click", () => ctx.clearRect(0, 0, canvas.width, canvas.height));

  btnEraser.addEventListener("click", () => {
    erasing = !erasing;
    btnEraser.classList.toggle("active", erasing);
  });

  toolbar.querySelectorAll(".wb-color").forEach((dot) => {
    dot.addEventListener("click", () => {
      erasing = false;
      btnEraser.classList.remove("active");
      toolbar.querySelectorAll(".wb-color").forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
      color = dot.dataset.color;
    });
  });

  function getPos(e) {
    const t = e.touches ? e.touches[0] : e;
    return { x: t.clientX, y: t.clientY };
  }

  function start(e) {
    if (!active) return;
    drawing = true;
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    e.preventDefault();
  }

  function move(e) {
    if (!active || !drawing) return;
    const p = getPos(e);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (erasing) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 24;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
    }
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    e.preventDefault();
  }

  function end() {
    drawing = false;
  }

  canvas.addEventListener("mousedown", start);
  canvas.addEventListener("mousemove", move);
  window.addEventListener("mouseup", end);
  canvas.addEventListener("touchstart", start, { passive: false });
  canvas.addEventListener("touchmove", move, { passive: false });
  window.addEventListener("touchend", end);
})();
