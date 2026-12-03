// ============================================================================
// Main Application Controller — Grade 9 Mathematics (Nepal CDC)
// Author: Chandra Maya Mishra
// ============================================================================

(function () {
  const mainStage = document.getElementById("main-stage");
  const chapterNav = document.getElementById("chapter-nav");
  const sidebar = document.getElementById("sidebar");
  const sidebarToggle = document.getElementById("sidebar-toggle");
  const searchInput = document.getElementById("chapter-search");
  const btnOverview = document.getElementById("btn-overview");
  const btnGrandQuiz = document.getElementById("btn-grand-quiz");
  const btnTheme = document.getElementById("btn-theme");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const progressText = document.getElementById("progress-text");
  const progressFill = document.getElementById("progress-fill");

  const authorBadge = document.getElementById("author-badge");
  const pfpInput = document.getElementById("pfp-upload-input");
  const pfpImg = document.getElementById("author-pfp-img");
  const pfpInitials = document.getElementById("author-initials");

  let currentView = "overview"; // "overview" | "chapter" | "grand-quiz"
  let activeChapterId = null;
  const completed = new Set(JSON.parse(localStorage.getItem("cdc_g9_done") || "[]"));

  // Load saved custom PFP preview if set
  const savedPfp = localStorage.getItem("cdc_g9_pfp");
  if (savedPfp) {
    pfpImg.src = savedPfp;
    pfpImg.style.display = "block";
    pfpInitials.style.display = "none";
  }

  authorBadge.addEventListener("click", () => pfpInput.click());
  pfpInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      pfpImg.src = reader.result;
      pfpImg.style.display = "block";
      pfpInitials.style.display = "none";
      try { localStorage.setItem("cdc_g9_pfp", reader.result); } catch (_) {}
    };
    reader.readAsDataURL(file);
  });

  function saveProgress() {
    localStorage.setItem("cdc_g9_done", JSON.stringify([...completed]));
    progressText.textContent = `${completed.size} / ${window.CDC_CHAPTERS.length}`;
    progressFill.style.width = `${(completed.size / window.CDC_CHAPTERS.length) * 100}%`;
  }

  function renderMath() {
    if (window.renderMathInElement) {
      window.renderMathInElement(mainStage, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function renderSidebar(filter = "") {
    const q = filter.trim().toLowerCase();
    chapterNav.innerHTML = window.CDC_STRANDS.map((strand) => {
      const chs = window.CDC_CHAPTERS.filter(
        (c) => c.strand === strand.id && (!q || c.title.toLowerCase().includes(q) || c.np.includes(q) || String(c.id) === q)
      );
      if (!chs.length) return "";
      return `
        <div class="strand-group">
          <div class="strand-label">
            <span class="strand-dot" style="background:${strand.color}"></span>
            <span>${strand.name}</span>
          </div>
          ${chs
            .map(
              (c) => `
            <button class="chapter-btn ${currentView === "chapter" && activeChapterId === c.id ? "active" : ""}" data-id="${c.id}">
              <span class="chapter-num">${c.id}</span>
              <span>${c.title}</span>
              ${completed.has(c.id) ? '<span class="chapter-done">✓</span>' : ""}
            </button>`
            )
            .join("")}
        </div>`;
    }).join("");

    chapterNav.querySelectorAll(".chapter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openChapter(+btn.dataset.id);
        sidebar.classList.remove("open-mobile");
      });
    });
  }

  function openOverview() {
    currentView = "overview";
    activeChapterId = null;
    btnOverview.classList.add("active");
    btnGrandQuiz.classList.remove("active");
    renderSidebar(searchInput.value);

    mainStage.innerHTML = `
      <section class="hero-banner">
        <div>
          <span class="hero-badge">Nepal CDC Latest Curriculum &bull; Grade 9</span>
          <h1 class="hero-title">Compulsory Mathematics Interactive Studio</h1>
          <p class="hero-sub">Prepared by <strong>Chandra Maya Mishra</strong> &bull; Visual Labs, Formulas &amp; Instant Practice</p>
        </div>
        <div class="hero-stats">
          <div class="stat-pill"><div class="stat-val">20</div><div class="stat-lbl">Chapters</div></div>
          <div class="stat-pill"><div class="stat-val">5</div><div class="stat-lbl">CDC Strands</div></div>
          <div class="stat-pill"><div class="stat-val">20</div><div class="stat-lbl">Live Labs</div></div>
        </div>
      </section>

      <div class="overview-grid">
        ${window.CDC_STRANDS.map((strand) => {
          const chs = window.CDC_CHAPTERS.filter((c) => c.strand === strand.id);
          return `
            <div class="strand-card">
              <div class="strand-card-head" style="border-bottom-color:${strand.color}">
                <div class="strand-card-title">
                  <span class="strand-dot" style="background:${strand.color};width:11px;height:11px"></span>
                  <span>${strand.name}</span>
                </div>
                <span class="strand-count">${chs.length} Units</span>
              </div>
              <div class="chapter-chips">
                ${chs
                  .map(
                    (c) => `
                  <button class="chapter-chip" data-id="${c.id}">
                    <div class="chip-left">
                      <span class="chip-num">${String(c.id).padStart(2, "0")}</span>
                      <div>
                        <div class="chip-title">${c.title}</div>
                        <div class="chip-np">${c.np}</div>
                      </div>
                    </div>
                    <span>${completed.has(c.id) ? "✅" : "→"}</span>
                  </button>`
                  )
                  .join("")}
              </div>
            </div>`;
        }).join("")}
      </div>
    `;

    mainStage.querySelectorAll(".chapter-chip").forEach((chip) => {
      chip.addEventListener("click", () => openChapter(+chip.dataset.id));
    });
    renderMath();
  }

  function openChapter(id) {
    const ch = window.CDC_CHAPTERS.find((c) => c.id === id);
    if (!ch) return;
    const strand = window.CDC_STRANDS.find((s) => s.id === ch.strand);

    currentView = "chapter";
    activeChapterId = id;
    btnOverview.classList.remove("active");
    btnGrandQuiz.classList.remove("active");
    renderSidebar(searchInput.value);

    mainStage.innerHTML = `
      <div class="chapter-header">
        <div>
          <div class="ch-meta">
            <span class="ch-tag" style="background:${strand.color}">${strand.name}</span>
            <span class="ch-np-tag">Unit ${ch.id} &bull; ${ch.np}</span>
          </div>
          <h1 class="ch-title">${ch.id}. ${ch.title}</h1>
        </div>
        <div class="ch-nav-btns">
          <button class="nav-step-btn" id="ch-prev" ${ch.id === 1 ? "disabled" : ""}>← Prev</button>
          <button class="nav-step-btn" id="ch-mark">${completed.has(ch.id) ? "✓ Mastered" : "Mark Mastered"}</button>
          <button class="nav-step-btn" id="ch-next" ${ch.id === 20 ? "disabled" : ""}>Next →</button>
        </div>
      </div>

      <section class="section-block">
        <h2 class="section-title">📐 Key Formulas &amp; Rules</h2>
        <div class="formula-grid">
          ${ch.formulas
            .map(
              (f) => `
            <div class="formula-card" style="border-left-color:${strand.color}">
              <div class="formula-label">${f.label}</div>
              <div class="formula-math">${f.math}</div>
            </div>`
            )
            .join("")}
        </div>
      </section>

      <section class="section-block">
        <h2 class="section-title">🧪 Interactive Visual Lab</h2>
        <div class="lab-container" id="active-lab"></div>
      </section>

      <div class="two-col-grid">
        <section class="section-block">
          <h2 class="section-title">📝 Step-by-Step Example</h2>
          <div class="example-problem">${ch.example.problem}</div>
          <div class="steps-list" id="example-steps">
            ${ch.example.steps
              .map(
                (st, i) => `
              <div class="step-item ${i > 0 ? "hidden-step" : ""}">
                <span class="step-badge">Step ${i + 1}</span>
                <div>${st}</div>
              </div>`
              )
              .join("")}
          </div>
          <div class="example-actions">
            <button class="lab-btn active" id="btn-next-step">Reveal Next Step</button>
            <button class="lab-btn" id="btn-all-steps">Show All</button>
          </div>
        </section>

        <section class="section-block">
          <h2 class="section-title">⚡ Quick Concept Check</h2>
          <div id="chapter-quiz">
            ${ch.quiz
              .map(
                (q, qi) => `
              <div class="quiz-q-card" data-qi="${qi}">
                <div class="quiz-q-text">${qi + 1}. ${q.q}</div>
                <div class="quiz-options">
                  ${q.opts.map((opt, oi) => `<button class="quiz-opt" data-oi="${oi}">${opt}</button>`).join("")}
                </div>
                <div class="quiz-explain">${q.explain}</div>
              </div>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `;

    // Mount Interactive Lab
    const labHost = document.getElementById("active-lab");
    if (window.MATH_LABS[ch.labId]) {
      window.MATH_LABS[ch.labId](labHost);
    }

    // Navigation & Mastery
    document.getElementById("ch-prev").addEventListener("click", () => openChapter(ch.id - 1));
    document.getElementById("ch-next").addEventListener("click", () => openChapter(ch.id + 1));
    document.getElementById("ch-mark").addEventListener("click", (e) => {
      if (completed.has(ch.id)) completed.delete(ch.id);
      else completed.add(ch.id);
      saveProgress();
      e.target.textContent = completed.has(ch.id) ? "✓ Mastered" : "Mark Mastered";
      renderSidebar(searchInput.value);
    });

    // Step-by-Step Example Controls
    let revealed = 1;
    const stepItems = mainStage.querySelectorAll("#example-steps .step-item");
    document.getElementById("btn-next-step").addEventListener("click", () => {
      if (revealed < stepItems.length) {
        stepItems[revealed].classList.remove("hidden-step");
        revealed++;
      }
    });
    document.getElementById("btn-all-steps").addEventListener("click", () => {
      stepItems.forEach((s) => s.classList.remove("hidden-step"));
      revealed = stepItems.length;
    });

    // Quick Check Quiz Logic
    mainStage.querySelectorAll(".quiz-q-card").forEach((card) => {
      const qi = +card.dataset.qi;
      const qObj = ch.quiz[qi];
      const opts = card.querySelectorAll(".quiz-opt");
      const explain = card.querySelector(".quiz-explain");
      opts.forEach((btn) => {
        btn.addEventListener("click", () => {
          const oi = +btn.dataset.oi;
          opts.forEach((o) => (o.disabled = true));
          if (oi === qObj.ans) btn.classList.add("correct");
          else {
            btn.classList.add("wrong");
            opts[qObj.ans].classList.add("correct");
          }
          explain.classList.add("show");
        });
      });
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
    renderMath();
  }

  function openGrandQuiz() {
    currentView = "grand-quiz";
    activeChapterId = null;
    btnOverview.classList.remove("active");
    btnGrandQuiz.classList.add("active");
    renderSidebar(searchInput.value);

    // Pick 10 random questions across all 20 chapters
    const pool = [];
    window.CDC_CHAPTERS.forEach((c) => {
      c.quiz.forEach((q) => pool.push({ ...q, chapter: `${c.id}. ${c.title}` }));
    });
    pool.sort(() => Math.random() - 0.5);
    const picked = pool.slice(0, 10);
    let score = 0;
    let answered = 0;

    mainStage.innerHTML = `
      <div class="chapter-header">
        <div>
          <div class="ch-meta"><span class="ch-tag" style="background:#7c3aed">CDC Challenge</span></div>
          <h1 class="ch-title">Grand Grade 9 Mathematics Quiz (10 Questions)</h1>
        </div>
        <div class="ch-nav-btns">
          <div class="pill-btn active" id="gq-score">Score: 0 / 10</div>
          <button class="nav-step-btn" id="gq-retry">New Set</button>
        </div>
      </div>
      <div id="gq-list">
        ${picked
          .map(
            (q, idx) => `
          <div class="quiz-q-card" data-idx="${idx}">
            <div class="quiz-q-text">[${q.chapter}] ${idx + 1}. ${q.q}</div>
            <div class="quiz-options">
              ${q.opts.map((o, oi) => `<button class="quiz-opt" data-oi="${oi}">${o}</button>`).join("")}
            </div>
            <div class="quiz-explain">${q.explain}</div>
          </div>`
          )
          .join("")}
      </div>
    `;

    mainStage.querySelectorAll(".quiz-q-card").forEach((card) => {
      const idx = +card.dataset.idx;
      const qObj = picked[idx];
      const opts = card.querySelectorAll(".quiz-opt");
      const explain = card.querySelector(".quiz-explain");
      opts.forEach((btn) => {
        btn.addEventListener("click", () => {
          const oi = +btn.dataset.oi;
          opts.forEach((o) => (o.disabled = true));
          answered++;
          if (oi === qObj.ans) {
            btn.classList.add("correct");
            score++;
          } else {
            btn.classList.add("wrong");
            opts[qObj.ans].classList.add("correct");
          }
          explain.classList.add("show");
          document.getElementById("gq-score").textContent = `Score: ${score} / ${answered}`;
        });
      });
    });

    document.getElementById("gq-retry").addEventListener("click", openGrandQuiz);
    renderMath();
  }

  // Global Controls
  btnOverview.addEventListener("click", openOverview);
  btnGrandQuiz.addEventListener("click", openGrandQuiz);
  searchInput.addEventListener("input", () => renderSidebar(searchInput.value));

  sidebarToggle.addEventListener("click", () => {
    if (window.innerWidth <= 820) sidebar.classList.toggle("open-mobile");
    else sidebar.classList.toggle("collapsed");
  });

  btnTheme.addEventListener("click", () => {
    const html = document.documentElement;
    html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
  });

  btnFullscreen.addEventListener("click", () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "f" && document.activeElement !== searchInput) {
      btnFullscreen.click();
    }
  });

  // Init
  saveProgress();
  openOverview();
})();
