/* ==========================================================================
   Principal Ma'am's Birthday Tribute — Floral Video Slideshow & Player
   Keep AUDIO_SRC relative ("./song.mp3") for GitHub Pages & Vercel hosting.
   ========================================================================== */

const AUDIO_SRC = "./song.mp3";
const DEFAULT_DURATION_SECONDS = 180;
const QUOTE_ROTATION_MS = 7000;
const CONFETTI_DURATION_MS = 3200;
const FADE_SWAP_MS = 260;

/**
 * Full 22 unattributed student reflections.
 * Used in both the song-synced video slideshow and the browsable gallery card.
 */
const TRIBUTE_QUOTES = [
  {
    text: "Most people measure a school by the size of its building. A true leader measures it by how big its students dare to dream.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "Great leaders do not wait for ideal conditions to raise the standard—they build something remarkable right where they stand.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "చిన్న పాఠశాలైనా, పెద్ద కలలకు దారి చూపే స్ఫూర్తి మా ప్రిన్సిపాల్ మేడమ్.",
    gloss: "Even in a small school, the inspiration that opens doors to big dreams.",
    isTelugu: true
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
    text: "క్రమశిక్షణ వెనుక ఉన్న ఆలోచన, కఠినత్వం వెనుక ఉన్న ప్రేమ కాలంతోనే అర్థమవుతాయి.",
    gloss: "The purpose behind discipline and the care behind strictness are understood with time.",
    isTelugu: true
  },
  {
    text: "A memorable school life isn't built by bells and timetables alone—it is shaped by a leader who cares how students actually experience every day.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "You never hear a true mentor call a small campus a limitation; you watch them turn it into a launchpad.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "When a student brings a new idea forward, the greatest gift an adult can give is to take it seriously.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "Education teaches us how to answer questions; guidance teaches us how to think, behave, and stand tall.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "పుస్తకాలకే పరిమితం కాకుండా, ప్రతి విద్యార్థిలోని ప్రతిభను వెలికితీసే నిజమైన మార్గదర్శి.",
    gloss: "A true guide who brings out every student's talent without limiting school to textbooks alone.",
    isTelugu: true
  },
  {
    text: "Behind every firm correction sits a quiet wish to see students walk out stronger, wiser, and better prepared.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "Ordinary programs fade after the applause stops; thoughtful leadership turns ordinary school days into memories worth keeping.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "Marks open the first door, while manners, self-control, and curiosity carry us through the rest.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "Backing young learners before they are fully confident is how confidence gets built in the first place.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "High standards feel heavy only until you look back and realize how far they carried you.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "Real leadership isn't about waiting to become a big institution—it is about offering big-hearted opportunity right where you are.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "Years from now, we may forget individual exam questions—we rarely forget the mentor who expected our best and stood behind our efforts.",
    gloss: "",
    isTelugu: false
  },
  {
    text: "మా మాటల్లో లేదా ఈ పాటలో ఏవైనా పొరపాట్లు ఉంటే దయచేసి మన్నించండి. జన్మదిన శుభాకాంక్షలు, మేడమ్!",
    gloss: "If there are any mistakes in our words or this song, please kindly forgive us. Happy Birthday, Ma'am!",
    isTelugu: true
  }
];

/**
 * Slideshow configuration for the 22 slides.
 * Slide 1 is always Opening Wish + Bouquet, Telugu slides use circular wreath,
 * Slide 22 is Finale with double ornate frame + Bouquet + humble apology.
 * No two consecutive slides share the same layout.
 */
const SLIDE_META = [
  { layout: "layout-bouquet",       badge: "Opening Wish" },
  { layout: "layout-editorial",     badge: "Leadership" },
  { layout: "layout-wreath-telugu", badge: "Vision • Telugu" },
  { layout: "layout-split-floral",  badge: "Guidance" },
  { layout: "layout-editorial",     badge: "Character" },
  { layout: "layout-bouquet",       badge: "Opportunity" },
  { layout: "layout-split-floral",  badge: "Encouragement" },
  { layout: "layout-editorial",     badge: "Lasting Lessons" },
  { layout: "layout-wreath-telugu", badge: "Care • Telugu" },
  { layout: "layout-split-floral",  badge: "School Life" },
  { layout: "layout-bouquet",       badge: "Small Campus, Big Heart" },
  { layout: "layout-editorial",     badge: "Backing Ideas" },
  { layout: "layout-split-floral",  badge: "Mentorship" },
  { layout: "layout-wreath-telugu", badge: "Beyond Textbooks" },
  { layout: "layout-editorial",     badge: "Firmness & Care" },
  { layout: "layout-bouquet",       badge: "Memories" },
  { layout: "layout-split-floral",  badge: "Values" },
  { layout: "layout-editorial",     badge: "Confidence" },
  { layout: "layout-split-floral",  badge: "High Standards" },
  { layout: "layout-bouquet",       badge: "True Leadership" },
  { layout: "layout-editorial",     badge: "Gratitude" },
  { layout: "layout-finale",        badge: "Closing Wish & Apology" }
];

const TRANSITIONS = [
  "tx-crossfade",
  "tx-slide",
  "tx-curtain",
  "tx-focus",
  "tx-wipe"
];

/* --------------------------------------------------------------------------
   Handcrafted Inline SVG Botanical Generators (pure palette variables)
   -------------------------------------------------------------------------- */

function buildCornerSprigSvg() {
  return `
    <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 78C14 48 34 24 72 10" stroke="var(--leaf-sage-dark)" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
      <path d="M26 46C18 39 16 28 24 22C31 28 32 39 26 46Z" fill="var(--leaf-sage-soft)" opacity="0.72"/>
      <path d="M37 32C39 22 48 16 57 20C53 29 45 34 37 32Z" fill="var(--leaf-sage)" opacity="0.68"/>
      <path d="M21 60C30 57 38 61 42 69C32 70 24 67 21 60Z" fill="var(--leaf-sage-soft)" opacity="0.62"/>
      <circle cx="52" cy="18" r="5.5" fill="var(--accent-blush)"/>
      <circle cx="52" cy="18" r="3" fill="var(--accent-teal)" opacity="0.82"/>
      <circle cx="65" cy="13" r="3.2" fill="var(--accent-coral)" opacity="0.8"/>
      <circle cx="43" cy="24" r="1.8" fill="var(--surface-white)" stroke="var(--border-strong)" stroke-width="0.8"/>
      <circle cx="30" cy="40" r="1.6" fill="var(--accent-blush)"/>
    </svg>
  `;
}

function buildFloralDividerSvg() {
  return `
    <svg viewBox="0 0 220 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line x1="12" y1="16" x2="80" y2="16" stroke="var(--border-strong)" stroke-width="1.1" stroke-linecap="round"/>
      <line x1="140" y1="16" x2="208" y2="16" stroke="var(--border-strong)" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M98 16C91 10 85 11 81 16C85 21 91 22 98 16Z" fill="var(--leaf-sage-soft)" opacity="0.88"/>
      <path d="M122 16C129 10 135 11 139 16C135 21 129 22 122 16Z" fill="var(--leaf-sage-soft)" opacity="0.88"/>
      <circle cx="110" cy="16" r="7" fill="var(--accent-blush)"/>
      <path d="M110 10.5C113 10.5 115.5 13 115.5 16C115.5 19 113 21.5 110 21.5C107 21.5 104.5 19 104.5 16C104.5 13 107 10.5 110 10.5Z" fill="var(--accent-teal)" opacity="0.82"/>
      <path d="M107.6 15.2C108.5 13.4 111.5 13.4 112.4 15.4C112.8 16.9 111.5 18.4 109.7 18.2" stroke="var(--accent-blush)" stroke-width="1.1" stroke-linecap="round"/>
      <circle cx="90" cy="9.5" r="1.6" fill="var(--accent-coral)" opacity="0.72"/>
      <circle cx="130" cy="22.5" r="1.6" fill="var(--accent-coral)" opacity="0.72"/>
    </svg>
  `;
}

function buildBouquetSvg(uid, isFinale = false) {
  const cls = isFinale ? "bouquet-svg is-finale" : "bouquet-svg";
  return `
    <svg class="${cls}" viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Blooming bouquet of roses and sage leaves">
      <defs>
        <radialGradient id="roseWine-${uid}" cx="45%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#EED2DA"/>
          <stop offset="42%" stop-color="#A84E74"/>
          <stop offset="100%" stop-color="#7B2D50"/>
        </radialGradient>
        <radialGradient id="roseDusty-${uid}" cx="45%" cy="38%" r="62%">
          <stop offset="0%" stop-color="#FAF1EE"/>
          <stop offset="46%" stop-color="#CFA092"/>
          <stop offset="100%" stop-color="#B26856"/>
        </radialGradient>
        <radialGradient id="roseBlush-${uid}" cx="48%" cy="40%" r="62%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="50%" stop-color="#EED2DA"/>
          <stop offset="100%" stop-color="#A84E74"/>
        </radialGradient>
      </defs>

      <!-- Stems curving up from ribbon tie -->
      <g stroke-linecap="round" fill="none">
        <path class="bq-stem" d="M130 198C128 164 128 124 130 82" stroke="var(--leaf-sage-dark)" stroke-width="2.6"/>
        <path class="bq-stem" d="M130 196C116 156 96 130 80 100" stroke="var(--leaf-sage-dark)" stroke-width="2.2"/>
        <path class="bq-stem" d="M130 196C144 156 164 130 180 102" stroke="var(--leaf-sage-dark)" stroke-width="2.2"/>
        <path class="bq-stem" d="M129 194C102 152 68 128 48 112" stroke="var(--leaf-sage)" stroke-width="1.8"/>
        <path class="bq-stem" d="M131 194C158 152 192 128 212 112" stroke="var(--leaf-sage)" stroke-width="1.8"/>
      </g>

      <!-- Arching sage & eucalyptus leaves -->
      <g class="bq-leaf">
        <path d="M98 120C74 106 58 84 62 60C82 68 98 90 98 120Z" fill="var(--leaf-sage-soft)" opacity="0.88"/>
        <path d="M62 60C74 82 86 102 98 120" stroke="var(--leaf-sage-dark)" stroke-width="0.9" opacity="0.5"/>
        <path d="M162 120C186 106 202 84 198 60C178 68 162 90 162 120Z" fill="var(--leaf-sage-soft)" opacity="0.88"/>
        <path d="M198 60C186 82 174 102 162 120" stroke="var(--leaf-sage-dark)" stroke-width="0.9" opacity="0.5"/>
      </g>

      <g class="bq-leaf bq-leaf-delay">
        <path d="M84 136C56 130 34 114 28 92C52 92 74 108 84 136Z" fill="var(--leaf-sage)" opacity="0.72"/>
        <path d="M176 136C204 130 226 114 232 92C208 92 186 108 176 136Z" fill="var(--leaf-sage)" opacity="0.72"/>
        <path d="M130 112C116 86 118 52 130 32C142 52 144 86 130 112Z" fill="var(--leaf-sage-soft)" opacity="0.58"/>
      </g>

      <!-- Baby's breath delicate pearl dots -->
      <g class="bq-dots">
        <circle cx="96" cy="54" r="3.4" fill="#FFFFFF" stroke="var(--border-strong)" stroke-width="0.9"/>
        <circle cx="106" cy="46" r="2.5" fill="#FAF1EE" stroke="var(--accent-blush)" stroke-width="0.8"/>
        <circle cx="158" cy="52" r="3.2" fill="#FFFFFF" stroke="var(--border-strong)" stroke-width="0.9"/>
        <circle cx="168" cy="60" r="2.4" fill="#FAF1EE" stroke="var(--accent-blush)" stroke-width="0.8"/>
        <circle cx="58" cy="82" r="2.8" fill="#FFFFFF" stroke="var(--border-strong)" stroke-width="0.8"/>
        <circle cx="204" cy="80" r="2.8" fill="#FFFFFF" stroke="var(--border-strong)" stroke-width="0.8"/>
        <circle cx="114" cy="126" r="2.6" fill="#FFFFFF" stroke="var(--accent-blush)" stroke-width="0.8"/>
        <circle cx="148" cy="128" r="2.6" fill="#FFFFFF" stroke="var(--accent-blush)" stroke-width="0.8"/>
      </g>

      <!-- Flanking rose buds -->
      <g class="bq-bud">
        <path d="M44 114C37 104 38 92 48 90C54 96 54 108 44 114Z" fill="var(--accent-coral)"/>
        <path d="M44 114C42 106 46 98 52 96C56 102 52 110 44 114Z" fill="var(--accent-blush)"/>
        <path d="M216 114C223 104 222 92 212 90C206 96 206 108 216 114Z" fill="var(--accent-teal)"/>
        <path d="M216 114C218 106 214 98 208 96C204 102 208 110 216 114Z" fill="var(--accent-blush)"/>
      </g>

      <!-- Left focal rose (dusty antique rose) -->
      <g class="bq-rose bq-rose-l">
        <circle cx="84" cy="96" r="22" fill="url(#roseDusty-${uid})"/>
        <path d="M68 95C69 81 82 75 94 82C102 89 99 106 87 110C75 112 67 105 68 95Z" stroke="#FAF1EE" stroke-width="1.3" opacity="0.7" fill="none"/>
        <path d="M76 96C77 88 85 85 90 89C94 94 90 101 84 101C79 101 77 98 79 93" stroke="#FAF1EE" stroke-width="1.4" stroke-linecap="round" fill="none"/>
      </g>

      <!-- Right focal rose (soft blush rose) -->
      <g class="bq-rose bq-rose-r">
        <circle cx="176" cy="98" r="22" fill="url(#roseBlush-${uid})"/>
        <path d="M160 97C161 83 174 77 186 84C194 91 191 108 179 112C167 114 159 107 160 97Z" stroke="#FFFFFF" stroke-width="1.3" opacity="0.78" fill="none"/>
        <path d="M168 98C169 90 177 87 182 91C186 96 182 103 176 103C171 103 169 100 171 95" stroke="var(--accent-teal)" stroke-width="1.25" stroke-linecap="round" opacity="0.58" fill="none"/>
      </g>

      <!-- Center lush focal rose (royal wine/mulberry) -->
      <g class="bq-rose">
        <circle cx="130" cy="76" r="28" fill="url(#roseWine-${uid})"/>
        <path d="M108 75C110 56 128 49 144 58C156 67 152 90 135 95C118 98 106 88 108 75Z" stroke="var(--accent-blush)" stroke-width="1.5" opacity="0.7" fill="none"/>
        <path d="M116 76C118 64 130 60 138 66C144 72 141 84 131 87C122 88 117 83 118 76Z" stroke="#FAF1EE" stroke-width="1.35" opacity="0.82" fill="none"/>
        <path d="M124 76C126 70 133 70 135 74C137 78 133 82 129 81" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      </g>

      <!-- Neat tied ribbon bow -->
      <g class="bq-bow">
        <path d="M130 162C112 148 94 152 96 164C98 175 118 172 130 162Z" fill="var(--accent-teal)"/>
        <path d="M130 162C148 148 166 152 164 164C162 175 142 172 130 162Z" fill="var(--accent-teal)"/>
        <path d="M126 166C118 184 108 196 100 206" stroke="var(--accent-mid)" stroke-width="5" stroke-linecap="round"/>
        <path d="M134 166C142 184 152 196 160 206" stroke="var(--accent-mid)" stroke-width="5" stroke-linecap="round"/>
        <rect x="122" y="155" width="16" height="14" rx="5" fill="#61203D"/>
        <path d="M104 161C112 158 120 159 125 162" stroke="var(--accent-blush)" stroke-width="1.1" opacity="0.55" stroke-linecap="round"/>
        <path d="M156 161C148 158 140 159 135 162" stroke="var(--accent-blush)" stroke-width="1.1" opacity="0.55" stroke-linecap="round"/>
      </g>
    </svg>
  `;
}

function buildWreathArcSvg(isBottom = false) {
  const cls = isBottom ? "wreath-arc wreath-arc-bottom" : "wreath-arc wreath-arc-top";
  return `
    <svg class="${cls}" viewBox="0 0 280 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 46C68 10 212 10 262 46" stroke="var(--border-strong)" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M36 42C82 14 198 14 244 42" stroke="var(--accent-blush)" stroke-width="1" stroke-dasharray="4 6" stroke-linecap="round"/>
      <!-- Left & right arching sage sprigs -->
      <path d="M62 28C48 24 38 14 34 6" stroke="var(--leaf-sage-dark)" stroke-width="1.2" stroke-linecap="round" opacity="0.68"/>
      <path d="M84 22C74 11 64 9 56 16C66 23 76 26 84 22Z" fill="var(--leaf-sage-soft)"/>
      <path d="M108 17C102 6 92 4 85 11C93 18 101 20 108 17Z" fill="var(--leaf-sage)" opacity="0.82"/>
      <path d="M196 22C206 11 216 9 224 16C214 23 204 26 196 22Z" fill="var(--leaf-sage-soft)"/>
      <path d="M172 17C178 6 188 4 195 11C187 18 179 20 172 17Z" fill="var(--leaf-sage)" opacity="0.82"/>
      <path d="M218 28C232 24 242 14 246 6" stroke="var(--leaf-sage-dark)" stroke-width="1.2" stroke-linecap="round" opacity="0.68"/>
      <!-- Central & flanking rose blossoms -->
      <circle cx="140" cy="14" r="9.5" fill="var(--accent-blush)"/>
      <circle cx="140" cy="14" r="5.5" fill="var(--accent-teal)" opacity="0.88"/>
      <path d="M137 13.5C138 11.2 142 11.2 143 13.8C143.4 15.6 141.6 17.2 139.6 16.8" stroke="#FAF1EE" stroke-width="1.15" stroke-linecap="round"/>
      <circle cx="118" cy="16" r="4.8" fill="var(--accent-coral)" opacity="0.84"/>
      <circle cx="162" cy="16" r="4.8" fill="var(--accent-coral)" opacity="0.84"/>
      <circle cx="96" cy="19" r="2.5" fill="#FFFFFF" stroke="var(--border-strong)" stroke-width="0.9"/>
      <circle cx="184" cy="19" r="2.5" fill="#FFFFFF" stroke="var(--border-strong)" stroke-width="0.9"/>
      <circle cx="64" cy="27" r="2.2" fill="var(--accent-blush)"/>
      <circle cx="216" cy="27" r="2.2" fill="var(--accent-blush)"/>
    </svg>
  `;
}

function buildSideStemSvg() {
  return `
    <svg viewBox="0 0 110 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M58 248C50 186 42 128 56 46" stroke="var(--leaf-sage-dark)" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M50 198C32 184 20 164 24 146C40 156 50 176 50 198Z" fill="var(--leaf-sage-soft)" opacity="0.85"/>
      <path d="M52 162C72 150 86 130 82 112C66 122 54 142 52 162Z" fill="var(--leaf-sage)" opacity="0.78"/>
      <path d="M48 118C32 104 22 86 28 70C42 80 50 98 48 118Z" fill="var(--leaf-sage-soft)" opacity="0.82"/>
      <circle cx="56" cy="52" r="19" fill="var(--accent-blush)"/>
      <circle cx="56" cy="52" r="13" fill="var(--accent-teal)" opacity="0.88"/>
      <path d="M48 52C49 45 57 42 62 47C66 52 62 59 55 59C51 59 49 56 51 52" stroke="#FAF1EE" stroke-width="1.35" stroke-linecap="round" fill="none"/>
      <circle cx="76" cy="86" r="6" fill="var(--accent-coral)" opacity="0.8"/>
      <circle cx="38" cy="134" r="2.6" fill="#FFFFFF" stroke="var(--border-strong)"/>
      <circle cx="72" cy="36" r="2.4" fill="#FFFFFF" stroke="var(--accent-blush)"/>
    </svg>
  `;
}

/* --------------------------------------------------------------------------
   Application Controller
   -------------------------------------------------------------------------- */

(function initBirthdayTribute() {
  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mount static inline SVG flourishes
  document.getElementById("gate-sprig-tl").innerHTML = buildCornerSprigSvg();
  document.getElementById("gate-sprig-br").innerHTML = buildCornerSprigSvg();
  document.getElementById("gate-floral-divider").innerHTML = buildFloralDividerSvg();
  document.getElementById("header-floral-divider").innerHTML = buildFloralDividerSvg();
  document.getElementById("quotes-floral-divider").innerHTML = buildFloralDividerSvg();

  // DOM references
  const ambientCanvas = document.getElementById("ambient-canvas");
  const revealRipple = document.getElementById("reveal-ripple");
  const confettiCanvas = document.getElementById("confetti-canvas");

  const gateScreen = document.getElementById("gate-screen");
  const openBtn = document.getElementById("open-tribute-btn");
  const tributeScreen = document.getElementById("tribute-screen");

  const storyProgressFill = document.getElementById("story-progress-fill");
  const stageWave = document.getElementById("stage-wave");
  const slideBadge = document.getElementById("slide-badge");
  const slideCounter = document.getElementById("slide-counter");
  const stagePrevBtn = document.getElementById("stage-prev-btn");
  const stageNextBtn = document.getElementById("stage-next-btn");
  const slideViewport = document.getElementById("slide-viewport");
  const stageSegmentsContainer = document.getElementById("stage-segments");
  const endedActions = document.getElementById("ended-actions");
  const playAgainCardBtn = document.getElementById("play-again-card-btn");

  const quotesSection = document.getElementById("quotes-section");
  const quoteContent = document.getElementById("quote-content");
  const quoteText = document.getElementById("quote-text");
  const quoteGloss = document.getElementById("quote-gloss");
  const quoteCounter = document.getElementById("quote-counter");
  const prevQuoteBtn = document.getElementById("prev-quote-btn");
  const nextQuoteBtn = document.getElementById("next-quote-btn");
  const quoteRotationNote = document.getElementById("quote-rotation-note");
  const quoteProgressFill = document.getElementById("quote-progress-fill");
  const toggleAllQuotesBtn = document.getElementById("toggle-all-quotes-btn");
  const allQuotesPanel = document.getElementById("all-quotes-panel");
  const allQuotesList = document.getElementById("all-quotes-list");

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
  let isAudioPlaying = false;
  let currentSlideIndex = -1;
  let currentQuoteIndex = 0;
  let quoteSwapTimer = null;
  let quoteRotationTimer = null;
  let quoteAutoPausedByUser = false;
  let isScrubbing = false;
  let audioUnavailable = false;
  let confettiRafId = null;
  let ambientRafId = null;
  let ambientRunning = false;
  let svgMountCounter = 0;
  let segmentButtons = [];

  // Configure audio source using the relative path
  audio.src = AUDIO_SRC;
  scrubber.max = String(DEFAULT_DURATION_SECONDS);
  totalTimeEl.textContent = formatTime(DEFAULT_DURATION_SECONDS);

  // Build initial UI
  buildStageSegments();
  buildAllQuotesList();
  showSlide(0, false);
  applyQuote(0, false);
  updateProgressUi(0, DEFAULT_DURATION_SECONDS);
  initScrollReveal();
  initAmbientFallingPetals();

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function padTwo(n) {
    return n < 10 ? `0${n}` : String(n);
  }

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

  function updateProgressUi(current, max) {
    const safeMax = max > 0 ? max : DEFAULT_DURATION_SECONDS;
    const ratio = Math.min(1, Math.max(0, current / safeMax));
    scrubber.style.setProperty("--progress", `${ratio * 100}%`);
    storyProgressFill.style.transform = `scaleX(${ratio})`;
  }

  function slideIndexForTime(timeSec, duration) {
    const safeDur = duration > 0 ? duration : DEFAULT_DURATION_SECONDS;
    const ratio = Math.min(0.9999, Math.max(0, timeSec / safeDur));
    return Math.min(TRIBUTE_QUOTES.length - 1, Math.floor(ratio * TRIBUTE_QUOTES.length));
  }

  function setPlayingUi(isPlaying) {
    isAudioPlaying = isPlaying;
    playIcon.hidden = isPlaying;
    pauseIcon.hidden = !isPlaying;

    // Pure CSS 5-bar wave indicators toggled by .is-playing (no Web Audio API)
    playerBar.classList.toggle("is-playing", isPlaying);
    stageWave.classList.toggle("is-playing", isPlaying);

    playPauseBtn.setAttribute(
      "aria-label",
      isPlaying ? "Pause tribute song" : "Play tribute song"
    );

    const activeBadge = SLIDE_META[Math.max(0, currentSlideIndex)].badge;
    if (audioUnavailable) {
      playerStatus.textContent = "Audio unavailable";
    } else if (audio.ended) {
      playerStatus.textContent = "Finished";
    } else if (isPlaying) {
      playerStatus.textContent = `Playing · ${activeBadge}`;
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

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. Ambient Falling Rose Petals Canvas (pauses when tab is hidden)
     ------------------------------------------------------------------------ */

  function initAmbientFallingPetals() {
    if (!ambientCanvas || prefersReducedMotion()) return;
    const ctx = ambientCanvas.getContext("2d");
    if (!ctx) return;

    const palette = [
      { r: 238, g: 210, b: 218 },  // soft blush
      { r: 178, g: 104, b: 86 },   // dusty antique rose
      { r: 123, g: 45, b: 80 }     // muted wine
    ];

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resizeAmbient() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      ambientCanvas.width = Math.floor(width * dpr);
      ambientCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createPetal(randomY) {
      const c = palette[Math.floor(Math.random() * palette.length)];
      const isPetal = Math.random() < 0.72;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20 - Math.random() * 50,
        size: isPetal ? 5.5 + Math.random() * 6 : 2 + Math.random() * 2.4,
        vy: isPetal ? 0.24 + Math.random() * 0.34 : 0.16 + Math.random() * 0.2,
        vxBase: (Math.random() - 0.5) * 0.24,
        swayAmp: 0.3 + Math.random() * 0.55,
        swaySpeed: 0.01 + Math.random() * 0.014,
        swayPhase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.018,
        tumblePhase: Math.random() * Math.PI * 2,
        tumbleSpeed: 0.015 + Math.random() * 0.02,
        alpha: c.r === 238 ? 0.34 + Math.random() * 0.22 : 0.14 + Math.random() * 0.16,
        color: c,
        isPetal
      };
    }

    resizeAmbient();
    const count = width < 640 ? 15 : 22;
    const petals = Array.from({ length: count }, () => createPetal(true));
    let lastTs = performance.now();

    function drawFrame(now) {
      if (!ambientRunning || document.hidden) {
        ambientRafId = null;
        return;
      }

      const dt = Math.min(2.2, Math.max(0.5, (now - lastTs) / 16.667));
      lastTs = now;
      const speed = isAudioPlaying ? 1.35 : hasOpened ? 1.05 : 0.85;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        p.swayPhase += p.swaySpeed * dt * speed;
        p.tumblePhase += p.tumbleSpeed * dt * speed;
        p.y += p.vy * dt * speed;
        p.x += (p.vxBase + Math.sin(p.swayPhase) * p.swayAmp) * dt;
        p.rotation += p.vRot * dt * speed;

        if (p.y > height + 28) {
          petals[i] = createPetal(false);
          continue;
        }
        if (p.x < -24) p.x = width + 20;
        if (p.x > width + 24) p.x = -20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        const alpha = isAudioPlaying ? Math.min(0.52, p.alpha * 1.18) : p.alpha;
        ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha})`;

        if (p.isPetal) {
          // Delicate tumbling rose petal silhouette
          const squeeze = 0.55 + Math.abs(Math.sin(p.tumblePhase)) * 0.45;
          ctx.scale(1, squeeze);
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.bezierCurveTo(s * 0.95, -s * 0.65, s * 0.85, s * 0.6, 0, s);
          ctx.bezierCurveTo(-s * 0.85, s * 0.6, -s * 0.95, -s * 0.65, 0, -s);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      ambientRafId = requestAnimationFrame(drawFrame);
    }

    function startAmbient() {
      if (ambientRunning || document.hidden || prefersReducedMotion()) return;
      ambientRunning = true;
      lastTs = performance.now();
      ambientRafId = requestAnimationFrame(drawFrame);
    }

    function pauseAmbient() {
      ambientRunning = false;
      if (ambientRafId) {
        cancelAnimationFrame(ambientRafId);
        ambientRafId = null;
      }
    }

    window.addEventListener("resize", resizeAmbient);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        pauseAmbient();
        if (quoteProgressFill && !quoteAutoPausedByUser) {
          quoteProgressFill.classList.add("is-paused");
        }
      } else {
        startAmbient();
        if (quoteProgressFill && !quoteAutoPausedByUser) {
          quoteProgressFill.classList.remove("is-paused");
        }
      }
    });

    startAmbient();
  }

  /* ------------------------------------------------------------------------
     2. Cinematic Video-Style 22-Slide Stage (5 layouts, 5 transitions)
     ------------------------------------------------------------------------ */

  function buildStageSegments() {
    stageSegmentsContainer.innerHTML = "";
    segmentButtons = TRIBUTE_QUOTES.map((_q, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "segment-btn";
      btn.setAttribute("aria-label", `Go to slide ${idx + 1} of ${TRIBUTE_QUOTES.length}: ${SLIDE_META[idx].badge}`);
      btn.title = `${padTwo(idx + 1)} / ${TRIBUTE_QUOTES.length} — ${SLIDE_META[idx].badge}`;
      btn.addEventListener("click", () => handleStageJump(idx));
      stageSegmentsContainer.appendChild(btn);
      return btn;
    });
  }

  function updateSegmentStates(activeIndex) {
    segmentButtons.forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === activeIndex);
      btn.classList.toggle("is-passed", idx < activeIndex);
      btn.setAttribute("aria-current", idx === activeIndex ? "step" : "false");
    });
  }

  function createSlideElement(index) {
    const q = TRIBUTE_QUOTES[index];
    const meta = SLIDE_META[index];
    const slide = document.createElement("div");
    slide.className = `stage-slide ${meta.layout}`;
    svgMountCounter += 1;
    const uid = `s${index}-${svgMountCounter}`;

    if (meta.layout === "layout-bouquet") {
      const titleHtml = index === 0
        ? `<h2 class="slide-opening-title">Warmest Birthday Wishes, Ma&rsquo;am</h2>`
        : "";
      slide.innerHTML = `
        <div class="bouquet-wrap">
          <div class="bouquet-kenburns">${buildBouquetSvg(uid, false)}</div>
        </div>
        ${titleHtml}
        <blockquote class="slide-quote">&ldquo;${escapeHtml(q.text)}&rdquo;</blockquote>
      `;
    } else if (meta.layout === "layout-editorial") {
      slide.innerHTML = `
        <span class="editorial-watermark" aria-hidden="true">${padTwo(index + 1)}</span>
        <div class="editorial-body">
          <blockquote class="slide-quote">&ldquo;${escapeHtml(q.text)}&rdquo;</blockquote>
        </div>
        <span class="editorial-leaf" aria-hidden="true">${buildCornerSprigSvg()}</span>
      `;
    } else if (meta.layout === "layout-wreath-telugu") {
      slide.innerHTML = `
        <div class="wreath-stage-box">
          ${buildWreathArcSvg(false)}
          <div class="wreath-text-inner">
            <blockquote class="slide-telugu-main" lang="te">${escapeHtml(q.text)}</blockquote>
            ${q.gloss ? `<p class="slide-gloss">${escapeHtml(q.gloss)}</p>` : ""}
          </div>
          ${buildWreathArcSvg(true)}
        </div>
      `;
    } else if (meta.layout === "layout-split-floral") {
      slide.innerHTML = `
        <div class="split-floral-panel">
          <div class="side-stem-col">${buildSideStemSvg()}</div>
          <div class="split-quote-col">
            <span class="rule-line" aria-hidden="true"></span>
            <blockquote class="slide-quote">&ldquo;${escapeHtml(q.text)}&rdquo;</blockquote>
            <span class="rule-line" aria-hidden="true"></span>
          </div>
        </div>
      `;
    } else if (meta.layout === "layout-finale") {
      slide.innerHTML = `
        <div class="finale-frame">
          <span class="corner-sprig corner-tl" aria-hidden="true">${buildCornerSprigSvg()}</span>
          <span class="corner-sprig corner-tr" aria-hidden="true">${buildCornerSprigSvg()}</span>
          <div class="bouquet-wrap">${buildBouquetSvg(uid, true)}</div>
          <blockquote class="slide-telugu-main" lang="te">${escapeHtml(q.text)}</blockquote>
          ${q.gloss ? `<p class="slide-gloss">${escapeHtml(q.gloss)}</p>` : ""}
        </div>
      `;
    }

    return slide;
  }

  function showSlide(index, animate = true) {
    const total = TRIBUTE_QUOTES.length;
    const safeIndex = Math.max(0, Math.min(total - 1, index));
    if (safeIndex === currentSlideIndex) return;

    const oldSlides = Array.from(slideViewport.children);
    const nextSlide = createSlideElement(safeIndex);
    const txName = TRANSITIONS[safeIndex % TRANSITIONS.length];

    currentSlideIndex = safeIndex;
    slideBadge.textContent = SLIDE_META[safeIndex].badge;
    slideCounter.textContent = `${padTwo(safeIndex + 1)} / ${total}`;
    updateSegmentStates(safeIndex);

    if (!audioUnavailable && !audio.paused && !audio.ended) {
      playerStatus.textContent = `Playing · ${SLIDE_META[safeIndex].badge}`;
    }

    if (!animate || prefersReducedMotion()) {
      slideViewport.innerHTML = "";
      slideViewport.appendChild(nextSlide);
      return;
    }

    oldSlides.forEach((el) => {
      el.classList.add(`${txName}-exit`);
      window.setTimeout(() => {
        if (el.parentNode === slideViewport) {
          el.remove();
        }
      }, 500);
    });

    nextSlide.classList.add(`${txName}-enter`);
    slideViewport.appendChild(nextSlide);
  }

  function handleStageJump(targetIndex) {
    const total = TRIBUTE_QUOTES.length;
    const safeIndex = ((targetIndex % total) + total) % total;
    endedActions.hidden = true;
    playAgainCardBtn.classList.remove("is-glowing");
    showSlide(safeIndex, true);

    const duration = getTrackDuration();
    // Aim slightly inside the target slide bucket so rounding never falls back.
    const targetTime = Math.min(
      duration - 0.2,
      ((safeIndex + 0.02) / total) * duration
    );

    if (audio.readyState >= 1) {
      try {
        audio.currentTime = Math.max(0, targetTime);
      } catch (_err) {
        // Ignore seek errors when audio source cannot be read.
      }
      scrubber.value = String(audio.currentTime);
      currentTimeEl.textContent = formatTime(audio.currentTime);
      updateProgressUi(audio.currentTime, duration);
    } else {
      scrubber.value = String(targetTime);
      currentTimeEl.textContent = formatTime(targetTime);
      updateProgressUi(targetTime, duration);
    }
  }

  stagePrevBtn.addEventListener("click", () => handleStageJump(currentSlideIndex - 1));
  stageNextBtn.addEventListener("click", () => handleStageJump(currentSlideIndex + 1));

  /* ------------------------------------------------------------------------
     3. Section B — Browsable 22 Quotes Gallery + Expand All Toggle
     ------------------------------------------------------------------------ */

  function buildAllQuotesList() {
    allQuotesList.innerHTML = "";
    TRIBUTE_QUOTES.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "all-quotes-item";
      li.innerHTML = `
        <span class="all-quotes-num">${padTwo(idx + 1)}</span>
        <div>
          <p class="all-quotes-text${item.isTelugu ? " is-telugu" : ""}"${item.isTelugu ? ' lang="te"' : ""}>${escapeHtml(item.text)}</p>
          ${item.gloss ? `<p class="all-quotes-gloss">${escapeHtml(item.gloss)}</p>` : ""}
        </div>
      `;
      allQuotesList.appendChild(li);
    });
  }

  function initScrollReveal() {
    if (!quotesSection) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      quotesSection.classList.add("is-in-view");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(quotesSection);
  }

  function restartQuoteProgressBar() {
    if (!quoteProgressFill) return;
    quoteProgressFill.classList.remove("is-running", "is-paused", "is-stopped");
    if (quoteAutoPausedByUser || prefersReducedMotion()) {
      quoteProgressFill.classList.add("is-stopped");
      return;
    }
    void quoteProgressFill.offsetWidth;
    quoteProgressFill.classList.add("is-running");
    if (document.hidden) {
      quoteProgressFill.classList.add("is-paused");
    }
  }

  function renderQuoteDom(item, index) {
    quoteText.textContent = item.text;
    quoteText.classList.toggle("is-telugu", Boolean(item.isTelugu));
    if (item.isTelugu) {
      quoteText.setAttribute("lang", "te");
    } else {
      quoteText.removeAttribute("lang");
    }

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

    if (!animate || prefersReducedMotion()) {
      quoteContent.classList.remove("is-exiting", "is-entering");
      renderQuoteDom(item, safeIndex);
      return;
    }

    quoteContent.classList.remove("is-entering");
    quoteContent.classList.add("is-exiting");
    quoteSwapTimer = window.setTimeout(() => {
      renderQuoteDom(item, safeIndex);
      quoteContent.classList.remove("is-exiting");
      quoteContent.classList.add("is-entering");
      void quoteContent.offsetHeight;
      quoteContent.classList.remove("is-entering");
      quoteSwapTimer = null;
    }, FADE_SWAP_MS);
  }

  function startQuoteRotation() {
    stopQuoteRotation();
    if (quoteAutoPausedByUser) return;
    restartQuoteProgressBar();
    quoteRotationTimer = window.setInterval(() => {
      if (document.hidden) return;
      applyQuote(currentQuoteIndex + 1, true);
      restartQuoteProgressBar();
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
      if (quoteProgressFill) {
        quoteProgressFill.classList.remove("is-running", "is-paused");
        quoteProgressFill.classList.add("is-stopped");
      }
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

  toggleAllQuotesBtn.addEventListener("click", () => {
    const isExpanded = toggleAllQuotesBtn.getAttribute("aria-expanded") === "true";
    const nextExpanded = !isExpanded;
    toggleAllQuotesBtn.setAttribute("aria-expanded", String(nextExpanded));
    allQuotesPanel.hidden = !nextExpanded;
    toggleAllQuotesBtn.textContent = nextExpanded ? "Hide All 22" : "Tap to Expand All 22";
    if (nextExpanded) {
      pauseQuoteRotationManually();
    }
  });

  /* ------------------------------------------------------------------------
     4. Rose Petal & Soft Confetti Burst (stops loop afterward)
     ------------------------------------------------------------------------ */

  function launchConfettiBurst(mode = "open") {
    if (prefersReducedMotion()) return;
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

    const colors = ["#7B2D50", "#A84E74", "#B26856", "#D9A392", "#EED2DA"];
    const isClosing = mode === "closing";
    const pieceCount = isClosing
      ? Math.min(58, Math.max(32, Math.floor(width / 15)))
      : Math.min(72, Math.max(42, Math.floor(width / 12)));

    const pieces = Array.from({ length: pieceCount }, () => {
      const fromLeft = Math.random() < 0.5;
      return {
        x: isClosing
          ? Math.random() * width
          : fromLeft
            ? width * (0.12 + Math.random() * 0.28)
            : width * (0.6 + Math.random() * 0.28),
        y: -14 - Math.random() * (isClosing ? 130 : 90),
        vx: (Math.random() - 0.5) * (isClosing ? 2.2 : 3.0),
        vy: isClosing ? 1.45 + Math.random() * 2.1 : 2.1 + Math.random() * 3.1,
        size: isClosing ? 6.5 + Math.random() * 5.5 : 5.5 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * (isClosing ? 0.08 : 0.14),
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.035 + Math.random() * 0.04,
        shape: isClosing ? "petal" : Math.random() < 0.65 ? "petal" : "circle"
      };
    });

    const durationMs = isClosing ? 3600 : CONFETTI_DURATION_MS;
    const startTime = performance.now();

    function frame(now) {
      const elapsed = now - startTime;
      const progress = elapsed / durationMs;

      ctx.clearRect(0, 0, width, height);

      if (progress >= 1 || document.hidden) {
        ctx.clearRect(0, 0, width, height);
        confettiRafId = null;
        window.removeEventListener("resize", resizeCanvas);
        return;
      }

      const fadeAlpha = progress > 0.7 ? (1 - progress) / 0.3 : 1;

      for (let i = 0; i < pieces.length; i += 1) {
        const p = pieces[i];
        p.swayPhase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * (isClosing ? 0.8 : 0.55);
        p.y += p.vy;
        p.vy = Math.min(p.vy + (isClosing ? 0.016 : 0.032), isClosing ? 3.8 : 5.2);
        p.rotation += p.vRot;

        ctx.save();
        ctx.globalAlpha = Math.max(0, fadeAlpha * (isClosing ? 0.8 : 0.86));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === "petal") {
          const s = p.size;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.8, s * 0.55, 0, s);
          ctx.bezierCurveTo(-s * 0.8, s * 0.55, -s * 0.9, -s * 0.6, 0, -s);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      confettiRafId = requestAnimationFrame(frame);
    }

    window.addEventListener("resize", resizeCanvas);
    confettiRafId = requestAnimationFrame(frame);
  }

  function triggerRevealRipple() {
    if (!revealRipple || prefersReducedMotion()) return;
    const rect = openBtn.getBoundingClientRect();
    revealRipple.style.left = `${rect.left + rect.width / 2}px`;
    revealRipple.style.top = `${rect.top + rect.height / 2}px`;
    revealRipple.classList.remove("is-active");
    void revealRipple.offsetWidth;
    revealRipple.classList.add("is-active");
  }

  /* ------------------------------------------------------------------------
     5. Audio Playback Controls & Sync Events
     ------------------------------------------------------------------------ */

  function attemptPlay() {
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          clearAudioError();
          endedActions.hidden = true;
          playAgainCardBtn.classList.remove("is-glowing");
          setPlayingUi(true);
        })
        .catch(() => {
          if (audio.error || audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
            showAudioError(
              "The tribute audio file (<code>song.mp3</code>) is not available yet. You can still browse every slide above, or tap Try Again once it is available."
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
    playAgainCardBtn.classList.remove("is-glowing");
    showSlide(0, true);
    scrubber.value = "0";
    currentTimeEl.textContent = "0:00";
    updateProgressUi(0, getTrackDuration());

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
    audio.src = `${AUDIO_SRC}?retry=${Date.now()}`;
    audio.load();
    attemptPlay();
  }

  openBtn.addEventListener("click", () => {
    if (hasOpened) return;
    hasOpened = true;

    // Trigger playback immediately inside the click gesture for mobile browsers.
    attemptPlay();
    triggerRevealRipple();

    gateScreen.classList.add("is-leaving");
    tributeScreen.hidden = false;
    playerBar.hidden = false;
    void playerBar.offsetWidth;

    window.requestAnimationFrame(() => {
      tributeScreen.classList.add("is-visible");
      playerBar.classList.add("is-visible");
    });

    window.setTimeout(() => {
      gateScreen.hidden = true;
    }, 480);

    launchConfettiBurst("open");
    startQuoteRotation();

    if (audioUnavailable) {
      showAudioError(
        "The tribute audio file (<code>song.mp3</code>) is not available yet. You can still browse every slide above, or tap Try Again once it is available."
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
    updateProgressUi(seekTime, duration);

    const targetSlide = slideIndexForTime(seekTime, duration);
    if (targetSlide !== currentSlideIndex) {
      endedActions.hidden = true;
      playAgainCardBtn.classList.remove("is-glowing");
      showSlide(targetSlide, true);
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
    updateProgressUi(audio.currentTime, duration);
  });

  audio.addEventListener("play", () => {
    clearAudioError();
    endedActions.hidden = true;
    playAgainCardBtn.classList.remove("is-glowing");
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
    updateProgressUi(current, duration);

    const targetSlide = slideIndexForTime(current, duration);
    if (targetSlide !== currentSlideIndex) {
      showSlide(targetSlide, true);
    }
  });

  audio.addEventListener("ended", () => {
    const finalIndex = TRIBUTE_QUOTES.length - 1;
    if (currentSlideIndex !== finalIndex) {
      showSlide(finalIndex, true);
    }
    endedActions.hidden = false;
    playAgainCardBtn.classList.add("is-glowing");
    setPlayingUi(false);
    playerStatus.textContent = "Finished";
    const duration = getTrackDuration();
    scrubber.value = String(duration);
    currentTimeEl.textContent = formatTime(duration);
    updateProgressUi(duration, duration);

    // Gentle closing rose petal shower when the song finishes.
    launchConfettiBurst("closing");
  });

  audio.addEventListener("error", () => {
    showAudioError(
      "The tribute audio file (<code>song.mp3</code>) is not available yet. You can still browse every slide above, or tap Try Again once it is available."
    );
  });
})();
