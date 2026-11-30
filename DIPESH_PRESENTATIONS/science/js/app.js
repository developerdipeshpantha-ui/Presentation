/**
 * Climate Change Presentation App (Grade 10 Science)
 * Touch-Screen TV & Classroom Interactive Experience
 * Presenter: Dipesh Pantha (Shree Nirmal Secondary School, Tanahun)
 */

// YouTube Short Film link (plays fullscreen automatically on Last Slide):
const SHORT_FILM_YOUTUBE_URL = "https://youtu.be/GMPqHqUdxS4";

class PresentationApp {
  constructor() {
    this.slides = document.querySelectorAll('.slide-card');
    this.currentSlide = 0;
    this.totalSlides = this.slides.length;
    this.timerSeconds = 0;
    this.timerInterval = null;
    this.timerRunning = false;
    this.isDrawerOpen = false;

    this.touchStartX = 0;
    this.touchStartY = 0;

    this.init();
  }

  init() {
    this.setupNavigation();
    this.setupTouchGestures();
    this.setupKeyboard();
    this.setupTimer();
    this.setupRightToolsDrawer();
    this.setupSimulations();
    this.setupDeepDives();
    this.setupShortFilmPlayer();
    this.goToSlide(0, false);
  }

  setupRightToolsDrawer() {
    const toggleTab = document.getElementById('rightToolsToggleTab');
    const drawer = document.getElementById('rightToolsDrawer');
    const closeBtn = document.getElementById('closeRightDrawerBtn');
    const tabIcon = document.getElementById('rightTabIcon');

    const toggleDrawer = () => {
      this.isDrawerOpen = !this.isDrawerOpen;
      if (drawer) drawer.classList.toggle('open', this.isDrawerOpen);
      if (tabIcon) tabIcon.innerText = this.isDrawerOpen ? '❯' : '❮';
      if (window.soundEngine) window.soundEngine.playClick();
    };

    if (toggleTab) toggleTab.addEventListener('click', toggleDrawer);
    if (closeBtn) closeBtn.addEventListener('click', toggleDrawer);

    document.addEventListener('fullscreenchange', () => {
      const isFs = !!document.fullscreenElement;
      const fsBtn = document.getElementById('drawerFsBtn');
      if (fsBtn) {
        fsBtn.innerHTML = isFs ? '✕ <span>Exit Fullscreen</span>' : '⛶ <span>Fullscreen</span>';
        fsBtn.classList.toggle('tool-active', isFs);
      }
    });

    const fsBtn = document.getElementById('drawerFsBtn');
    if (fsBtn) {
      fsBtn.addEventListener('click', () => {
        this.toggleFullscreen();
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    const penBtn = document.getElementById('drawerPenBtn');
    if (penBtn) {
      penBtn.addEventListener('click', () => {
        const isPen = window.canvasApp && (window.canvasApp.mode === 'pen' || window.canvasApp.mode === 'eraser');
        if (isPen) {
          window.canvasApp.exitPen();
        } else {
          window.canvasApp.setMode('pen');
        }
        if (drawer) drawer.classList.remove('open');
        this.isDrawerOpen = false;
        if (tabIcon) tabIcon.innerText = '❮';
      });
    }

    const laserBtn = document.getElementById('drawerLaserBtn');
    if (laserBtn) {
      laserBtn.addEventListener('click', () => {
        const isLaser = window.canvasApp && window.canvasApp.mode === 'laser';
        window.canvasApp.setMode(isLaser ? 'none' : 'laser');
        if (drawer) drawer.classList.remove('open');
        this.isDrawerOpen = false;
        if (tabIcon) tabIcon.innerText = '❮';
      });
    }

    const notesBtn = document.getElementById('drawerNotesBtn');
    const notesDrawer = document.getElementById('speakerNotesDrawer');
    if (notesBtn && notesDrawer) {
      notesBtn.addEventListener('click', () => {
        notesDrawer.classList.toggle('open');
        notesBtn.classList.toggle('tool-active', notesDrawer.classList.contains('open'));
        if (drawer) drawer.classList.remove('open');
        this.isDrawerOpen = false;
        if (tabIcon) tabIcon.innerText = '❮';
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    const closeNotesBtn = document.getElementById('closeNotesDrawerBtn');
    if (closeNotesBtn && notesDrawer) {
      closeNotesBtn.addEventListener('click', () => {
        notesDrawer.classList.remove('open');
        if (notesBtn) notesBtn.classList.remove('tool-active');
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    const gridBtn = document.getElementById('drawerGridBtn');
    const gridModal = document.getElementById('slideOverviewModal');
    if (gridBtn && gridModal) {
      gridBtn.addEventListener('click', () => {
        gridModal.classList.remove('hidden');
        if (drawer) drawer.classList.remove('open');
        this.isDrawerOpen = false;
        if (tabIcon) tabIcon.innerText = '❮';
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    const closeGridBtn = document.getElementById('closeOverviewModalBtn');
    if (closeGridBtn && gridModal) {
      closeGridBtn.addEventListener('click', () => {
        gridModal.classList.add('hidden');
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    const soundBtn = document.getElementById('drawerSoundBtn');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        const enabled = window.soundEngine.toggle();
        soundBtn.innerHTML = enabled ? '🔊 <span>Sound: ON</span>' : '🔇 <span>Sound: OFF</span>';
        soundBtn.classList.toggle('tool-active', enabled);
        if (enabled && window.soundEngine) window.soundEngine.playClick();
      });
    }
  }

  setupNavigation() {
    const prevBtn = document.getElementById('prevSlideBtn');
    const nextBtn = document.getElementById('nextSlideBtn');

    if (prevBtn) prevBtn.addEventListener('click', () => this.prevSlide());
    if (nextBtn) nextBtn.addEventListener('click', () => this.nextSlide());

    const dotsTrack = document.getElementById('slideDotsTrack');
    if (dotsTrack) {
      dotsTrack.innerHTML = '';
      this.slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = `slide-dot ${idx === 0 ? 'active' : ''}`;
        dot.title = `Jump to Slide ${idx + 1}`;
        dot.setAttribute('aria-label', `Slide ${idx + 1}`);
        dot.addEventListener('click', () => this.goToSlide(idx));
        dotsTrack.appendChild(dot);
      });
    }

    this.renderSlideOverviewModal();
  }

  setupKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        this.nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        this.prevSlide();
      } else if (e.key === 'f' || e.key === 'F') {
        this.toggleFullscreen();
      } else if (e.key === 'Escape') {
        this.closeAllDrawers();
        if (window.canvasApp && window.canvasApp.mode !== 'none') {
          window.canvasApp.exitPen();
        }
      }
    });
  }

  setupTouchGestures() {
    const container = document.getElementById('presentationContainer');
    if (!container) return;

    container.addEventListener('touchstart', (e) => {
      if (window.canvasApp && (window.canvasApp.mode === 'pen' || window.canvasApp.mode === 'eraser')) return;
      if (e.touches.length === 1) {
        this.touchStartX = e.touches[0].clientX;
        this.touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
      if (window.canvasApp && (window.canvasApp.mode === 'pen' || window.canvasApp.mode === 'eraser')) return;
      if (e.changedTouches.length === 1) {
        const diffX = e.changedTouches[0].clientX - this.touchStartX;
        const diffY = e.changedTouches[0].clientY - this.touchStartY;
        if (Math.abs(diffX) > 60 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
          if (diffX < 0) this.nextSlide();
          else this.prevSlide();
        }
      }
    }, { passive: true });
  }

  goToSlide(index, playSound = true) {
    if (index < 0 || index >= this.totalSlides) return;

    this.slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === index);
    });

    this.currentSlide = index;

    const currentNumEl = document.getElementById('currentSlideNumber');
    const totalNumEl = document.getElementById('totalSlidesNumber');
    const progressBar = document.getElementById('presentationProgressBar');

    if (currentNumEl) currentNumEl.innerText = index + 1;
    if (totalNumEl) totalNumEl.innerText = this.totalSlides;
    if (progressBar) {
      const pct = Math.round(((index + 1) / this.totalSlides) * 100);
      progressBar.style.width = `${pct}%`;
    }

    document.querySelectorAll('.slide-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });

    this.renderSlideOverviewModal();
    this.updateSpeakerNotesForCurrentSlide();

    if (playSound && window.soundEngine) {
      window.soundEngine.playSlide();
    }

    // Auto-launch Short Film in Fullscreen when arriving at the Last Slide (if URL configured)
    if (index === this.totalSlides - 1 && SHORT_FILM_YOUTUBE_URL.trim()) {
      setTimeout(() => {
        if (this.currentSlide === this.totalSlides - 1) {
          this.openShortFilm(SHORT_FILM_YOUTUBE_URL);
        }
      }, 350);
    } else if (index !== this.totalSlides - 1) {
      this.closeShortFilm();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  nextSlide() {
    if (this.currentSlide < this.totalSlides - 1) {
      this.goToSlide(this.currentSlide + 1);
    }
  }

  prevSlide() {
    if (this.currentSlide > 0) {
      this.goToSlide(this.currentSlide - 1);
    }
  }

  toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }

  setupTimer() {
    const timerDisplay = document.getElementById('drawerTimerDisplay');
    const startPauseBtn = document.getElementById('drawerTimerToggleBtn');
    const resetBtn = document.getElementById('drawerTimerResetBtn');

    const updateDisplay = () => {
      const mins = Math.floor(this.timerSeconds / 60);
      const secs = this.timerSeconds % 60;
      if (timerDisplay) {
        timerDisplay.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      }
    };

    if (startPauseBtn) {
      startPauseBtn.addEventListener('click', () => {
        if (this.timerRunning) {
          clearInterval(this.timerInterval);
          this.timerRunning = false;
          startPauseBtn.innerText = 'Start';
        } else {
          this.timerRunning = true;
          startPauseBtn.innerText = 'Pause';
          this.timerInterval = setInterval(() => {
            this.timerSeconds++;
            updateDisplay();
          }, 1000);
        }
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        clearInterval(this.timerInterval);
        this.timerRunning = false;
        this.timerSeconds = 0;
        updateDisplay();
        if (startPauseBtn) startPauseBtn.innerText = 'Start';
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }
  }

  closeAllDrawers() {
    const drawer = document.getElementById('rightToolsDrawer');
    if (drawer) drawer.classList.remove('open');
    this.isDrawerOpen = false;

    const tabIcon = document.getElementById('rightTabIcon');
    if (tabIcon) tabIcon.innerText = '❮';

    const notesDrawer = document.getElementById('speakerNotesDrawer');
    if (notesDrawer) notesDrawer.classList.remove('open');

    const gridModal = document.getElementById('slideOverviewModal');
    if (gridModal) gridModal.classList.add('hidden');

    if (window.deepDiveManager) window.deepDiveManager.close();
    this.closeShortFilm();
  }

  setupDeepDives() {
    document.querySelectorAll('[data-deepdive]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = el.getAttribute('data-deepdive');
        if (window.deepDiveManager && key) {
          window.deepDiveManager.open(key);
        }
      });
    });
  }

  renderSlideOverviewModal() {
    const gridContainer = document.getElementById('overviewSlidesGrid');
    if (!gridContainer) return;

    gridContainer.innerHTML = '';
    const slideTitles = [
      "1. Self Introduction (Dipesh)",
      "2. Topic Hero: Climate Change",
      "3. What Is Climate Change? (0.06°C/yr)",
      "4. Greenhouse Effect + 5-Qn Quiz",
      "5. Main Greenhouse Gases (CO₂, CFCs)",
      "6. Acid Rain & Monument Care",
      "7. Causes: Natural vs. Human",
      "8. Effects on Nepal & World",
      "9. Measures to Control Climate Change",
      "10. Endangered Wildlife & Herbs",
      "11. School Action Poll (Live Votes)",
      "12. Protect or Pollute? Game",
      "13. Concept Map & Exam Cards",
      "14. Bonus Quiz: True or False",
      "15. Grand Quiz (20 Questions)",
      "16. Conclusion & Q&A"
    ];

    slideTitles.forEach((title, idx) => {
      const card = document.createElement('div');
      card.className = `overview-card ${idx === this.currentSlide ? 'active' : ''}`;
      card.innerHTML = `
        <div class="overview-num">Slide ${idx + 1}</div>
        <div class="overview-title">${title}</div>
      `;
      card.addEventListener('click', () => {
        this.goToSlide(idx);
        const modal = document.getElementById('slideOverviewModal');
        if (modal) modal.classList.add('hidden');
      });
      gridContainer.appendChild(card);
    });
  }

  updateSpeakerNotesForCurrentSlide() {
    const notesContent = document.getElementById('speakerNotesContent');
    if (!notesContent) return;

    const notesData = [
      {
        title: "Slide 1: Self Introduction",
        hook: "Smile warmly and greet your teacher and classmates!",
        speech: "Good morning respected teacher and dear friends! I am Dipesh Pantha from Shree Nirmal Secondary School, Tanahun. Today I am presenting on Climate Change and Environmental Conservation.",
        action: "Tap 'Start Presentation' to begin!",
        fact: "Grade 10 Science Presentation."
      },
      {
        title: "Slide 2: Climate Change Hero",
        hook: "Point to the climate balance diagram on the right!",
        speech: "On one side we see factories and smoke warming the globe; on the other side we see clean wind turbines, solar panels, and green trees that save Earth.",
        action: "Tap 'Explore Science Notes' to move forward!",
        fact: "Clean energy vs. fossil pollution."
      },
      {
        title: "Slide 3: What Is Climate Change?",
        hook: "Ask the class: 'Who knows the difference between Weather and Climate?'",
        speech: "Weather changes daily, while Climate is the 30-year average pattern. Even though Nepal pollutes very little, Nepal's temperature is rising by 0.06 degrees Celsius every year!",
        action: "Tap any card for direct notes, or test the 3-mode Earth Simulator!",
        fact: "Nepal warms by 0.06°C every year."
      },
      {
        title: "Slide 4: Greenhouse Effect + 5-Qn Mini Quiz",
        hook: "Ask: 'Have you ever seen a plastic vegetable tunnel feel warm inside?'",
        speech: "Short solar rays enter glass and change into long heat waves that stay trapped inside. Let's test our understanding with 5 quick Greenhouse questions right here!",
        action: "Let classmates answer all 5 mini-quiz questions on screen!",
        fact: "Without greenhouse gases, Earth would freeze."
      },
      {
        title: "Slide 5: Main Greenhouse Gases",
        hook: "Highlight the key gases trapping heat in Earth's atmosphere.",
        speech: "CO2 comes from fossil fuel burning, Methane (CH4) from decaying waste, Nitrous Oxide from fertilizers, and CFCs from old fridges—which must be fully banned.",
        action: "Tap each numbered card to view sources and formulas!",
        fact: "Banning CFCs helps both climate and ozone."
      },
      {
        title: "Slide 6: Acid Rain & Monument Care",
        hook: "Show how factory gases affect heritage sites like Boudhanath Stupa.",
        speech: "When SO2 and CO2 mix with rainwater, they form Sulphuric and Carbonic acid, lowering rain pH to 3–5. This fades marble monuments and harms soil and fish.",
        action: "Tap either card for chemical reactions and prevention tips!",
        fact: "Acid rain was first confirmed in 1960 AD."
      },
      {
        title: "Slide 7: Causes of Climate Change",
        hook: "Switch between Tab 1 (Natural) and Tab 2 (Human-Induced).",
        speech: "Nature has volcanoes and solar cycles, which work slowly. Today's fast warming is caused by humans: burning fossil fuels, factories, and cutting down trees (deforestation).",
        action: "Switch tabs and tap either image card for key details!",
        fact: "Forests are Earth's main CO2 carbon storage site."
      },
      {
        title: "Slide 8: Effects on Nepal & Globe",
        hook: "Show the photo of Imja Glacial Lake in the Himalayas.",
        speech: "Melting snow enlarges Himalayan lakes like Imja Tsho, risking Glacial Lake Outburst Floods. Worldwide, sea levels rise, harvests drop, and unseasonal rain harms farmers.",
        action: "Tap 'Check All 5 Key Effects!' to reveal the list!",
        fact: "Mountain heights decrease as permanent snow melts."
      },
      {
        title: "Slide 9: How to Control Climate Change",
        hook: "Remind the class of Nepal's clean water resource: hydroelectricity!",
        speech: "We can fight climate change in 3 ways: use clean solar/hydro energy and ban CFCs, plant trees to store carbon, and adopt eco-friendly habits under the Environment Protection Act 2076.",
        action: "Tap any of the 3 green cards for detailed actions!",
        fact: "Environmental Protection Act 2076 guides mitigation."
      },
      {
        title: "Slide 10: Endangered Wildlife & Herbs",
        hook: "Ask: 'Can you name 3 protected animals of Nepal?'",
        speech: "Climate change and poaching threaten Nepal's wildlife. Under Act 2073, Nepal protects 27 mammals, 9 birds, and 3 reptiles—including Red Panda, One-Horned Rhino, Bengal Tiger, plus medicinal Yarsagumba!",
        action: "Tap each photo card to check threats & laws!",
        fact: "Tulsi is called a life-giving medicinal herb."
      },
      {
        title: "Slide 11: Classroom Action Poll",
        hook: "Ask everyone to raise their hand for their favorite school action!",
        speech: "Let's vote together as a class! Raise your hand if you pick Tree Plantation, Switching Off Lights, or Zero Plastic Burning.",
        action: "Tap each button once per raised hand; use 'Reset Votes' anytime.",
        fact: "Live counter starts at 0 votes."
      },
      {
        title: "Slide 12: Protect or Pollute? Game",
        hook: "Get the whole class shouting 'Clean!' or 'Pollute!'",
        speech: "Now let's play our 6-scenario sorting challenge together on the touch screen!",
        action: "Tap 'Helps Planet' or 'Harms Climate' for each scenario!",
        fact: "6 real-world climate scenarios."
      },
      {
        title: "Slide 13: Concept Map & Exam Cards",
        hook: "Great review of Causes, Effects, Control Measures & Give Reason cards.",
        speech: "Let's review our Climate Change Concept Map, key statistics flip cards, and top Give Reason questions!",
        action: "Switch tabs and tap any card to flip it!",
        fact: "3 interactive study modes."
      },
      {
        title: "Slide 14: Bonus Rapid True or False",
        hook: "Quick warm-up before the Grand 20-Question Quiz!",
        speech: "Let's do a fast 6-statement True or False lightning round!",
        action: "Tap TRUE or FALSE on the touch TV!",
        fact: "6 lightning statements."
      },
      {
        title: "Slide 15: Grand Classroom Quiz (20 Questions)",
        hook: "Invite classmates up to tap answers on the TV screen!",
        speech: "Now let's test everything we learned with 20 interactive Science questions!",
        action: "Tap an option; celebrate correct answers with confetti!",
        fact: "20 climate MCQs with streak bonus points."
      },
      {
        title: "Slide 16: Conclusion & Q&A",
        hook: "Thank your teacher and classmates!",
        speech: "To conclude: Small daily actions—saving electricity, planting trees, and protecting wildlife—keep Nepal green and cool. Thank you! Any questions?",
        action: "Open floor for Q&A from classmates.",
        fact: "Act local, save global!"
      }
    ];

    const current = notesData[this.currentSlide] || notesData[0];
    notesContent.innerHTML = `
      <div class="notes-block">
        <div class="notes-tag">What to say to class:</div>
        <p class="notes-speech">"${current.speech}"</p>
      </div>
      <div class="notes-block">
        <div class="notes-tag">Interactive Hook:</div>
        <p class="notes-hook">${current.hook}</p>
      </div>
      <div class="notes-grid">
        <div class="notes-small-card">
          <div class="notes-tag">Touch TV Action:</div>
          <p>${current.action}</p>
        </div>
        <div class="notes-small-card">
          <div class="notes-tag">Quick Science Fact:</div>
          <p>${current.fact}</p>
        </div>
      </div>
    `;
  }

  setupSimulations() {
    // Slide 2: 3-Mode Interactive Earth Thermostat Simulator
    const simBtns = document.querySelectorAll('.earth-sim-btn');
    const simBox = document.getElementById('earthSimStatusBox');
    const tempVal = document.getElementById('simTempVal');
    const glacierVal = document.getElementById('simGlacierVal');
    const cropVal = document.getElementById('simCropVal');

    const simStates = {
      healthy: {
        temp: "Balanced Climate",
        glacier: "Frozen & Safe",
        crop: "Timely Monsoon",
        bg: "#ECFDF5",
        border: "#10B981",
        textColor: "#065F46"
      },
      current: {
        temp: "+0.06°C Every Year",
        glacier: "Snow Melting • GLOF Risk",
        crop: "Irregular Rain & Springs Drying",
        bg: "#FFFBEB",
        border: "#F59E0B",
        textColor: "#B45309"
      },
      extreme: {
        temp: "+2.0°C Extreme Heat",
        glacier: "Glaciers Vanishing Fast!",
        crop: "Severe Droughts & Floods",
        bg: "#FEF2F2",
        border: "#EF4444",
        textColor: "#B91C1C"
      }
    };

    simBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-mode');
        const st = simStates[mode];
        if (!st || !simBox) return;

        simBox.style.background = st.bg;
        simBox.style.borderColor = st.border;
        if (tempVal) { tempVal.innerText = st.temp; tempVal.style.color = st.textColor; }
        if (glacierVal) { glacierVal.innerText = st.glacier; glacierVal.style.color = st.textColor; }
        if (cropVal) { cropVal.innerText = st.crop; cropVal.style.color = st.textColor; }

        simBtns.forEach(b => {
          b.classList.toggle('btn-primary', b === btn);
          b.classList.toggle('btn-secondary', b !== btn);
        });

        if (window.soundEngine) {
          mode === 'healthy' ? window.soundEngine.playCorrect() :
          mode === 'extreme' ? window.soundEngine.playWrong() : window.soundEngine.playClick();
        }
      });
    });

    // Slide 5: Cause Tabs (Natural vs Human)
    const causeTabs = document.querySelectorAll('.attempt-tab-btn');
    const causeCards = document.querySelectorAll('.attempt-detail-card');
    causeTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-target');
        causeTabs.forEach(t => t.classList.remove('active'));
        causeCards.forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        const activeCard = document.getElementById(target);
        if (activeCard) activeCard.classList.add('active');
        if (window.soundEngine) window.soundEngine.playClick();
      });
    });

    // Slide 6: Reveal all 5 Effects
    const glofBtn = document.getElementById('triggerGlofBtn');
    const glofResult = document.getElementById('glofResultBox');
    if (glofBtn && glofResult) {
      glofBtn.addEventListener('click', () => {
        glofResult.classList.remove('hidden');
        if (window.soundEngine) window.soundEngine.playClick();
      });
    }

    // Slide 10: Concept Map & Flip Cards Switcher
    const chartTabs = document.querySelectorAll('.chart-view-tab');
    const chartPanels = document.querySelectorAll('.chart-view-panel');
    chartTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const view = tab.getAttribute('data-view');
        chartTabs.forEach(t => t.classList.remove('active'));
        chartPanels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const panel = document.getElementById(`chartPanel-${view}`);
        if (panel) panel.classList.add('active');
        if (window.soundEngine) window.soundEngine.playClick();
      });
    });
  }

  flipShield(shieldEl) {
    if (!shieldEl) return;
    shieldEl.classList.toggle('flipped');
    if (window.soundEngine) window.soundEngine.playClick();
  }

  extractYouTubeId(url) {
    if (!url) return null;
    const trimmed = url.trim();
    const match = trimmed.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (match && match[1]) return match[1];
    if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) return trimmed;
    return null;
  }

  setupShortFilmPlayer() {
    const openBtn = document.getElementById('openShortFilmBtn');
    const closeBtn = document.getElementById('closeShortFilmBtn');
    const playCustomBtn = document.getElementById('playCustomFilmBtn');
    const urlInput = document.getElementById('shortFilmUrlInput');

    if (openBtn) {
      openBtn.addEventListener('click', () => {
        this.openShortFilm(SHORT_FILM_YOUTUBE_URL);
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.closeShortFilm();
      });
    }
    if (playCustomBtn && urlInput) {
      playCustomBtn.addEventListener('click', () => {
        const val = urlInput.value.trim();
        if (val) this.openShortFilm(val);
      });
    }
  }

  openShortFilm(rawUrl) {
    const overlay = document.getElementById('shortFilmOverlay');
    const iframe = document.getElementById('shortFilmIframe');
    const placeholder = document.getElementById('shortFilmPlaceholder');
    if (!overlay) return;

    const vid = this.extractYouTubeId(rawUrl);
    if (vid && iframe) {
      iframe.src = `https://www.youtube.com/embed/${vid}?autoplay=1&rel=0&playsinline=1`;
      iframe.classList.remove('hidden');
      if (placeholder) placeholder.classList.add('hidden');
    } else {
      if (iframe) {
        iframe.src = '';
        iframe.classList.add('hidden');
      }
      if (placeholder) placeholder.classList.remove('hidden');
    }

    overlay.classList.remove('hidden');
    if (overlay.requestFullscreen) {
      overlay.requestFullscreen().catch(() => {});
    }
  }

  closeShortFilm() {
    const overlay = document.getElementById('shortFilmOverlay');
    const iframe = document.getElementById('shortFilmIframe');
    if (iframe) iframe.src = '';
    if (overlay) overlay.classList.add('hidden');
    if (document.fullscreenElement === overlay && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.presentationApp = new PresentationApp();
});
