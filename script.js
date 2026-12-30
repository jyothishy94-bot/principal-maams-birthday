/* ==========================================================================
   Principal Ma'am's Birthday Tribute — Interactive Script
   Keep AUDIO_SRC relative ("./song.mp3") for GitHub Pages project hosting.
   ========================================================================== */

const AUDIO_SRC = "./song.mp3";
const DEFAULT_DURATION_SECONDS = 180;
const QUOTE_ROTATION_MS = 7000;
const CONFETTI_DURATION_MS = 3000;
const FADE_SWAP_MS = 240;

/**
 * Song-synced tribute chapters (~3-minute / 180s track).
 * Adjust the `time` values (in seconds) once you listen to the final song.mp3.
 */
const STORY_CUES = [
  {
    time: 0,
    section: "Opening",
    title: "Warmest Wishes",
    text: "Celebrating a leader who shapes far more than a timetable.",
    telugu: "జన్మదిన శుభాకాంక్షలు, మేడమ్!"
  },
  {
    time: 12,
    section: "Vision",
    title: "Small Campus, Big Vision",
    text: "Even inside modest walls, you push our learning far beyond expectations.",
    telugu: "చిన్న పాఠశాలైనా పెద్ద కలలకు దారి చూపే స్ఫూర్తి మా ప్రిన్సిపాల్ మేడమ్."
  },
  {
    time: 36,
    section: "Chorus",
    title: "With Deep Respect",
    text: "Wishing you good health, calm days, and bright milestones in the years ahead.",
    telugu: ""
  },
  {
    time: 60,
    section: "Growth",
    title: "Beyond the Textbook",
    text: "Discipline, fitness, art, curiosity, and character—you refuse to treat marks as the whole story.",
    telugu: ""
  },
  {
    time: 84,
    section: "Chorus",
    title: "Backing New Ideas",
    text: "Thank you for noticing quiet potential and giving young thinkers room to grow.",
    telugu: ""
  },
  {
    time: 108,
    section: "Roots",
    title: "Firmness With Care",
    text: "What feels strict in the moment becomes clear with time as genuine guidance.",
    telugu: "క్రమశిక్షణ వెనుక ఉన్న ఆలోచన, కఠినత్వం వెనుక ఉన్న ప్రేమ కాలంతోనే అర్థమవుతాయి."
  },
  {
    time: 132,
    section: "Finale",
    title: "Our Inspiration",
    text: "Proud to learn, try, and improve under your leadership at Vijaya Bharathi.",
    telugu: ""
  },
  {
    time: 156,
    section: "Closing",
    title: "A Humble Note",
    text: "If there is any mistake in our words or this song, please forgive us. Happy Birthday, Ma'am!",
    telugu: "మా మాటల్లో లేదా ఈ పాటలో ఏవైనా పొరపాట్లు ఉంటే దయచేసి మన్నించండి."
  }
];

/**
 * Unattributed student reflections for the "A Few Lines Worth Keeping" card.
 */
const TRIBUTE_QUOTES = [
  {
    text: "Most people measure a school by the size of its building. A true leader measures it by how big its students dare to dream.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "Strictness in the corridor can sound sharp in the moment—only later do you realize it was a guardrail built to keep you on the right road.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "Textbooks build marks. Daily discipline, honest effort, and curiosity build people.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "The best leaders don't wait for massive resources to create real opportunities—they start with what they have and lift the bar anyway.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "One leader noticing a spark in a student can change the direction of an entire year.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "Some lessons fit inside a notebook. The ones that last usually come from someone who refuses to let you settle for less than your best.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "చిన్న పాఠశాలైనా పెద్ద కలలకు దారి చూపే స్ఫూర్తి మా ప్రిన్సిపాల్ మేడమ్.",
    gloss: "Even in a small school, the inspiration that opens doors to big dreams.",
    isTelugu: true
  },
  {
    text: "క్రమశిక్షణ వెనుక ఉన్న ఆలోచన, కఠినత్వం వెనుక ఉన్న ప్రేమ కాలంతోనే అర్థమవుతాయి.",
    gloss: "The purpose behind discipline and the care behind strictness are understood with time.",
    isTelugu: true
  }
];

(function initBirthdayTribute() {
  // DOM references
  const gateScreen = document.getElementById("gate-screen");
  const openBtn = document.getElementById("open-tribute-btn");
  const tributeScreen = document.getElementById("tribute-screen");
  const confettiCanvas = document.getElementById("confetti-canvas");

  const storyContent = document.getElementById("story-content");
  const storyBadge = document.getElementById("story-section-badge");
  const storyTitle = document.getElementById("story-title");
  const storyText = document.getElementById("story-text");
  const storyTelugu = document.getElementById("story-telugu");
  const cueCounter = document.getElementById("cue-counter");
  const storyDotsContainer = document.getElementById("story-dots");
  const endedActions = document.getElementById("ended-actions");
  const playAgainCardBtn = document.getElementById("play-again-card-btn");

  const quoteContent = document.getElementById("quote-content");
  const quoteText = document.getElementById("quote-text");
  const quoteGloss = document.getElementById("quote-gloss");
  const quoteCounter = document.getElementById("quote-counter");
  const prevQuoteBtn = document.getElementById("prev-quote-btn");
  const nextQuoteBtn = document.getElementById("next-quote-btn");
  const quoteRotationNote = document.getElementById("quote-rotation-note");

  const audio = document.getElementById("tribute-audio");
  const playerBar = document.getElementById("player-bar");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const playIcon = document.getElementById("play-icon");
  const pauseIcon = document.getElementById("pause-icon");
  const scrubber = document.getElementById("audio-scrubber");
  const playerStatus = document.getElementById("player-status");
  const currentTimeEl = document.getElementById("current-time");
  const totalTimeEl = document.getElementById("total-time");
  const replayBtn = document.getElementById("replay-btn");
  const audioErrorBar = document.getElementById("audio-error-bar");
  const audioErrorText = document.getElementById("audio-error-text");
  const retryAudioBtn = document.getElementById("retry-audio-btn");

  // State
  let hasOpened = false;
  let currentCueIndex = 0;
  let storySwapTimer = null;
  let currentQuoteIndex = 0;
  let quoteSwapTimer = null;
  let quoteRotationTimer = null;
  let quoteAutoPausedByUser = false;
  let isScrubbing = false;
  let audioUnavailable = false;
  let confettiRafId = null;
  let dotButtons = [];

  // Configure audio source using the relative path
  audio.src = AUDIO_SRC;
  scrubber.max = String(DEFAULT_DURATION_SECONDS);
  totalTimeEl.textContent = formatTime(DEFAULT_DURATION_SECONDS);

  // Build initial UI
  buildStoryDots();
  applyStoryCue(0, false);
  applyQuote(0, false);
  updateScrubberFill(0, DEFAULT_DURATION_SECONDS);

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const total = Math.floor(seconds);
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  function getTrackDuration() {
    return Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : DEFAULT_DURATION_SECONDS;
  }

  function updateScrubberFill(current, max) {
    const safeMax = max > 0 ? max : DEFAULT_DURATION_SECONDS;
    const pct = Math.min(100, Math.max(0, (current / safeMax) * 100));
    scrubber.style.setProperty("--progress", `${pct}%`);
  }

  function findCueIndexForTime(timeSec) {
    let idx = 0;
    for (let i = 0; i < STORY_CUES.length; i += 1) {
      if (timeSec >= STORY_CUES[i].time) {
        idx = i;
      } else {
        break;
      }
    }
    return idx;
  }

  function setPlayingUi(isPlaying) {
    playIcon.hidden = isPlaying;
    pauseIcon.hidden = !isPlaying;
    playPauseBtn.setAttribute(
      "aria-label",
      isPlaying ? "Pause tribute song" : "Play tribute song"
    );

    if (audioUnavailable) {
      playerStatus.textContent = "Audio unavailable";
    } else if (audio.ended) {
      playerStatus.textContent = "Finished";
    } else if (isPlaying) {
      playerStatus.textContent = `Playing · ${STORY_CUES[currentCueIndex].section}`;
    } else {
      playerStatus.textContent = "Paused";
    }
  }

  function showAudioError(message) {
    audioUnavailable = true;
    setPlayingUi(false);
    if (!hasOpened) return;
    audioErrorText.innerHTML = message;
    audioErrorBar.hidden = false;
  }

  function clearAudioError() {
    audioUnavailable = false;
    audioErrorBar.hidden = true;
  }

  /* ------------------------------------------------------------------------
     Section A — Song-Synced Tribute Cards
     ------------------------------------------------------------------------ */

  function buildStoryDots() {
    storyDotsContainer.innerHTML = "";
    dotButtons = STORY_CUES.map((cue, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dot-btn";
      btn.setAttribute("aria-label", `Chapter ${index + 1}: ${cue.title}`);
      btn.title = `${cue.section} — ${cue.title}`;
      btn.addEventListener("click", () => handleChapterSelect(index));
      storyDotsContainer.appendChild(btn);
      return btn;
    });
    updateDotStates(0);
  }

  function updateDotStates(activeIndex) {
    dotButtons.forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === activeIndex);
      btn.classList.toggle("is-passed", idx < activeIndex);
      btn.setAttribute("aria-current", idx === activeIndex ? "step" : "false");
    });
  }

  function renderCueDom(cue, index) {
    storyBadge.textContent = cue.section;
    storyTitle.textContent = cue.title;
    storyText.textContent = cue.text;

    if (cue.telugu && cue.telugu.trim().length > 0) {
      storyTelugu.textContent = cue.telugu;
      storyTelugu.hidden = false;
    } else {
      storyTelugu.textContent = "";
      storyTelugu.hidden = true;
    }

    cueCounter.textContent = `${index + 1} / ${STORY_CUES.length}`;
    updateDotStates(index);

    if (!audioUnavailable && !audio.paused && !audio.ended) {
      playerStatus.textContent = `Playing · ${cue.section}`;
    }
  }

  function applyStoryCue(index, animate = true) {
    const safeIndex = Math.max(0, Math.min(STORY_CUES.length - 1, index));
    currentCueIndex = safeIndex;
    const cue = STORY_CUES[safeIndex];

    if (storySwapTimer) {
      clearTimeout(storySwapTimer);
      storySwapTimer = null;
    }

    if (!animate) {
      storyContent.classList.remove("is-fading");
      renderCueDom(cue, safeIndex);
      return;
    }

    storyContent.classList.add("is-fading");
    storySwapTimer = window.setTimeout(() => {
      renderCueDom(cue, safeIndex);
      storyContent.classList.remove("is-fading");
      storySwapTimer = null;
    }, FADE_SWAP_MS);
  }

  function handleChapterSelect(index) {
    const targetCue = STORY_CUES[index];
    endedActions.hidden = true;
    applyStoryCue(index, true);

    const duration = getTrackDuration();
    if (audio.readyState >= 1) {
      try {
        audio.currentTime = Math.min(targetCue.time, duration);
      } catch (_err) {
        // Ignore seek errors when audio source is unavailable.
      }
      scrubber.value = String(audio.currentTime);
      currentTimeEl.textContent = formatTime(audio.currentTime);
      updateScrubberFill(audio.currentTime, duration);
    } else {
      scrubber.value = String(targetCue.time);
      currentTimeEl.textContent = formatTime(targetCue.time);
      updateScrubberFill(targetCue.time, duration);
    }
  }

  /* ------------------------------------------------------------------------
     Section B — Thoughts & Quotes Carousel
     ------------------------------------------------------------------------ */

  function renderQuoteDom(item, index) {
    quoteText.textContent = item.text;
    quoteText.classList.toggle("is-telugu", Boolean(item.isTelugu));

    if (item.gloss && item.gloss.trim().length > 0) {
      quoteGloss.textContent = item.gloss;
      quoteGloss.hidden = false;
    } else {
      quoteGloss.textContent = "";
      quoteGloss.hidden = true;
    }

    quoteCounter.textContent = `${index + 1} / ${TRIBUTE_QUOTES.length}`;
  }

  function applyQuote(index, animate = true) {
    const len = TRIBUTE_QUOTES.length;
    const safeIndex = ((index % len) + len) % len;
    currentQuoteIndex = safeIndex;
    const item = TRIBUTE_QUOTES[safeIndex];

    if (quoteSwapTimer) {
      clearTimeout(quoteSwapTimer);
      quoteSwapTimer = null;
    }

    if (!animate) {
      quoteContent.classList.remove("is-fading");
      renderQuoteDom(item, safeIndex);
      return;
    }

    quoteContent.classList.add("is-fading");
    quoteSwapTimer = window.setTimeout(() => {
      renderQuoteDom(item, safeIndex);
      quoteContent.classList.remove("is-fading");
      quoteSwapTimer = null;
    }, FADE_SWAP_MS);
  }

  function startQuoteRotation() {
    stopQuoteRotation();
    if (quoteAutoPausedByUser) return;
    quoteRotationTimer = window.setInterval(() => {
      if (document.hidden) return;
      applyQuote(currentQuoteIndex + 1, true);
    }, QUOTE_ROTATION_MS);
  }

  function stopQuoteRotation() {
    if (quoteRotationTimer) {
      clearInterval(quoteRotationTimer);
      quoteRotationTimer = null;
    }
  }

  function pauseQuoteRotationManually() {
    if (!quoteAutoPausedByUser) {
      quoteAutoPausedByUser = true;
      stopQuoteRotation();
      quoteRotationNote.textContent = "Paused for reading";
    }
  }

  prevQuoteBtn.addEventListener("click", () => {
    pauseQuoteRotationManually();
    applyQuote(currentQuoteIndex - 1, true);
  });

  nextQuoteBtn.addEventListener("click", () => {
    pauseQuoteRotationManually();
    applyQuote(currentQuoteIndex + 1, true);
  });

  /* ------------------------------------------------------------------------
     Lightweight ~3-Second Confetti Burst (stops loop afterward)
     ------------------------------------------------------------------------ */

  function launchConfettiBurst() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = confettiCanvas.getContext("2d");
    if (!ctx) return;

    if (confettiRafId) {
      cancelAnimationFrame(confettiRafId);
      confettiRafId = null;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      confettiCanvas.width = Math.floor(width * dpr);
      confettiCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();

    const colors = ["#0F766E", "#14B8A6", "#D97757", "#E69B82", "#F2C6C2"];
    const pieceCount = Math.min(72, Math.max(42, Math.floor(width / 12)));
    const pieces = Array.from({ length: pieceCount }, () => {
      const fromLeft = Math.random() < 0.5;
      return {
        x: fromLeft ? width * (0.12 + Math.random() * 0.28) : width * (0.6 + Math.random() * 0.28),
        y: -12 - Math.random() * 90,
        vx: (Math.random() - 0.5) * 3.1,
        vy: 2.2 + Math.random() * 3.2,
        w: 5 + Math.random() * 5,
        h: 7 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.04 + Math.random() * 0.04,
        shape: Math.random() < 0.35 ? "circle" : "rect"
      };
    });

    const startTime = performance.now();

    function frame(now) {
      const elapsed = now - startTime;
      const progress = elapsed / CONFETTI_DURATION_MS;

      ctx.clearRect(0, 0, width, height);

      if (progress >= 1) {
        confettiRafId = null;
        window.removeEventListener("resize", resizeCanvas);
        return;
      }

      // Gently fade particles during the last 30% of the burst.
      const fadeAlpha = progress > 0.7 ? (1 - progress) / 0.3 : 1;

      for (let i = 0; i < pieces.length; i += 1) {
        const p = pieces[i];
        p.swayPhase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.55;
        p.y += p.vy;
        p.vy = Math.min(p.vy + 0.035, 5.4);
        p.rotation += p.vRot;

        ctx.save();
        ctx.globalAlpha = Math.max(0, fadeAlpha * 0.88);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }

        ctx.restore();
      }

      confettiRafId = requestAnimationFrame(frame);
    }

    window.addEventListener("resize", resizeCanvas);
    confettiRafId = requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     Audio Playback Controls & Events
     ------------------------------------------------------------------------ */

  function attemptPlay() {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          clearAudioError();
          endedActions.hidden = true;
          setPlayingUi(true);
        })
        .catch(() => {
          if (audio.error || audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
            showAudioError(
              "The tribute audio file (<code>song.mp3</code>) is not available yet. You can still read every chapter above, or tap Try Again once it is uploaded."
            );
          } else {
            setPlayingUi(false);
            playerStatus.textContent = "Tap Play to listen";
          }
        });
    }
  }

  function replayFromStart() {
    endedActions.hidden = true;
    applyStoryCue(0, true);
    scrubber.value = "0";
    currentTimeEl.textContent = "0:00";
    updateScrubberFill(0, getTrackDuration());

    if (audioUnavailable) {
      retryAudioLoad();
      return;
    }

    try {
      audio.currentTime = 0;
    } catch (_err) {
      // Ignore if media metadata is not ready yet.
    }
    attemptPlay();
  }

  function retryAudioLoad() {
    clearAudioError();
    playerStatus.textContent = "Checking for song.mp3...";
    // Cache-bust only on manual retry so a previously cached 404 is bypassed.
    audio.src = `${AUDIO_SRC}?retry=${Date.now()}`;
    audio.load();
    attemptPlay();
  }

  openBtn.addEventListener("click", () => {
    if (hasOpened) return;
    hasOpened = true;

    // Trigger playback immediately inside the click gesture for mobile browsers.
    attemptPlay();

    // Smoothly transition from Screen 1 to Screen 2.
    gateScreen.classList.add("is-leaving");
    tributeScreen.hidden = false;
    playerBar.hidden = false;

    window.requestAnimationFrame(() => {
      tributeScreen.classList.add("is-visible");
    });

    window.setTimeout(() => {
      gateScreen.hidden = true;
    }, 460);

    launchConfettiBurst();
    startQuoteRotation();

    if (audioUnavailable) {
      showAudioError(
        "The tribute audio file (<code>song.mp3</code>) is not available yet. You can still read every chapter above, or tap Try Again once it is uploaded."
      );
    }
  });

  playPauseBtn.addEventListener("click", () => {
    if (audioUnavailable) {
      retryAudioLoad();
      return;
    }

    if (audio.paused || audio.ended) {
      if (audio.ended) {
        replayFromStart();
      } else {
        attemptPlay();
      }
    } else {
      audio.pause();
    }
  });

  replayBtn.addEventListener("click", replayFromStart);
  playAgainCardBtn.addEventListener("click", replayFromStart);
  retryAudioBtn.addEventListener("click", retryAudioLoad);

  scrubber.addEventListener("input", () => {
    isScrubbing = true;
    const seekTime = Number(scrubber.value);
    const duration = getTrackDuration();
    currentTimeEl.textContent = formatTime(seekTime);
    updateScrubberFill(seekTime, duration);

    const cueIdx = findCueIndexForTime(seekTime);
    if (cueIdx !== currentCueIndex) {
      endedActions.hidden = true;
      applyStoryCue(cueIdx, true);
    }
  });

  scrubber.addEventListener("change", () => {
    const seekTime = Number(scrubber.value);
    if (audio.readyState >= 1) {
      try {
        audio.currentTime = seekTime;
      } catch (_err) {
        // Ignore seek errors when audio cannot be read.
      }
    }
    isScrubbing = false;
  });

  audio.addEventListener("loadedmetadata", () => {
    const duration = getTrackDuration();
    clearAudioError();
    scrubber.max = String(duration);
    totalTimeEl.textContent = formatTime(duration);
    updateScrubberFill(audio.currentTime, duration);
  });

  audio.addEventListener("play", () => {
    clearAudioError();
    endedActions.hidden = true;
    setPlayingUi(true);
  });

  audio.addEventListener("pause", () => {
    if (!audio.ended) {
      setPlayingUi(false);
    }
  });

  audio.addEventListener("timeupdate", () => {
    if (isScrubbing) return;
    const current = audio.currentTime;
    const duration = getTrackDuration();

    scrubber.value = String(current);
    currentTimeEl.textContent = formatTime(current);
    updateScrubberFill(current, duration);

    const cueIdx = findCueIndexForTime(current);
    if (cueIdx !== currentCueIndex) {
      applyStoryCue(cueIdx, true);
    }
  });

  audio.addEventListener("ended", () => {
    const finalIndex = STORY_CUES.length - 1;
    if (currentCueIndex !== finalIndex) {
      applyStoryCue(finalIndex, true);
    }
    endedActions.hidden = false;
    setPlayingUi(false);
    playerStatus.textContent = "Finished";
    const duration = getTrackDuration();
    scrubber.value = String(duration);
    currentTimeEl.textContent = formatTime(duration);
    updateScrubberFill(duration, duration);
  });

  audio.addEventListener("error", () => {
    showAudioError(
      "The tribute audio file (<code>song.mp3</code>) is not available yet. You can still read every chapter above, or tap Try Again once it is uploaded."
    );
  });
})();
