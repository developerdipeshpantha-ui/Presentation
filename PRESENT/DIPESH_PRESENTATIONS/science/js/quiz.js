/**
 * Interactive Classroom Quiz (18 Questions), Sort Game & Live 0-Vote Poll
 * Grade 10 Science — Climate Change & Conservation
 */

const QUIZ_QUESTIONS = [
  {
    topic: "Climate Basics",
    question: "1. How fast is Nepal's average temperature rising every year?",
    options: [
      { text: "0.01°C per year", correct: false, comment: "Too low! Nepal warms faster." },
      { text: "0.06°C per year", correct: true, comment: "Correct! Nepal warms by 0.06°C yearly." },
      { text: "1.50°C per year", correct: false, comment: "That would be extreme!" },
      { text: "0.00°C (No change)", correct: false, comment: "No, our Himalayas are warming!" }
    ],
    hint: "Just under a tenth of a degree."
  },
  {
    topic: "Weather vs. Climate",
    question: "2. How many years of weather data define a region's 'Climate'?",
    options: [
      { text: "1 year", correct: false, comment: "That is just one year's weather." },
      { text: "5 years", correct: false, comment: "Still too short for climate." },
      { text: "About 30 years", correct: true, comment: "Correct! A 30-year average weather pattern." },
      { text: "100 years", correct: false, comment: "30 years is the standard scientific period." }
    ],
    hint: "Roughly three decades."
  },
  {
    topic: "Greenhouse Effect",
    question: "3. In a glass greenhouse, what happens to short solar waves after entering?",
    options: [
      { text: "They freeze immediately", correct: false, comment: "Greenhouses keep plants warm!" },
      { text: "They turn into long heat waves and stay trapped", correct: true, comment: "Correct! Long waves cannot escape glass." },
      { text: "They bounce right back out", correct: false, comment: "No, heat energy is stored inside." },
      { text: "They turn into oxygen", correct: false, comment: "Heat waves warm the interior." }
    ],
    hint: "Short waves enter ➔ long waves trapped."
  },
  {
    topic: "Greenhouse Impact",
    question: "4. What would happen if Earth had NO natural greenhouse gases at all?",
    options: [
      { text: "Earth would freeze; no life could exist", correct: true, comment: "Correct! Greenhouse gases keep Earth warm enough for life." },
      { text: "Earth would become much hotter", correct: false, comment: "No, gases trap heat!" },
      { text: "Oceans would boil away", correct: false, comment: "Actually water would freeze solid!" },
      { text: "Seasons would become longer", correct: false, comment: "Temperature would plunge below freezing." }
    ],
    hint: "Earth needs some warmth to support life."
  },
  {
    topic: "Greenhouse Gases",
    question: "5. Which gas production must be FULLY banned to protect both climate & ozone?",
    options: [
      { text: "Oxygen (O₂)", correct: false, comment: "We breathe oxygen!" },
      { text: "Nitrogen (N₂)", correct: false, comment: "Makes up 78% of normal air." },
      { text: "Chlorofluorocarbons (CFCs)", correct: true, comment: "Correct! CFCs trap heat & destroy ozone." },
      { text: "Water vapour", correct: false, comment: "Natural water cycle gas." }
    ],
    hint: "Used in old refrigerators & sprays."
  },
  {
    topic: "Methane Sources",
    question: "6. Which source releases Methane (CH₄) into the atmosphere?",
    options: [
      { text: "Decaying organic waste & cattle", correct: true, comment: "Correct! Decomposing waste emits Methane." },
      { text: "Solar panels", correct: false, comment: "Solar power creates zero emissions." },
      { text: "Flowing rivers", correct: false, comment: "Clean rivers generate clean hydro energy." },
      { text: "Wind turbines", correct: false, comment: "Wind energy is clean." }
    ],
    hint: "Biogas and organic decomposition."
  },
  {
    topic: "Acid Rain",
    question: "7. What is the typical pH range of Acid Rain?",
    options: [
      { text: "pH 3 to 5", correct: true, comment: "Correct! Strong enough to fade marble temples." },
      { text: "pH 7 (Neutral)", correct: false, comment: "Pure water is neutral pH 7." },
      { text: "pH 9 to 11", correct: false, comment: "That is alkaline, not acid!" },
      { text: "pH 14", correct: false, comment: "Way too alkaline!" }
    ],
    hint: "Below normal rain's pH 6."
  },
  {
    topic: "Acid Rain Chemistry",
    question: "8. Which acids are formed when SO₂ and CO₂ mix with rainwater?",
    options: [
      { text: "Sulphuric & Carbonic acid", correct: true, comment: "Correct! H₂SO₄ and H₂CO₃ form acid rain." },
      { text: "Citric & Acetic acid", correct: false, comment: "Those are fruit and vinegar acids!" },
      { text: "Sugar & Salt water", correct: false, comment: "Not acids." },
      { text: "Pure distilled water", correct: false, comment: "Pollutant gases turn rain acidic." }
    ],
    hint: "SO₂ makes H₂SO₄; CO₂ makes H₂CO₃."
  },
  {
    topic: "Acid Rain History",
    question: "9. In which year was Acid Rain first scientifically confirmed?",
    options: [
      { text: "1850 AD", correct: false, comment: "Later than 1850 AD." },
      { text: "1960 AD", correct: true, comment: "Correct! First confirmed in 1960 AD." },
      { text: "2005 AD", correct: false, comment: "Confirmed decades earlier!" },
      { text: "2020 AD", correct: false, comment: "Long before 2020." }
    ],
    hint: "In the mid-20th century."
  },
  {
    topic: "Natural Causes",
    question: "10. About what percentage of sunlight reaching Earth is absorbed?",
    options: [
      { text: "About 10%", correct: false, comment: "Too small to warm the planet." },
      { text: "About 70%", correct: true, comment: "Correct! ~70% absorbed; rest reflected back." },
      { text: "About 100%", correct: false, comment: "Snow & clouds reflect some back!" },
      { text: "About 5%", correct: false, comment: "Far too low." }
    ],
    hint: "Roughly seven-tenths."
  },
  {
    topic: "Volcanic Effect",
    question: "11. How do large volcanic eruptions affect Earth's temperature?",
    options: [
      { text: "Aerosols cool Earth briefly; CO₂ warms long-term", correct: true, comment: "Correct! Both short cooling and long warming occur." },
      { text: "They freeze oceans forever", correct: false, comment: "Cooling from dust is temporary." },
      { text: "They stop the wind", correct: false, comment: "No effect on stopping winds." },
      { text: "They remove all CO₂", correct: false, comment: "Volcanoes actually release CO₂!" }
    ],
    hint: "Ash blocks sunlight, but gases trap heat."
  },
  {
    topic: "Human Causes",
    question: "12. Why does deforestation speed up Global Warming?",
    options: [
      { text: "Trees produce excess CO₂", correct: false, comment: "No, trees absorb CO₂!" },
      { text: "Fewer trees absorb CO₂ from air", correct: true, comment: "Correct! Forests are major carbon sinks." },
      { text: "Trees block all sunlight", correct: false, comment: "Not the carbon storage reason." },
      { text: "Roots heat the soil", correct: false, comment: "Carbon storage is the key!" }
    ],
    hint: "Think about photosynthesis."
  },
  {
    topic: "Himalayan Effects",
    question: "13. What flood danger increases as Himalayan snow melts rapidly?",
    options: [
      { text: "Ocean tsunami", correct: false, comment: "Nepal has no ocean." },
      { text: "Glacial Lake Outburst Flood (GLOF)", correct: true, comment: "Correct! Melting snow swells glacial lakes." },
      { text: "Desert sandstorm", correct: false, comment: "Not a Himalayan snow-melt hazard." },
      { text: "Lava flood", correct: false, comment: "No active volcanoes in Nepal." }
    ],
    hint: "Lakes like Imja Tsho overflow."
  },
  {
    topic: "Clean Solutions",
    question: "14. Which clean energy sources can best replace coal & petroleum?",
    options: [
      { text: "Hydroelectricity, solar & wind power", correct: true, comment: "Correct! Renewable energy creates near-zero emissions." },
      { text: "Burning more diesel", correct: false, comment: "Diesel adds heavy CO₂!" },
      { text: "Burning plastics", correct: false, comment: "Plastic smoke pollutes air badly." },
      { text: "Cutting down jungles", correct: false, comment: "Deforestation increases CO₂." }
    ],
    hint: "Powered by water, sun, and wind."
  },
  {
    topic: "Nepal Laws",
    question: "15. Which Nepalese law guides national climate change mitigation?",
    options: [
      { text: "Traffic Act 2060", correct: false, comment: "Not the environmental law." },
      { text: "Environmental Protection Act 2076", correct: true, comment: "Correct! Enacted to manage climate risks." },
      { text: "Mining Act 2050", correct: false, comment: "Not focused on climate protection." },
      { text: "Tourism Act 2045", correct: false, comment: "Focuses on tourism, not environment." }
    ],
    hint: "Passed in 2076 BS."
  },
  {
    topic: "Protected Fauna",
    question: "16. How many mammals, birds, and reptiles are legally protected in Nepal?",
    options: [
      { text: "10 mammals, 5 birds, 2 reptiles", correct: false, comment: "The protected list is larger." },
      { text: "27 mammals, 9 birds, 3 reptiles", correct: true, comment: "Correct! Protected under wildlife conservation laws." },
      { text: "50 mammals, 20 birds, 10 reptiles", correct: false, comment: "Slightly too high!" },
      { text: "5 mammals, 3 birds, 1 reptile", correct: false, comment: "Much more than 5 mammals!" }
    ],
    hint: "27 mammals..."
  },
  {
    topic: "Medicinal Plants",
    question: "17. Which courtyard herb is known as a 'life-giving plant'?",
    options: [
      { text: "Cactus", correct: false, comment: "A desert plant." },
      { text: "Tulsi (Holy Basil)", correct: true, comment: "Correct! Tulsi boosts immunity & purifies air." },
      { text: "Pine cone", correct: false, comment: "Try a common courtyard herb." },
      { text: "Grass", correct: false, comment: "Widely respected herb in Nepali homes!" }
    ],
    hint: "Sacred medicinal courtyard plant in Nepal."
  },
  {
    topic: "Himalayan Herbs",
    question: "18. Why is Yarsagumba conserved carefully in Nepal's high Himalayas?",
    options: [
      { text: "It is a prized natural energy-boosting herb", correct: true, comment: "Correct! Helps both health and local livelihoods." },
      { text: "It cools down oceans", correct: false, comment: "It grows in high mountains." },
      { text: "It produces fossil oil", correct: false, comment: "No, it is a medicinal fungus." },
      { text: "It causes acid rain", correct: false, comment: "Not related to acid rain." }
    ],
    hint: "Valuable Himalayan medicinal treasure."
  },
  {
    topic: "Wildlife Conservation",
    question: "19. What is ex-situ conservation of rare wildlife?",
    options: [
      { text: "Protecting species inside zoos, botanical gardens & aquariums", correct: true, comment: "Correct! Safe artificial habitats help numbers recover." },
      { text: "Cutting down old forests", correct: false, comment: "That harms biodiversity!" },
      { text: "Selling wild herbs illegally", correct: false, comment: "Strict laws forbid illegal trade!" },
      { text: "Burning dry grasslands", correct: false, comment: "Fires destroy natural homes." }
    ],
    hint: "Outside natural forest homes."
  },
  {
    topic: "Plant Conservation",
    question: "20. Which modern method quickly grows thousands of rare plant saplings?",
    options: [
      { text: "Tissue culture", correct: true, comment: "Correct! Nurseries & tissue culture restore rare plants fast." },
      { text: "Excess pesticides", correct: false, comment: "Chemicals pollute soil & kill microbes." },
      { text: "Plastic mulching fires", correct: false, comment: "Fires harm seedlings." },
      { text: "Cutting adult trees", correct: false, comment: "Planting and protecting saplings is the answer." }
    ],
    hint: "Growing cells in sterile nutrient medium."
  }
];

class QuizManager {
  constructor() {
    this.questions = QUIZ_QUESTIONS;
    this.currentIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.maxStreak = 0;

    this.container = document.getElementById('quizWidget');
    this.render();
  }

  render() {
    if (!this.container) return;

    if (this.currentIndex >= this.questions.length) {
      this.renderSummary();
      return;
    }

    const q = this.questions[this.currentIndex];
    const progressPercent = Math.round((this.currentIndex / this.questions.length) * 100);

    this.container.innerHTML = `
      <div class="quiz-card glassmorphism">
        <div class="quiz-header">
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
            <div class="quiz-badge">
              <span>Question ${this.currentIndex + 1} of ${this.questions.length}</span>
            </div>
            <span class="stat-pill" style="font-size: 0.85rem;">${q.topic}</span>
          </div>
          <div class="quiz-stats">
            <span class="stat-pill">Score: <strong>${this.score}</strong></span>
            <span class="stat-pill streak-pill ${this.streak >= 2 ? 'streak-fire' : ''}">
              Streak: <strong>${this.streak}</strong>
            </span>
          </div>
        </div>

        <div class="quiz-progress-track">
          <div class="quiz-progress-bar" style="width: ${progressPercent}%"></div>
        </div>

        <h3 class="quiz-question-text">${q.question}</h3>
        <p class="quiz-hint-text"><em>Hint: ${q.hint}</em></p>

        <div class="quiz-options-grid">
          ${q.options.map((opt, idx) => `
            <button class="quiz-opt-btn" onclick="window.quizManager.selectAnswer(${idx})">
              <span class="opt-letter">${String.fromCharCode(65 + idx)}</span>
              <span class="opt-text">${opt.text}</span>
            </button>
          `).join('')}
        </div>

        <div id="quizFeedbackBox" class="quiz-feedback-box hidden"></div>
      </div>
    `;
  }

  selectAnswer(index) {
    const q = this.questions[this.currentIndex];
    const opt = q.options[index];
    const fbBox = document.getElementById('quizFeedbackBox');
    const allButtons = this.container.querySelectorAll('.quiz-opt-btn');

    allButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (q.options[idx].correct) {
        btn.classList.add('is-correct');
      } else if (idx === index) {
        btn.classList.add('is-wrong');
      }
    });

    if (opt.correct) {
      this.score += 100 + (this.streak * 20);
      this.streak++;
      if (this.streak > this.maxStreak) this.maxStreak = this.streak;
      if (window.soundEngine) window.soundEngine.playCorrect();
      this.spawnConfetti();
    } else {
      this.streak = 0;
      if (window.soundEngine) window.soundEngine.playWrong();
    }

    if (fbBox) {
      fbBox.classList.remove('hidden');
      fbBox.className = `quiz-feedback-box ${opt.correct ? 'feedback-correct' : 'feedback-wrong'}`;
      fbBox.innerHTML = `
        <div class="feedback-content">
          <strong>${opt.correct ? 'Great Job!' : 'Good Try!'}</strong>
          <p>${opt.comment}</p>
        </div>
        <button class="next-q-btn touch-btn" onclick="window.quizManager.nextQuestion()">
          ${this.currentIndex === this.questions.length - 1 ? 'See Results ➔' : 'Next Question ➔'}
        </button>
      `;
    }
  }

  nextQuestion() {
    this.currentIndex++;
    if (window.soundEngine) window.soundEngine.playClick();
    this.render();
  }

  reset() {
    this.currentIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.render();
    if (window.soundEngine) window.soundEngine.playClick();
  }

  renderSummary() {
    if (window.soundEngine) window.soundEngine.playFanfare();
    this.spawnConfetti(90);

    let title = "Eco-Explorer!";
    if (this.score >= 2200) title = "Master Climate Champion!";
    else if (this.score >= 1400) title = "Earth Protector!";

    this.container.innerHTML = `
      <div class="quiz-summary-card glassmorphism">
        <h2>${title}</h2>
        <p class="summary-subtitle">20-Question Climate Science Challenge Complete!</p>

        <div class="summary-metrics">
          <div class="metric-box">
            <span class="metric-val">${this.score}</span>
            <span class="metric-lbl">Total Points</span>
          </div>
          <div class="metric-box">
            <span class="metric-val">${this.maxStreak}x</span>
            <span class="metric-lbl">Best Streak</span>
          </div>
        </div>

        <div class="summary-actions">
          <button class="btn-primary touch-btn" onclick="window.quizManager.reset()">Play Again</button>
        </div>
      </div>
    `;
  }

  spawnConfetti(count = 40) {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#38BDF8', '#0EA5E9', '#818CF8', '#34D399', '#FBBF24'];
    const pieces = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -100,
      w: Math.random() * 10 + 6,
      h: Math.random() * 14 + 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: Math.random() * 4 - 2,
      vy: Math.random() * 4 + 3,
      rot: Math.random() * 360,
      vRot: Math.random() * 10 - 5
    }));

    let frame = 0;
    function anim() {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (frame < 120) {
        requestAnimationFrame(anim);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(anim);
  }
}

// Interactive Sort/Action Mini-Game for Slide 11 ("Protect or Pollute?")
class SortGameManager {
  constructor() {
    this.items = [
      { text: "Using solar panels and hydroelectricity instead of coal", good: true, why: "Clean energy cuts CO₂ emissions immediately!" },
      { text: "Open burning of plastic rubbish & dry waste", good: false, why: "Releases greenhouse gases & toxic fumes into the air!" },
      { text: "Planting saplings of rare herbs and trees in nurseries", good: true, why: "Plants absorb CO₂ and protect biodiversity!" },
      { text: "Using old CFC coolants in refrigerators & sprays", good: false, why: "CFCs trap intense heat & harm Ozone—must be banned!" },
      { text: "Running diesel trucks and coal cement kilns without filters", good: false, why: "Emits SO₂ and CO₂ that cause Acid Rain and warming!" },
      { text: "Protecting bamboo habitats of Red Pandas & national parks", good: true, why: "Conserving habitats saves Nepal's 27 protected mammals!" }
    ];
    this.idx = 0;
    this.correctCount = 0;
    this.box = document.getElementById('sortGameContainer');
    this.render();
  }

  render() {
    if (!this.box) return;
    if (this.idx >= this.items.length) {
      this.box.innerHTML = `
        <div style="text-align: center; padding: 24px; background: #ECFDF5; border-radius: var(--radius-xl); border: 2px solid #10B981;">
          <h3 style="color: #065F46; margin-bottom: 8px;">Class Challenge Complete! Score: ${this.correctCount} / ${this.items.length}</h3>
          <p style="margin-bottom: 14px;">Every clean choice protects Nepal's Himalayas and rare species.</p>
          <button class="btn-primary touch-btn" onclick="window.sortGameManager.reset()">Play Sort Challenge Again</button>
        </div>
      `;
      return;
    }

    const item = this.items[this.idx];
    this.box.innerHTML = `
      <div style="background: #FFFFFF; border: 2px solid var(--pink-light); border-radius: var(--radius-xl); padding: 22px; text-align: center;">
        <div style="font-size: 0.9rem; font-weight: 700; color: var(--pink-deep); margin-bottom: 8px;">
          Scenario ${this.idx + 1} of ${this.items.length} • Score: ${this.correctCount}
        </div>
        <h3 style="font-size: 1.35rem; color: var(--text-dark); margin-bottom: 18px;">"${item.text}"</h3>
        <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
          <button class="btn-primary touch-btn" style="background: linear-gradient(135deg, #10B981, #059669);" onclick="window.sortGameManager.pick(true)">
            Helps Planet (Clean)
          </button>
          <button class="btn-primary touch-btn" style="background: linear-gradient(135deg, #F43F5E, #E11D48);" onclick="window.sortGameManager.pick(false)">
            Harms Climate (Pollute)
          </button>
        </div>
        <div id="sortGameFeedback" class="hidden" style="margin-top: 16px; padding: 12px 16px; border-radius: var(--radius-md); font-weight: 600;"></div>
      </div>
    `;
  }

  pick(choiceIsGood) {
    const item = this.items[this.idx];
    const ok = (choiceIsGood === item.good);
    if (ok) {
      this.correctCount++;
      if (window.soundEngine) window.soundEngine.playCorrect();
      if (window.quizManager) window.quizManager.spawnConfetti(20);
    } else {
      if (window.soundEngine) window.soundEngine.playWrong();
    }

    const fb = document.getElementById('sortGameFeedback');
    if (fb) {
      fb.classList.remove('hidden');
      fb.style.background = ok ? '#ECFDF5' : '#FEF2F2';
      fb.style.color = ok ? '#065F46' : '#991B1B';
      fb.innerHTML = `
        <span>${ok ? 'Spot on!' : 'Oops!'} ${item.why}</span><br>
        <button class="btn-secondary touch-btn" style="margin-top: 10px; padding: 6px 16px; font-size: 0.9rem;" onclick="window.sortGameManager.next()">
          Next Scenario ➔
        </button>
      `;
    }
  }

  next() {
    this.idx++;
    if (window.soundEngine) window.soundEngine.playClick();
    this.render();
  }

  reset() {
    this.idx = 0;
    this.correctCount = 0;
    if (window.soundEngine) window.soundEngine.playClick();
    this.render();
  }
}

// Classroom Live Poll starting cleanly at 0 votes
class PollManager {
  constructor() {
    this.votes = {
      trees: 0,
      energy: 0,
      plastic: 0
    };
  }

  vote(option) {
    this.votes[option] = (this.votes[option] || 0) + 1;
    if (window.soundEngine) window.soundEngine.playClick();
    this.updateDisplay();

    const resultMsg = document.getElementById('pollResultNotice');
    if (resultMsg) {
      resultMsg.innerText = "Vote counted! Tap again to add more classmate hands.";
      resultMsg.classList.remove('hidden');
    }
  }

  reset() {
    this.votes = { trees: 0, energy: 0, plastic: 0 };
    this.updateDisplay();
    const resultMsg = document.getElementById('pollResultNotice');
    if (resultMsg) resultMsg.classList.add('hidden');
    if (window.soundEngine) window.soundEngine.playClick();
  }

  updateDisplay() {
    const total = this.votes.trees + this.votes.energy + this.votes.plastic;
    const tPct = total > 0 ? Math.round((this.votes.trees / total) * 100) : 0;
    const ePct = total > 0 ? Math.round((this.votes.energy / total) * 100) : 0;
    const pPct = total > 0 ? Math.round((this.votes.plastic / total) * 100) : 0;

    const elTBar = document.getElementById('pollBarTrees');
    const elEBar = document.getElementById('pollBarEnergy');
    const elPBar = document.getElementById('pollBarPlastic');

    const elTVal = document.getElementById('pollValTrees');
    const elEVal = document.getElementById('pollValEnergy');
    const elPVal = document.getElementById('pollValPlastic');

    if (elTBar) elTBar.style.width = `${tPct}%`;
    if (elEBar) elEBar.style.width = `${ePct}%`;
    if (elPBar) elPBar.style.width = `${pPct}%`;

    if (elTVal) elTVal.innerText = `${this.votes.trees} votes (${tPct}%)`;
    if (elEVal) elEVal.innerText = `${this.votes.energy} votes (${ePct}%)`;
    if (elPVal) elPVal.innerText = `${this.votes.plastic} votes (${pPct}%)`;
  }
}

// Slide 4 (Greenhouse Effect) 5-Question Interactive Mini-Quiz
class GreenhouseMiniQuiz {
  constructor() {
    this.questions = [
      {
        q: "1. What if Earth had NO natural greenhouse gases?",
        options: [
          { text: "Earth would become a hot desert", correct: false },
          { text: "Earth would freeze; no life could exist!", correct: true },
          { text: "Nothing would change at all", correct: false }
        ],
        explain: "Natural greenhouse gases keep Earth warm enough for life!"
      },
      {
        q: "2. How does transparent glass warm an artificial greenhouse?",
        options: [
          { text: "Short solar rays enter & turn into trapped long heat waves", correct: true },
          { text: "Glass produces electricity inside", correct: false },
          { text: "Glass blocks all sunlight completely", correct: false }
        ],
        explain: "Long-wavelength heat waves cannot easily escape glass!"
      },
      {
        q: "3. Why do cloudy nights feel warmer than clear nights?",
        options: [
          { text: "Clouds shine like heaters", correct: false },
          { text: "Clouds trap Earth's outgoing heat from escaping", correct: true },
          { text: "Rain cools the Moon", correct: false }
        ],
        explain: "Cloud vapour acts like a blanket reflecting heat back down!"
      },
      {
        q: "4. Which farming benefit does a hot-house greenhouse provide?",
        options: [
          { text: "Growing off-season vegetables & protecting rare plants", correct: true },
          { text: "Increasing acid rain", correct: false },
          { text: "Melting mountain glaciers", correct: false }
        ],
        explain: "Farmers grow summer crops in winter & save rare cold plants!"
      },
      {
        q: "5. What happens when pollution thickens the greenhouse gas layer?",
        options: [
          { text: "Earth cools down into an Ice Age", correct: false },
          { text: "Too much heat stays trapped, causing global warming", correct: true },
          { text: "Oceans freeze over immediately", correct: false }
        ],
        explain: "Excess CO₂ & CH₄ trap too much heat, driving climate change!"
      }
    ];
    this.idx = 0;
    this.score = 0;
    this.el = document.getElementById('greenhouseMiniQuiz');
    this.render();
  }

  render() {
    if (!this.el) return;
    if (this.idx >= this.questions.length) {
      this.el.innerHTML = `
        <h3 class="body-quiz-title">Mini-Quiz Complete!</h3>
        <p class="body-quiz-sub">Class Score: <strong>${this.score} / ${this.questions.length}</strong></p>
        <div class="interactive-notice success-notice" style="margin-bottom: 16px;">
          Great job! You mastered how natural and artificial greenhouses work.
        </div>
        <button class="btn-primary touch-btn" onclick="window.ghMiniQuiz.reset()">
          Play Mini-Quiz Again
        </button>
      `;
      return;
    }

    const item = this.questions[this.idx];
    const letters = ['A', 'B', 'C'];
    this.el.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 0.9rem; font-weight: 700; color: var(--pink-deep);">
        <span>Question ${this.idx + 1} of ${this.questions.length}</span>
        <span>Score: ${this.score}</span>
      </div>
      <h3 class="body-quiz-title">${item.q}</h3>
      <p class="body-quiz-sub">Tap the right answer:</p>
      <div class="pose-options-list">
        ${item.options.map((o, i) => `
          <button class="pose-quiz-btn" onclick="window.ghMiniQuiz.answer(${i})">
            <span class="pose-option-badge">${letters[i]}</span>
            <span>${o.text}</span>
          </button>
        `).join('')}
      </div>
      <div id="poseQuizResult" class="hidden"></div>
    `;
  }

  answer(chosen) {
    const item = this.questions[this.idx];
    const btns = this.el.querySelectorAll('.pose-quiz-btn');
    const isCorrect = item.options[chosen].correct;

    btns.forEach((b, i) => {
      b.disabled = true;
      if (item.options[i].correct) b.classList.add('is-correct');
      else if (i === chosen) b.classList.add('is-wrong');
    });

    if (isCorrect) {
      this.score++;
      if (window.soundEngine) window.soundEngine.playCorrect();
      if (window.quizManager) window.quizManager.spawnConfetti(25);
    } else {
      if (window.soundEngine) window.soundEngine.playWrong();
    }

    const res = document.getElementById('poseQuizResult');
    if (res) {
      res.classList.remove('hidden');
      res.className = `interactive-notice ${isCorrect ? 'success-notice' : 'info-notice'}`;
      res.innerHTML = `
        <strong>${isCorrect ? 'Exactly Right!' : 'Good try!'}</strong> ${item.explain}<br>
        <button class="btn-secondary touch-btn" style="margin-top: 10px; padding: 6px 16px; font-size: 0.9rem;" onclick="window.ghMiniQuiz.next()">
          ${this.idx === this.questions.length - 1 ? 'Finish Mini-Quiz ➔' : 'Next Question ➔'}
        </button>
      `;
    }
  }

  next() {
    this.idx++;
    if (window.soundEngine) window.soundEngine.playClick();
    this.render();
  }

  reset() {
    this.idx = 0;
    this.score = 0;
    if (window.soundEngine) window.soundEngine.playClick();
    this.render();
  }
}

// Bonus Rapid-Fire True / False Quiz (Slide 14)
class TrueFalseQuiz {
  constructor() {
    this.items = [
      { stmt: "Nepal contributes more than 20% of global greenhouse emissions.", ans: false, fact: "False! Nepal's emission share is tiny, yet Nepal suffers extreme Himalayan risks." },
      { stmt: "Normal rainwater is slightly acidic with a pH of around 6.", ans: true, fact: "True! Normal rain is pH 6, whereas Acid Rain drops to pH 3–5." },
      { stmt: "Artificial greenhouses let short solar rays enter and trap long heat waves.", ans: true, fact: "True! Long heat waves cannot pass back through the glass/plastic." },
      { stmt: "Deforestation increases carbon storage on Earth.", ans: false, fact: "False! Cutting trees destroys Earth's natural carbon storage sites." },
      { stmt: "Nepal's average temperature is rising by about 0.06°C every year.", ans: true, fact: "True! This rapid rise accelerates snow melt in the Himalayas." },
      { stmt: "27 mammals, 9 birds, and 3 reptiles are legally protected in Nepal.", ans: true, fact: "True! Protected under the Endangered Wild Fauna & Flora Act 2073." }
    ];
    this.idx = 0;
    this.score = 0;
    this.box = document.getElementById('trueFalseQuizContainer');
    this.render();
  }

  render() {
    if (!this.box) return;
    if (this.idx >= this.items.length) {
      this.box.innerHTML = `
        <div style="text-align: center; padding: 28px; background: #ECFDF5; border-radius: var(--radius-xl); border: 2px solid #10B981;">
          <h3 style="color: #065F46; font-size: 1.5rem; margin-bottom: 8px;">Rapid Round Complete! Score: ${this.score} / ${this.items.length}</h3>
          <p style="margin-bottom: 16px;">Ready for the 20-Question Grand Quiz on the next slide!</p>
          <div style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;">
            <button class="btn-secondary touch-btn" onclick="window.tfQuiz.reset()">Replay True/False</button>
            <button class="btn-primary touch-btn" onclick="window.presentationApp.nextSlide()">Go to 20-Question Quiz ➔</button>
          </div>
        </div>
      `;
      return;
    }

    const q = this.items[this.idx];
    this.box.innerHTML = `
      <div class="quiz-card glassmorphism" style="text-align: center;">
        <div class="quiz-header" style="margin-bottom: 14px;">
          <div class="quiz-badge"><span>Statement ${this.idx + 1} of ${this.items.length}</span></div>
          <div class="quiz-stats"><span class="stat-pill">Score: <strong>${this.score}</strong></span></div>
        </div>
        <h3 class="quiz-question-text" style="font-size: 1.45rem; margin: 18px 0;">"${q.stmt}"</h3>
        <div style="display: flex; gap: 18px; justify-content: center; flex-wrap: wrap; margin-bottom: 14px;">
          <button class="btn-primary touch-btn tf-btn" style="min-width: 170px; background: linear-gradient(135deg, #0EA5E9, #0284C7);" onclick="window.tfQuiz.pick(true)">
            TRUE (सत्य)
          </button>
          <button class="btn-primary touch-btn tf-btn" style="min-width: 170px; background: linear-gradient(135deg, #6366F1, #4F46E5);" onclick="window.tfQuiz.pick(false)">
            FALSE (असत्य)
          </button>
        </div>
        <div id="tfFeedbackBox" class="hidden" style="margin-top: 14px; padding: 14px 18px; border-radius: var(--radius-md); font-weight: 600;"></div>
      </div>
    `;
  }

  pick(choice) {
    const q = this.items[this.idx];
    const ok = (choice === q.ans);
    this.box.querySelectorAll('.tf-btn').forEach(b => b.disabled = true);

    if (ok) {
      this.score++;
      if (window.soundEngine) window.soundEngine.playCorrect();
      if (window.quizManager) window.quizManager.spawnConfetti(25);
    } else {
      if (window.soundEngine) window.soundEngine.playWrong();
    }

    const fb = document.getElementById('tfFeedbackBox');
    if (fb) {
      fb.classList.remove('hidden');
      fb.style.background = ok ? '#ECFDF5' : '#FEF2F2';
      fb.style.color = ok ? '#065F46' : '#991B1B';
      fb.innerHTML = `
        <span>${ok ? 'Correct!' : 'Not quite!'} ${q.fact}</span><br>
        <button class="btn-secondary touch-btn" style="margin-top: 10px; padding: 6px 18px; font-size: 0.9rem;" onclick="window.tfQuiz.next()">
          ${this.idx === this.items.length - 1 ? 'Finish Round ➔' : 'Next Statement ➔'}
        </button>
      `;
    }
  }

  next() {
    this.idx++;
    if (window.soundEngine) window.soundEngine.playClick();
    this.render();
  }

  reset() {
    this.idx = 0;
    this.score = 0;
    if (window.soundEngine) window.soundEngine.playClick();
    this.render();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.quizManager = new QuizManager();
  window.pollManager = new PollManager();
  window.sortGameManager = new SortGameManager();
  window.ghMiniQuiz = new GreenhouseMiniQuiz();
  window.tfQuiz = new TrueFalseQuiz();
  window.pollManager.updateDisplay();
});
