(() => {
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const pauseBtn = document.getElementById("pauseBtn");
  const fpsToggleBtn = document.getElementById("fpsToggle");
  const gravityToggleBtn = document.getElementById("gravityToggle");
  const replayBtn = document.getElementById("replayBtn");
  const replayModal = document.getElementById("replayModal");
  const closeReplayBtn = document.getElementById("closeReplayBtn");
  const replayCanvas = document.getElementById("replayCanvas");
  const replayCtx = replayCanvas.getContext("2d");
  const replayEmpty = document.getElementById("replayEmpty");
  const replayScoreBadge = document.getElementById("replayScoreBadge");
  const replayPlayPauseBtn = document.getElementById("replayPlayPauseBtn");
  const replayRestartBtn = document.getElementById("replayRestartBtn");
  const replay3DBtn = document.getElementById("replay3DBtn");
  const replayFPBtn = document.getElementById("replayFPBtn");
  const replaySpeedBtns = document.querySelectorAll("[data-replay-speed]");
  const replaySourceBtns = document.querySelectorAll("[data-replay-source]");
  const ghostToggleBtn = document.getElementById("ghostToggle");
  const practiceToggleBtn = document.getElementById("practiceToggle");
  const chaosToggleBtn = document.getElementById("chaosToggle");
  const chaosModal = document.getElementById("chaosModal");
  const closeChaosBtn = document.getElementById("closeChaosBtn");
  const chaosMovingPipesBtn = document.getElementById("chaosMovingPipesBtn");
  const chaosWindBtn = document.getElementById("chaosWindBtn");
  const chaosSpeedBtns = document.querySelectorAll("[data-chaos-speed]");
  const chaosGapBtns = document.querySelectorAll("[data-chaos-gap]");
  const chaosPresetStormBtn = document.getElementById("chaosPresetStormBtn");
  const chaosResetBtn = document.getElementById("chaosResetBtn");
  const seasonToggleBtn = document.getElementById("seasonToggle");
  const weatherToggleBtn = document.getElementById("weatherToggle");
  const shopBtn = document.getElementById("shopBtn");
  const shopModal = document.getElementById("shopModal");
  const closeShopBtn = document.getElementById("closeShopBtn");
  const birdPreviewCanvas = document.getElementById("birdPreviewCanvas");
  const birdPreviewCtx = birdPreviewCanvas.getContext("2d");
  const bodyColorGrid = document.getElementById("bodyColorGrid");
  const wingColorGrid = document.getElementById("wingColorGrid");
  const beakColorGrid = document.getElementById("beakColorGrid");
  const hatGrid = document.getElementById("hatGrid");
  const trailGrid = document.getElementById("trailGrid");
  const pipeStyleGrid = document.getElementById("pipeStyleGrid");
  const soundPackBtn = document.getElementById("soundPackBtn");
  const soundModal = document.getElementById("soundModal");
  const closeSoundBtn = document.getElementById("closeSoundBtn");
  const soundTargetBar = document.getElementById("soundTargetBar");
  const soundCurrentInfo = document.getElementById("soundCurrentInfo");
  const soundPackGrid = document.getElementById("soundPackGrid");
  const scoreMuteToggleBtn = document.getElementById("scoreMuteToggle");
  const musicToggleBtn = document.getElementById("musicToggle");
  const soundToggleBtn = document.getElementById("soundToggle");
  const chartBtn = document.getElementById("chartBtn");
  const chartModal = document.getElementById("chartModal");
  const closeChartBtn = document.getElementById("closeChartBtn");
  const zoomAllBtn = document.getElementById("zoomAllBtn");
  const stockCanvas = document.getElementById("stockCanvas");
  const stockCtx = stockCanvas.getContext("2d");
  const chartEmpty = document.getElementById("chartEmpty");
  const latestScoreVal = document.getElementById("latestScoreVal");
  const scoreDeltaVal = document.getElementById("scoreDeltaVal");
  const statGames = document.getElementById("statGames");
  const statBest = document.getElementById("statBest");
  const statAvg = document.getElementById("statAvg");
  const statImprove = document.getElementById("statImprove");
  const statImproveLabel = document.getElementById("statImproveLabel");
  const statClicks = document.getElementById("statClicks");
  const hoverReadout = document.getElementById("hoverReadout");
  const resetHistoryBtn = document.getElementById("resetHistoryBtn");
  const distBars = document.getElementById("distBars");
  const topRunsList = document.getElementById("topRunsList");
  const rangeBtns = document.querySelectorAll(".range-btn");

  const GROUND_HEIGHT = 96;
  let WIDTH = window.innerWidth;
  let HEIGHT = window.innerHeight;
  let PLAYABLE_HEIGHT = Math.max(280, HEIGHT - GROUND_HEIGHT);
  let BIRD_X = Math.max(96, Math.min(220, WIDTH * 0.22));
  let skyCanvases = {};
  let cloudSprite = null;
  let cityTileCanvas = null;
  let groundTileCanvas = null;
  let pipeBodySprite = null;
  let pipeCapSprite = null;

  const GRAVITY_KEY = "flappy_bird_gravity_v1";
  const GRAVITY_OPTIONS = [
    { mult: 1, label: "⚖️ 1x", title: "Gravity: 1x (Original — Ranked)" },
    { mult: 0.1, label: "🎈 0.1x", title: "Gravity: 0.1x (Unranked — No Stats)" },
    { mult: 0.5, label: "🪶 0.5x", title: "Gravity: 0.5x (Unranked — No Stats)" },
    { mult: 0.75, label: "⚖️ 0.75x", title: "Gravity: 0.75x (Unranked — No Stats)" },
    { mult: 1.35, label: "🏋️ 1.35x", title: "Gravity: 1.35x (Unranked — No Stats)" },
    { mult: 1.75, label: "🪨 1.75x", title: "Gravity: 1.75x (Unranked — No Stats)" },
    { mult: 2.5, label: "☄️ 2.5x", title: "Gravity: 2.5x (Unranked — No Stats)" },
    { mult: 10, label: "🔥 10x", title: "Gravity: 10x (Unranked — No Stats)" },
    { mult: 20, label: "💥 20x", title: "Gravity: 20x (Unranked — No Stats)" },
  ];
  let gravityMult = (() => {
    try {
      const saved = parseFloat(localStorage.getItem(GRAVITY_KEY));
      return GRAVITY_OPTIONS.some((g) => g.mult === saved) ? saved : 1;
    } catch {
      return 1;
    }
  })();
  let runUsedCustomGravity = gravityMult !== 1;

  function updateGravityButton() {
    const opt = GRAVITY_OPTIONS.find((g) => g.mult === gravityMult) || GRAVITY_OPTIONS[0];
    gravityToggleBtn.textContent = opt.label;
    gravityToggleBtn.title = opt.title;
    gravityToggleBtn.style.borderColor = gravityMult !== 1 ? "#f59e0b" : "rgba(255,255,255,0.45)";
  }

  const SEASON_KEY = "flappy_bird_season_v1";
  const SEASONS = [
    { id: "off", icon: "🌿", label: "Season: Off" },
    { id: "spring", icon: "🌸", label: "Spring" },
    { id: "summer", icon: "☀️", label: "Summer" },
    { id: "autumn", icon: "🍂", label: "Autumn" },
    { id: "winter", icon: "❄️", label: "Winter" },
  ];
  let seasonMode = loadPack(SEASON_KEY, SEASONS, "off");

  const PRACTICE_KEY = "flappy_bird_practice_v1";
  let practiceMode = false;
  try {
    practiceMode = localStorage.getItem(PRACTICE_KEY) === "true";
  } catch {}
  let practiceInvulnTimer = 0;

  const CHAOS_KEY = "flappy_bird_chaos_cfg_v1";
  const DEFAULT_CHAOS_CFG = { movingPipes: false, headwind: false, speed: 1, gap: 1 };
  let chaosConfig = (() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(CHAOS_KEY) || "null");
      if (parsed && typeof parsed === "object") {
        return {
          movingPipes: Boolean(parsed.movingPipes),
          headwind: Boolean(parsed.headwind),
          speed: [0.8, 1, 1.2, 1.5, 2].includes(Number(parsed.speed)) ? Number(parsed.speed) : 1,
          gap: [0.8, 1, 1.25].includes(Number(parsed.gap)) ? Number(parsed.gap) : 1,
        };
      }
    } catch {}
    return { ...DEFAULT_CHAOS_CFG };
  })();
  const isChaosActive = () =>
    chaosConfig.movingPipes || chaosConfig.headwind || chaosConfig.speed !== 1 || chaosConfig.gap !== 1;
  let chaosMode = isChaosActive();
  let chaosModalOpen = false;
  let runUsedChaos = chaosMode;
  const saveChaosConfig = () => {
    chaosMode = isChaosActive();
    if (chaosMode) runUsedChaos = true;
    try {
      localStorage.setItem(CHAOS_KEY, JSON.stringify(chaosConfig));
    } catch {}
  };
  const windStreaks = Array.from({ length: 24 }, () => ({
    x: Math.random() * 1400,
    y: 24 + Math.random() * 520,
    len: 36 + Math.random() * 54,
    speed: 480 + Math.random() * 240,
    alpha: 0.2 + Math.random() * 0.25,
  }));

  const MUSIC_KEY = "flappy_bird_music_v1";
  let musicEnabled = false;
  try {
    musicEnabled = localStorage.getItem(MUSIC_KEY) === "true";
  } catch {}
  let musicStep = 0;
  let musicTimer = 0;

  const seasonParticles = Array.from({ length: 28 }, (_, i) => ({
    x: Math.random() * 1400,
    y: Math.random() * 550,
    vx: -25 - Math.random() * 35,
    vy: 28 + Math.random() * 40,
    size: 3 + (i % 4),
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 3,
  }));

  const bgBalloons = [
    { x: 260, y: 110, speed: 12, color: "#f43f5e", stripe: "#fde047" },
    { x: 780, y: 155, speed: 9, color: "#3b82f6", stripe: "#f8fafc" },
  ];
  const bgBirds = [
    { x: 140, y: 95, speed: 24, phase: 0 },
    { x: 420, y: 130, speed: 20, phase: 1.7 },
    { x: 640, y: 80, speed: 28, phase: 3.1 },
  ];

  function updateSeasonButton() {
    const s = SEASONS.find((item) => item.id === seasonMode) || SEASONS[0];
    seasonToggleBtn.textContent = s.icon;
    seasonToggleBtn.title = `Season: ${s.label}`;
  }

  function updatePracticeButton() {
    practiceToggleBtn.style.opacity = practiceMode ? "1" : "0.5";
    practiceToggleBtn.style.borderColor = practiceMode ? "#4ade80" : "rgba(255,255,255,0.45)";
    practiceToggleBtn.title = practiceMode ? "Practice Mode: ON (No Game Over)" : "Practice Mode: OFF";
  }

  function updateChaosButton() {
    chaosMode = isChaosActive();
    chaosToggleBtn.style.opacity = chaosMode ? "1" : "0.5";
    chaosToggleBtn.style.borderColor = chaosMode ? "#f97316" : "rgba(255,255,255,0.45)";
    chaosToggleBtn.title = chaosMode
      ? "Custom Mode: ON (Click to Customize • NO STATS)"
      : "Custom Mode: OFF (Click to Customize • NO STATS)";
  }

  function renderChaosModal() {
    chaosMovingPipesBtn.textContent = `🧱 Moving Pipes: ${chaosConfig.movingPipes ? "ON" : "OFF"}`;
    chaosMovingPipesBtn.classList.toggle("active", chaosConfig.movingPipes);
    chaosWindBtn.textContent = `💨 Headwind: ${chaosConfig.headwind ? "ON" : "OFF"}`;
    chaosWindBtn.classList.toggle("active", chaosConfig.headwind);
    chaosSpeedBtns.forEach((b) => {
      b.classList.toggle("active", parseFloat(b.dataset.chaosSpeed) === chaosConfig.speed);
    });
    chaosGapBtns.forEach((b) => {
      b.classList.toggle("active", parseFloat(b.dataset.chaosGap) === chaosConfig.gap);
    });
  }

  function updateMusicButton() {
    musicToggleBtn.style.opacity = musicEnabled ? "1" : "0.5";
    musicToggleBtn.style.borderColor = musicEnabled ? "#38bdf8" : "rgba(255,255,255,0.45)";
    musicToggleBtn.title = musicEnabled ? "Chiptune Music: ON" : "Chiptune Music: OFF";
  }

  const WEATHER_KEY = "flappy_bird_weather_v1";
  const WEATHER_MODES = [
    { id: "auto", icon: "🔄", label: "Auto (Day/Night Cycle)" },
    { id: "day", icon: "☀️", label: "Day" },
    { id: "sunset", icon: "🌅", label: "Sunset" },
    { id: "night", icon: "🌙", label: "Night" },
    { id: "rain", icon: "🌧️", label: "Rain" },
  ];
  const AUTO_CYCLE = ["day", "sunset", "night", "sunrise"];
  const SUN_STEP_POINTS = 1;
  const CYCLE_POINTS_PER_PHASE = 25;
  let weatherMode = loadWeatherMode();
  const raindrops = Array.from({ length: 65 }, () => ({
    x: Math.random() * 1400,
    y: Math.random() * 600,
    len: 10 + Math.random() * 10,
    speed: 420 + Math.random() * 180,
  }));

  function loadWeatherMode() {
    try {
      const saved = localStorage.getItem(WEATHER_KEY);
      return WEATHER_MODES.some((m) => m.id === saved) ? saved : "auto";
    } catch {
      return "auto";
    }
  }

  function saveWeatherMode(mode) {
    try {
      localStorage.setItem(WEATHER_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }

  function getActiveWeather() {
    if (weatherMode !== "auto") return weatherMode;
    return AUTO_CYCLE[Math.floor(score / CYCLE_POINTS_PER_PHASE) % AUTO_CYCLE.length];
  }

  function updateWeatherButton() {
    const m = WEATHER_MODES.find((item) => item.id === weatherMode) || WEATHER_MODES[0];
    weatherToggleBtn.textContent = m.icon;
    weatherToggleBtn.title = `Weather: ${m.label}`;
  }

  function makeOffscreen(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }

  const PIPE_PALETTES = {
    classic: { stops: ["#4f9a24", "#8ce043", "#73bf2e", "#3d7c17"], stroke: "#264d0e" },
    gold: { stops: ["#b45309", "#fde047", "#eab308", "#854d0e"], stroke: "#713f12" },
    neon: { stops: ["#0e7490", "#67e8f9", "#06b6d4", "#164e63"], stroke: "#a855f7" },
    ice: { stops: ["#64748b", "#f0f9ff", "#bae6fd", "#0284c7"], stroke: "#0369a1" },
    brick: { stops: ["#7f1d1d", "#f87171", "#b91c1c", "#450a0a"], stroke: "#292524" },
    emerald: { stops: ["#047857", "#6ee7b7", "#10b981", "#064e3b"], stroke: "#022c22" },
    lava: { stops: ["#9a3412", "#fdba74", "#ea580c", "#7c2d12"], stroke: "#450a0a" },
    amethyst: { stops: ["#6b21a8", "#d8b4fe", "#9333ea", "#3b0764"], stroke: "#2e1065" },
    obsidian: { stops: ["#1e293b", "#64748b", "#334155", "#0f172a"], stroke: "#020617" },
    sakura: { stops: ["#be185d", "#fbcfe8", "#f472b6", "#831843"], stroke: "#500724" },
    sunset: { stops: ["#c2410c", "#fde047", "#fb7185", "#9d174d"], stroke: "#4c0519" },
    slime: { stops: ["#4d7c0f", "#d9f99d", "#84cc16", "#365314"], stroke: "#1a2e05" },
    silver: { stops: ["#475569", "#f8fafc", "#cbd5e1", "#334155"], stroke: "#1e293b" },
    copper: { stops: ["#9a3412", "#fed7aa", "#c2410c", "#431407"], stroke: "#292524" },
    ocean: { stops: ["#1d4ed8", "#93c5fd", "#2563eb", "#1e3a8a"], stroke: "#172554" },
  };

  function drawPipeBase(tctx, x, y, w, h, stops) {
    const grad = tctx.createLinearGradient(x, 0, x + w, 0);
    grad.addColorStop(0, stops[0]);
    grad.addColorStop(0.25, stops[1]);
    grad.addColorStop(0.6, stops[2]);
    grad.addColorStop(1, stops[3]);
    tctx.fillStyle = grad;
    tctx.fillRect(x, y, w, h);
  }

  function applyPipeTexture(tctx, styleId, x, y, w, h, isCap) {
    if (styleId === "lava") {
      const drawCrack = (pts) => {
        tctx.lineCap = "round";
        tctx.lineJoin = "round";
        tctx.strokeStyle = "#dc2626";
        tctx.lineWidth = 6;
        tctx.beginPath();
        tctx.moveTo(x + pts[0][0], y + pts[0][1]);
        for (let i = 1; i < pts.length; i++) tctx.lineTo(x + pts[i][0], y + pts[i][1]);
        tctx.stroke();
        tctx.strokeStyle = "#f97316";
        tctx.lineWidth = 3.2;
        tctx.stroke();
        tctx.strokeStyle = "#fef08a";
        tctx.lineWidth = 1.4;
        tctx.stroke();
      };
      if (isCap) {
        drawCrack([[8, 6], [22, 14], [38, 8], [56, 18], [66, 10]]);
        tctx.fillStyle = "#f97316";
        tctx.fillRect(x + 2, y + 1, w - 4, 2);
      } else {
        drawCrack([[10, 0], [18, 18], [12, 38], [24, 58], [16, 78], [10, 96]]);
        drawCrack([[44, 0], [36, 22], [50, 44], [38, 68], [46, 96]]);
        drawCrack([[18, 34], [36, 42], [52, 30]]);
      }
      return;
    }

    if (styleId === "brick") {
      tctx.strokeStyle = "rgba(41, 37, 36, 0.65)";
      tctx.lineWidth = 1.6;
      const rowH = isCap ? 13 : 16;
      for (let ry = y + rowH; ry < y + h; ry += rowH) {
        tctx.beginPath();
        tctx.moveTo(x, ry);
        tctx.lineTo(x + w, ry);
        tctx.stroke();
      }
      for (let row = 0, ry = y; ry < y + h; row++, ry += rowH) {
        const offset = (row % 2) * 16;
        for (let vx = x + offset; vx < x + w; vx += 32) {
          tctx.beginPath();
          tctx.moveTo(vx, ry);
          tctx.lineTo(vx, Math.min(y + h, ry + rowH));
          tctx.stroke();
        }
      }
      return;
    }

    if (styleId === "neon") {
      tctx.strokeStyle = "#22d3ee";
      tctx.lineWidth = 1.5;
      tctx.strokeRect(x + 6, y + (isCap ? 4 : 6), w - 12, h - (isCap ? 8 : 12));
      tctx.fillStyle = "#e879f9";
      if (isCap) {
        tctx.fillRect(x + 12, y + h / 2 - 1.5, w - 24, 3);
      } else {
        for (let cy = 14; cy < h; cy += 28) {
          tctx.fillRect(x + 12, y + cy, 18, 2.5);
          tctx.fillRect(x + 36, y + cy + 10, 16, 2.5);
          tctx.fillStyle = "#67e8f9";
          tctx.fillRect(x + 28, y + cy - 2, 4, 6);
          tctx.fillStyle = "#e879f9";
        }
      }
      return;
    }

    if (styleId === "ice") {
      tctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
      tctx.lineWidth = 2;
      tctx.beginPath();
      for (let sx = -10; sx < w + 10; sx += 22) {
        tctx.moveTo(x + sx, y + h);
        tctx.lineTo(x + sx + 16, y);
      }
      tctx.stroke();
      tctx.fillStyle = "rgba(255, 255, 255, 0.45)";
      tctx.fillRect(x + 8, y + 2, 6, h - 4);
      return;
    }

    if (styleId === "gold" || styleId === "silver" || styleId === "copper") {
      // Metallic diagonal sheen + rivets on copper
      tctx.fillStyle = "rgba(255, 255, 255, 0.32)";
      tctx.beginPath();
      tctx.moveTo(x + 10, y);
      tctx.lineTo(x + 22, y);
      tctx.lineTo(x + 14, y + h);
      tctx.lineTo(x + 2, y + h);
      tctx.closePath();
      tctx.fill();

      if (styleId === "copper") {
        tctx.fillStyle = "#fed7aa";
        const rivetRows = isCap ? [y + h / 2] : [y + 16, y + 48, y + 80];
        for (const ry of rivetRows) {
          for (const rx of [x + 8, x + w - 8]) {
            tctx.beginPath();
            tctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
            tctx.fill();
          }
        }
      } else {
        // Horizontal brushed-metal lines
        tctx.fillStyle = "rgba(255, 255, 255, 0.14)";
        for (let ly = y + 4; ly < y + h; ly += 8) {
          tctx.fillRect(x + 4, ly, w - 8, 1);
        }
      }
      return;
    }

    if (styleId === "emerald" || styleId === "amethyst" || styleId === "obsidian") {
      // Faceted crystal / stone shards
      tctx.fillStyle = "rgba(255, 255, 255, 0.16)";
      tctx.beginPath();
      tctx.moveTo(x + 12, y);
      tctx.lineTo(x + 34, y + h * 0.45);
      tctx.lineTo(x + 18, y + h);
      tctx.lineTo(x + 4, y + h * 0.55);
      tctx.closePath();
      tctx.fill();

      tctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
      tctx.lineWidth = 1.2;
      tctx.beginPath();
      tctx.moveTo(x + w - 10, y + 4);
      tctx.lineTo(x + w - 24, y + h * 0.5);
      tctx.lineTo(x + w - 8, y + h - 4);
      tctx.stroke();
      return;
    }

    if (styleId === "sakura") {
      // Cherry blossom petals
      tctx.fillStyle = "#fdf2f8";
      const petals = isCap ? [[16, 12], [44, 10], [58, 16]] : [[14, 16], [42, 32], [22, 54], [48, 72], [18, 86]];
      for (const [px, py] of petals) {
        tctx.beginPath();
        tctx.ellipse(x + px, y + py, 4.5, 2.5, 0.5, 0, Math.PI * 2);
        tctx.fill();
      }
      return;
    }

    if (styleId === "sunset") {
      // Retro synthwave horizontal sun bands
      tctx.fillStyle = "rgba(254, 240, 138, 0.35)";
      const step = isCap ? 6 : 12;
      for (let sy = y + 4; sy < y + h; sy += step) {
        tctx.fillRect(x + 4, sy, w - 8, 2.5);
      }
      return;
    }

    if (styleId === "slime") {
      // Glossy slime bubbles
      tctx.fillStyle = "rgba(236, 252, 203, 0.55)";
      const bubbles = isCap ? [[16, 12, 4], [48, 14, 3.5]] : [[16, 18, 5], [42, 38, 4], [24, 62, 6], [46, 82, 4.5]];
      for (const [bx, by, br] of bubbles) {
        tctx.beginPath();
        tctx.arc(x + bx, y + by, br, 0, Math.PI * 2);
        tctx.fill();
      }
      return;
    }

    if (styleId === "ocean") {
      // Shimmering water ripples & bubbles
      tctx.strokeStyle = "rgba(186, 230, 253, 0.45)";
      tctx.lineWidth = 1.6;
      const step = isCap ? 9 : 18;
      for (let wy = y + 6; wy < y + h - 4; wy += step) {
        tctx.beginPath();
        tctx.moveTo(x + 6, wy);
        tctx.quadraticCurveTo(x + w * 0.35, wy - 4, x + w * 0.5, wy);
        tctx.quadraticCurveTo(x + w * 0.65, wy + 4, x + w - 6, wy);
        tctx.stroke();
      }
      return;
    }

    // Classic: crisp vertical specular highlight strip
    tctx.fillStyle = "rgba(255, 255, 255, 0.28)";
    tctx.fillRect(x + 8, y, 6, h);
    tctx.fillStyle = "rgba(255, 255, 255, 0.14)";
    tctx.fillRect(x + 17, y, 2, h);
  }

  function buildPipeSprites() {
    const styleId = birdStyle?.pipe || "classic";
    const pal = PIPE_PALETTES[styleId] || PIPE_PALETTES.classic;
    const baseStops =
      styleId === "lava" ? ["#1c1917", "#44403c", "#292524", "#0c0a09"] : pal.stops;
    const strokeCol = styleId === "lava" ? "#7c2d12" : pal.stroke;

    pipeBodySprite = makeOffscreen(68, 96);
    const pctx = pipeBodySprite.getContext("2d");
    drawPipeBase(pctx, 2, 0, 64, 96, baseStops);
    applyPipeTexture(pctx, styleId, 2, 0, 64, 96, false);
    pctx.fillStyle = strokeCol;
    pctx.fillRect(0, 0, 3, 96);
    pctx.fillRect(65, 0, 3, 96);

    pipeCapSprite = makeOffscreen(76, 30);
    const capCtx = pipeCapSprite.getContext("2d");
    drawPipeBase(capCtx, 2, 2, 72, 26, baseStops);
    applyPipeTexture(capCtx, styleId, 2, 2, 72, 26, true);
    capCtx.strokeStyle = strokeCol;
    capCtx.lineWidth = 2.5;
    capCtx.strokeRect(2, 2, 72, 26);
  }

  function buildStaticSprites() {
    if (!cloudSprite) {
      cloudSprite = makeOffscreen(84, 58);
      const cctx = cloudSprite.getContext("2d");
      cctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      cctx.beginPath();
      cctx.arc(22, 30, 18, 0, Math.PI * 2);
      cctx.arc(40, 24, 22, 0, Math.PI * 2);
      cctx.arc(60, 30, 18, 0, Math.PI * 2);
      cctx.arc(40, 38, 18, 0, Math.PI * 2);
      cctx.fill();
    }

    if (!cityTileCanvas) {
      cityTileCanvas = makeOffscreen(160, 96);
      const bctx = cityTileCanvas.getContext("2d");
      const buildings = [
        { w: 28, h: 68 },
        { w: 22, h: 46 },
        { w: 34, h: 86 },
        { w: 24, h: 54 },
        { w: 30, h: 74 },
        { w: 22, h: 42 },
      ];
      bctx.fillStyle = "#9bd9c7";
      let cx = 0;
      for (const b of buildings) {
        bctx.fillRect(cx, 96 - b.h, b.w - 2, b.h);
        cx += b.w;
      }

      // Bake bushes into the tile so zero arc() calls run per frame
      bctx.fillStyle = "#76c893";
      bctx.beginPath();
      for (let bx = 0; bx <= 160; bx += 40) {
        bctx.moveTo(bx + 24, 96);
        bctx.arc(bx, 96, 24, 0, Math.PI, true);
      }
      bctx.fill();
    }

    if (!groundTileCanvas) {
      groundTileCanvas = makeOffscreen(240, GROUND_HEIGHT);
      const gctx = groundTileCanvas.getContext("2d");
      gctx.fillStyle = "#73bf2e";
      gctx.fillRect(0, 0, 240, 18);
      gctx.fillStyle = "#9ce659";
      gctx.beginPath();
      for (let x = 0; x < 240; x += 24) {
        gctx.moveTo(x, 18);
        gctx.lineTo(x + 12, 0);
        gctx.lineTo(x + 20, 0);
        gctx.lineTo(x + 8, 18);
      }
      gctx.fill();
      gctx.fillStyle = "#ded895";
      gctx.fillRect(0, 18, 240, GROUND_HEIGHT - 18);
      gctx.fillStyle = "#543847";
      gctx.fillRect(0, 0, 240, 3);
      gctx.fillRect(0, 17, 240, 2);
    }

    if (!pipeBodySprite || !pipeCapSprite) {
      buildPipeSprites();
    }
  }

  function makeGradientSky(stops) {
    const c = makeOffscreen(1, PLAYABLE_HEIGHT);
    const sctx = c.getContext("2d");
    const grad = sctx.createLinearGradient(0, 0, 0, PLAYABLE_HEIGHT);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 1, PLAYABLE_HEIGHT);
    return c;
  }

  function buildGradients() {
    buildStaticSprites();
    skyCanvases.day = makeGradientSky([
      [0, "#4ec0ca"],
      [0.72, "#87e0e8"],
      [1, "#d8f6d3"],
    ]);
    skyCanvases.sunset = makeGradientSky([
      [0, "#3b1d5e"],
      [0.45, "#b84a62"],
      [0.82, "#f59e56"],
      [1, "#fde68a"],
    ]);
    skyCanvases.sunrise = makeGradientSky([
      [0, "#1e3a8a"],
      [0.38, "#db2777"],
      [0.72, "#fb923c"],
      [1, "#fef08a"],
    ]);
    skyCanvases.rain = makeGradientSky([
      [0, "#1e293b"],
      [0.65, "#475569"],
      [1, "#94a3b8"],
    ]);

    // Night sky with pre-rendered twinkling stars
    const night = makeOffscreen(Math.max(400, WIDTH), PLAYABLE_HEIGHT);
    const nctx = night.getContext("2d");
    const nGrad = nctx.createLinearGradient(0, 0, 0, PLAYABLE_HEIGHT);
    nGrad.addColorStop(0, "#090d1f");
    nGrad.addColorStop(0.65, "#172554");
    nGrad.addColorStop(1, "#1e3a5f");
    nctx.fillStyle = nGrad;
    nctx.fillRect(0, 0, night.width, PLAYABLE_HEIGHT);

    // Crescent moon
    nctx.fillStyle = "#fef08a";
    nctx.beginPath();
    nctx.arc(night.width * 0.78, 78, 22, 0, Math.PI * 2);
    nctx.fill();
    nctx.fillStyle = "#0e1736";
    nctx.beginPath();
    nctx.arc(night.width * 0.78 + 8, 72, 19, 0, Math.PI * 2);
    nctx.fill();

    // Stars
    for (let i = 0; i < 65; i++) {
      const sx = ((i * 197 + 43) % 997) / 997 * night.width;
      const sy = ((i * 313 + 19) % 503) / 503 * (PLAYABLE_HEIGHT * 0.78);
      const sr = (i % 3 === 0) ? 1.8 : 1.1;
      nctx.fillStyle = i % 4 === 0 ? "rgba(254, 240, 138, 0.9)" : "rgba(255, 255, 255, 0.85)";
      nctx.fillRect(sx, sy, sr, sr);
    }
    skyCanvases.night = night;
  }

  function resizeGameCanvas() {
    const winW = Math.max(320, window.innerWidth);
    const winH = Math.max(320, window.innerHeight);
    const renderScale = Math.min(1, 600 / winH);
    WIDTH = Math.round(winW * renderScale);
    HEIGHT = Math.round(winH * renderScale);
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    PLAYABLE_HEIGHT = Math.max(280, HEIGHT - GROUND_HEIGHT);
    BIRD_X = Math.max(96, Math.min(220, WIDTH * 0.22));
    buildGradients();
    if (bird) {
      bird.x = BIRD_X;
      if (state === "READY") {
        bird.y = PLAYABLE_HEIGHT * 0.46;
      } else {
        bird.y = Math.min(PLAYABLE_HEIGHT - BIRD_RADIUS, bird.y);
      }
    }
  }

  // Physics constants (tuned per-second for frame-rate independence)
  const GRAVITY = 1550;
  const FLAP_VELOCITY = -450;
  const MAX_FALL_SPEED = 650;
  const PIPE_SPEED = 155;
  const PIPE_WIDTH = 64;
  const PIPE_GAP = 148;
  const PIPE_SPAWN_INTERVAL = 1.55; // seconds
  const BIRD_RADIUS = 16;

  const STORAGE_KEY = "flappy_bird_best_score_v1";
  const HISTORY_KEY = "flappy_bird_history_v1";
  const DISPLAY_BASE_KEY = "flappy_bird_display_base_v1";
  const CLICKS_KEY = "flappy_bird_total_clicks_v1";
  const MAX_HISTORY = 500;
  let chartRange = "10"; // "10" | "25" | "50" | "all"

  // Game state
  let state = "READY"; // "READY" | "PLAYING" | "GAME_OVER"
  let score = 0;
  let skyCycleScore = 0;
  let skyAnimTime = 0;
  let bestScore = loadBestScore();
  let totalClicks = loadTotalClicks();
  let scoreHistory = loadHistory();
  let displayBaseCount = loadDisplayBase(scoreHistory.length);
  let chartOpen = false;
  let zoomAll = false;
  let hoverIndex = null;
  let viewEnd = 0;
  let pipes = [];
  let spawnTimer = 0;
  let groundOffset = 0;
  let cloudOffset = 0;
  let cityOffset = 0;
  let flashAlpha = 0;
  let shakeTime = 0;
  let gameOverLockTimer = 0;
  let lastTime = 0;
  let fpsFrames = 0;
  let fpsTimer = 0;
  let currentFps = 60;
  const FPS_OPTIONS = [30, 60, 90];
  let targetFps = 60;
  let rafId = null;
  let timerId = null;
  let nextFrameAt = 0;
  const SOUND_PACK_KEY = "flappy_bird_sound_pack_v1";
  const SCORE_PACK_KEY = "flappy_bird_score_pack_v1";
  const SOUND_PACKS = [
    { id: "classic", name: "🐦 Classic", desc: "Soft arcade flap" },
    { id: "metal", name: "🔩 Metal", desc: "Metallic spring clink" },
    { id: "slime", name: "🟢 Slime", desc: "Squishy bubble bounce" },
    { id: "retro", name: "👾 8-Bit", desc: "Chiptune square blip" },
    { id: "scifi", name: "🛸 Sci-Fi", desc: "Laser pew sweep" },
    { id: "wood", name: "🪵 Zen Wood", desc: "Warm wood tap" },
    { id: "mechanical", name: "⌨️ Mechanical", desc: "Crisp tactile key click" },
    { id: "bubble", name: "🫧 Pop", desc: "Clean water bubble" },
    { id: "feather", name: "🪶 Feather", desc: "Soft airy whoosh" },
    { id: "spring", name: "🌀 Boing", desc: "Bouncy cartoon spring" },
    { id: "ice", name: "🧊 Ice", desc: "Crisp glassy clink" },
    { id: "drum", name: "🥁 Kick", desc: "Punchy soft thump" },
    { id: "zap", name: "⚡ Zap", desc: "Snappy electric spark" },
    { id: "kalimba", name: "🎶 Kalimba", desc: "Warm thumb pluck" },
    { id: "rubber", name: "🎈 Squeak", desc: "Playful rubber chirp" },
    { id: "crystal", name: "🔮 Crystal", desc: "High chime tap" },
    { id: "snap", name: "🫰 Finger Snap", desc: "Sharp woody snap" },
    { id: "marble", name: "⚪ Marble", desc: "Glass marble clack" },
    { id: "bamboo", name: "🎋 Bamboo", desc: "Hollow zen knock" },
    { id: "spark", name: "✨ Spark", desc: "Tiny bright twinkle" },
    { id: "bass", name: "🔊 Sub Bass", desc: "Deep smooth punch" },
    { id: "cork", name: "🍾 Cork Pop", desc: "Crisp bottle pop" },
    { id: "typewriter", name: "📝 Typewriter", desc: "Vintage key clack" },
    { id: "bell", name: "🛎️ Desk Bell", desc: "Quick hotel ding" },
    { id: "water", name: "💧 Droplet", desc: "Pure water plink" },
    { id: "laser2", name: "🔫 Pew", desc: "Arcade mini blaster" },
    { id: "flute", name: "🪈 Flute", desc: "Soft airy chirp" },
    { id: "bongo", name: "🪘 Bongo", desc: "Tight hand drum" },
    { id: "tick", name: "⏱️ Watch Tick", desc: "Crisp Swiss tick" },
    { id: "whoosh", name: "💨 Whoosh", desc: "Smooth air puff" },
    { id: "chimeflap", name: "🎵 Mini Note", desc: "Clean musical pluck" },
  ];

  const SCORE_PACKS = [
    { id: "chime", name: "✨ Arcade Chime", desc: "Bright two-tone bell" },
    { id: "coin", name: "🪙 Coin Ding", desc: "Crisp gold coin ping" },
    { id: "crystal_chord", name: "💎 Crystal Chord", desc: "High shimmering chord" },
    { id: "levelup", name: "🚀 Level Up", desc: "3-note rising synth" },
    { id: "bubble_double", name: "🫧 Double Pop", desc: "Double water pop" },
    { id: "steel", name: "🔔 Steel Bell", desc: "Resonant iron ring" },
    { id: "harp", name: "🎻 Harp", desc: "Golden ascending gliss" },
    { id: "marimba", name: "🪘 Marimba", desc: "Warm wooden pluck" },
    { id: "piano", name: "🎹 Piano", desc: "Bright major chord" },
    { id: "arcade", name: "🕹️ Power Up", desc: "4-note 8-bit arpeggio" },
    { id: "laser", name: "⚡ Plasma", desc: "Futuristic harmonic ping" },
    { id: "emerald", name: "💚 Emerald", desc: "Sparkling high triad" },
    { id: "raindrop", name: "💧 Raindrop", desc: "Pure water droplet" },
    { id: "brass", name: "🎺 Fanfare", desc: "Punchy brass fifth" },
    { id: "slimepop", name: "🟢 Slime Bloop", desc: "Juicy resonant bloop" },
    { id: "windchime", name: "🎐 Wind Chime", desc: "Airy pentatonic shimmer" },
    { id: "zen", name: "🧘 Zen Bowl", desc: "Warm singing bowl" },
    { id: "mario", name: "🍄 1-Up", desc: "Rising 5-note victory" },
    { id: "diamond", name: "💠 Diamond", desc: "Ultra-bright octave ping" },
    { id: "sparkle", name: "🌟 Starlight", desc: "Twinkling 3-note chime" },
    { id: "xylophone", name: "🎼 Xylophone", desc: "Crisp toy xylophone" },
    { id: "gong", name: "🥁 Mini Gong", desc: "Warm metallic shimmer" },
    { id: "cyber", name: "🤖 Cyber Ping", desc: "Clean digital confirm" },
    { id: "flute2", name: "🎶 Flute Duo", desc: "Sweet harmonic fifth" },
    { id: "champagne", name: "🥂 Toast", desc: "Clinking crystal glasses" },
    { id: "gem", name: "💍 Gem Pickup", desc: "Fast triple sparkle" },
    { id: "power", name: "⚡ Charge", desc: "Energetic synth rise" },
    { id: "celesta", name: "🎹 Celesta", desc: "Dreamy music-box notes" },
    { id: "trill", name: "🐦 Bird Trill", desc: "Happy double chirp" },
    { id: "chord", name: "🎸 Strum", desc: "Warm arpeggiated chord" },
    { id: "dingdong", name: "🚪 Doorbell", desc: "Classic two-note ding-dong" },
  ];

  const BIRD_STYLE_KEY = "flappy_bird_style_v1";
  const BODY_COLORS = ["#f7d51d", "#ef4444", "#38bdf8", "#22c55e", "#a855f7", "#ec4899", "#1e293b", "#f8fafc"];
  const WING_COLORS = ["#ffffff", "#fde047", "#67e8f9", "#f9a8d4", "#86efac", "#fdba74"];
  const BEAK_COLORS = ["#f97316", "#eab308", "#dc2626", "#06b6d4"];
  const HATS = [
    { id: "none", label: "None" },
    { id: "crown", label: "👑 Crown" },
    { id: "tophat", label: "🎩 Top Hat" },
    { id: "cap", label: "🧢 Cap" },
    { id: "bow", label: "🎀 Bow" },
    { id: "shades", label: "😎 Shades" },
    { id: "horns", label: "😈 Horns" },
    { id: "halo", label: "😇 Halo" },
  ];
  const TRAILS = [
    { id: "none", label: "None" },
    { id: "sparkle", label: "✨ Sparkles" },
    { id: "fire", label: "🔥 Fire" },
    { id: "rainbow", label: "🌈 Rainbow" },
    { id: "bubble", label: "🫧 Bubbles" },
    { id: "hearts", label: "💖 Hearts" },
    { id: "lightning", label: "⚡ Lightning" },
    { id: "snow", label: "❄️ Snow" },
    { id: "slime", label: "🟢 Slime" },
    { id: "smoke", label: "💨 Smoke" },
    { id: "confetti", label: "🎉 Confetti" },
    { id: "matrix", label: "🟩 Cyber" },
    { id: "sakura", label: "🌸 Sakura" },
    { id: "galaxy", label: "🌌 Galaxy" },
    { id: "feather", label: "🪶 Feathers" },
  ];
  const PIPE_STYLES = [
    { id: "classic", label: "🟢 Classic" },
    { id: "gold", label: "🪙 Gold" },
    { id: "neon", label: "⚡ Neon" },
    { id: "ice", label: "🧊 Ice" },
    { id: "brick", label: "🧱 Brick" },
    { id: "emerald", label: "💚 Emerald" },
    { id: "lava", label: "🌋 Lava" },
    { id: "amethyst", label: "🔮 Amethyst" },
    { id: "obsidian", label: "🖤 Obsidian" },
    { id: "sakura", label: "🌸 Sakura" },
    { id: "sunset", label: "🌅 Sunset" },
    { id: "slime", label: "🧪 Slime" },
    { id: "silver", label: "🥈 Silver" },
    { id: "copper", label: "🥉 Copper" },
    { id: "ocean", label: "🌊 Ocean" },
  ];

  const GHOST_KEY = "flappy_bird_best_ghost_v1";
  const GHOST_ENABLED_KEY = "flappy_bird_ghost_enabled_v1";
  const REPLAY_KEY = "flappy_bird_best_replay_v1";
  const LAST_REPLAY_KEY = "flappy_bird_last_replay_v1";
  let ghostEnabled = loadGhostEnabled();
  let bestGhostSamples = loadGhostSamples();
  let bestReplay = loadBestReplay();
  let lastReplay = loadLastReplay();
  let replaySource = "best"; // "best" | "last"
  let currentRunSamples = [];
  let currentRunPipes = [];
  let runTime = 0;
  let ghostSampleTimer = 0;
  let ghostCursor = 0;

  let replayOpen = false;
  let replayPlaying = true;
  let replaySpeed = 1;
  let replayTime = 0;
  let replay3D = false;
  let replayFirstPerson = false;
  let replayCamYaw = 0;
  let replayCamPitch = 0;
  let replayDragging = false;
  let replayDragStartX = 0;
  let replayDragStartY = 0;
  let replayDragStartYaw = 0;
  let replayDragStartPitch = 0;

  let paused = false;
  let resumeCountdown = 0;
  let runStartBest = 0;
  let newBestAnnounced = false;
  let newBestBannerTimer = 0;
  let birdSmileTimer = 0;
  let birdPanic = false;

  const ALL_SOUNDS = [...SOUND_PACKS, ...SCORE_PACKS];

  let muted = false;
  let scoreMuted = false;
  let soundModalOpen = false;
  let soundTarget = "flap"; // "flap" | "score"
  let shopOpen = false;
  let soundPack = loadPack(SOUND_PACK_KEY, ALL_SOUNDS, "classic");
  let scorePack = loadPack(SCORE_PACK_KEY, ALL_SOUNDS, "chime");
  let birdStyle = loadBirdStyle();
  let trailTimer = 0;
  let rainbowHue = 0;
  let sparkles = [];

  const bird = {
    x: BIRD_X,
    y: PLAYABLE_HEIGHT * 0.46,
    vy: 0,
    rotation: 0,
    wingPhase: 0,
  };

  // Pre-generated decorative clouds
  const clouds = [
    { x: 50, y: 85, scale: 0.9 },
    { x: 195, y: 55, scale: 1.1 },
    { x: 330, y: 110, scale: 0.8 },
  ];

  // Web Audio synthesizer (no external assets required)
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function loadPack(key, list, fallback) {
    try {
      const saved = localStorage.getItem(key);
      return list.some((p) => p.id === saved) ? saved : fallback;
    } catch {
      return fallback;
    }
  }

  function savePack(key, id) {
    try {
      localStorage.setItem(key, id);
    } catch {
      // Ignore storage errors
    }
  }

  function loadBirdStyle() {
    const defaults = {
      body: "#f7d51d",
      wing: "#ffffff",
      beak: "#f97316",
      hat: "none",
      trail: "none",
      pipe: "classic",
    };
    try {
      const raw = localStorage.getItem(BIRD_STYLE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return { ...defaults, ...(parsed && typeof parsed === "object" ? parsed : {}) };
    } catch {
      return defaults;
    }
  }

  function saveBirdStyle(style) {
    try {
      localStorage.setItem(BIRD_STYLE_KEY, JSON.stringify(style));
    } catch {
      // Ignore storage errors
    }
  }

  function playSimpleOsc(type, f1, f2, duration, vol, delay = 0) {
    const t0 = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, t0);
    if (f2 !== f1) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t0 + duration);
    }
    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.01);
  }

  function playSlimeSound(type) {
    const now = audioCtx.currentTime;

    if (type === "flap") {
      // Squishy slime bounce + wet bubble pop
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.09);

      filter.type = "lowpass";
      filter.Q.setValueAtTime(8, now);
      filter.frequency.setValueAtTime(360, now);
      filter.frequency.exponentialRampToValueAtTime(1400, now + 0.09);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.12);

      playSimpleOsc("sine", 460, 820, 0.07, 0.16, 0.035);
    } else if (type === "hit") {
      // Loud wet splat wobble
      const osc = audioCtx.createOscillator();
      const filter = audioCtx.createBiquadFilter();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.24);

      filter.type = "lowpass";
      filter.Q.setValueAtTime(6, now);
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.exponentialRampToValueAtTime(140, now + 0.24);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.27);
    }
  }

  function playMetalSound(type) {
    if (type === "flap") {
      // Metallic spring / clink
      playSimpleOsc("triangle", 520, 780, 0.07, 0.12, 0);
      playSimpleOsc("sine", 1420, 1180, 0.09, 0.08, 0);
    } else if (type === "score") {
      // Resonant anvil / steel bell ring (inharmonic partials)
      playSimpleOsc("sine", 1046.5, 1046.5, 0.34, 0.15, 0);
      playSimpleOsc("sine", 1568 * 1.07, 1568 * 1.07, 0.3, 0.1, 0);
      playSimpleOsc("triangle", 2637, 2637, 0.22, 0.06, 0.04);
    } else if (type === "hit") {
      // Heavy iron pipe clang
      playSimpleOsc("square", 190, 120, 0.28, 0.14, 0);
      playSimpleOsc("sine", 467, 430, 0.36, 0.18, 0);
      playSimpleOsc("sine", 783, 720, 0.3, 0.1, 0);
    }
  }

  const SCORE_RECIPES = {
    coin: [
      ["square", 987.77, 987.77, 0.06, 0.09, 0],
      ["square", 1318.51, 1318.51, 0.2, 0.09, 0.06],
    ],
    crystal_chord: [
      ["sine", 1318.51, 1318.51, 0.2, 0.12, 0],
      ["sine", 1661.22, 1661.22, 0.22, 0.1, 0.04],
      ["triangle", 2637.02, 2637.02, 0.24, 0.07, 0.08],
    ],
    levelup: [
      ["triangle", 523.25, 523.25, 0.08, 0.14, 0],
      ["triangle", 659.25, 659.25, 0.08, 0.14, 0.06],
      ["triangle", 783.99, 1046.5, 0.16, 0.15, 0.12],
    ],
    bubble_double: [
      ["sine", 280, 620, 0.08, 0.18, 0],
      ["sine", 420, 940, 0.12, 0.18, 0.06],
    ],
    steel: [
      ["sine", 1046.5, 1046.5, 0.34, 0.15, 0],
      ["sine", 1568 * 1.07, 1568 * 1.07, 0.3, 0.1, 0],
      ["triangle", 2637, 2637, 0.22, 0.06, 0.04],
    ],
    harp: [
      ["sine", 523.25, 523.25, 0.18, 0.12, 0],
      ["sine", 659.25, 659.25, 0.18, 0.12, 0.04],
      ["sine", 783.99, 783.99, 0.22, 0.13, 0.08],
      ["sine", 1046.5, 1046.5, 0.28, 0.14, 0.12],
    ],
    marimba: [
      ["triangle", 587.33, 587.33, 0.1, 0.16, 0],
      ["sine", 880, 880, 0.14, 0.14, 0.065],
    ],
    piano: [
      ["triangle", 523.25, 523.25, 0.22, 0.12, 0],
      ["triangle", 659.25, 659.25, 0.22, 0.11, 0],
      ["triangle", 783.99, 783.99, 0.24, 0.1, 0],
    ],
    arcade: [
      ["square", 523.25, 523.25, 0.05, 0.08, 0],
      ["square", 659.25, 659.25, 0.05, 0.08, 0.045],
      ["square", 783.99, 783.99, 0.05, 0.08, 0.09],
      ["square", 1046.5, 1046.5, 0.16, 0.09, 0.135],
    ],
    laser: [
      ["sine", 1200, 1800, 0.08, 0.12, 0],
      ["triangle", 1800, 2400, 0.12, 0.09, 0.04],
    ],
    emerald: [
      ["sine", 1174.66, 1174.66, 0.14, 0.12, 0],
      ["sine", 1479.98, 1479.98, 0.16, 0.11, 0.045],
      ["sine", 1760, 1760, 0.22, 0.12, 0.09],
    ],
    raindrop: [
      ["sine", 700, 1450, 0.09, 0.16, 0],
      ["sine", 1450, 1450, 0.12, 0.06, 0.07],
    ],
    brass: [
      ["sawtooth", 392, 392, 0.09, 0.08, 0],
      ["sawtooth", 587.33, 587.33, 0.2, 0.1, 0.075],
    ],
    slimepop: [
      ["sine", 240, 580, 0.07, 0.18, 0],
      ["sine", 340, 820, 0.1, 0.18, 0.055],
    ],
    windchime: [
      ["sine", 1046.5, 1046.5, 0.25, 0.1, 0],
      ["sine", 1318.51, 1318.51, 0.25, 0.09, 0.04],
      ["sine", 1567.98, 1567.98, 0.28, 0.09, 0.08],
    ],
    zen: [
      ["sine", 432, 432, 0.42, 0.14, 0],
      ["sine", 864, 864, 0.35, 0.05, 0.02],
    ],
    mario: [
      ["square", 659.25, 659.25, 0.05, 0.07, 0],
      ["square", 783.99, 783.99, 0.05, 0.07, 0.05],
      ["square", 1318.51, 1318.51, 0.05, 0.07, 0.1],
      ["square", 1046.5, 1046.5, 0.05, 0.07, 0.15],
      ["square", 1567.98, 1567.98, 0.14, 0.08, 0.2],
    ],
    diamond: [
      ["sine", 1567.98, 1567.98, 0.16, 0.12, 0],
      ["sine", 3135.96, 3135.96, 0.22, 0.07, 0.03],
    ],
    sparkle: [
      ["triangle", 1046.5, 1046.5, 0.08, 0.11, 0],
      ["triangle", 1567.98, 1567.98, 0.09, 0.1, 0.045],
      ["sine", 2093, 2093, 0.18, 0.1, 0.09],
    ],
    xylophone: [
      ["sine", 1046.5, 1046.5, 0.09, 0.15, 0],
      ["sine", 1318.51, 1318.51, 0.12, 0.15, 0.06],
    ],
    gong: [
      ["sine", 392, 385, 0.45, 0.15, 0],
      ["triangle", 587.33, 575, 0.38, 0.07, 0.02],
    ],
    cyber: [
      ["square", 880, 1320, 0.06, 0.08, 0],
      ["sine", 1760, 1760, 0.14, 0.1, 0.05],
    ],
    flute2: [
      ["sine", 783.99, 783.99, 0.12, 0.13, 0],
      ["sine", 1174.66, 1174.66, 0.18, 0.12, 0.07],
    ],
    champagne: [
      ["sine", 1864.66, 1864.66, 0.26, 0.1, 0],
      ["sine", 2489.02, 2489.02, 0.24, 0.06, 0.025],
    ],
    gem: [
      ["sine", 987.77, 987.77, 0.06, 0.13, 0],
      ["sine", 1318.51, 1318.51, 0.06, 0.13, 0.04],
      ["sine", 1975.53, 1975.53, 0.14, 0.12, 0.08],
    ],
    power: [
      ["sawtooth", 440, 880, 0.09, 0.08, 0],
      ["triangle", 880, 1760, 0.14, 0.11, 0.06],
    ],
    celesta: [
      ["sine", 1318.51, 1318.51, 0.18, 0.12, 0],
      ["sine", 1975.53, 1975.53, 0.22, 0.09, 0.05],
    ],
    trill: [
      ["sine", 1200, 1700, 0.055, 0.13, 0],
      ["sine", 1400, 2100, 0.08, 0.13, 0.055],
    ],
    chord: [
      ["triangle", 440, 440, 0.22, 0.1, 0],
      ["triangle", 554.37, 554.37, 0.22, 0.09, 0.03],
      ["triangle", 659.25, 659.25, 0.24, 0.09, 0.06],
      ["triangle", 880, 880, 0.26, 0.09, 0.09],
    ],
    dingdong: [
      ["sine", 880, 880, 0.14, 0.15, 0],
      ["sine", 659.25, 659.25, 0.24, 0.15, 0.11],
    ],
    chime: [
      ["sine", 987.77, 987.77, 0.08, 0.16, 0],
      ["sine", 1318.51, 1318.51, 0.22, 0.17, 0.065],
      ["triangle", 1975.53, 1975.53, 0.19, 0.07, 0.065],
    ],
  };

  function playScorePackSound() {
    const notes = SCORE_RECIPES[scorePack] || SCORE_RECIPES.chime;
    for (const [wave, f1, f2, dur, vol, delay] of notes) {
      playSimpleOsc(wave, f1, f2, dur, vol, delay);
    }
  }

  const FLAP_RECIPES = {
    retro: { flap: [["square", 260, 520, 0.08, 0.09, 0]], hit: [["sawtooth", 220, 48, 0.24, 0.14, 0]] },
    scifi: { flap: [["sawtooth", 740, 260, 0.09, 0.08, 0]], hit: [["sawtooth", 420, 45, 0.28, 0.15, 0]] },
    wood: { flap: [["sine", 380, 240, 0.07, 0.14, 0]], hit: [["triangle", 140, 65, 0.18, 0.22, 0]] },
    mechanical: {
      flap: [["square", 1400, 420, 0.028, 0.09, 0], ["triangle", 620, 220, 0.035, 0.1, 0.01]],
      hit: [["sawtooth", 180, 60, 0.18, 0.18, 0]],
    },
    bubble: { flap: [["sine", 320, 760, 0.07, 0.17, 0]], hit: [["sine", 240, 80, 0.16, 0.2, 0]] },
    feather: { flap: [["sine", 220, 390, 0.09, 0.09, 0]], hit: [["triangle", 150, 55, 0.18, 0.18, 0]] },
    spring: {
      flap: [["sine", 220, 640, 0.07, 0.15, 0], ["sine", 640, 380, 0.07, 0.11, 0.05]],
      hit: [["sawtooth", 260, 75, 0.24, 0.18, 0]],
    },
    ice: {
      flap: [["sine", 1600, 1200, 0.06, 0.1, 0], ["triangle", 2200, 1800, 0.05, 0.06, 0]],
      hit: [["square", 520, 140, 0.18, 0.12, 0]],
    },
    drum: { flap: [["sine", 155, 48, 0.09, 0.24, 0]], hit: [["sine", 110, 35, 0.22, 0.28, 0]] },
    zap: { flap: [["sawtooth", 980, 180, 0.07, 0.09, 0]], hit: [["sawtooth", 340, 40, 0.25, 0.16, 0]] },
    kalimba: {
      flap: [["sine", 587.33, 587.33, 0.11, 0.15, 0], ["triangle", 1174.66, 1174.66, 0.07, 0.06, 0]],
      hit: [["triangle", 160, 70, 0.2, 0.2, 0]],
    },
    rubber: { flap: [["triangle", 460, 920, 0.065, 0.13, 0]], hit: [["sawtooth", 280, 90, 0.2, 0.16, 0]] },
    crystal: {
      flap: [["sine", 1318.51, 1567.98, 0.08, 0.1, 0]],
      hit: [["triangle", 320, 95, 0.2, 0.16, 0]],
    },
    snap: {
      flap: [["triangle", 1900, 520, 0.025, 0.15, 0], ["sine", 900, 300, 0.03, 0.1, 0]],
      hit: [["sawtooth", 180, 55, 0.2, 0.18, 0]],
    },
    marble: {
      flap: [["sine", 1480, 1180, 0.045, 0.13, 0], ["sine", 2200, 1700, 0.035, 0.06, 0]],
      hit: [["triangle", 260, 80, 0.18, 0.18, 0]],
    },
    bamboo: {
      flap: [["sine", 510, 390, 0.055, 0.16, 0]],
      hit: [["triangle", 170, 75, 0.18, 0.2, 0]],
    },
    spark: {
      flap: [["sine", 1760, 2480, 0.05, 0.09, 0]],
      hit: [["sawtooth", 260, 60, 0.2, 0.16, 0]],
    },
    bass: {
      flap: [["sine", 120, 42, 0.1, 0.26, 0]],
      hit: [["sine", 85, 28, 0.26, 0.3, 0]],
    },
    cork: {
      flap: [["sine", 260, 920, 0.055, 0.19, 0]],
      hit: [["sine", 190, 60, 0.18, 0.2, 0]],
    },
    typewriter: {
      flap: [["square", 1700, 640, 0.02, 0.09, 0], ["triangle", 420, 180, 0.03, 0.11, 0.008]],
      hit: [["sawtooth", 160, 50, 0.2, 0.18, 0]],
    },
    bell: {
      flap: [["sine", 2093, 2093, 0.11, 0.09, 0]],
      hit: [["triangle", 320, 90, 0.2, 0.18, 0]],
    },
    water: {
      flap: [["sine", 540, 1180, 0.065, 0.16, 0]],
      hit: [["sine", 260, 90, 0.18, 0.18, 0]],
    },
    laser2: {
      flap: [["square", 880, 240, 0.065, 0.08, 0]],
      hit: [["sawtooth", 380, 50, 0.24, 0.15, 0]],
    },
    flute: {
      flap: [["sine", 659.25, 880, 0.08, 0.12, 0]],
      hit: [["triangle", 200, 65, 0.2, 0.18, 0]],
    },
    bongo: {
      flap: [["sine", 260, 145, 0.075, 0.22, 0]],
      hit: [["sine", 140, 55, 0.2, 0.24, 0]],
    },
    tick: {
      flap: [["square", 2400, 1200, 0.016, 0.07, 0]],
      hit: [["sawtooth", 190, 55, 0.2, 0.18, 0]],
    },
    whoosh: {
      flap: [["triangle", 180, 420, 0.09, 0.1, 0]],
      hit: [["sawtooth", 170, 50, 0.22, 0.18, 0]],
    },
    chimeflap: {
      flap: [["sine", 783.99, 783.99, 0.08, 0.13, 0]],
      hit: [["triangle", 200, 60, 0.2, 0.18, 0]],
    },
    classic: { flap: [["sine", 320, 560, 0.1, 0.14, 0]], hit: [["sawtooth", 170, 55, 0.23, 0.22, 0]] },
  };

  function playSoundById(id, eventType = "flap") {
    if (eventType === "hit") {
      if (id === "metal") {
        playMetalSound("hit");
        return;
      }
      if (id === "slime") {
        playSlimeSound("hit");
        return;
      }
      const hitRecipe = FLAP_RECIPES[id]?.hit || FLAP_RECIPES.classic.hit;
      for (const [wave, f1, f2, dur, vol, delay] of hitRecipe) {
        playSimpleOsc(wave, f1, f2, dur, vol, delay);
      }
      return;
    }

    if (id === "metal") {
      playMetalSound("flap");
      return;
    }
    if (id === "slime") {
      playSlimeSound("flap");
      return;
    }
    if (SCORE_RECIPES[id]) {
      for (const [wave, f1, f2, dur, vol, delay] of SCORE_RECIPES[id]) {
        playSimpleOsc(wave, f1, f2, dur, vol, delay);
      }
      return;
    }
    const recipe = FLAP_RECIPES[id] || FLAP_RECIPES.classic;
    for (const [wave, f1, f2, dur, vol, delay] of recipe.flap) {
      playSimpleOsc(wave, f1, f2, dur, vol, delay);
    }
  }

  function playTone(type) {
    if (muted) return;
    if (type === "score" && scoreMuted) return;
    ensureAudio();
    if (!audioCtx) return;

    if (type === "score") {
      playSoundById(scorePack, "score");
    } else if (type === "hit") {
      playSoundById(soundPack, "hit");
    } else {
      playSoundById(soundPack, "flap");
    }
  }

  function loadBestScore() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? Math.max(0, parseInt(saved, 10) || 0) : 0;
    } catch {
      return 0;
    }
  }

  function saveBestScore(value) {
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
  }

  function loadGhostEnabled() {
    try {
      const saved = localStorage.getItem(GHOST_ENABLED_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  }

  function saveGhostEnabled(val) {
    try {
      localStorage.setItem(GHOST_ENABLED_KEY, String(val));
    } catch {
      // Ignore storage errors
    }
  }

  function loadGhostSamples() {
    try {
      const raw = localStorage.getItem(GHOST_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveGhostSamples(samples) {
    try {
      localStorage.setItem(GHOST_KEY, JSON.stringify(samples));
    } catch {
      // Ignore storage errors
    }
  }

  function loadBestReplay() {
    try {
      const raw = localStorage.getItem(REPLAY_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && Array.isArray(parsed.samples) ? parsed : null;
    } catch {
      return null;
    }
  }

  function saveBestReplay(replayObj) {
    try {
      localStorage.setItem(REPLAY_KEY, JSON.stringify(replayObj));
    } catch {
      // Ignore storage errors
    }
  }

  function loadLastReplay() {
    try {
      const raw = localStorage.getItem(LAST_REPLAY_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && Array.isArray(parsed.samples) ? parsed : null;
    } catch {
      return null;
    }
  }

  function saveLastReplay(replayObj) {
    try {
      localStorage.setItem(LAST_REPLAY_KEY, JSON.stringify(replayObj));
    } catch {
      // Ignore storage errors
    }
  }

  function updateGhostButton() {
    ghostToggleBtn.style.opacity = ghostEnabled ? "1" : "0.45";
    ghostToggleBtn.title = ghostEnabled ? "Ghost Mode: ON (Best Run)" : "Ghost Mode: OFF";
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveHistory(list) {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage errors
    }
  }

  function loadDisplayBase(historyLen) {
    try {
      const raw = localStorage.getItem(DISPLAY_BASE_KEY);
      if (raw !== null) {
        const parsed = parseInt(raw, 10);
        if (!Number.isNaN(parsed)) {
          return Math.max(0, Math.min(historyLen, parsed));
        }
      }
      localStorage.setItem(DISPLAY_BASE_KEY, String(historyLen));
      return historyLen;
    } catch {
      return historyLen;
    }
  }

  function saveDisplayBase(val) {
    try {
      localStorage.setItem(DISPLAY_BASE_KEY, String(val));
    } catch {
      // Ignore storage errors
    }
  }

  function loadTotalClicks() {
    try {
      const saved = localStorage.getItem(CLICKS_KEY);
      return saved ? Math.max(0, parseInt(saved, 10) || 0) : 0;
    } catch {
      return 0;
    }
  }

  function saveTotalClicks(val) {
    try {
      localStorage.setItem(CLICKS_KEY, String(val));
    } catch {
      // Ignore storage errors
    }
  }

  function recordRun(runScore) {
    scoreHistory.push({ score: runScore, ts: Date.now() });
    if (scoreHistory.length > MAX_HISTORY) {
      const trimmed = scoreHistory.length - MAX_HISTORY;
      scoreHistory = scoreHistory.slice(trimmed);
      displayBaseCount = Math.max(0, displayBaseCount - trimmed);
      saveDisplayBase(displayBaseCount);
    }
    saveHistory(scoreHistory);
  }

  function resetGame() {
    state = "READY";
    score = 0;
    skyCycleScore = 0;
    paused = false;
    resumeCountdown = 0;
    runStartBest = bestScore;
    runUsedCustomGravity = gravityMult !== 1;
    runUsedChaos = chaosMode;
    newBestAnnounced = false;
    newBestBannerTimer = 0;
    birdSmileTimer = 0;
    birdPanic = false;
    currentRunSamples = [];
    currentRunPipes = [];
    runTime = 0;
    ghostSampleTimer = 0;
    ghostCursor = 0;
    pauseBtn.textContent = "⏸️";
    pipes = [];
    sparkles = [];
    spawnTimer = 0.4;
    flashAlpha = 0;
    shakeTime = 0;
    gameOverLockTimer = 0;

    bird.x = BIRD_X;
    bird.y = PLAYABLE_HEIGHT * 0.46;
    bird.vy = 0;
    bird.rotation = 0;
    bird.wingPhase = 0;
  }

  const MAX_UP_DELTA = 210;
  const MAX_DOWN_DELTA = 260;

  function spawnPipe(xPos = WIDTH + 12) {
    const basePipeGap =
      gravityMult === 0.1
        ? Math.round(PIPE_GAP * 2.2)
        : gravityMult < 1
          ? Math.round(PIPE_GAP * 1.5)
          : PIPE_GAP;
    const activePipeGap = Math.round(basePipeGap * chaosConfig.gap);
    const minTop = 64;
    const maxTop = Math.max(minTop, PLAYABLE_HEIGHT - activePipeGap - 64);

    let lowBound = minTop;
    let highBound = maxTop;

    if (pipes.length > 0) {
      const prevTop = pipes[pipes.length - 1].topHeight;
      lowBound = Math.max(minTop, prevTop - MAX_UP_DELTA);
      highBound = Math.min(maxTop, prevTop + MAX_DOWN_DELTA);
    } else {
      const startCenterTop = PLAYABLE_HEIGHT * 0.46 - activePipeGap / 2;
      lowBound = Math.max(minTop, startCenterTop - 90);
      highBound = Math.min(maxTop, startCenterTop + 90);
    }

    const topHeight = lowBound + Math.random() * Math.max(0, highBound - lowBound);

    pipes.push({
      x: xPos,
      topHeight,
      baseTopHeight: topHeight,
      gap: activePipeGap,
      bottomY: topHeight + activePipeGap,
      movePhase: Math.random() * Math.PI * 2,
      moveSpeed: 1.7 + Math.random() * 0.9,
      moveAmp: 32 + Math.random() * 22,
      passed: false,
    });

    if (state === "PLAYING") {
      currentRunPipes.push({
        t: Number(runTime.toFixed(3)),
        x: Math.round(xPos),
        top: Math.round(topHeight),
      });
    }
  }

  function spawnInitialPipes() {
    const pipeSpacing = PIPE_SPEED * PIPE_SPAWN_INTERVAL;
    let x = Math.min(WIDTH + 12, BIRD_X + 340);
    let lastX = x;

    while (x <= WIDTH + 12) {
      spawnPipe(x);
      lastX = x;
      x += pipeSpacing;
    }

    const nextX = lastX + pipeSpacing;
    const timeUntilNext = (nextX - (WIDTH + 12)) / PIPE_SPEED;
    spawnTimer = Math.max(0, PIPE_SPAWN_INTERVAL - timeUntilNext);
  }

  function flap() {
    if (paused || resumeCountdown > 0) return;
    if (state === "READY") {
      state = "PLAYING";
      runStartBest = bestScore;
      runUsedCustomGravity = gravityMult !== 1;
    runUsedChaos = chaosMode;
      newBestAnnounced = false;
      newBestBannerTimer = 0;
      currentRunSamples = [{ t: 0, y: Math.round(bird.y), r: 0 }];
      runTime = 0;
      ghostSampleTimer = 0;
      ghostCursor = 0;
      spawnInitialPipes();
      bird.vy = FLAP_VELOCITY;
      if (!runUsedCustomGravity && !runUsedChaos && !chaosMode && gravityMult === 1) {
        totalClicks += 1;
        saveTotalClicks(totalClicks);
      }
      playTone("flap");
    } else if (state === "PLAYING") {
      bird.vy = FLAP_VELOCITY;
      if (chaosConfig.headwind) {
        bird.x = Math.min(BIRD_X + 20, bird.x + 14);
      }
      if (!runUsedCustomGravity && !runUsedChaos && !chaosMode && gravityMult === 1) {
        totalClicks += 1;
        saveTotalClicks(totalClicks);
      }
      playTone("flap");
    } else if (state === "GAME_OVER" && gameOverLockTimer <= 0) {
      resetGame();
    }
  }

  function triggerGameOver() {
    if (practiceMode) {
      if (practiceInvulnTimer <= 0) {
        practiceInvulnTimer = 0.45;
        bird.vy = FLAP_VELOCITY * 0.85;
        bird.y = Math.min(PLAYABLE_HEIGHT - BIRD_RADIUS - 6, Math.max(BIRD_RADIUS + 6, bird.y));
        playTone("flap");
      }
      return;
    }

    if (state === "GAME_OVER") return;
    state = "GAME_OVER";
    flashAlpha = 0.85;
    shakeTime = 0.25;
    gameOverLockTimer = 0.4;
    playTone("hit");

    const isUnranked = runUsedCustomGravity || gravityMult !== 1 || runUsedChaos || chaosMode;
    if (isUnranked) {
      return;
    }

    if (currentRunSamples.length > 1) {
      const runReplayObj = {
        samples: currentRunSamples.slice(),
        pipes: currentRunPipes.slice(),
        score,
        playableHeight: PLAYABLE_HEIGHT,
        birdX: BIRD_X,
      };
      lastReplay = runReplayObj;
      saveLastReplay(lastReplay);

      const needInitialPipeReplay = !bestReplay || !bestReplay.pipes || bestReplay.pipes.length === 0;
      if (score > bestScore || (needInitialPipeReplay && score > 0)) {
        bestReplay = runReplayObj;
        saveBestReplay(bestReplay);
      }
      if (score > bestScore || (bestGhostSamples.length === 0 && score > 0)) {
        bestGhostSamples = currentRunSamples.slice();
        saveGhostSamples(bestGhostSamples);
      }
    }

    if (score > bestScore) {
      bestScore = score;
      saveBestScore(bestScore);
    }
    recordRun(score);
  }

  function circleRectCollides(cx, cy, radius, rx, ry, rw, rh) {
    const closestX = Math.max(rx, Math.min(cx, rx + rw));
    const closestY = Math.max(ry, Math.min(cy, ry + rh));
    const dx = cx - closestX;
    const dy = cy - closestY;
    return dx * dx + dy * dy < radius * radius;
  }

  const SPARKLE_COLORS = ["#fde047", "#ffffff", "#7dd3fc", "#fef08a"];

  function spawnSparkles(x, y) {
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.4;
      const speed = 55 + Math.random() * 115;
      const life = 0.32 + Math.random() * 0.22;
      sparkles.push({
        x,
        y,
        vx: Math.cos(angle) * speed - 30,
        vy: Math.sin(angle) * speed - 25,
        size: 3 + Math.random() * 3,
        life,
        maxLife: life,
        color: SPARKLE_COLORS[i % SPARKLE_COLORS.length],
      });
    }
  }

  function updateSparkles(dt) {
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      s.life -= dt;
      if (s.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }
      if (s.kind === "fire" || s.kind === "smoke" || s.kind === "hearts") {
        s.vy -= 110 * dt;
      } else if (s.kind === "bubble") {
        s.vy -= 45 * dt;
      } else if (s.kind === "snow" || s.kind === "sakura" || s.kind === "feather") {
        s.vy += 45 * dt;
      } else if (s.kind === "rainbow" || s.kind === "lightning" || s.kind === "matrix" || s.kind === "galaxy") {
        // drift cleanly without gravity
      } else {
        s.vy += 260 * dt;
      }
      if (s.rotSpeed) s.rot = (s.rot || 0) + s.rotSpeed * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
    }
  }

  function drawStarSparkle(tctx, x, y, r, color) {
    tctx.fillStyle = color;
    tctx.beginPath();
    tctx.moveTo(x, y - r);
    tctx.lineTo(x + r * 0.28, y - r * 0.28);
    tctx.lineTo(x + r, y);
    tctx.lineTo(x + r * 0.28, y + r * 0.28);
    tctx.lineTo(x, y + r);
    tctx.lineTo(x - r * 0.28, y + r * 0.28);
    tctx.lineTo(x - r, y);
    tctx.lineTo(x - r * 0.28, y - r * 0.28);
    tctx.closePath();
    tctx.fill();
  }

  function drawTrailShape(tctx, kind, x, y, size, color, t, rot = 0) {
    if (kind === "star" || kind === "sparkle") {
      drawStarSparkle(tctx, x, y, size * (0.6 + 0.5 * t), color);
    } else if (kind === "fire") {
      const r = size * (0.45 + 0.65 * t);
      tctx.fillStyle = t > 0.55 ? "#facc15" : t > 0.28 ? "#f97316" : "#dc2626";
      tctx.beginPath();
      tctx.arc(x, y, r, 0, Math.PI * 2);
      tctx.fill();
      if (t > 0.45) {
        tctx.fillStyle = "#fef9c3";
        tctx.beginPath();
        tctx.arc(x + 1, y, r * 0.45, 0, Math.PI * 2);
        tctx.fill();
      }
    } else if (kind === "bubble") {
      tctx.fillStyle = "rgba(186, 230, 253, 0.28)";
      tctx.strokeStyle = "rgba(224, 242, 254, 0.92)";
      tctx.lineWidth = 1.3;
      tctx.beginPath();
      tctx.arc(x, y, size, 0, Math.PI * 2);
      tctx.fill();
      tctx.stroke();
      tctx.fillStyle = "#ffffff";
      tctx.beginPath();
      tctx.arc(x - size * 0.35, y - size * 0.35, Math.max(1, size * 0.25), 0, Math.PI * 2);
      tctx.fill();
    } else if (kind === "hearts") {
      const r = size * (0.6 + 0.4 * t);
      tctx.fillStyle = color;
      tctx.beginPath();
      tctx.moveTo(x, y + r * 0.6);
      tctx.bezierCurveTo(x - r * 1.1, y - r * 0.1, x - r * 0.6, y - r, x, y - r * 0.35);
      tctx.bezierCurveTo(x + r * 0.6, y - r, x + r * 1.1, y - r * 0.1, x, y + r * 0.6);
      tctx.fill();
    } else if (kind === "lightning") {
      tctx.strokeStyle = color;
      tctx.lineWidth = 2;
      tctx.lineCap = "round";
      tctx.lineJoin = "round";
      tctx.beginPath();
      tctx.moveTo(x + size, y - size * 0.5);
      tctx.lineTo(x, y);
      tctx.lineTo(x + size * 0.35, y + size * 0.25);
      tctx.lineTo(x - size * 0.8, y + size * 0.7);
      tctx.stroke();
    } else if (kind === "snow") {
      const r = size * 0.9;
      tctx.strokeStyle = "#f0f9ff";
      tctx.lineWidth = 1.4;
      tctx.beginPath();
      for (let a = 0; a < 3; a++) {
        const ang = rot + (a * Math.PI) / 3;
        tctx.moveTo(x - Math.cos(ang) * r, y - Math.sin(ang) * r);
        tctx.lineTo(x + Math.cos(ang) * r, y + Math.sin(ang) * r);
      }
      tctx.stroke();
    } else if (kind === "slime") {
      const r = size * (0.55 + 0.5 * t);
      tctx.fillStyle = "#84cc16";
      tctx.strokeStyle = "#365314";
      tctx.lineWidth = 1;
      tctx.beginPath();
      tctx.arc(x, y, r, 0, Math.PI * 2);
      tctx.fill();
      tctx.stroke();
      tctx.fillStyle = "#ecfccb";
      tctx.beginPath();
      tctx.arc(x - r * 0.3, y - r * 0.3, Math.max(1, r * 0.28), 0, Math.PI * 2);
      tctx.fill();
    } else if (kind === "smoke") {
      const r = size * (1.5 - 0.5 * t);
      tctx.fillStyle = color;
      tctx.beginPath();
      tctx.arc(x, y, r, 0, Math.PI * 2);
      tctx.fill();
    } else if (kind === "confetti") {
      tctx.save();
      tctx.translate(x, y);
      tctx.rotate(rot);
      tctx.fillStyle = color;
      tctx.fillRect(-size * 0.7, -size * 0.35, size * 1.4, size * 0.7);
      tctx.restore();
    } else if (kind === "matrix") {
      tctx.fillStyle = color;
      const s2 = size * 1.1;
      tctx.fillRect(x - s2 * 0.5, y - s2 * 0.5, s2, s2);
    } else if (kind === "sakura") {
      tctx.save();
      tctx.translate(x, y);
      tctx.rotate(rot);
      tctx.fillStyle = color;
      tctx.beginPath();
      tctx.ellipse(0, 0, size * 0.9, size * 0.48, 0, 0, Math.PI * 2);
      tctx.fill();
      tctx.restore();
    } else if (kind === "galaxy") {
      tctx.fillStyle = "rgba(168, 85, 247, 0.35)";
      tctx.beginPath();
      tctx.arc(x, y, size * 1.35, 0, Math.PI * 2);
      tctx.fill();
      drawStarSparkle(tctx, x, y, size * 0.85, color);
    } else if (kind === "feather") {
      tctx.save();
      tctx.translate(x, y);
      tctx.rotate(rot);
      tctx.fillStyle = color;
      tctx.strokeStyle = "#543847";
      tctx.lineWidth = 1;
      tctx.beginPath();
      tctx.ellipse(0, 0, size * 1.15, size * 0.45, 0, 0, Math.PI * 2);
      tctx.fill();
      tctx.stroke();
      tctx.restore();
    } else {
      tctx.fillStyle = color;
      const half = size * 0.5;
      tctx.fillRect(x - half, y - half, size, size);
    }
  }

  function drawSparkles() {
    if (sparkles.length === 0) return;
    ctx.save();

    // Draw smooth rainbow ribbon segments first if any rainbow points exist
    const rainbowPts = [];
    for (const s of sparkles) {
      if (s.kind === "rainbow") rainbowPts.push(s);
    }
    if (rainbowPts.length > 1) {
      const bandColors = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#38bdf8", "#a855f7"];
      const bandH = 2.6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = bandH + 0.6;
      for (let b = 0; b < bandColors.length; b++) {
        const yOff = (b - 2.5) * bandH;
        ctx.strokeStyle = bandColors[b];
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.moveTo(rainbowPts[0].x, rainbowPts[0].y + yOff);
        for (let i = 1; i < rainbowPts.length; i++) {
          ctx.lineTo(rainbowPts[i].x, rainbowPts[i].y + yOff);
        }
        ctx.stroke();
      }
    }

    for (const s of sparkles) {
      if (s.kind === "rainbow") continue;
      const t = Math.max(0, s.life / s.maxLife);
      ctx.globalAlpha = t;
      drawTrailShape(ctx, s.kind, s.x, s.y, s.size, s.color, t, s.rot || 0);
    }
    ctx.restore();
  }

  function spawnTrailParticle() {
    const tr = birdStyle.trail;
    if (tr === "none") return;

    if (tr === "rainbow") {
      sparkles.push({
        kind: "rainbow",
        x: bird.x - 16,
        y: bird.y,
        vx: -PIPE_SPEED,
        vy: 0,
        size: 4,
        life: 0.45,
        maxLife: 0.45,
        color: "#fff",
      });
      return;
    }

    const specs = {
      fire: { kind: "fire", vx: -95 - Math.random() * 45, vy: (Math.random() - 0.5) * 24, size: 5.5 + Math.random() * 4, life: 0.32, color: "#f97316" },
      bubble: { kind: "bubble", vx: -70 - Math.random() * 35, vy: -12 - Math.random() * 20, size: 4 + Math.random() * 4, life: 0.55, color: "#bae6fd" },
      sparkle: { kind: "star", vx: -75 - Math.random() * 40, vy: (Math.random() - 0.5) * 35, size: 4.5 + Math.random() * 3.5, life: 0.38, color: SPARKLE_COLORS[(Math.random() * SPARKLE_COLORS.length) | 0] },
      hearts: { kind: "hearts", vx: -70 - Math.random() * 30, vy: -15 - Math.random() * 25, size: 5.5 + Math.random() * 2.5, life: 0.48, color: Math.random() < 0.5 ? "#fb7185" : "#f43f5e" },
      lightning: { kind: "lightning", vx: -95 - Math.random() * 40, vy: (Math.random() - 0.5) * 45, size: 6 + Math.random() * 3, life: 0.22, color: Math.random() < 0.5 ? "#38bdf8" : "#fde047" },
      snow: { kind: "snow", vx: -65 - Math.random() * 35, vy: (Math.random() - 0.5) * 20, size: 5 + Math.random() * 2.5, life: 0.55, color: "#f0f9ff", rotSpeed: 3 },
      slime: { kind: "slime", vx: -80 - Math.random() * 35, vy: (Math.random() - 0.5) * 30, size: 4.5 + Math.random() * 3.5, life: 0.42, color: "#84cc16" },
      smoke: { kind: "smoke", vx: -75 - Math.random() * 30, vy: -10 - Math.random() * 15, size: 5.5 + Math.random() * 3, life: 0.5, color: "rgba(226, 232, 240, 0.5)" },
      confetti: { kind: "confetti", vx: -80 - Math.random() * 40, vy: (Math.random() - 0.5) * 65, size: 4.5 + Math.random() * 2, life: 0.5, color: ["#ef4444", "#facc15", "#22c55e", "#38bdf8", "#ec4899"][(Math.random() * 5) | 0], rot: Math.random() * Math.PI, rotSpeed: 8 },
      matrix: { kind: "matrix", vx: -100, vy: (Math.random() - 0.5) * 16, size: 4 + Math.random() * 2.5, life: 0.34, color: Math.random() < 0.5 ? "#22c55e" : "#86efac" },
      sakura: { kind: "sakura", vx: -65 - Math.random() * 30, vy: (Math.random() - 0.5) * 25, size: 5 + Math.random() * 2, life: 0.55, color: Math.random() < 0.5 ? "#fbcfe8" : "#f472b6", rot: Math.random() * Math.PI, rotSpeed: 4 },
      galaxy: { kind: "galaxy", vx: -80 - Math.random() * 35, vy: (Math.random() - 0.5) * 28, size: 4.5 + Math.random() * 3, life: 0.44, color: Math.random() < 0.5 ? "#e9d5ff" : "#ffffff" },
      feather: { kind: "feather", vx: -65 - Math.random() * 30, vy: (Math.random() - 0.5) * 25, size: 5 + Math.random() * 2, life: 0.5, color: birdStyle.wing || "#ffffff", rot: -0.3 + Math.random() * 0.6, rotSpeed: 2.5 },
    };

    const spec = specs[tr] || specs.sparkle;
    sparkles.push({
      ...spec,
      x: bird.x - 16,
      y: bird.y + (Math.random() - 0.5) * 10,
      maxLife: spec.life,
      rot: spec.rot || 0,
    });
  }

  function updateRain(dt) {
    if (getActiveWeather() !== "rain") return;
    for (const r of raindrops) {
      r.x -= r.speed * 0.25 * dt;
      r.y += r.speed * dt;
      if (r.y > PLAYABLE_HEIGHT) {
        r.y = -r.len;
        r.x = Math.random() * (WIDTH + 120);
      }
      if (r.x < -20) {
        r.x += WIDTH + 40;
      }
    }
  }

  function togglePause() {
    if (state !== "PLAYING") return;
    if (!paused && resumeCountdown <= 0) {
      paused = true;
      pauseBtn.textContent = "▶️";
    } else if (paused) {
      paused = false;
      resumeCountdown = 3.0;
      pauseBtn.textContent = "⏸️";
    }
  }

  const MELODY_NOTES = [
    523.25, 0, 659.25, 783.99,
    659.25, 0, 523.25, 587.33,
    659.25, 783.99, 880, 0,
    783.99, 659.25, 587.33, 0,
  ];
  const BASS_NOTES = [
    130.81, 0, 130.81, 0,
    164.81, 0, 164.81, 0,
    174.61, 0, 174.61, 0,
    196.0, 0, 196.0, 0,
  ];

  function updateMusic(dt) {
    if (!musicEnabled || muted) return;
    musicTimer += dt;
    if (musicTimer < 0.21) return;
    musicTimer -= 0.21;

    ensureAudio();
    if (!audioCtx || audioCtx.state !== "running") return;

    const lead = MELODY_NOTES[musicStep];
    const bass = BASS_NOTES[musicStep];
    if (lead > 0) {
      playSimpleOsc("triangle", lead, lead, 0.16, 0.045, 0);
    }
    if (bass > 0) {
      playSimpleOsc("sine", bass, bass, 0.18, 0.055, 0);
    }
    musicStep = (musicStep + 1) % MELODY_NOTES.length;
  }

  function updateAmbient(dt) {
    for (const b of bgBalloons) {
      b.x -= b.speed * dt;
      if (b.x < -40) b.x = WIDTH + 50;
    }
    for (const ab of bgBirds) {
      ab.x -= ab.speed * dt;
      ab.phase += dt * 7;
      if (ab.x < -30) ab.x = WIDTH + 40;
    }

    if (seasonMode === "spring" || seasonMode === "autumn" || seasonMode === "winter") {
      for (const p of seasonParticles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.rotSpeed * dt;
        if (p.y > PLAYABLE_HEIGHT) {
          p.y = -10;
          p.x = Math.random() * (WIDTH + 100);
        }
        if (p.x < -20) {
          p.x += WIDTH + 40;
        }
      }
    }
  }

  function update(dt) {
    updateMusic(dt);
    if (paused) return;

    if (resumeCountdown > 0) {
      resumeCountdown = Math.max(0, resumeCountdown - dt);
      return;
    }

    if (practiceInvulnTimer > 0) {
      practiceInvulnTimer = Math.max(0, practiceInvulnTimer - dt);
    }

    if (newBestBannerTimer > 0) {
      newBestBannerTimer = Math.max(0, newBestBannerTimer - dt);
    }
    if (birdSmileTimer > 0) {
      birdSmileTimer = Math.max(0, birdSmileTimer - dt);
    }

    updateSparkles(dt);
    updateRain(dt);
    updateAmbient(dt);
    skyAnimTime += dt;
    const skyTargetScore = Math.floor(score / SUN_STEP_POINTS) * SUN_STEP_POINTS;
    skyCycleScore += (skyTargetScore - skyCycleScore) * Math.min(1, dt * 2.5);

    if (state === "PLAYING" && birdStyle.trail !== "none") {
      trailTimer += dt;
      if (trailTimer >= 0.03) {
        trailTimer = 0;
        spawnTrailParticle();
      }
    }
    if (flashAlpha > 0) {
      flashAlpha = Math.max(0, flashAlpha - dt * 2.8);
    }
    if (shakeTime > 0) {
      shakeTime = Math.max(0, shakeTime - dt);
    }
    if (gameOverLockTimer > 0) {
      gameOverLockTimer = Math.max(0, gameOverLockTimer - dt);
    }

    const simDt = dt * chaosConfig.speed;
    if (chaosConfig.headwind) {
      for (const w of windStreaks) {
        w.x -= w.speed * chaosConfig.speed * dt;
        if (w.x + w.len < 0) {
          w.x = WIDTH + 20 + Math.random() * 140;
          w.y = 24 + Math.random() * Math.max(120, PLAYABLE_HEIGHT - 48);
        }
      }
    }

    if (state === "READY") {
      groundOffset = (groundOffset + PIPE_SPEED * simDt) % 24;
      cloudOffset = (cloudOffset + 16 * simDt) % (WIDTH + 140);
      cityOffset = (cityOffset + 32 * simDt) % 160;
      bird.wingPhase += simDt * 10;
      bird.y = PLAYABLE_HEIGHT * 0.46 + Math.sin(performance.now() * 0.005) * 8;
      bird.rotation = 0;
      return;
    }

    if (state === "PLAYING") {
      runTime += simDt;
      ghostSampleTimer += simDt;
      if (ghostSampleTimer >= 0.033) {
        ghostSampleTimer -= 0.033;
        currentRunSamples.push({
          t: Number(runTime.toFixed(3)),
          y: Math.round(bird.y),
          r: Number(bird.rotation.toFixed(2)),
        });
      }

      groundOffset = (groundOffset + PIPE_SPEED * simDt) % 24;
      cloudOffset = (cloudOffset + 18 * simDt) % (WIDTH + 140);
      cityOffset = (cityOffset + 36 * simDt) % 160;
      bird.wingPhase += simDt * 14;

      // Headwind pushing the bird backward in Custom Mode
      if (chaosConfig.headwind) {
        const minBirdX = Math.max(38, BIRD_X - 88);
        bird.x = Math.max(minBirdX, bird.x - 36 * simDt);
      } else if (bird.x !== BIRD_X) {
        bird.x += (BIRD_X - bird.x) * Math.min(1, dt * 8);
      }

      // Bird physics (scaled by selected gravity multiplier)
      const activeGravity = GRAVITY * gravityMult;
      const activeMaxFall = MAX_FALL_SPEED * Math.max(0.25, gravityMult);
      bird.vy = Math.min(activeMaxFall, bird.vy + activeGravity * simDt);
      bird.y += bird.vy * simDt;

      // Smooth tilt based on vertical velocity
      const targetRot =
        bird.vy < 0
          ? -0.45
          : Math.min(Math.PI / 2, ((bird.vy - 80) / activeMaxFall) * (Math.PI / 2));
      bird.rotation += (targetRot - bird.rotation) * Math.min(1, simDt * 10);

      // Ceiling clamp
      if (bird.y - BIRD_RADIUS < 0) {
        bird.y = BIRD_RADIUS;
        bird.vy = 0;
      }

      // Ground collision
      if (bird.y + BIRD_RADIUS >= PLAYABLE_HEIGHT) {
        bird.y = PLAYABLE_HEIGHT - BIRD_RADIUS;
        triggerGameOver();
        return;
      }

      // Spawn & move pipes
      spawnTimer += simDt;
      if (spawnTimer >= PIPE_SPAWN_INTERVAL) {
        spawnTimer -= PIPE_SPAWN_INTERVAL;
        spawnPipe();
      }

      birdPanic = false;
      for (let i = pipes.length - 1; i >= 0; i--) {
        const pipe = pipes[i];
        pipe.x -= PIPE_SPEED * simDt;

        if (chaosConfig.movingPipes) {
          pipe.movePhase += simDt * pipe.moveSpeed;
          const minPipeTop = 48;
          const maxPipeTop = Math.max(minPipeTop, PLAYABLE_HEIGHT - pipe.gap - 48);
          pipe.topHeight = Math.max(
            minPipeTop,
            Math.min(maxPipeTop, pipe.baseTopHeight + Math.sin(pipe.movePhase) * pipe.moveAmp)
          );
          pipe.bottomY = pipe.topHeight + pipe.gap;
        }

        // Check if bird is close to a pipe edge -> panic expression
        if (pipe.x - bird.x < 95 && pipe.x + PIPE_WIDTH > bird.x - 10) {
          if (bird.y < pipe.topHeight + 24 || bird.y > pipe.bottomY - 24) {
            birdPanic = true;
          }
        }

        // Score point when bird passes center of pipe
        if (!pipe.passed && pipe.x + PIPE_WIDTH / 2 < bird.x) {
          pipe.passed = true;
          score += 1;
          birdSmileTimer = 0.65;
          spawnSparkles(bird.x + 8, bird.y);
          playTone("score");

          if (!runUsedCustomGravity && !runUsedChaos && !chaosMode && gravityMult === 1 && runStartBest > 0 && score > runStartBest && !newBestAnnounced) {
            newBestAnnounced = true;
            newBestBannerTimer = 1.6;
            spawnSparkles(bird.x + 12, bird.y - 12);
            spawnSparkles(WIDTH / 2, 72);
          }
        }

        // Hitbox slightly forgiving (radius - 2) for fair arcade feel
        const hitRadius = BIRD_RADIUS - 2;
        const hitTop = circleRectCollides(
          bird.x,
          bird.y,
          hitRadius,
          pipe.x,
          0,
          PIPE_WIDTH,
          pipe.topHeight
        );
        const hitBottom = circleRectCollides(
          bird.x,
          bird.y,
          hitRadius,
          pipe.x,
          pipe.bottomY,
          PIPE_WIDTH,
          PLAYABLE_HEIGHT - pipe.bottomY
        );

        if (hitTop || hitBottom) {
          if (practiceMode) {
            if (practiceInvulnTimer <= 0) {
              practiceInvulnTimer = 0.45;
              const gapCenter = (pipe.topHeight + pipe.bottomY) * 0.5;
              bird.vy = bird.y > gapCenter ? FLAP_VELOCITY * 0.75 : 160;
              playTone("flap");
            }
          } else {
            triggerGameOver();
            return;
          }
        }

        if (pipe.x + PIPE_WIDTH < -20) {
          pipes.splice(i, 1);
        }
      }
    } else if (state === "GAME_OVER") {
      // Spin dizzily while falling to the ground
      if (bird.y + BIRD_RADIUS < PLAYABLE_HEIGHT) {
        bird.vy = Math.min(MAX_FALL_SPEED, bird.vy + GRAVITY * dt);
        bird.y = Math.min(PLAYABLE_HEIGHT - BIRD_RADIUS, bird.y + bird.vy * dt);
        bird.rotation += dt * 12;
      }
    }
  }

  function drawTwinklingStars(targetCtx, w, h, alpha, timeSec) {
    if (alpha <= 0.02) return;
    targetCtx.save();
    for (let i = 0; i < 42; i++) {
      const sx = (((i * 197 + 43) % 997) / 997) * w;
      const sy = (((i * 313 + 19) % 503) / 503) * (h * 0.78);
      const twinkle = 0.45 + 0.55 * Math.sin(timeSec * 2.8 + i * 1.7);
      const sr = i % 3 === 0 ? 2.1 : 1.3;
      targetCtx.globalAlpha = alpha * twinkle;
      targetCtx.fillStyle = i % 4 === 0 ? "#fef08a" : "#ffffff";
      targetCtx.fillRect(sx, sy, sr, sr);
    }
    targetCtx.restore();
  }

  function drawSkyLayer(targetCtx, w, h, currentScore, timeSec) {
    if (h <= 0 || w <= 0) return;
    if (weatherMode !== "auto") {
      const sky = skyCanvases[weatherMode] || skyCanvases.day;
      targetCtx.drawImage(sky, 0, 0, w, h);
      if (weatherMode === "night") {
        drawTwinklingStars(targetCtx, w, h, 0.85, timeSec);
      }
      return;
    }

    const phaseFloat = Math.max(0, currentScore) / CYCLE_POINTS_PER_PHASE;
    const len = AUTO_CYCLE.length;
    const idx0 = Math.floor(phaseFloat) % len;
    const idx1 = (idx0 + 1) % len;
    const blend = phaseFloat - Math.floor(phaseFloat);

    const sky0 = skyCanvases[AUTO_CYCLE[idx0]] || skyCanvases.day;
    const sky1 = skyCanvases[AUTO_CYCLE[idx1]] || skyCanvases.day;

    targetCtx.save();
    targetCtx.drawImage(sky0, 0, 0, w, h);
    if (blend > 0.001) {
      targetCtx.globalAlpha = blend;
      targetCtx.drawImage(sky1, 0, 0, w, h);
    }
    targetCtx.restore();

    // Sun position across the 4-phase cycle (0=day high, 1=sunset horizon, 2=night hidden, 3=sunrise horizon)
    const cycleAngle = ((phaseFloat % len) / len) * Math.PI * 2;
    const sunElev = Math.cos(cycleAngle); // +1 at day, 0 at sunset/sunrise, -1 at night
    if (sunElev > -0.15) {
      const sunAlpha = Math.max(0, Math.min(1, (sunElev + 0.15) / 0.35));
      const sunX = w * (0.5 + 0.32 * Math.sin(cycleAngle));
      const sunY = h * (0.85 - 0.63 * Math.max(-0.1, sunElev));
      const sunR = Math.max(18, Math.min(34, h * 0.065));
      targetCtx.save();
      targetCtx.globalAlpha = sunAlpha;
      const glow = targetCtx.createRadialGradient(sunX, sunY, sunR * 0.25, sunX, sunY, sunR * 2.4);
      glow.addColorStop(0, sunElev < 0.35 ? "rgba(253, 186, 116, 0.95)" : "rgba(254, 249, 195, 0.95)");
      glow.addColorStop(0.5, sunElev < 0.35 ? "rgba(249, 115, 22, 0.35)" : "rgba(253, 224, 71, 0.28)");
      glow.addColorStop(1, "rgba(253, 224, 71, 0)");
      targetCtx.fillStyle = glow;
      targetCtx.beginPath();
      targetCtx.arc(sunX, sunY, sunR * 2.4, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.fillStyle = sunElev < 0.35 ? "#fdba74" : "#fef08a";
      targetCtx.beginPath();
      targetCtx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
    }

    // Twinkling stars fade in as night approaches (idx 2 = night)
    const nightWeight =
      (AUTO_CYCLE[idx0] === "night" ? 1 - blend : 0) +
      (AUTO_CYCLE[idx1] === "night" ? blend : 0);
    drawTwinklingStars(targetCtx, w, h, nightWeight, timeSec);
  }

  function drawSky() {
    drawSkyLayer(ctx, WIDTH, PLAYABLE_HEIGHT, skyCycleScore, skyAnimTime);
  }

  function drawRain() {
    if (getActiveWeather() !== "rain") return;
    ctx.save();
    ctx.strokeStyle = "rgba(186, 230, 253, 0.55)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (const r of raindrops) {
      if (r.x <= WIDTH + 10) {
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x - r.len * 0.25, r.y + r.len);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawClouds() {
    const cloudSpan = 420;
    const repeats = Math.ceil((WIDTH + cloudSpan) / cloudSpan);
    for (let r = 0; r < repeats; r++) {
      for (const c of clouds) {
        let x = r * cloudSpan + c.x - (cloudOffset % cloudSpan);
        if (x < -80) x += repeats * cloudSpan;
        if (x <= WIDTH + 80) {
          ctx.drawImage(
            cloudSprite,
            x - 22 * c.scale,
            c.y - 30 * c.scale,
            84 * c.scale,
            58 * c.scale
          );
        }
      }
    }
  }

  function drawCitySilhouette() {
    const baseY = PLAYABLE_HEIGHT;
    const repeatCount = Math.ceil(WIDTH / 160) + 1;
    const startX = -cityOffset;
    for (let repeat = 0; repeat <= repeatCount; repeat++) {
      ctx.drawImage(cityTileCanvas, startX + repeat * 160, baseY - 96);
    }
  }

  function drawPipeSegment(x, y, w, h, capAtBottom) {
    if (h <= 0) return;

    ctx.drawImage(pipeBodySprite, x - 2, y, w + 4, h);

    const capY = capAtBottom ? y + h - 28 : y - 2;
    ctx.drawImage(pipeCapSprite, x - 6, capY);
  }

  function drawPipes() {
    for (const pipe of pipes) {
      drawPipeSegment(pipe.x, 0, PIPE_WIDTH, pipe.topHeight, true);
      drawPipeSegment(
        pipe.x,
        pipe.bottomY,
        PIPE_WIDTH,
        PLAYABLE_HEIGHT - pipe.bottomY,
        false
      );
    }
  }

  function drawGround() {
    const y = PLAYABLE_HEIGHT;
    const startX = -groundOffset;
    const tiles = Math.ceil(WIDTH / 240) + 1;
    for (let t = 0; t <= tiles; t++) {
      ctx.drawImage(groundTileCanvas, startX + t * 240, y);
    }
  }

  function drawBirdHat(targetCtx, hatId) {
    if (hatId === "crown") {
      targetCtx.fillStyle = "#facc15";
      targetCtx.strokeStyle = "#854d0e";
      targetCtx.lineWidth = 1.8;
      targetCtx.beginPath();
      targetCtx.moveTo(-9, -12);
      targetCtx.lineTo(-10, -22);
      targetCtx.lineTo(-4, -17);
      targetCtx.lineTo(0, -24);
      targetCtx.lineTo(4, -17);
      targetCtx.lineTo(10, -22);
      targetCtx.lineTo(9, -12);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();
    } else if (hatId === "tophat") {
      targetCtx.fillStyle = "#1e293b";
      targetCtx.strokeStyle = "#0f172a";
      targetCtx.lineWidth = 1.6;
      targetCtx.fillRect(-13, -15, 26, 4);
      targetCtx.strokeRect(-13, -15, 26, 4);
      targetCtx.fillRect(-8, -28, 16, 13);
      targetCtx.strokeRect(-8, -28, 16, 13);
      targetCtx.fillStyle = "#ef4444";
      targetCtx.fillRect(-8, -18, 16, 3);
    } else if (hatId === "cap") {
      targetCtx.fillStyle = "#2563eb";
      targetCtx.strokeStyle = "#1e3a8a";
      targetCtx.lineWidth = 1.8;
      targetCtx.beginPath();
      targetCtx.arc(0, -11, 11, Math.PI, 0);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();
      targetCtx.fillRect(0, -13, 17, 3.5);
    } else if (hatId === "bow") {
      targetCtx.fillStyle = "#ec4899";
      targetCtx.strokeStyle = "#831843";
      targetCtx.lineWidth = 1.6;
      targetCtx.beginPath();
      targetCtx.moveTo(0, -14);
      targetCtx.lineTo(-9, -20);
      targetCtx.lineTo(-9, -10);
      targetCtx.closePath();
      targetCtx.moveTo(0, -14);
      targetCtx.lineTo(9, -20);
      targetCtx.lineTo(9, -10);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();
      targetCtx.beginPath();
      targetCtx.arc(0, -14, 3, 0, Math.PI * 2);
      targetCtx.fill();
    } else if (hatId === "shades") {
      targetCtx.fillStyle = "#0f172a";
      targetCtx.fillRect(2, -8, 13, 7);
      targetCtx.fillRect(-6, -6, 9, 2.5);
      targetCtx.fillStyle = "rgba(255,255,255,0.45)";
      targetCtx.fillRect(4, -7, 4, 2);
    } else if (hatId === "horns") {
      targetCtx.fillStyle = "#dc2626";
      targetCtx.strokeStyle = "#7f1d1d";
      targetCtx.lineWidth = 1.6;
      targetCtx.beginPath();
      targetCtx.moveTo(-6, -12);
      targetCtx.lineTo(-11, -24);
      targetCtx.lineTo(-1, -14);
      targetCtx.closePath();
      targetCtx.moveTo(3, -13);
      targetCtx.lineTo(8, -24);
      targetCtx.lineTo(9, -12);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();
    } else if (hatId === "halo") {
      targetCtx.strokeStyle = "#fde047";
      targetCtx.lineWidth = 2.8;
      targetCtx.beginPath();
      targetCtx.ellipse(0, -21, 11, 3.5, 0, 0, Math.PI * 2);
      targetCtx.stroke();
    }
  }

  function drawBirdAt(targetCtx, x, y, rotation, wingPhase, scale = 1, expression = "normal") {
    targetCtx.save();
    targetCtx.translate(x, y);
    targetCtx.rotate(rotation);
    if (scale !== 1) targetCtx.scale(scale, scale);

    // Body
    targetCtx.fillStyle = birdStyle.body;
    targetCtx.strokeStyle = "#543847";
    targetCtx.lineWidth = 2.5;
    targetCtx.beginPath();
    targetCtx.ellipse(0, 0, 18, 14, 0, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.stroke();

    // Soft belly highlight
    targetCtx.fillStyle = "rgba(255, 255, 255, 0.25)";
    targetCtx.beginPath();
    targetCtx.ellipse(-2, -4, 10, 6, -0.2, 0, Math.PI * 2);
    targetCtx.fill();

    // Wing (animated flap)
    const wingY = Math.sin(wingPhase) * 4;
    targetCtx.fillStyle = birdStyle.wing;
    targetCtx.beginPath();
    targetCtx.ellipse(-5, 2 + wingY * 0.5, 9, 6, -0.2 + wingY * 0.06, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.stroke();

    // Eye (varies with expression)
    if (expression === "happy") {
      // Happy curved eye + rosy cheek blush
      targetCtx.fillStyle = "rgba(251, 113, 133, 0.55)";
      targetCtx.beginPath();
      targetCtx.ellipse(6, 3, 4.2, 2.5, 0, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.strokeStyle = "#1e293b";
      targetCtx.lineWidth = 2.4;
      targetCtx.lineCap = "round";
      targetCtx.beginPath();
      targetCtx.arc(8, -2.5, 4.5, Math.PI * 1.15, Math.PI * 1.85);
      targetCtx.stroke();
    } else if (expression === "dizzy") {
      // Dizzy X eye
      targetCtx.fillStyle = "#ffffff";
      targetCtx.beginPath();
      targetCtx.arc(8, -4, 6, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.stroke();

      targetCtx.strokeStyle = "#1e293b";
      targetCtx.lineWidth = 2.2;
      targetCtx.lineCap = "round";
      targetCtx.beginPath();
      targetCtx.moveTo(5.5, -6.5);
      targetCtx.lineTo(10.5, -1.5);
      targetCtx.moveTo(10.5, -6.5);
      targetCtx.lineTo(5.5, -1.5);
      targetCtx.stroke();
    } else if (expression === "panic") {
      // Wide shocked eye + tiny pupil + sweat drop
      targetCtx.fillStyle = "#ffffff";
      targetCtx.beginPath();
      targetCtx.arc(8, -4, 7.6, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.stroke();

      targetCtx.fillStyle = "#1e293b";
      targetCtx.beginPath();
      targetCtx.arc(10, -4, 1.6, 0, Math.PI * 2);
      targetCtx.fill();

      // Sweat drop
      targetCtx.fillStyle = "#38bdf8";
      targetCtx.beginPath();
      targetCtx.moveTo(-2, -13);
      targetCtx.lineTo(-4.5, -8.5);
      targetCtx.arc(-2, -8.5, 2.5, Math.PI, 0, true);
      targetCtx.closePath();
      targetCtx.fill();
    } else {
      targetCtx.fillStyle = "#ffffff";
      targetCtx.beginPath();
      targetCtx.arc(8, -4, 6, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.stroke();

      targetCtx.fillStyle = "#1e293b";
      targetCtx.beginPath();
      targetCtx.arc(10, -4, 2.4, 0, Math.PI * 2);
      targetCtx.fill();
    }

    // Beak
    targetCtx.fillStyle = birdStyle.beak;
    targetCtx.strokeStyle = "#543847";
    targetCtx.lineWidth = 2.2;
    if (expression === "happy" || expression === "dizzy") {
      // Open smiling / shocked beak
      targetCtx.beginPath();
      targetCtx.moveTo(13, -1.5);
      targetCtx.lineTo(24, 1);
      targetCtx.lineTo(13, 3);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();

      targetCtx.beginPath();
      targetCtx.moveTo(13, 3.5);
      targetCtx.lineTo(22, 6);
      targetCtx.lineTo(13, 8);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();
    } else {
      targetCtx.beginPath();
      targetCtx.moveTo(13, -1);
      targetCtx.lineTo(24, 3);
      targetCtx.lineTo(13, 7);
      targetCtx.closePath();
      targetCtx.fill();
      targetCtx.stroke();
    }

    drawBirdHat(targetCtx, birdStyle.hat);

    targetCtx.restore();
  }

  function drawGhostBird() {
    if (!ghostEnabled || state !== "PLAYING" || bestGhostSamples.length < 2) return;
    const lastSample = bestGhostSamples[bestGhostSamples.length - 1];
    if (runTime > lastSample.t) return;

    while (
      ghostCursor < bestGhostSamples.length - 2 &&
      bestGhostSamples[ghostCursor + 1].t < runTime
    ) {
      ghostCursor += 1;
    }

    const s0 = bestGhostSamples[ghostCursor];
    const s1 = bestGhostSamples[ghostCursor + 1];
    const span = Math.max(0.0001, s1.t - s0.t);
    const alpha = Math.max(0, Math.min(1, (runTime - s0.t) / span));
    const gy = s0.y + (s1.y - s0.y) * alpha;
    const gr = s0.r + (s1.r - s0.r) * alpha;

    ctx.save();
    ctx.globalAlpha = 0.36;
    drawBirdAt(ctx, bird.x, gy, gr, bird.wingPhase, 1);

    ctx.globalAlpha = 0.65;
    ctx.font = "800 10px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#67e8f9";
    ctx.fillText("GHOST", bird.x, gy - 22);
    ctx.restore();
  }

  function drawSkyExtras() {
    // Summer sun glow
    if (seasonMode === "summer") {
      ctx.save();
      const sunX = WIDTH * 0.82;
      const sunY = 74;
      ctx.fillStyle = "rgba(253, 224, 71, 0.25)";
      ctx.beginPath();
      ctx.arc(sunX, sunY, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(sunX, sunY, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Distant hot air balloons
    ctx.save();
    for (const b of bgBalloons) {
      if (b.x > WIDTH + 30) continue;
      const bx = b.x;
      const by = b.y + Math.sin(bx * 0.02) * 5;
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(bx, by, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = b.stripe;
      ctx.beginPath();
      ctx.ellipse(bx, by, 5, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(51, 65, 85, 0.65)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bx - 4, by + 12);
      ctx.lineTo(bx - 3, by + 20);
      ctx.moveTo(bx + 4, by + 12);
      ctx.lineTo(bx + 3, by + 20);
      ctx.stroke();
      ctx.fillStyle = "#78350f";
      ctx.fillRect(bx - 4, by + 20, 8, 6);
    }

    // Distant gliding background birds
    ctx.strokeStyle = "rgba(30, 41, 59, 0.45)";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    for (const ab of bgBirds) {
      if (ab.x > WIDTH + 20) continue;
      const flapY = Math.sin(ab.phase) * 3.5;
      ctx.beginPath();
      ctx.moveTo(ab.x - 7, ab.y + flapY);
      ctx.quadraticCurveTo(ab.x - 3, ab.y - 3, ab.x, ab.y);
      ctx.quadraticCurveTo(ab.x + 3, ab.y - 3, ab.x + 7, ab.y + flapY);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSeasonParticles() {
    if (seasonMode === "off" || seasonMode === "summer") return;
    ctx.save();
    for (const p of seasonParticles) {
      if (p.x > WIDTH + 15) continue;
      if (seasonMode === "spring") {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = "#fbcfe8";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.1, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (seasonMode === "autumn") {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.size % 2 === 0 ? "#f97316" : "#dc2626";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 1.25, p.size * 0.65, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (seasonMode === "winter") {
        ctx.fillStyle = "rgba(240, 249, 255, 0.9)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawBird() {
    const expr =
      state === "GAME_OVER"
        ? "dizzy"
        : birdSmileTimer > 0
          ? "happy"
          : birdPanic
            ? "panic"
            : "normal";

    if (practiceInvulnTimer > 0 && Math.floor(practiceInvulnTimer * 20) % 2 === 0) {
      ctx.save();
      ctx.globalAlpha = 0.45;
      drawBirdAt(ctx, bird.x, bird.y, bird.rotation, bird.wingPhase, 1, expr);
      ctx.restore();
      return;
    }
    drawBirdAt(ctx, bird.x, bird.y, bird.rotation, bird.wingPhase, 1, expr);
  }

  function drawOutlinedText(text, x, y, font, fill = "#ffffff", stroke = "#1e293b", lineWidth = 5) {
    ctx.font = font;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = stroke;
    ctx.strokeText(text, x, y);
    ctx.fillStyle = fill;
    ctx.fillText(text, x, y);
  }

  function getMedal(scoreVal) {
    if (scoreVal >= 40) return { label: "PLATINUM", color: "#e2e8f0", rim: "#94a3b8" };
    if (scoreVal >= 25) return { label: "GOLD", color: "#facc15", rim: "#ca8a04" };
    if (scoreVal >= 15) return { label: "SILVER", color: "#cbd5e1", rim: "#64748b" };
    if (scoreVal >= 5) return { label: "BRONZE", color: "#d97706", rim: "#92400e" };
    return null;
  }

  let cachedBadgeKey = "";
  let cachedBadgeCanvas = null;

  function drawBestBadge() {
    const displayedBest = Math.max(bestScore, score);
    const key = `${displayedBest}:${totalClicks}:${currentFps}`;

    if (key !== cachedBadgeKey || !cachedBadgeCanvas) {
      cachedBadgeKey = key;
      const label = `BEST: ${displayedBest}  •  CLICKS: ${totalClicks.toLocaleString()}  •  ${currentFps} FPS`;
      if (!cachedBadgeCanvas) {
        cachedBadgeCanvas = makeOffscreen(360, 30);
      }
      const bctx = cachedBadgeCanvas.getContext("2d");
      bctx.clearRect(0, 0, 360, 30);
      bctx.font = "800 13px system-ui, sans-serif";
      const textWidth = bctx.measureText(label).width;
      const padX = 10;
      const boxW = Math.min(356, textWidth + padX * 2);
      const boxH = 26;

      bctx.fillStyle = "rgba(15, 23, 42, 0.55)";
      bctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      bctx.lineWidth = 1.5;
      bctx.beginPath();
      bctx.roundRect(1, 1, boxW, boxH, 999);
      bctx.fill();
      bctx.stroke();

      bctx.fillStyle = "#fde047";
      bctx.textAlign = "left";
      bctx.textBaseline = "middle";
      bctx.fillText(label, 1 + padX, 1 + boxH / 2 + 0.5);
    }

    ctx.drawImage(cachedBadgeCanvas, 11, 11);
  }

  let cachedScoreVal = -1;
  let cachedScoreCanvas = null;

  function drawLiveScore() {
    if (score !== cachedScoreVal || !cachedScoreCanvas) {
      cachedScoreVal = score;
      if (!cachedScoreCanvas) {
        cachedScoreCanvas = makeOffscreen(160, 64);
      }
      const sctx = cachedScoreCanvas.getContext("2d");
      sctx.clearRect(0, 0, 160, 64);
      sctx.font = "900 44px system-ui, sans-serif";
      sctx.textAlign = "center";
      sctx.textBaseline = "middle";
      sctx.lineJoin = "round";
      sctx.lineWidth = 5;
      sctx.strokeStyle = "#1e293b";
      sctx.strokeText(String(score), 80, 32);
      sctx.fillStyle = "#ffffff";
      sctx.fillText(String(score), 80, 32);
    }
    ctx.drawImage(cachedScoreCanvas, WIDTH / 2 - 80, 26);
  }

  function drawUI() {
    drawBestBadge();

    if (state === "PLAYING") {
      drawLiveScore();

      if (runUsedChaos || chaosMode) {
        const parts = [];
        if (chaosConfig.movingPipes) parts.push("MOVING");
        if (chaosConfig.headwind) parts.push("WIND");
        if (chaosConfig.speed !== 1) parts.push(`${chaosConfig.speed}x`);
        if (chaosConfig.gap !== 1) parts.push(`GAP ${chaosConfig.gap}x`);
        if (runUsedCustomGravity || gravityMult !== 1) parts.push(`GRAV ${gravityMult}x`);
        const label = `${parts.length ? parts.join(" + ") : "CUSTOM"} • NO STATS`;
        drawOutlinedText(label, WIDTH / 2, 74, "800 12px system-ui, sans-serif", "#fb923c");
      } else if (runUsedCustomGravity || gravityMult !== 1) {
        drawOutlinedText(`GRAVITY ${gravityMult}x • NO STATS`, WIDTH / 2, 74, "800 12px system-ui, sans-serif", "#fbbf24");
      } else if (practiceMode) {
        drawOutlinedText("PRACTICE MODE", WIDTH / 2, 74, "800 12px system-ui, sans-serif", "#4ade80");
      }

      if (newBestBannerTimer > 0) {
        drawOutlinedText("NEW BEST!", WIDTH / 2, 92, "900 22px system-ui, sans-serif", "#fde047");
      }

      if (paused) {
        ctx.fillStyle = "rgba(9, 13, 24, 0.45)";
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        drawOutlinedText("PAUSED", WIDTH / 2, PLAYABLE_HEIGHT * 0.46, "900 40px system-ui, sans-serif", "#fde047");
        drawOutlinedText("Press Q or ▶️ to Resume", WIDTH / 2, PLAYABLE_HEIGHT * 0.46 + 44, "700 18px system-ui, sans-serif");
      } else if (resumeCountdown > 0) {
        ctx.fillStyle = "rgba(9, 13, 24, 0.3)";
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        const countNum = Math.ceil(resumeCountdown);
        drawOutlinedText(String(countNum), WIDTH / 2, PLAYABLE_HEIGHT * 0.46, "900 64px system-ui, sans-serif", "#fde047");
      }
    } else if (state === "READY") {
      const centerY = PLAYABLE_HEIGHT * 0.5;
      drawOutlinedText("FLAPPY BIRD", WIDTH / 2, Math.max(88, centerY - 110), "900 40px system-ui, sans-serif", "#fde047");
      drawOutlinedText("Tap or Press Space", WIDTH / 2, centerY + 86, "700 20px system-ui, sans-serif");
      drawOutlinedText(`Best: ${bestScore}`, WIDTH / 2, centerY + 122, "700 16px system-ui, sans-serif", "#e2e8f0");
    } else if (state === "GAME_OVER") {
      const cardW = 250;
      const cardH = 148;
      const cardX = (WIDTH - cardW) / 2;
      const cardY = Math.max(96, PLAYABLE_HEIGHT * 0.5 - cardH / 2);

      drawOutlinedText("GAME OVER", WIDTH / 2, cardY - 42, "900 36px system-ui, sans-serif", "#fb7185");

      ctx.fillStyle = "#ded895";
      ctx.strokeStyle = "#543847";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 14);
      ctx.fill();
      ctx.stroke();

      // Medal
      const medal = getMedal(score);
      ctx.textAlign = "left";
      ctx.fillStyle = "#b45309";
      ctx.font = "800 13px system-ui, sans-serif";
      ctx.fillText("MEDAL", cardX + 26, cardY + 32);

      if (medal) {
        ctx.fillStyle = medal.color;
        ctx.strokeStyle = medal.rim;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cardX + 52, cardY + 82, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#1e293b";
        ctx.font = "800 10px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(medal.label, cardX + 52, cardY + 86);
      } else {
        ctx.strokeStyle = "rgba(84, 56, 71, 0.3)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cardX + 52, cardY + 82, 24, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Score & Best
      ctx.textAlign = "right";
      ctx.fillStyle = "#b45309";
      ctx.font = "800 13px system-ui, sans-serif";
      ctx.fillText("SCORE", cardX + cardW - 24, cardY + 32);
      ctx.fillStyle = "#1e293b";
      ctx.font = "900 28px system-ui, sans-serif";
      ctx.fillText(String(score), cardX + cardW - 24, cardY + 62);

      ctx.fillStyle = "#b45309";
      ctx.font = "800 13px system-ui, sans-serif";
      ctx.fillText("BEST", cardX + cardW - 24, cardY + 95);
      ctx.fillStyle = "#1e293b";
      ctx.font = "900 28px system-ui, sans-serif";
      ctx.fillText(String(bestScore), cardX + cardW - 24, cardY + 125);

      drawOutlinedText("Tap or Space to Retry", WIDTH / 2, cardY + cardH + 42, "700 19px system-ui, sans-serif");
    }
  }

  function drawPreviewTrail(pctx, birdX, birdY, nowSec) {
    const trail = birdStyle.trail;
    if (trail === "none") return;

    pctx.save();
    if (trail === "rainbow") {
      const bandColors = ["#ef4444", "#f97316", "#facc15", "#22c55e", "#38bdf8", "#a855f7"];
      const bandH = 2.6;
      pctx.lineCap = "round";
      pctx.lineJoin = "round";
      pctx.lineWidth = bandH + 0.6;
      pctx.globalAlpha = 0.88;
      for (let b = 0; b < bandColors.length; b++) {
        const yOff = (b - 2.5) * bandH;
        pctx.strokeStyle = bandColors[b];
        pctx.beginPath();
        for (let i = 0; i <= 14; i++) {
          const px = birdX - 20 - i * 4.5;
          const py = birdY + yOff + Math.sin(nowSec * 6 - i * 0.45) * 4;
          if (i === 0) pctx.moveTo(px, py);
          else pctx.lineTo(px, py);
        }
        pctx.stroke();
      }
    } else {
      const paletteMap = {
        sparkle: SPARKLE_COLORS,
        hearts: ["#fb7185", "#f43f5e"],
        lightning: ["#38bdf8", "#fde047"],
        snow: ["#f0f9ff"],
        slime: ["#84cc16"],
        smoke: ["rgba(226, 232, 240, 0.55)"],
        confetti: ["#ef4444", "#facc15", "#22c55e", "#38bdf8", "#ec4899"],
        matrix: ["#22c55e", "#86efac"],
        sakura: ["#fbcfe8", "#f472b6"],
        galaxy: ["#e9d5ff", "#ffffff"],
        feather: [birdStyle.wing || "#ffffff"],
        fire: ["#f97316"],
        bubble: ["#bae6fd"],
      };
      const cols = paletteMap[trail] || SPARKLE_COLORS;
      for (let i = 0; i < 7; i++) {
        const phase = (nowSec * 2.1 + i / 7) % 1;
        const px = birdX - 22 - phase * 62;
        const driftUp = trail === "fire" || trail === "bubble" || trail === "hearts" || trail === "smoke" ? phase * 14 : 0;
        const py = birdY + Math.sin(i * 2.1 + nowSec * 4) * 7 - driftUp;
        const alpha = 1 - phase;
        pctx.globalAlpha = alpha;
        const sz = trail === "fire" ? 7 : trail === "confetti" ? 4.5 : 5.5;
        drawTrailShape(pctx, trail, px, py, sz, cols[i % cols.length], alpha, nowSec * 4 + i);
      }
    }
    pctx.restore();
  }

  function render(dt = 0) {
    if (replayOpen) {
      renderReplayPlayer(dt);
      return;
    }

    ctx.save();

    if (shakeTime > 0) {
      const mag = (shakeTime / 0.25) * 6;
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
    }

    drawSky();
    drawSkyExtras();
    drawClouds();
    drawCitySilhouette();
    drawPipes();
    drawGround();
    drawGhostBird();
    drawBird();
    drawSparkles();
    drawRain();
    if (chaosConfig.headwind) {
      ctx.save();
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      for (const w of windStreaks) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${w.alpha})`;
        ctx.beginPath();
        ctx.moveTo(w.x, w.y);
        ctx.lineTo(w.x + w.len, w.y + 4);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawSeasonParticles();
    drawUI();

    if (shopOpen) {
      birdPreviewCtx.clearRect(0, 0, birdPreviewCanvas.width, birdPreviewCanvas.height);
      const nowMs = performance.now();
      drawPreviewTrail(birdPreviewCtx, 92, 58, nowMs * 0.001);
      drawBirdAt(birdPreviewCtx, 92, 58, -0.1, nowMs * 0.012, 1.3);

      // Live preview of selected pipe style
      if (pipeBodySprite && pipeCapSprite) {
        birdPreviewCtx.drawImage(pipeBodySprite, 166, 42, 56, 64);
        birdPreviewCtx.drawImage(pipeCapSprite, 162, 38, 64, 24);
      }
    }

    if (flashAlpha > 0) {
      ctx.fillStyle = `rgba(255, 255, 255, ${flashAlpha})`;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
    }

    ctx.restore();
  }

  function startLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    const now = performance.now();
    lastTime = now;
    nextFrameAt = now;
    fpsFrames = 0;
    fpsTimer = 0;
    currentFps = targetFps;
    scheduleNextFrame();
  }

  function scheduleNextFrame() {
    rafId = requestAnimationFrame((ts) => {
      rafId = null;
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
      tickLoop(ts);
    });
    if (targetFps >= 60) {
      const delay = Math.max(4, Math.round(1000 / targetFps));
      timerId = setTimeout(() => {
        timerId = null;
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        tickLoop(performance.now());
      }, delay);
    }
  }

  function tickLoop(timestamp) {
    const rawDt = Math.max(0, (timestamp - lastTime) / 1000);
    if (targetFps < 60 && timestamp + 2 < nextFrameAt) {
      scheduleNextFrame();
      return;
    }

    // Snap near-60Hz VSync intervals to exact 1/60s so pipes never micro-stutter
    const dt =
      targetFps >= 60 && rawDt > 0.011 && rawDt < 0.023
        ? 1 / 60
        : Math.min(0.05, rawDt || 1 / targetFps);
    lastTime = timestamp;
    nextFrameAt = timestamp + 1000 / targetFps;

    if (rawDt > 0 && rawDt < 0.25) {
      fpsFrames += 1;
      fpsTimer += rawDt;
      if (fpsTimer >= 0.5) {
        currentFps = Math.round(fpsFrames / fpsTimer);
        fpsFrames = 0;
        fpsTimer = 0;
      }
    }

    update(dt);
    render(dt);
    scheduleNextFrame();
  }

  function getChartLayout() {
    return {
      w: stockCanvas.width,
      h: stockCanvas.height,
      padL: 34,
      padR: 14,
      padT: 18,
      padB: 24,
    };
  }

  function syncStockCanvasSize() {
    if (zoomAll) {
      const wrap = stockCanvas.parentElement;
      const w = Math.max(356, wrap.clientWidth);
      const h = Math.max(190, wrap.clientHeight);
      if (stockCanvas.width !== w || stockCanvas.height !== h) {
        stockCanvas.width = w;
        stockCanvas.height = h;
      }
    } else if (stockCanvas.width !== 356 || stockCanvas.height !== 190) {
      stockCanvas.width = 356;
      stockCanvas.height = 190;
    }
  }

  function getVisibleWindow() {
    const count = scoreHistory.length;
    if (count === 0) {
      return { start: 0, end: 0, visibleCount: 0 };
    }
    if (zoomAll || chartRange === "all") {
      return { start: 0, end: count, visibleCount: count };
    }
    const winSize = parseInt(chartRange, 10) || 10;
    const clampedEnd = Math.max(1, Math.min(count, viewEnd || count));
    viewEnd = clampedEnd;
    const start = Math.max(0, clampedEnd - winSize);
    return {
      start,
      end: clampedEnd,
      visibleCount: clampedEnd - start,
    };
  }

  function formatRunDate(ts) {
    if (!ts) return "—";
    const d = new Date(ts);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const min = String(d.getMinutes()).padStart(2, "0");
    return `${dd}/${mm} ${hh}:${min}`;
  }

  function renderAnalyticsPanels() {
    const buckets = [
      { label: "0–4", count: 0 },
      { label: "5–14", count: 0 },
      { label: "15–29", count: 0 },
      { label: "30+", count: 0 },
    ];

    for (const item of scoreHistory) {
      const s = item.score;
      if (s < 5) buckets[0].count += 1;
      else if (s < 15) buckets[1].count += 1;
      else if (s < 30) buckets[2].count += 1;
      else buckets[3].count += 1;
    }

    const maxBucket = Math.max(1, ...buckets.map((b) => b.count));
    distBars.innerHTML = buckets
      .map((b) => {
        const pct = Math.round((b.count / maxBucket) * 100);
        return `<div class="dist-row">
          <span class="dist-label">${b.label}</span>
          <div class="dist-track"><div class="dist-fill" style="width:${pct}%"></div></div>
          <span class="dist-count">${b.count}</span>
        </div>`;
      })
      .join("");

    const top5 = scoreHistory
      .slice()
      .sort((a, b) => b.score - a.score || b.ts - a.ts)
      .slice(0, 5);

    if (top5.length === 0) {
      topRunsList.innerHTML = `<li class="top-run-item"><span class="top-run-date">No runs yet</span></li>`;
    } else {
      topRunsList.innerHTML = top5
        .map(
          (item, i) => `<li class="top-run-item">
            <span class="top-run-score">#${i + 1} · ${item.score}</span>
            <span class="top-run-date">${formatRunDate(item.ts)}</span>
          </li>`
        )
        .join("");
    }
  }

  function renderStockChart() {
    syncStockCanvasSize();
    renderAnalyticsPanels();
    const { w, h, padL, padR, padT, padB } = getChartLayout();
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    stockCtx.clearRect(0, 0, w, h);

    const count = scoreHistory.length;
    if (count === 0) {
      chartEmpty.hidden = false;
      latestScoreVal.textContent = "0";
      scoreDeltaVal.textContent = "0 (0%)";
      scoreDeltaVal.className = "price-delta neutral";
      statGames.textContent = "0";
      statBest.textContent = String(bestScore);
      statAvg.textContent = "0.0";
      statImproveLabel.textContent = "20";
      statImprove.textContent = "—";
      statImprove.className = "stat-val neutral";
      statClicks.textContent = totalClicks.toLocaleString();
      hoverReadout.textContent = "Play a game to inspect runs";
      return;
    }

    chartEmpty.hidden = true;
    const allScores = scoreHistory.map((item) => item.score);
    const { start, end, visibleCount } = getVisibleWindow();
    const visibleScores = allScores.slice(start, end);

    const currentAtView = allScores[end - 1];
    const prevAtView = end > 1 ? allScores[end - 2] : currentAtView;
    const diff = currentAtView - prevAtView;
    const pct = prevAtView > 0 ? Math.round((diff / prevAtView) * 100) : diff > 0 ? 100 : 0;

    latestScoreVal.textContent = String(currentAtView);
    if (diff > 0) {
      scoreDeltaVal.textContent = `+${diff} (+${pct}%) ▲`;
      scoreDeltaVal.className = "price-delta up";
    } else if (diff < 0) {
      scoreDeltaVal.textContent = `${diff} (${pct}%) ▼`;
      scoreDeltaVal.className = "price-delta down";
    } else {
      scoreDeltaVal.textContent = `0 (0%) •`;
      scoreDeltaVal.className = "price-delta neutral";
    }

    const total = allScores.reduce((a, b) => a + b, 0);
    const overallAvg = total / count;
    statGames.textContent = String(count);
    statBest.textContent = String(Math.max(bestScore, ...allScores));
    statAvg.textContent = overallAvg.toFixed(1);

    // Compare cumulative average against growing baseline (starts at first 20 games and grows by 1 each game)
    const displayNum = 20 + Math.max(0, count - displayBaseCount);
    statImproveLabel.textContent = String(displayNum);
    statClicks.textContent = totalClicks.toLocaleString();
    if (count <= 20) {
      statImprove.textContent = "0.0%";
      statImprove.className = "stat-val neutral";
    } else {
      const baselineCount = Math.min(count, displayNum);
      const baselineScores = allScores.slice(0, baselineCount);
      const baselineAvg = baselineScores.reduce((a, b) => a + b, 0) / baselineCount;

      if (baselineAvg === 0) {
        if (overallAvg > 0) {
          statImprove.textContent = `+${overallAvg.toFixed(1)} ▲`;
          statImprove.className = "stat-val up";
        } else {
          statImprove.textContent = "0.0%";
          statImprove.className = "stat-val neutral";
        }
      } else {
        const improvePct = ((overallAvg - baselineAvg) / baselineAvg) * 100;
        const formatted = Math.abs(improvePct) < 0.05 ? "0.0" : improvePct.toFixed(1);
        if (improvePct > 0.05) {
          statImprove.textContent = `+${formatted}% ▲`;
          statImprove.className = "stat-val up";
        } else if (improvePct < -0.05) {
          statImprove.textContent = `${formatted}% ▼`;
          statImprove.className = "stat-val down";
        } else {
          statImprove.textContent = "0.0%";
          statImprove.className = "stat-val neutral";
        }
      }
    }

    const maxVal = Math.max(4, ...visibleScores, bestScore);
    const minVal = 0;

    // Horizontal grid lines + Y labels
    const gridSteps = 4;
    stockCtx.font = "600 10px system-ui, sans-serif";
    stockCtx.textAlign = "right";
    stockCtx.textBaseline = "middle";
    for (let i = 0; i <= gridSteps; i++) {
      const ratio = i / gridSteps;
      const y = padT + plotH * (1 - ratio);
      const val = Math.round(minVal + (maxVal - minVal) * ratio);

      stockCtx.strokeStyle = "rgba(148, 163, 184, 0.14)";
      stockCtx.lineWidth = 1;
      stockCtx.beginPath();
      stockCtx.moveTo(padL, y);
      stockCtx.lineTo(w - padR, y);
      stockCtx.stroke();

      stockCtx.fillStyle = "#64748b";
      stockCtx.fillText(String(val), padL - 6, y);
    }

    // ATH (All-Time High) horizontal dashed line
    const athScore = Math.max(bestScore, ...allScores);
    const athY = padT + plotH * (1 - (athScore - minVal) / (maxVal - minVal));
    stockCtx.save();
    stockCtx.strokeStyle = "rgba(250, 204, 21, 0.7)";
    stockCtx.lineWidth = 1.25;
    stockCtx.setLineDash([5, 4]);
    stockCtx.beginPath();
    stockCtx.moveTo(padL, athY);
    stockCtx.lineTo(w - padR, athY);
    stockCtx.stroke();
    stockCtx.setLineDash([]);
    stockCtx.fillStyle = "#facc15";
    stockCtx.font = "700 9px system-ui, sans-serif";
    stockCtx.textAlign = "right";
    stockCtx.textBaseline = "bottom";
    stockCtx.fillText(`ATH ${athScore}`, w - padR - 2, Math.max(padT + 10, athY - 2));
    stockCtx.restore();

    // Straight horizontal Average (AVG) line
    const avgY = padT + plotH * (1 - (overallAvg - minVal) / (maxVal - minVal));
    stockCtx.save();
    stockCtx.strokeStyle = "rgba(56, 189, 248, 0.8)";
    stockCtx.lineWidth = 1.5;
    stockCtx.beginPath();
    stockCtx.moveTo(padL, avgY);
    stockCtx.lineTo(w - padR, avgY);
    stockCtx.stroke();
    stockCtx.fillStyle = "#38bdf8";
    stockCtx.font = "700 9px system-ui, sans-serif";
    stockCtx.textAlign = "right";
    stockCtx.textBaseline = "bottom";
    stockCtx.fillText(`AVG ${overallAvg.toFixed(1)}`, w - padR - 2, Math.max(padT + 10, avgY - 2));
    stockCtx.restore();

    // Map visible points
    const points = visibleScores.map((val, localIdx) => {
      const globalIdx = start + localIdx;
      const x =
        visibleCount === 1
          ? padL + plotW / 2
          : padL + (localIdx / (visibleCount - 1)) * plotW;
      const y = padT + plotH * (1 - (val - minVal) / (maxVal - minVal));
      return { x, y, val, idx: globalIdx };
    });

    // Overall trend color within visible window
    const firstVis = visibleScores[0];
    const lastVis = visibleScores[visibleScores.length - 1];
    const isUp = visibleCount === 1 ? lastVis > 0 : lastVis >= firstVis;
    const lineColor = isUp ? "#22c55e" : "#ef4444";
    const fillTop = isUp ? "rgba(34, 197, 94, 0.28)" : "rgba(239, 68, 68, 0.28)";
    const fillBottom = isUp ? "rgba(34, 197, 94, 0.0)" : "rgba(239, 68, 68, 0.0)";

    // Area gradient
    if (points.length > 1) {
      const areaGrad = stockCtx.createLinearGradient(0, padT, 0, padT + plotH);
      areaGrad.addColorStop(0, fillTop);
      areaGrad.addColorStop(1, fillBottom);

      stockCtx.beginPath();
      stockCtx.moveTo(points[0].x, padT + plotH);
      for (const p of points) {
        stockCtx.lineTo(p.x, p.y);
      }
      stockCtx.lineTo(points[points.length - 1].x, padT + plotH);
      stockCtx.closePath();
      stockCtx.fillStyle = areaGrad;
      stockCtx.fill();

      // Main stock line
      stockCtx.beginPath();
      stockCtx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        stockCtx.lineTo(points[i].x, points[i].y);
      }
      stockCtx.strokeStyle = lineColor;
      stockCtx.lineWidth = zoomAll && visibleCount > 20 ? 1.8 : 2.5;
      stockCtx.lineJoin = "round";
      stockCtx.lineCap = "round";
      stockCtx.stroke();
    }

    // Individual run markers (green if >= previous global run, red if < previous)
    const baseRadius = zoomAll && visibleCount > 24 ? 1.8 : zoomAll && visibleCount > 12 ? 2.3 : 3;
    for (const p of points) {
      const prevGlobal = p.idx > 0 ? allScores[p.idx - 1] : 0;
      const ptUp = p.idx === 0 ? p.val > 0 : p.val >= prevGlobal;
      const isHovered = hoverIndex === p.idx;

      if (isHovered) {
        stockCtx.strokeStyle = "rgba(248, 250, 252, 0.35)";
        stockCtx.lineWidth = 1;
        stockCtx.setLineDash([3, 3]);
        stockCtx.beginPath();
        stockCtx.moveTo(p.x, padT);
        stockCtx.lineTo(p.x, padT + plotH);
        stockCtx.stroke();
        stockCtx.setLineDash([]);
      }

      stockCtx.fillStyle = ptUp ? "#4ade80" : "#f87171";
      stockCtx.beginPath();
      stockCtx.arc(p.x, p.y, isHovered ? 5 : baseRadius, 0, Math.PI * 2);
      stockCtx.fill();

      if (isHovered) {
        stockCtx.strokeStyle = "#f8fafc";
        stockCtx.lineWidth = 2;
        stockCtx.stroke();
      }
    }

    // Scrollbar thumb showing current position along the timeline
    if (count > 1) {
      const trackY = h - 4;
      const thumbW = Math.max(20, (visibleCount / count) * plotW);
      const thumbX =
        count === visibleCount
          ? padL
          : padL + ((end - 1) / (count - 1)) * (plotW - thumbW);

      stockCtx.fillStyle = "rgba(148, 163, 184, 0.18)";
      stockCtx.fillRect(padL, trackY, plotW, 2);
      stockCtx.fillStyle = "rgba(148, 163, 184, 0.65)";
      stockCtx.fillRect(thumbX, trackY, thumbW, 2);
    }

    // X-axis range labels
    stockCtx.fillStyle = "#64748b";
    stockCtx.font = "600 10px system-ui, sans-serif";
    stockCtx.textAlign = "left";
    stockCtx.fillText(`Run #${start + 1}`, padL, h - 10);
    if (visibleCount > 1) {
      stockCtx.textAlign = "right";
      stockCtx.fillText(`Run #${end}`, w - padR, h - 10);
    }

    // Compact legend (top-left of plot)
    stockCtx.font = "700 9px system-ui, sans-serif";
    stockCtx.textAlign = "left";
    stockCtx.textBaseline = "top";
    stockCtx.fillStyle = "#38bdf8";
    stockCtx.fillText("— AVG", padL + 4, 4);
    stockCtx.fillStyle = "#facc15";
    stockCtx.fillText("--- ATH", padL + 44, 4);

    const hoveredPoint = points.find((p) => p.idx === hoverIndex);
    if (hoveredPoint) {
      hoverReadout.textContent = `Run #${hoveredPoint.idx + 1}: Score ${hoveredPoint.val}`;
    } else if (zoomAll) {
      hoverReadout.textContent = "Full history view • Hover to inspect";
    } else {
      hoverReadout.textContent = "Scroll wheel to move graph • Hover to inspect";
    }
  }

  function setZoomAll(enabled) {
    zoomAll = enabled;
    chartModal.classList.toggle("fullscreen", zoomAll);
    zoomAllBtn.classList.toggle("active", zoomAll);
    zoomAllBtn.setAttribute("aria-pressed", String(zoomAll));
    hoverIndex = null;
    requestAnimationFrame(() => {
      if (chartOpen) renderStockChart();
    });
  }

  function openChartModal() {
    if (soundModalOpen) closeSoundModal();
    if (shopOpen) closeShopModal();
    chartOpen = true;
    hoverIndex = null;
    viewEnd = scoreHistory.length;
    chartModal.hidden = false;
    renderStockChart();
  }

  function closeChartModal() {
    chartOpen = false;
    setZoomAll(false);
    chartModal.hidden = true;
  }

  function renderSoundPacks() {
    const activeId = soundTarget === "score" ? scorePack : soundPack;
    const flapObj = ALL_SOUNDS.find((s) => s.id === soundPack);
    const scoreObj = ALL_SOUNDS.find((s) => s.id === scorePack);
    soundCurrentInfo.innerHTML = `<span>Click: <strong>${flapObj ? flapObj.name : soundPack}</strong></span><span>Pipe: <strong>${scoreObj ? scoreObj.name : scorePack}</strong></span>`;

    soundTargetBar.querySelectorAll("[data-sound-target]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.soundTarget === soundTarget);
    });

    soundPackGrid.innerHTML = ALL_SOUNDS.map(
      (p) => `<button class="sound-pack-item ${p.id === activeId ? "active" : ""}" type="button" data-pack="${p.id}">
        <span class="sound-pack-name">${p.name}</span>
        <span class="sound-pack-desc">${p.desc}</span>
      </button>`
    ).join("");
  }

  function openSoundModal() {
    if (chartOpen) closeChartModal();
    if (shopOpen) closeShopModal();
    soundModalOpen = true;
    renderSoundPacks();
    soundModal.hidden = false;
  }

  function closeSoundModal() {
    soundModalOpen = false;
    soundModal.hidden = true;
  }

  function renderShopOptions() {
    bodyColorGrid.innerHTML = BODY_COLORS.map(
      (c) =>
        `<button class="swatch-btn ${birdStyle.body === c ? "active" : ""}" type="button" style="background:${c}" data-style-key="body" data-style-val="${c}" aria-label="Body color ${c}"></button>`
    ).join("");

    wingColorGrid.innerHTML = WING_COLORS.map(
      (c) =>
        `<button class="swatch-btn ${birdStyle.wing === c ? "active" : ""}" type="button" style="background:${c}" data-style-key="wing" data-style-val="${c}" aria-label="Wing color ${c}"></button>`
    ).join("");

    beakColorGrid.innerHTML = BEAK_COLORS.map(
      (c) =>
        `<button class="swatch-btn ${birdStyle.beak === c ? "active" : ""}" type="button" style="background:${c}" data-style-key="beak" data-style-val="${c}" aria-label="Beak color ${c}"></button>`
    ).join("");

    hatGrid.innerHTML = HATS.map(
      (h) =>
        `<button class="chip-btn ${birdStyle.hat === h.id ? "active" : ""}" type="button" data-style-key="hat" data-style-val="${h.id}">${h.label}</button>`
    ).join("");

    trailGrid.innerHTML = TRAILS.map(
      (t) =>
        `<button class="chip-btn ${birdStyle.trail === t.id ? "active" : ""}" type="button" data-style-key="trail" data-style-val="${t.id}">${t.label}</button>`
    ).join("");

    pipeStyleGrid.innerHTML = PIPE_STYLES.map(
      (p) =>
        `<button class="chip-btn ${birdStyle.pipe === p.id ? "active" : ""}" type="button" data-style-key="pipe" data-style-val="${p.id}">${p.label}</button>`
    ).join("");
  }

  function getActiveReplayData() {
    if (replaySource === "last") {
      return lastReplay && lastReplay.samples && lastReplay.samples.length > 1 ? lastReplay : null;
    }
    if (bestReplay && bestReplay.samples && bestReplay.samples.length > 1) {
      return bestReplay;
    }
    if (bestGhostSamples.length > 1) {
      return {
        samples: bestGhostSamples,
        pipes: [],
        score: bestScore,
        playableHeight: PLAYABLE_HEIGHT,
        birdX: BIRD_X,
      };
    }
    return null;
  }

  function syncReplayCanvasSize() {
    const wrap = replayCanvas.parentElement;
    if (!wrap) return;
    const rawW = Math.max(320, wrap.clientWidth);
    const rawH = Math.max(240, wrap.clientHeight);
    const scale = Math.min(1, 600 / rawH);
    const w = Math.round(rawW * scale);
    const h = Math.round(rawH * scale);
    if (replayCanvas.width !== w || replayCanvas.height !== h) {
      replayCanvas.width = w;
      replayCanvas.height = h;
    }
  }

  function renderReplay3D(data, origY, origR, origPlayableH, origBirdX, rw, rh) {
    const isFP = replayFirstPerson;
    const effYaw = (isFP ? 0 : 0.14) + replayCamYaw;
    const effPitch = Math.max(-0.85, Math.min(0.85, replayCamPitch + (isFP ? origR * 0.42 : 0)));
    const cosY = Math.cos(effYaw);
    const sinY = Math.sin(effYaw);
    const cosP = Math.cos(effPitch);
    const sinP = Math.sin(effPitch);
    const pivotZ = isFP ? 0 : 95;
    const camDist = isFP ? 0 : 235;
    const focal = isFP ? 260 : 250;
    const vanishX = rw * 0.5;
    const centerY = rh * 0.44;
    const horizonY = Math.max(0, Math.min(rh, centerY - focal * Math.tan(effPitch)));
    const cameraY = isFP ? origY : origY * 0.65 + origPlayableH * 0.18;
    const yScale = (rh / origPlayableH) * 0.88;
    const groundWorldY = origPlayableH;

    const projectPt = (wx, wy, wz) => {
      const dx = wx;
      const dy = (wy - cameraY) * yScale;
      const dz = wz - pivotZ;
      const rx = dx * cosY - dz * sinY;
      const rz1 = dx * sinY + dz * cosY;
      const ry = dy * cosP - rz1 * sinP;
      const rz = dy * sinP + rz1 * cosP;
      const cz = Math.max(isFP ? 12 : 28, rz + camDist);
      const s = focal / cz;
      return {
        sx: vanishX + rx * s,
        sy: centerY + ry * s,
        s,
        cz,
      };
    };

    // Collect & depth-sort pipes (far -> near) and compute replayScore first for dynamic sky
    const pal = PIPE_PALETTES[birdStyle?.pipe] || PIPE_PALETTES.classic;
    const baseStops = birdStyle?.pipe === "lava" ? ["#1c1917", "#44403c", "#292524", "#0c0a09"] : pal.stops;
    const strokeCol = birdStyle?.pipe === "lava" ? "#dc2626" : pal.stroke;

    let replayScore = 0;
    const visiblePipes = [];
    for (const p of data.pipes || []) {
      if (replayTime < p.t) continue;
      const origPipeX = p.x - PIPE_SPEED * (replayTime - p.t);
      const z = origPipeX - origBirdX;
      if (z < -PIPE_WIDTH * 0.5) {
        replayScore += 1;
        continue;
      }
      if (z <= 1100) {
        visiblePipes.push({ z, top: p.top });
      }
    }
    visiblePipes.sort((a, b) => b.z - a.z);

    // Sky up to horizon
    if (horizonY > 0) {
      const replayCycleScore = Math.floor(replayScore / SUN_STEP_POINTS) * SUN_STEP_POINTS;
      drawSkyLayer(replayCtx, rw, horizonY + 4, replayCycleScore, replayTime);
    }

    // 3D Ground plane with perspective grass bands rushing toward camera
    if (horizonY < rh) {
      const groundGrad = replayCtx.createLinearGradient(0, horizonY, 0, rh);
      groundGrad.addColorStop(0, "#73bf2e");
      groundGrad.addColorStop(0.35, "#559a20");
      groundGrad.addColorStop(1, "#ded895");
      replayCtx.fillStyle = groundGrad;
      replayCtx.fillRect(0, horizonY, rw, rh - horizonY);

      replayCtx.save();
      replayCtx.beginPath();
      replayCtx.rect(0, horizonY, rw, rh - horizonY);
      replayCtx.clip();

      // Perspective depth lines on the ground
      replayCtx.strokeStyle = "rgba(156, 230, 89, 0.35)";
      replayCtx.lineWidth = 1.5;
      for (let i = -5; i <= 5; i++) {
        const pNear = projectPt(i * 150, groundWorldY, -120);
        const pFar = projectPt(i * 150, groundWorldY, 1050);
        replayCtx.beginPath();
        replayCtx.moveTo(pNear.sx, pNear.sy);
        replayCtx.lineTo(pFar.sx, pFar.sy);
        replayCtx.stroke();
      }
      const zScroll = (replayTime * PIPE_SPEED) % 90;
      for (let z = 30; z < 950; z += 90) {
        const zz = z - zScroll;
        if (zz <= -80) continue;
        const pLeft = projectPt(-850, groundWorldY, zz);
        const pRight = projectPt(850, groundWorldY, zz);
        const pMid = projectPt(0, groundWorldY, zz);
        replayCtx.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.35, 0.24 * pMid.s)})`;
        replayCtx.beginPath();
        replayCtx.moveTo(pLeft.sx, pLeft.sy);
        replayCtx.lineTo(pRight.sx, pRight.sy);
        replayCtx.stroke();
      }
      replayCtx.restore();
    }

    const pipeWorldHalfW = 72;
    const pipeWorldDepth = 64;

    const isFrontFacing = (a, b, c) =>
      (b.sx - a.sx) * (c.sy - a.sy) - (b.sy - a.sy) * (c.sx - a.sx) > 0;

    const drawQuad = (pts, fillStyle, lineW) => {
      if (!isFrontFacing(pts[0], pts[1], pts[2])) return;
      replayCtx.fillStyle = fillStyle;
      replayCtx.beginPath();
      replayCtx.moveTo(pts[0].sx, pts[0].sy);
      replayCtx.lineTo(pts[1].sx, pts[1].sy);
      replayCtx.lineTo(pts[2].sx, pts[2].sy);
      replayCtx.lineTo(pts[3].sx, pts[3].sy);
      replayCtx.closePath();
      replayCtx.fill();
      replayCtx.strokeStyle = strokeCol;
      replayCtx.lineWidth = lineW;
      replayCtx.stroke();
    };

    const drawBoxFaces = (halfW, y0, y1, z0, z1) => {
      const flt = projectPt(-halfW, y0, z0);
      const frt = projectPt(halfW, y0, z0);
      const flb = projectPt(-halfW, y1, z0);
      const frb = projectPt(halfW, y1, z0);
      const blt = projectPt(-halfW, y0, z1);
      const brt = projectPt(halfW, y0, z1);
      const blb = projectPt(-halfW, y1, z1);
      const brb = projectPt(halfW, y1, z1);

      const lineW = Math.max(1, 2 * flt.s);
      const minX = Math.min(flt.sx, frt.sx, flb.sx, frb.sx);
      const maxX = Math.max(flt.sx, frt.sx, flb.sx, frb.sx);
      const fGrad = replayCtx.createLinearGradient(minX, 0, Math.max(minX + 1, maxX), 0);
      fGrad.addColorStop(0, baseStops[0]);
      fGrad.addColorStop(0.3, baseStops[1]);
      fGrad.addColorStop(0.7, baseStops[2]);
      fGrad.addColorStop(1, baseStops[3]);

      drawQuad([blt, flt, flb, blb], baseStops[3], lineW); // Left wall
      drawQuad([frt, brt, brb, frb], baseStops[2], lineW); // Right wall
      drawQuad([blt, brt, frt, flt], baseStops[0], lineW); // Top face
      drawQuad([flb, frb, brb, blb], baseStops[3], lineW); // Bottom face
      drawQuad([flt, frt, frb, flb], fGrad, lineW);        // Front face
    };

    const draw3DBox = (yTop, yBot, zFront, halfW, cap) => {
      const zBack = zFront + pipeWorldDepth;
      drawBoxFaces(halfW, yTop, yBot, zFront, zBack);

      if (cap) {
        const capH = 22;
        const cTop = cap === "bottom" ? yTop : yBot - capH;
        const cBot = cTop + capH;
        drawBoxFaces(halfW + 8, cTop, cBot, zFront - 4, zBack + 4);
      }
    };

    for (const vp of visiblePipes) {
      const botY = vp.top + PIPE_GAP;
      draw3DBox(-220, vp.top, vp.z, pipeWorldHalfW, "top");
      draw3DBox(botY, groundWorldY, vp.z, pipeWorldHalfW, "bottom");
    }

    // Foreground 3D bird + drop shadow on ground (omitted in First-Person)
    if (!isFP) {
      const birdProj = projectPt(0, origY, 0);
      const groundProj = projectPt(0, groundWorldY, 0);
      replayCtx.save();
      replayCtx.fillStyle = "rgba(15, 23, 42, 0.32)";
      replayCtx.beginPath();
      replayCtx.ellipse(
        groundProj.sx,
        Math.min(rh - 16, groundProj.sy),
        Math.max(10, 24 * groundProj.s),
        Math.max(4, 7 * groundProj.s),
        0,
        0,
        Math.PI * 2
      );
      replayCtx.fill();
      replayCtx.restore();

      const birdScale = Math.max(0.65, Math.min(2.1, birdProj.s * 1.25));
      drawBirdAt(replayCtx, birdProj.sx, birdProj.sy, origR * 0.6, replayTime * 14, birdScale);
    }

    // Subtle orbit hint
    replayCtx.save();
    replayCtx.font = "600 11px system-ui, sans-serif";
    replayCtx.textAlign = "left";
    replayCtx.textBaseline = "bottom";
    replayCtx.fillStyle = "rgba(15, 23, 42, 0.55)";
    replayCtx.fillText(
      isFP ? "👁️ First-Person • Drag to look around • Double-click to reset" : "🖱️ Drag to rotate • Double-click to reset",
      12,
      rh - 14
    );
    replayCtx.restore();

    return replayScore;
  }

  function renderReplayPlayer(dt) {
    syncReplayCanvasSize();
    const rw = replayCanvas.width;
    const rh = replayCanvas.height;
    const data = getActiveReplayData();

    if (!data) {
      replayEmpty.hidden = false;
      replayScoreBadge.textContent = "Score: 0";
      replayCtx.clearRect(0, 0, rw, rh);
      return;
    }

    replayEmpty.hidden = true;
    const samples = data.samples;
    const duration = Math.max(0.1, samples[samples.length - 1].t);

    if (replayPlaying) {
      replayTime += dt * replaySpeed;
      if (replayTime >= duration) {
        replayTime = duration;
        replayPlaying = false;
        replayPlayPauseBtn.textContent = "▶️ Play";
      }
    }

    // Interpolate bird position & rotation at replayTime
    let idx = 0;
    while (idx < samples.length - 2 && samples[idx + 1].t < replayTime) {
      idx += 1;
    }
    const s0 = samples[idx];
    const s1 = samples[idx + 1];
    const span = Math.max(0.0001, s1.t - s0.t);
    const alpha = Math.max(0, Math.min(1, (replayTime - s0.t) / span));
    const origY = s0.y + (s1.y - s0.y) * alpha;
    const origR = s0.r + (s1.r - s0.r) * alpha;

    const origPlayableH = data.playableHeight || PLAYABLE_HEIGHT;
    const origBirdX = data.birdX || BIRD_X;
    let replayScore = 0;

    if (replay3D || replayFirstPerson) {
      replayScore = renderReplay3D(data, origY, origR, origPlayableH, origBirdX, rw, rh);
    } else {
      const groundH = Math.round(Math.min(96, rh * 0.16));
      const playableH = rh - groundH;
      const scaleY = playableH / origPlayableH;
      const replayBirdX = Math.max(96, Math.min(220, rw * 0.22));

      const pipeW = PIPE_WIDTH * scaleY;
      for (const p of data.pipes || []) {
        if (replayTime < p.t) continue;
        const origPipeX = p.x - PIPE_SPEED * (replayTime - p.t);
        const px = replayBirdX + (origPipeX - origBirdX) * scaleY;
        if (px + pipeW / 2 < replayBirdX) {
          replayScore += 1;
        }
      }

      // Sky
      const replayCycleScore = Math.floor(replayScore / SUN_STEP_POINTS) * SUN_STEP_POINTS;
      drawSkyLayer(replayCtx, rw, playableH, replayCycleScore, replayTime);

      // Pipes at replayTime
      for (const p of data.pipes || []) {
        if (replayTime < p.t) continue;
        const origPipeX = p.x - PIPE_SPEED * (replayTime - p.t);
        const px = replayBirdX + (origPipeX - origBirdX) * scaleY;
        const topH = p.top * scaleY;
        const gapH = PIPE_GAP * scaleY;
        const botY = topH + gapH;

        if (px + pipeW > -20 && px < rw + 20) {
          if (topH > 0) {
            replayCtx.drawImage(pipeBodySprite, px - 2 * scaleY, 0, pipeW + 4 * scaleY, topH);
            replayCtx.drawImage(pipeCapSprite, px - 5 * scaleY, topH - 22 * scaleY, pipeW + 10 * scaleY, 22 * scaleY);
          }
          const botH = playableH - botY;
          if (botH > 0) {
            replayCtx.drawImage(pipeBodySprite, px - 2 * scaleY, botY, pipeW + 4 * scaleY, botH);
            replayCtx.drawImage(pipeCapSprite, px - 5 * scaleY, botY, pipeW + 10 * scaleY, 22 * scaleY);
          }
        }
      }

      // Ground
      const gOffset = (replayTime * PIPE_SPEED * scaleY) % 240;
      for (let gx = -gOffset; gx < rw + 240; gx += 240) {
        replayCtx.drawImage(groundTileCanvas, gx, playableH, 240, groundH);
      }

      // Bird
      drawBirdAt(replayCtx, replayBirdX, origY * scaleY, origR, replayTime * 14, Math.max(0.65, scaleY));
    }

    // Score & speed badge on canvas
    const viewTag = replayFirstPerson ? " • 1P" : replay3D ? " • 3D" : "";
    replayScoreBadge.textContent = `Best: ${data.score} • ${replaySpeed}x${viewTag}`;
    replayCtx.font = "900 28px system-ui, sans-serif";
    replayCtx.textAlign = "center";
    replayCtx.textBaseline = "middle";
    replayCtx.lineWidth = 4;
    replayCtx.strokeStyle = "#1e293b";
    replayCtx.strokeText(String(replayScore), rw / 2, 34);
    replayCtx.fillStyle = "#ffffff";
    replayCtx.fillText(String(replayScore), rw / 2, 34);

    // Progress bar at bottom
    const prog = Math.max(0, Math.min(1, replayTime / duration));
    replayCtx.fillStyle = "rgba(15, 23, 42, 0.55)";
    replayCtx.fillRect(0, rh - 6, rw, 6);
    replayCtx.fillStyle = "#38bdf8";
    replayCtx.fillRect(0, rh - 6, rw * prog, 6);
  }

  function openReplayModal() {
    if (chartOpen) closeChartModal();
    if (soundModalOpen) closeSoundModal();
    if (shopOpen) closeShopModal();
    replayOpen = true;
    replayTime = 0;
    replayPlaying = true;
    replayPlayPauseBtn.textContent = "⏸️ Pause";
    replayModal.hidden = false;
    requestAnimationFrame(() => renderReplayPlayer(0));
  }

  function closeReplayModal() {
    replayOpen = false;
    replayModal.hidden = true;
  }

  function openShopModal() {
    if (chartOpen) closeChartModal();
    if (soundModalOpen) closeSoundModal();
    if (replayOpen) closeReplayModal();
    if (chaosModalOpen) closeChaosModal();
    shopOpen = true;
    renderShopOptions();
    shopModal.hidden = false;
  }

  function closeShopModal() {
    shopOpen = false;
    shopModal.hidden = true;
  }

  function openChaosModal() {
    if (chartOpen) closeChartModal();
    if (soundModalOpen) closeSoundModal();
    if (replayOpen) closeReplayModal();
    if (shopOpen) closeShopModal();
    chaosModalOpen = true;
    renderChaosModal();
    chaosModal.hidden = false;
  }

  function closeChaosModal() {
    chaosModalOpen = false;
    chaosModal.hidden = true;
  }

  // Input handlers
  window.addEventListener("keydown", (e) => {
    if (e.code === "Escape") {
      if (chartOpen) {
        closeChartModal();
        return;
      }
      if (soundModalOpen) {
        closeSoundModal();
        return;
      }
      if (shopOpen) {
        closeShopModal();
        return;
      }
      if (replayOpen) {
        closeReplayModal();
        return;
      }
      if (chaosModalOpen) {
        closeChaosModal();
        return;
      }
    }
    if (chartOpen || soundModalOpen || shopOpen || replayOpen || chaosModalOpen) return;

    if (e.code === "KeyQ") {
      e.preventDefault();
      if (!e.repeat) togglePause();
      return;
    }

    if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
      e.preventDefault();
      if (!e.repeat) flap();
    }
  });

  pauseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    togglePause();
  });

  canvas.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (!chartOpen && !soundModalOpen && !shopOpen && !replayOpen && !chaosModalOpen) flap();
  });

  replayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (replayOpen) {
      closeReplayModal();
    } else {
      openReplayModal();
    }
  });

  closeReplayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeReplayModal();
  });

  replayModal.addEventListener("click", (e) => {
    if (e.target === replayModal) {
      closeReplayModal();
    }
  });

  replayPlayPauseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const data = getActiveReplayData();
    if (!data) return;
    const dur = data.samples[data.samples.length - 1].t;
    if (!replayPlaying && replayTime >= dur) {
      replayTime = 0;
    }
    replayPlaying = !replayPlaying;
    replayPlayPauseBtn.textContent = replayPlaying ? "⏸️ Pause" : "▶️ Play";
  });

  replayRestartBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    replayTime = 0;
    replayPlaying = true;
    replayPlayPauseBtn.textContent = "⏸️ Pause";
  });

  replaySpeedBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      replaySpeed = parseFloat(btn.dataset.replaySpeed) || 1;
      replaySpeedBtns.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  const syncReplayViewButtons = () => {
    const is3DView = replay3D || replayFirstPerson;
    replay3DBtn.classList.toggle("active", replay3D && !replayFirstPerson);
    replay3DBtn.setAttribute("aria-pressed", String(replay3D && !replayFirstPerson));
    replayFPBtn.classList.toggle("active", replayFirstPerson);
    replayFPBtn.setAttribute("aria-pressed", String(replayFirstPerson));
    replayCanvas.classList.toggle("is-3d", is3DView);
    if (!is3DView) {
      replayDragging = false;
      replayCanvas.classList.remove("is-dragging");
    }
  };

  replay3DBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (replayFirstPerson) {
      replayFirstPerson = false;
      replay3D = true;
    } else {
      replay3D = !replay3D;
    }
    syncReplayViewButtons();
    renderReplayPlayer(0);
  });

  replayFPBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    replayFirstPerson = !replayFirstPerson;
    if (replayFirstPerson) {
      replay3D = false;
    }
    syncReplayViewButtons();
    renderReplayPlayer(0);
  });

  replayCanvas.addEventListener("pointerdown", (e) => {
    if ((!replay3D && !replayFirstPerson) || e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    replayDragging = true;
    replayDragStartX = e.clientX;
    replayDragStartY = e.clientY;
    replayDragStartYaw = replayCamYaw;
    replayDragStartPitch = replayCamPitch;
    replayCanvas.classList.add("is-dragging");
    replayCanvas.setPointerCapture?.(e.pointerId);
  });

  replayCanvas.addEventListener("pointermove", (e) => {
    if (!replayDragging || (!replay3D && !replayFirstPerson)) return;
    const dx = e.clientX - replayDragStartX;
    const dy = e.clientY - replayDragStartY;
    replayCamYaw = Math.max(-1.25, Math.min(1.25, replayDragStartYaw + dx * 0.007));
    replayCamPitch = Math.max(-0.55, Math.min(0.55, replayDragStartPitch + dy * 0.005));
    if (!replayPlaying) {
      renderReplayPlayer(0);
    }
  });

  const stopReplayDrag = (e) => {
    if (!replayDragging) return;
    replayDragging = false;
    replayCanvas.classList.remove("is-dragging");
    if (e.pointerId !== undefined) {
      replayCanvas.releasePointerCapture?.(e.pointerId);
    }
  };

  replayCanvas.addEventListener("pointerup", stopReplayDrag);
  replayCanvas.addEventListener("pointercancel", stopReplayDrag);

  replayCanvas.addEventListener("dblclick", (e) => {
    if (!replay3D && !replayFirstPerson) return;
    e.stopPropagation();
    replayCamYaw = 0;
    replayCamPitch = 0;
    renderReplayPlayer(0);
  });

  replaySourceBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      replaySource = btn.dataset.replaySource === "last" ? "last" : "best";
      replaySourceBtns.forEach((b) => b.classList.toggle("active", b === btn));
      replayTime = 0;
      replayPlaying = true;
      replayPlayPauseBtn.textContent = "⏸️ Pause";
      renderReplayPlayer(0);
    });
  });

  shopBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (shopOpen) {
      closeShopModal();
    } else {
      openShopModal();
    }
  });

  closeShopBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeShopModal();
  });

  shopModal.addEventListener("click", (e) => {
    if (e.target === shopModal) {
      closeShopModal();
    }
  });

  shopModal.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-style-key]");
    if (!btn) return;
    e.stopPropagation();
    birdStyle[btn.dataset.styleKey] = btn.dataset.styleVal;
    saveBirdStyle(birdStyle);
    if (btn.dataset.styleKey === "pipe") {
      buildPipeSprites();
    }
    renderShopOptions();
    playTone("flap");
  });

  soundPackBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (soundModalOpen) {
      closeSoundModal();
    } else {
      openSoundModal();
    }
  });

  closeSoundBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeSoundModal();
  });

  soundModal.addEventListener("click", (e) => {
    if (e.target === soundModal) {
      closeSoundModal();
    }
  });

  soundTargetBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-sound-target]");
    if (!btn) return;
    e.stopPropagation();
    soundTarget = btn.dataset.soundTarget === "score" ? "score" : "flap";
    renderSoundPacks();
  });

  soundPackGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pack]");
    if (!btn) return;
    e.stopPropagation();
    const chosenId = btn.dataset.pack;
    if (soundTarget === "score") {
      scorePack = chosenId;
      savePack(SCORE_PACK_KEY, scorePack);
    } else {
      soundPack = chosenId;
      savePack(SOUND_PACK_KEY, soundPack);
    }
    renderSoundPacks();
    if (!muted) {
      ensureAudio();
      if (audioCtx) playSoundById(chosenId, soundTarget);
    }
  });

  scoreMuteToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    scoreMuted = !scoreMuted;
    scoreMuteToggleBtn.textContent = scoreMuted ? "🔕" : "🔔";
    scoreMuteToggleBtn.setAttribute(
      "aria-label",
      scoreMuted ? "Unmute pipe pass sound" : "Mute pipe pass sound"
    );
  });

  soundToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    muted = !muted;
    soundToggleBtn.textContent = muted ? "🔇" : "🔊";
    soundToggleBtn.setAttribute("aria-label", muted ? "Unmute sound" : "Mute sound");
  });

  chartBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (chartOpen) {
      closeChartModal();
    } else {
      openChartModal();
    }
  });

  closeChartBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeChartModal();
  });

  zoomAllBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setZoomAll(!zoomAll);
  });

  rangeBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      chartRange = btn.dataset.range || "10";
      rangeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      hoverIndex = null;
      viewEnd = scoreHistory.length;
      renderStockChart();
    });
  });

  window.addEventListener("resize", () => {
    resizeGameCanvas();
    if (chartOpen && zoomAll) {
      renderStockChart();
    }
    if (replayOpen) {
      renderReplayPlayer(0);
    }
  });

  chartModal.addEventListener("click", (e) => {
    if (e.target === chartModal) {
      closeChartModal();
    }
  });

  resetHistoryBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    scoreHistory = [];
    saveHistory(scoreHistory);
    displayBaseCount = 0;
    saveDisplayBase(0);
    hoverIndex = null;
    renderStockChart();
  });

  stockCanvas.addEventListener("pointermove", (e) => {
    if (scoreHistory.length === 0) return;
    const rect = stockCanvas.getBoundingClientRect();
    const scaleX = stockCanvas.width / rect.width;
    const x = (e.clientX - rect.left) * scaleX;
    const { padL, padR, w } = getChartLayout();
    const plotW = w - padL - padR;
    const { start, visibleCount } = getVisibleWindow();

    if (visibleCount === 1) {
      hoverIndex = start;
    } else {
      const ratio = Math.max(0, Math.min(1, (x - padL) / plotW));
      hoverIndex = start + Math.round(ratio * (visibleCount - 1));
    }
    renderStockChart();
  });

  stockCanvas.addEventListener("pointerleave", () => {
    hoverIndex = null;
    renderStockChart();
  });

  stockCanvas.addEventListener(
    "wheel",
    (e) => {
      if (scoreHistory.length === 0 || zoomAll || chartRange === "all") return;
      e.preventDefault();

      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta === 0) return;
      const step = delta > 0 ? 1 : -1;
      const count = scoreHistory.length;

      viewEnd = Math.max(1, Math.min(count, viewEnd + step));
      hoverIndex = null;

      renderStockChart();
    },
    { passive: false }
  );

  practiceToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    practiceMode = !practiceMode;
    try {
      localStorage.setItem(PRACTICE_KEY, String(practiceMode));
    } catch {}
    updatePracticeButton();
  });

  chaosToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (chaosModalOpen) {
      closeChaosModal();
    } else {
      openChaosModal();
    }
  });

  closeChaosBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeChaosModal();
  });

  chaosModal.addEventListener("click", (e) => {
    if (e.target === chaosModal) {
      closeChaosModal();
    }
  });

  chaosMovingPipesBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    chaosConfig.movingPipes = !chaosConfig.movingPipes;
    saveChaosConfig();
    renderChaosModal();
    updateChaosButton();
  });

  chaosWindBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    chaosConfig.headwind = !chaosConfig.headwind;
    saveChaosConfig();
    renderChaosModal();
    updateChaosButton();
  });

  chaosSpeedBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      chaosConfig.speed = parseFloat(btn.dataset.chaosSpeed) || 1;
      saveChaosConfig();
      renderChaosModal();
      updateChaosButton();
    });
  });

  chaosGapBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      chaosConfig.gap = parseFloat(btn.dataset.chaosGap) || 1;
      saveChaosConfig();
      renderChaosModal();
      updateChaosButton();
    });
  });

  chaosPresetStormBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    chaosConfig = { movingPipes: true, headwind: true, speed: 1.2, gap: 1 };
    saveChaosConfig();
    renderChaosModal();
    updateChaosButton();
  });

  chaosResetBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    chaosConfig = { ...DEFAULT_CHAOS_CFG };
    saveChaosConfig();
    renderChaosModal();
    updateChaosButton();
  });

  seasonToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const idx = SEASONS.findIndex((s) => s.id === seasonMode);
    seasonMode = SEASONS[(idx + 1) % SEASONS.length].id;
    savePack(SEASON_KEY, seasonMode);
    updateSeasonButton();
  });

  musicToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    musicEnabled = !musicEnabled;
    try {
      localStorage.setItem(MUSIC_KEY, String(musicEnabled));
    } catch {}
    updateMusicButton();
    if (musicEnabled && !muted) {
      ensureAudio();
    }
  });

  ghostToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    ghostEnabled = !ghostEnabled;
    saveGhostEnabled(ghostEnabled);
    updateGravityButton();
  updateGhostButton();
  });

  weatherToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const idx = WEATHER_MODES.findIndex((m) => m.id === weatherMode);
    weatherMode = WEATHER_MODES[(idx + 1) % WEATHER_MODES.length].id;
    saveWeatherMode(weatherMode);
    updateGravityButton();
  updateGhostButton();
  updatePracticeButton();
  updateChaosButton();
  updateSeasonButton();
  updateMusicButton();
  updateWeatherButton();
  });

  gravityToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const idx = GRAVITY_OPTIONS.findIndex((g) => g.mult === gravityMult);
    gravityMult = GRAVITY_OPTIONS[(idx + 1) % GRAVITY_OPTIONS.length].mult;
    if (gravityMult !== 1) {
      runUsedCustomGravity = true;
    }
    try {
      localStorage.setItem(GRAVITY_KEY, String(gravityMult));
    } catch {}
    updateGravityButton();
  });

  fpsToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const idx = FPS_OPTIONS.indexOf(targetFps);
    targetFps = FPS_OPTIONS[(idx + 1) % FPS_OPTIONS.length];
    fpsToggleBtn.textContent = `${targetFps} FPS`;
    startLoop();
  });

  updateGravityButton();
  updateGhostButton();
  updatePracticeButton();
  updateChaosButton();
  updateSeasonButton();
  updateMusicButton();
  updateWeatherButton();
  resizeGameCanvas();
  resetGame();
  startLoop();
})();
