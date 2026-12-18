const DB_CONFIG = {
  url: "https://vcfqzebfihxdcunsowwu.supabase.co",
  anonKey: "sb_publishable_ifZXCl1lXauq3OPcvdKI_w_zZp7clC_"
};

const translations = {
  ru: {
    pageDescription: "Личная страница PRIVATYZ.",
    switchToEnglish: "Переключить сайт на английский",
    switchToRussian: "Переключить сайт на русский",
    discordDevStatus: "в сети // разработка",
    snowLabel: "Снег",
    avatarAlt: "Аватар PRIVATYZ",
    albumCover: "Обложка альбома",
    playerPlaceholder: "Игрок",
    accessGranted: "Доступ разрешён. Модуль Snake.exe загружен.",
    themeGroup: "Выбор темы",
    themeViolet: "Фиолетовая тема",
    themeEmerald: "Изумрудная тема",
    themeCyan: "Голубая тема",
    themeCrimson: "Малиновая тема",
    themeOrange: "Оранжевая тема",
    snowOn: "Выключить снег",
    snowOff: "Включить снег",
    locationHeading: "МЕСТОПОЛОЖЕНИЕ И МЕСТНОЕ ВРЕМЯ",
    locationValue: "Горно-Алтайск, RU",
    stackHeading: "СТЕК И ФОКУС",
    connect: "КОНТАКТЫ",
    telegramChannel: "Канал Telegram",
    musicLive: "МУЗЫКА LIVE",
    offline: "НЕ В СЕТИ",
    listeningNow: "СЕЙЧАС ИГРАЕТ",
    nothingPlaying: "Ничего не играет",
    musicOffline: "Музыка не воспроизводится",
    noApiConnection: "Нет связи с API",
    unknownArtist: "Неизвестный исполнитель",
    coverAlt: "Обложка: {title}",
    releases: "РЕЛИЗЫ // PRIVATYZ",
    upcoming: "СКОРО",
    comingSoon: "СКОРО",
    outNow: "УЖЕ ВЫШЕЛ",
    soon: "Скоро",
    releaseLoading: "Загрузка релизов...",
    newReleases: "Скоро новые релизы",
    untitled: "Без названия",
    previousTrack: "Предыдущий трек",
    nextTrack: "Следующий трек",
    listenPreview: "Слушать превью",
    releaseCover: "Обложка релиза",
    secretGame: "Секретная игра Змейка",
    secretModule: "СЕКРЕТНЫЙ МОДУЛЬ // 0x534E4B",
    databaseConnecting: "БД: подключение...",
    databaseSupabase: "БД: глобальная Supabase",
    databaseLocal: "БД: локальное хранилище",
    score: "СЧЁТ",
    topRecord: "РЕКОРД",
    hideModule: "Скрыть модуль",
    startHint: "Нажми «Старт» (WASD / стрелки)",
    nickname: "НИКНЕЙМ",
    snakeSkin: "ЦВЕТ ЗМЕЙКИ",
    themeAccent: "Цвет темы",
    matrixGreen: "Зелёный Matrix",
    cyberGold: "Киберзолото",
    stealthGhost: "Призрак",
    start: "Старт",
    pause: "Пауза",
    resume: "Дальше",
    reset: "Сброс",
    again: "Снова",
    restart: "Заново",
    gameOver: "Игра окончена · Счёт: {score}",
    leaderboard: "ГЛОБАЛЬНАЯ ТАБЛИЦА РЕКОРДОВ",
    refresh: "Обновить",
    loading: "Загрузка...",
    noRecords: "Рекордов пока нет",
    points: "очков",
    discordOffline: "не в сети // отошёл",
    discordOnline: "в сети",
    discordIdle: "неактивен",
    discordDnd: "не беспокоить",
    discordDev: "разработка",
    inApp: "в {app}",
    days: "д",
    hours: "ч",
    minutes: "м",
    seconds: "с",
    yandexMusic: "Яндекс Музыка",
    vkMusic: "VK Музыка",
    typewriterPhrases: [
      "Приветствую, я PRIVATYZ.",
      "Создаю минималистичные интерфейсы, скрипты на Lua и веб-приложения.",
      "Люблю аккуратный код, плавные анимации и скрытые пасхалки.",
      "Попробуй найти то, что спрятано на этой странице..."
    ]
  },
  en: {
    pageDescription: "Personal bio page by PRIVATYZ.",
    switchToEnglish: "Switch site to English",
    switchToRussian: "Switch site to Russian",
    discordDevStatus: "online // dev",
    snowLabel: "Snow",
    avatarAlt: "PRIVATYZ avatar",
    albumCover: "Album cover",
    playerPlaceholder: "Player",
    accessGranted: "Access granted. Module Snake.exe loaded.",
    themeGroup: "Choose a theme",
    themeViolet: "Violet theme",
    themeEmerald: "Emerald theme",
    themeCyan: "Cyan theme",
    themeCrimson: "Crimson theme",
    themeOrange: "Orange theme",
    snowOn: "Turn snow off",
    snowOff: "Turn snow on",
    locationHeading: "LOCATION & LOCAL TIME",
    locationValue: "Gorno-Altaysk, RU",
    stackHeading: "STACK & FOCUS",
    connect: "CONNECT",
    telegramChannel: "Telegram channel",
    musicLive: "MUSIC LIVE",
    offline: "OFFLINE",
    listeningNow: "LISTENING NOW",
    nothingPlaying: "Nothing is playing",
    musicOffline: "No music is playing",
    noApiConnection: "API connection unavailable",
    unknownArtist: "Unknown Artist",
    coverAlt: "Cover: {title}",
    releases: "RELEASES // PRIVATYZ",
    upcoming: "UPCOMING",
    comingSoon: "COMING SOON",
    outNow: "OUT NOW",
    soon: "Coming soon",
    releaseLoading: "Loading releases...",
    newReleases: "New releases coming soon",
    untitled: "Untitled",
    previousTrack: "Previous track",
    nextTrack: "Next track",
    listenPreview: "Play preview",
    releaseCover: "Release cover",
    secretGame: "Secret Snake game",
    secretModule: "SECRET MODULE // 0x534E4B",
    databaseConnecting: "DB: Connecting...",
    databaseSupabase: "DB: Supabase Global",
    databaseLocal: "DB: Local Storage",
    score: "SCORE",
    topRecord: "TOP RECORD",
    hideModule: "Hide module",
    startHint: "Press Start (WASD / Arrows)",
    nickname: "NICKNAME",
    snakeSkin: "SNAKE SKIN",
    themeAccent: "Theme Accent",
    matrixGreen: "Matrix Green",
    cyberGold: "Cyber Gold",
    stealthGhost: "Stealth Ghost",
    start: "Start",
    pause: "Pause",
    resume: "Resume",
    reset: "Reset",
    again: "Play again",
    restart: "Restart",
    gameOver: "Game over · Score: {score}",
    leaderboard: "GLOBAL LEADERBOARD",
    refresh: "Refresh",
    loading: "Loading...",
    noRecords: "No records yet",
    points: "pts",
    discordOffline: "offline // away",
    discordOnline: "online",
    discordIdle: "idle",
    discordDnd: "do not disturb",
    discordDev: "dev",
    inApp: "in {app}",
    days: "d",
    hours: "h",
    minutes: "m",
    seconds: "s",
    yandexMusic: "Yandex Music",
    vkMusic: "VK Music",
    typewriterPhrases: [
      "Greetings, I'm PRIVATYZ.",
      "I build minimalist interfaces, Lua scripts, and web apps.",
      "I love clean code, smooth animations, and hidden easter eggs.",
      "Try to find what's hidden on this page..."
    ]
  }
};

let currentLanguage = "ru";
const t = (key) => translations[currentLanguage][key] || key;
const typewriterEl = document.getElementById("typewriter-text");
let typewriterTimeout = null;
let phraseIndex = 0;
let charIndex = 0;
let mode = "typing";

function applyLanguage(language, notify = true) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = "PRIVATYZ — Bio & Dev";

  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = t("pageDescription");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = t(element.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = t(element.dataset.i18nAlt);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  const languageButton = document.getElementById("language-toggle");
  if (languageButton) {
    languageButton.textContent = language === "ru" ? "EN" : "RU";
    languageButton.title = t(language === "ru" ? "switchToEnglish" : "switchToRussian");
    languageButton.setAttribute(
      "aria-label",
      t(language === "ru" ? "switchToEnglish" : "switchToRussian")
    );
    languageButton.setAttribute("aria-pressed", String(language === "en"));
  }

  if (notify) window.dispatchEvent(new Event("site-language-change"));
}

function initLanguageToggle() {
  const languageButton = document.getElementById("language-toggle");
  let savedLanguage = "ru";
  try {
    const saved = localStorage.getItem("privatyz.language.v1");
    if (saved === "ru" || saved === "en") savedLanguage = saved;
  } catch {}

  applyLanguage(savedLanguage, false);

  if (languageButton) {
    languageButton.addEventListener("click", () => {
      const nextLanguage = currentLanguage === "ru" ? "en" : "ru";
      applyLanguage(nextLanguage);
      try {
        localStorage.setItem("privatyz.language.v1", nextLanguage);
      } catch {}
    });
  }
}

function scheduleTypewriter(delay) {
  clearTimeout(typewriterTimeout);
  typewriterTimeout = setTimeout(typeNextChar, delay);
}

function restartTypewriter() {
  clearTimeout(typewriterTimeout);
  phraseIndex = 0;
  charIndex = 0;
  mode = "typing";
  if (typewriterEl) {
    typewriterEl.textContent = "";
    typewriterEl.classList.remove("is-selected");
  }
  typeNextChar();
}

/* ---------------- 1. TYPEWRITER (BACKSPACE + CTRL+A) ---------------- */
function typeNextChar() {
  if (!typewriterEl) return;
  const phrases = t("typewriterPhrases");
  const current = phrases[phraseIndex];

  if (mode === "typing") {
    typewriterEl.classList.remove("is-selected");
    if (charIndex < current.length) {
      charIndex += 1;
      typewriterEl.textContent = current.slice(0, charIndex);
      const humanDelay = 30 + Math.random() * 25;
      scheduleTypewriter(humanDelay);
    } else {
      typewriterTimeout = setTimeout(() => {
        mode = Math.random() < 0.25 ? "selectAll" : "backspace";
        typeNextChar();
      }, 1500);
    }
  } else if (mode === "backspace") {
    if (charIndex > 0) {
      charIndex -= 1;
      typewriterEl.textContent = current.slice(0, charIndex);
      scheduleTypewriter(22);
    } else {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      mode = "typing";
      scheduleTypewriter(320);
    }
  } else if (mode === "selectAll") {
    typewriterEl.classList.add("is-selected");
    typewriterTimeout = setTimeout(() => {
      typewriterEl.classList.remove("is-selected");
      charIndex = 0;
      typewriterEl.textContent = "";
      phraseIndex = (phraseIndex + 1) % phrases.length;
      mode = "typing";
      scheduleTypewriter(350);
    }, 340);
  }
}

window.addEventListener("site-language-change", restartTypewriter);

/* ---------------- 2. ЖИВОЕ ВРЕМЯ В ГОРНО-АЛТАЙСКЕ (UTC+7) ---------------- */
function initLocalClock() {
  const clockEl = document.getElementById("local-clock");
  if (!clockEl) return;

  const options = {
    timeZone: "Asia/Barnaul",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  };
  let formatter;

  const tick = () => {
    clockEl.textContent = formatter.format(new Date());
  };

  const updateFormatter = () => {
    formatter = new Intl.DateTimeFormat(currentLanguage === "ru" ? "ru-RU" : "en-GB", options);
    tick();
  };

  updateFormatter();
  window.addEventListener("site-language-change", updateFormatter);
  setInterval(tick, 1000);
}

/* ---------------- 3. КАСТОМИЗАЦИЯ ТЕМ И SPOTLIGHT ---------------- */
function initCustomization() {
  const THEME_KEY = "privatyz.theme.v2";
  const root = document.documentElement;
  const buttons = document.querySelectorAll("[data-set-theme]");

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    buttons.forEach((btn) => {
      const isActive = btn.getAttribute("data-set-theme") === theme;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {}
  };

  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) applyTheme(saved);
  } catch {}

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = btn.getAttribute("data-set-theme");
      if (t) applyTheme(t);
    });
  });

  document.querySelectorAll(".bento-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--card-mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--card-my", `${e.clientY - rect.top}px`);
    });
  });
}

/* ---------------- 3.5. СЕЗОННЫЙ СНЕГ (ДЕКАБРЬ — ФЕВРАЛЬ + ПЕРЕКЛЮЧАТЕЛЬ) ---------------- */
function initWinterSnow() {
  const canvas = document.getElementById("snow-canvas");
  const toggleBtn = document.getElementById("snow-toggle");
  if (!(canvas instanceof HTMLCanvasElement)) return;

  const ctx = canvas.getContext("2d");
  const STORAGE_KEY = "privatyz.snow.v1";

  // Декабрь (11), Январь (0), Февраль (1)
  const month = new Date().getMonth();
  const isWinterSeason = month === 11 || month === 0 || month === 1;

  let enabled = isWinterSeason;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "on") enabled = true;
    if (saved === "off") enabled = false;
  } catch {}

  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = null;

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  };

  const createFlakes = () => {
    const count = Math.min(80, Math.max(35, Math.floor(width / 22)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.1 + Math.random() * 2.4,
      speedY: 0.45 + Math.random() * 0.95,
      drift: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.25 + Math.random() * 0.55
    }));
  };

  const render = () => {
    if (!enabled) return;
    ctx.clearRect(0, 0, width, height);

    for (const f of flakes) {
      f.phase += 0.015;
      f.y += f.speedY;
      f.x += f.drift + Math.sin(f.phase) * 0.28;

      if (f.y > height + 6) {
        f.y = -6;
        f.x = Math.random() * width;
      }
      if (f.x > width + 6) f.x = -6;
      if (f.x < -6) f.x = width + 6;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(226, 232, 240, ${f.alpha})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(render);
  };

  const syncState = () => {
    canvas.classList.toggle("is-visible", enabled);
    if (toggleBtn) {
      toggleBtn.classList.toggle("is-active", enabled);
      toggleBtn.title = t(enabled ? "snowOn" : "snowOff");
      toggleBtn.setAttribute("aria-pressed", String(enabled));
    }

    if (enabled) {
      resize();
      if (!flakes.length) createFlakes();
      if (!rafId) rafId = requestAnimationFrame(render);
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
      ctx.clearRect(0, 0, width, height);
    }
  };

  window.addEventListener("resize", () => {
    if (!enabled) return;
    resize();
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      enabled = !enabled;
      try {
        localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
      } catch {}
      syncState();
    });
  }

  window.addEventListener("site-language-change", syncState);
  syncState();
}

/* ---------------- 4. МНОГОУРОВНЕВАЯ СЕКРЕТНАЯ РАЗБЛОКИРОВКА ---------------- */
function initSecretReveal() {
  const secretSection = document.querySelector('[data-secret="snake"]');
  const hideBtn = document.getElementById("snake-hide");
  if (!(secretSection instanceof HTMLElement)) return;

  const reveal = () => {
    secretSection.hidden = false;
    secretSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  if (hideBtn) {
    hideBtn.addEventListener("click", () => {
      secretSection.hidden = true;
    });
  }

  console.log(
    "%c[PRIVATYZ SYSTEM]%c Обнаружен зашифрованный модуль. Введи %cunlock()%c для запуска.",
    "color: #8b5cf6; font-weight: bold;",
    "color: #94a3b8;",
    "color: #38bdf8; font-weight: bold;",
    "color: #94a3b8;"
  );
  window.unlock = () => {
    reveal();
    return t("accessGranted");
  };

  const konami = [
    "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
    "b", "a"
  ];
  let konamiPos = 0;
  let wordBuffer = "";

  window.addEventListener("keydown", (e) => {
    const active = document.activeElement;
    if (active && (active.tagName === "INPUT" || active.tagName === "SELECT")) return;

    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;

    if (key === konami[konamiPos]) {
      konamiPos++;
      if (konamiPos === konami.length) {
        konamiPos = 0;
        reveal();
      }
    } else {
      konamiPos = key === konami[0] ? 1 : 0;
    }

    if (e.key.length === 1) {
      wordBuffer = (wordBuffer + e.key.toLowerCase()).slice(-8);
      if (wordBuffer.endsWith("sudo") || wordBuffer.endsWith("matrix")) {
        wordBuffer = "";
        reveal();
      }
    }
  });

  const pill = document.getElementById("secret-trigger-pill");
  let clicks = 0;
  let timer = null;
  if (pill) {
    pill.addEventListener("click", () => {
      clicks++;
      clearTimeout(timer);
      timer = setTimeout(() => (clicks = 0), 1500);
      if (clicks >= 5) {
        clicks = 0;
        reveal();
      }
    });
  }
}

/* ---------------- 5. ГЛОБАЛЬНЫЙ ЛИДЕРБОРД (SUPABASE + FALLBACK) ---------------- */
class LeaderboardService {
  constructor(config = {}) {
    this.url = config.url?.replace(/\/$/, "");
    this.key = config.anonKey;
    this.isCloud = Boolean(this.url && this.key);
    this.localKey = "snake.lb.fallback.v2";
  }

  async getTop(limit = 10) {
    if (!this.isCloud) {
      return this.getLocal().slice(0, limit);
    }
    try {
      const res = await fetch(
        `${this.url}/rest/v1/leaderboard?select=name,score,created_at&order=score.desc,created_at.asc&limit=${limit}`,
        {
          headers: {
            apikey: this.key,
            Authorization: `Bearer ${this.key}`
          }
        }
      );
      if (!res.ok) throw new Error("Fetch failed");
      return await res.json();
    } catch {
      return this.getLocal().slice(0, limit);
    }
  }

  async submitScore(name, score) {
    if (score <= 0) return;
    this.saveLocal(name, score);

    if (!this.isCloud) return;
    try {
      const res = await fetch(`${this.url}/rest/v1/leaderboard`, {
        method: "POST",
        headers: {
          apikey: this.key,
          Authorization: `Bearer ${this.key}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({ name, score })
      });
      if (!res.ok) throw new Error(`Score save failed (${res.status})`);
    } catch (err) {
      console.warn("Cloud save error:", err);
    }
  }

  getLocal() {
    try {
      const data = JSON.parse(localStorage.getItem(this.localKey) || "[]");
      return Array.isArray(data) ? data.sort((a, b) => b.score - a.score) : [];
    } catch {
      return [];
    }
  }

  saveLocal(name, score) {
    try {
      const list = this.getLocal();
      list.push({ name, score, created_at: new Date().toISOString() });
      list.sort((a, b) => b.score - a.score);
      localStorage.setItem(this.localKey, JSON.stringify(list.slice(0, 30)));
    } catch {}
  }
}

/* ---------------- 6. ИГРА ЗМЕЙКА ---------------- */
function initSnakeGame() {
  const canvas = document.getElementById("snake-canvas");
  if (!(canvas instanceof HTMLCanvasElement)) return;
  const ctx = canvas.getContext("2d");

  const scoreEl = document.getElementById("snake-score");
  const bestEl = document.getElementById("snake-best");
  const statusEl = document.getElementById("snake-status");
  const nameInput = document.getElementById("snake-name");
  const skinSelect = document.getElementById("snake-skin");
  const startBtn = document.getElementById("snake-start");
  const pauseBtn = document.getElementById("snake-pause");
  const resetBtn = document.getElementById("snake-reset");
  const refreshBtn = document.getElementById("snake-refresh");
  const lbEl = document.getElementById("snake-leaderboard");
  const dbStatusEl = document.getElementById("db-status");

  const db = new LeaderboardService(DB_CONFIG);
  const updateDatabaseStatus = () => {
    if (dbStatusEl) {
      dbStatusEl.textContent = db.isCloud ? t("databaseSupabase") : t("databaseLocal");
    }
  };
  updateDatabaseStatus();

  const SKINS = {
    theme: () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        head: styles.getPropertyValue("--accent-2").trim() || "#38bdf8",
        body: styles.getPropertyValue("--accent").trim() || "#8b5cf6",
        food: "#fb7185"
      };
    },
    matrix: () => ({ head: "#86efac", body: "#22c55e", food: "#f43f5e" }),
    gold: () => ({ head: "#fef08a", body: "#eab308", food: "#38bdf8" }),
    ghost: () => ({ head: "#ffffff", body: "rgba(255,255,255,0.35)", food: "#a855f7" })
  };

  const gridSize = 20;
  const tile = Math.floor(canvas.width / gridSize);
  canvas.width = gridSize * tile;
  canvas.height = gridSize * tile;

  let snake = [];
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let food = { x: 12, y: 10 };
  let running = false;
  let paused = false;
  let gameOver = false;
  let score = 0;
  let stepMs = 115;
  let accMs = 0;
  let lastT = 0;
  let animationFrameId = null;
  let leaderboardRows = null;

  const cleanName = (v) => String(v || "").trim().slice(0, 16) || t("playerPlaceholder");

  try {
    const savedNickname = localStorage.getItem("snake.nick");
    nameInput.value = savedNickname ? cleanName(savedNickname) : "";
  } catch {}

  nameInput.addEventListener("change", () => {
    nameInput.value = String(nameInput.value || "").trim().slice(0, 16);
    try {
      if (nameInput.value) localStorage.setItem("snake.nick", nameInput.value);
      else localStorage.removeItem("snake.nick");
    } catch {}
  });

  function displayLeaderboard(list) {
    lbEl.innerHTML = "";

    if (!list.length) {
      lbEl.innerHTML = `<li class="lb-item"><span class="lb-name">${t("noRecords")}</span></li>`;
      bestEl.textContent = "0";
      return;
    }

    bestEl.textContent = String(list[0].score);
    list.forEach((row, idx) => {
      const li = document.createElement("li");
      li.className = "lb-item";
      li.innerHTML = `
        <span class="lb-item__left">
          <span class="lb-rank">#${idx + 1}</span>
          <span class="lb-name"></span>
        </span>
        <span class="lb-score">${row.score} ${t("points")}</span>
      `;
      li.querySelector(".lb-name").textContent = cleanName(row.name);
      lbEl.appendChild(li);
    });
  }

  async function renderLeaderboard() {
    lbEl.innerHTML = `<li class="lb-item"><span class="lb-name">${t("loading")}</span></li>`;
    leaderboardRows = await db.getTop(10);
    displayLeaderboard(leaderboardRows);
  }

  const updateGameLanguage = () => {
    updateDatabaseStatus();
    startBtn.textContent = running
      ? t("restart")
      : gameOver
        ? t("again")
        : t("start");
    pauseBtn.textContent = paused ? t("resume") : t("pause");

    if (gameOver) {
      statusEl.textContent = t("gameOver").replace("{score}", String(score));
      statusEl.style.display = "block";
    } else if (paused) {
      statusEl.textContent = t("pause");
      statusEl.style.display = "block";
    } else if (!running) {
      statusEl.textContent = t("startHint");
      statusEl.style.display = "block";
    } else {
      statusEl.style.display = "none";
    }

    if (leaderboardRows) displayLeaderboard(leaderboardRows);
    else lbEl.innerHTML = `<li class="lb-item"><span class="lb-name">${t("loading")}</span></li>`;
  };
  window.addEventListener("site-language-change", updateGameLanguage);

  function placeFood() {
    let c;
    do {
      c = {
        x: Math.floor(Math.random() * gridSize),
        y: Math.floor(Math.random() * gridSize)
      };
    } while (snake.some((s) => s.x === c.x && s.y === c.y));
    food = c;
  }

  function resetGame() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }

    snake = [
      { x: 8, y: 10 },
      { x: 7, y: 10 },
      { x: 6, y: 10 }
    ];
    dir = { x: 1, y: 0 };
    nextDir = { x: 1, y: 0 };
    placeFood();
    score = 0;
    scoreEl.textContent = "0";
    stepMs = 115;
    accMs = 0;
    lastT = 0;
    running = false;
    paused = false;
    gameOver = false;
    pauseBtn.disabled = true;
    pauseBtn.textContent = t("pause");
    startBtn.textContent = t("start");
    statusEl.style.display = "block";
    statusEl.textContent = t("startHint");
    draw();
  }

  function draw() {
    const palette = (SKINS[skinSelect.value] || SKINS.theme)();

    ctx.fillStyle = "#04060c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
    ctx.lineWidth = 1;
    for (let i = 1; i < gridSize; i++) {
      ctx.beginPath();
      ctx.moveTo(i * tile, 0);
      ctx.lineTo(i * tile, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * tile);
      ctx.lineTo(canvas.width, i * tile);
      ctx.stroke();
    }

    ctx.shadowBlur = 12;
    ctx.shadowColor = palette.food;
    ctx.fillStyle = palette.food;
    ctx.beginPath();
    ctx.roundRect(food.x * tile + 3, food.y * tile + 3, tile - 6, tile - 6, 6);
    ctx.fill();
    ctx.shadowBlur = 0;

    snake.forEach((seg, idx) => {
      ctx.fillStyle = idx === 0 ? palette.head : palette.body;
      ctx.beginPath();
      ctx.roundRect(seg.x * tile + 1.5, seg.y * tile + 1.5, tile - 3, tile - 3, idx === 0 ? 6 : 4);
      ctx.fill();
    });
  }

  async function endGame() {
    running = false;
    gameOver = true;
    pauseBtn.disabled = true;
    startBtn.textContent = t("again");
    statusEl.style.display = "block";
    statusEl.textContent = t("gameOver").replace("{score}", String(score));
    draw();

    if (score > 0) {
      await db.submitScore(cleanName(nameInput.value), score);
      await renderLeaderboard();
    }
  }

  function step() {
    dir = nextDir;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    const eating = head.x === food.x && head.y === food.y;
    const bodyToCheck = eating ? snake : snake.slice(0, -1);

    if (
      head.x < 0 ||
      head.y < 0 ||
      head.x >= gridSize ||
      head.y >= gridSize ||
      bodyToCheck.some((s) => s.x === head.x && s.y === head.y)
    ) {
      endGame();
      return;
    }

    snake.unshift(head);

    if (eating) {
      score += 10;
      scoreEl.textContent = String(score);
      if (score % 50 === 0) stepMs = Math.max(55, stepMs - 8);
      placeFood();
    } else {
      snake.pop();
    }
  }

  function loop(t) {
    animationFrameId = null;
    if (!running) return;
    if (!lastT) lastT = t;
    const dt = t - lastT;
    lastT = t;

    if (!paused) {
      accMs += dt;
      while (accMs >= stepMs) {
        accMs -= stepMs;
        step();
        if (!running) return;
      }
    }
    draw();
    animationFrameId = requestAnimationFrame(loop);
  }

  startBtn.addEventListener("click", () => {
    if (gameOver || running) resetGame();
    running = true;
    pauseBtn.disabled = false;
    startBtn.textContent = t("restart");
    statusEl.style.display = "none";
    requestAnimationFrame(loop);
  });

  pauseBtn.addEventListener("click", () => {
    if (!running || gameOver) return;
    paused = !paused;
    pauseBtn.textContent = paused ? t("resume") : t("pause");
    statusEl.style.display = paused ? "block" : "none";
    statusEl.textContent = t("pause");
  });

  resetBtn.addEventListener("click", resetGame);
  refreshBtn.addEventListener("click", renderLeaderboard);
  skinSelect.addEventListener("change", draw);

  window.addEventListener("keydown", (e) => {
    const secretOpen = !document.querySelector('[data-secret="snake"]')?.hidden;
    if (!secretOpen || !running) return;

    if (
      e.target instanceof Element &&
      e.target.closest("input, textarea, select, button, a, [contenteditable='true'], [tabindex]")
    ) {
      return;
    }

    if (e.key === " ") {
      e.preventDefault();
      pauseBtn.click();
      return;
    }

    const map = {
      ArrowUp: [0, -1], w: [0, -1], W: [0, -1], ц: [0, -1], Ц: [0, -1],
      ArrowDown: [0, 1], s: [0, 1], S: [0, 1], ы: [0, 1], Ы: [0, 1],
      ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0], ф: [-1, 0], Ф: [-1, 0],
      ArrowRight: [1, 0], d: [1, 0], D: [1, 0], в: [1, 0], В: [1, 0]
    };

    const next = map[e.key];
    if (next && (next[0] !== -dir.x || next[1] !== -dir.y)) {
      e.preventDefault();
      nextDir = { x: next[0], y: next[1] };
    }
  });

  resetGame();
  renderLeaderboard();
}

/* Вспомогательная функция: извлечение насыщенного RGB из картинки */
function extractDominantRgb(img, fallback = "139, 92, 246") {
  try {
    const c = document.createElement("canvas");
    const ctx = c.getContext("2d");
    c.width = 24;
    c.height = 24;
    ctx.drawImage(img, 0, 0, 24, 24);
    const { data } = ctx.getImageData(0, 0, 24, 24);

    let bestR = null, bestG = 0, bestB = 0;
    let bestScore = -1;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const lum = (max + min) / 2;

      if (lum < 38 || lum > 225) continue;
      const sat = max - min;
      const score = sat * 1.6 + lum * 0.4;

      if (score > bestScore) {
        bestScore = score;
        bestR = r;
        bestG = g;
        bestB = b;
      }
    }

    return bestR !== null ? `${bestR}, ${bestG}, ${bestB}` : fallback;
  } catch {
    return fallback;
  }
}

/* ---------------- 7. DISCORD MUSIC ACTIVITY + АДАПТИВНАЯ ПОДСВЕТКА ---------------- */
function initMusicActivity() {
  const DISCORD_ID = "744792534605365328";

  const cardEl = document.getElementById("spotify-card");
  const stateEl = document.getElementById("spotify-state");
  const serviceLabelEl = document.getElementById("music-service-label");
  const linkEl = document.getElementById("spotify-link");
  const coverEl = document.getElementById("spotify-cover");
  const trackEl = document.getElementById("spotify-track");
  const artistEl = document.getElementById("spotify-artist");
  const progWrap = document.getElementById("spotify-progress-wrap");
  const progBar = document.getElementById("spotify-progress-bar");
  const dotEl = document.getElementById("discord-dot");
  const statusTextEl = document.getElementById("discord-status-text");

  if (!stateEl || !linkEl) return;

  const fallbackCover = coverEl.src;
  let timestamps = null;
  let latestPresence = null;
  let lastArtUrl = "";
  let fallbackAccent = "29, 185, 84";

  coverEl.addEventListener("load", () => {
    if (!cardEl) return;
    if (coverEl.src && coverEl.src !== fallbackCover) {
      cardEl.style.setProperty("--sp-rgb", extractDominantRgb(coverEl, fallbackAccent));
    } else {
      cardEl.style.setProperty("--sp-rgb", fallbackAccent);
    }
  });

  coverEl.addEventListener("error", () => {
    if (coverEl.src === fallbackCover) return;
    coverEl.src = fallbackCover;
    if (cardEl) cardEl.style.setProperty("--sp-rgb", fallbackAccent);
  });

  const setOffline = (reason = t("musicOffline")) => {
    timestamps = null;
    lastArtUrl = "";
    fallbackAccent = "29, 185, 84";
    if (serviceLabelEl) serviceLabelEl.textContent = t("musicLive");
    stateEl.textContent = t("offline");
    stateEl.classList.remove("is-live");
    linkEl.classList.add("is-offline");
    linkEl.href = "https://open.spotify.com";
    linkEl.removeAttribute("aria-disabled");
    coverEl.src = fallbackCover;
    coverEl.alt = t("albumCover");
    if (cardEl) cardEl.style.setProperty("--sp-rgb", fallbackAccent);
    trackEl.textContent = t("nothingPlaying");
    artistEl.textContent = reason;
    if (progWrap) progWrap.hidden = true;
  };

  const getActivityArtwork = (activity) => {
    const rawImage = activity.assets?.large_image_url || activity.assets?.large_image || "";
    if (/^https?:\/\//i.test(rawImage)) return rawImage;
    if (rawImage.startsWith("spotify:")) {
      return `https://i.scdn.co/image/${rawImage.slice("spotify:".length)}`;
    }
    if (rawImage.startsWith("mp:external/")) {
      return `https://media.discordapp.net/external/${rawImage.slice("mp:external/".length)}`;
    }
    if (rawImage.startsWith("external/")) {
      return `https://media.discordapp.net/${rawImage}`;
    }
    if (rawImage && activity.application_id) {
      return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${encodeURIComponent(rawImage)}.png`;
    }
    return fallbackCover;
  };

  const extractTrack = (data) => {
    if (!data) return null;

    if (data.spotify && data.spotify.song) {
      return {
        ...data.spotify,
        provider: "Spotify",
        providerKey: "spotify"
      };
    }

    if (Array.isArray(data.activities)) {
      const hasTrackInfo = (activity) => Boolean(activity?.details);
      const isKnownMusicProvider = (activity) => {
        const appName = String(activity.name || "").toLowerCase();
        return appName.includes("spotify") ||
          appName.includes("yandex") ||
          appName.includes("яндекс");
      };
      const act =
        data.activities.find((activity) => hasTrackInfo(activity) && isKnownMusicProvider(activity)) ||
        data.activities.find((activity) => hasTrackInfo(activity) && activity.type === 2);
      if (act && act.details) {
        const appName = String(act.name || "").toLowerCase();
        const isYandex = appName.includes("yandex") || appName.includes("яндекс");
        const isSpotify = appName.includes("spotify") || act.id === "spotify:1";

        return {
          song: act.details,
          artist: act.state || t("unknownArtist"),
          album_art_url: getActivityArtwork(act),
          track_id: act.sync_id || "",
          timestamps: act.timestamps || null,
          provider: isYandex ? t("yandexMusic") : isSpotify ? "Spotify" : act.name || t("musicLive"),
          providerKey: isYandex ? "yandex" : isSpotify ? "spotify" : "other"
        };
      }
    }

    return null;
  };

  const updateMusic = (data) => {
    const track = extractTrack(data);
    if (!track) {
      setOffline();
      return;
    }

    const providerName = track.providerKey === "yandex" ? t("yandexMusic") : track.provider;
    if (serviceLabelEl) serviceLabelEl.textContent = `${providerName.toLocaleUpperCase(currentLanguage === "ru" ? "ru-RU" : "en-US")} LIVE`;
    stateEl.textContent = t("listeningNow");
    stateEl.classList.add("is-live");
    linkEl.classList.remove("is-offline");
    if (track.providerKey === "yandex") {
      const searchText = `${track.song} ${track.artist || ""}`.trim();
      linkEl.href = `https://music.yandex.ru/search?text=${encodeURIComponent(searchText)}`;
      linkEl.removeAttribute("aria-disabled");
    } else if (track.providerKey === "spotify") {
      linkEl.href = track.track_id
        ? `https://open.spotify.com/track/${track.track_id}`
        : "https://open.spotify.com";
      linkEl.removeAttribute("aria-disabled");
    } else {
      linkEl.removeAttribute("href");
      linkEl.setAttribute("aria-disabled", "true");
    }

    const nextArt = track.album_art_url || fallbackCover;
    fallbackAccent = track.providerKey === "yandex"
      ? "255, 51, 51"
      : track.providerKey === "spotify"
        ? "29, 185, 84"
        : "56, 189, 248";
    if (nextArt === fallbackCover && cardEl) {
      cardEl.style.setProperty("--sp-rgb", fallbackAccent);
    }
    if (nextArt !== lastArtUrl) {
      lastArtUrl = nextArt;
      coverEl.src = nextArt;
    }

    trackEl.textContent = track.song;
    artistEl.textContent = String(track.artist || "").replace(/;/g, ",");
    coverEl.alt = t("coverAlt").replace("{title}", track.song);
    timestamps = track.timestamps || null;
    if (progWrap) progWrap.hidden = !timestamps;
    tickProgress();
  };

  const updateDiscordStatus = (data) => {
    if (!dotEl || !statusTextEl || !data) return;

    const status = data.discord_status || "offline";
    dotEl.setAttribute("data-status", status);

    const appActivity = Array.isArray(data.activities)
      ? data.activities.find((a) => a.type === 0 && a.name)
      : null;

    if (status === "offline") {
      statusTextEl.textContent = t("discordOffline");
    } else if (appActivity) {
      const activityName = /yandex|яндекс/i.test(appActivity.name)
        ? t("yandexMusic")
        : appActivity.name;
      statusTextEl.textContent = t("inApp").replace("{app}", activityName);
    } else {
      const statusText = {
        online: t("discordOnline"),
        idle: t("discordIdle"),
        dnd: t("discordDnd")
      }[status] || status;
      statusTextEl.textContent = `${statusText} // ${t("discordDev")}`;
    }
  };

  window.addEventListener("site-language-change", () => {
    if (latestPresence) {
      updateMusic(latestPresence);
      updateDiscordStatus(latestPresence);
    } else {
      setOffline();
    }
  });

  const tickProgress = () => {
    if (!timestamps || !timestamps.start || !timestamps.end || !progBar) return;
    const total = timestamps.end - timestamps.start;
    const current = Date.now() - timestamps.start;
    const pct = Math.min(100, Math.max(0, (current / total) * 100));
    progBar.style.width = `${pct.toFixed(1)}%`;
  };

  setInterval(tickProgress, 1000);

  async function fetchLanyard() {
    const PROXY_URL = "https://vcfqzebfihxdcunsowwu.supabase.co/functions/v1/spotify-proxy";
    const DIRECT_URL = `https://api.lanyard.rest/v1/users/${DISCORD_ID}?v=${Date.now()}`;

    const endpoints = [
      `${PROXY_URL}?v=${Date.now()}`,
      DIRECT_URL
    ];

    for (const url of endpoints) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const json = await res.json();

        if (json?.success && json?.data) {
          latestPresence = json.data;
          updateMusic(json.data);
          updateDiscordStatus(json.data);
          return;
        }
      } catch {
      }
    }

    latestPresence = null;
    setOffline(t("noApiConnection"));
  }

  fetchLanyard();
  setInterval(fetchLanyard, 5000);
}

/* ---------------- 8. РЕЛИЗЫ АРТИСТА (SUPABASE + TG BOT) ---------------- */
function initReleasesShowcase() {
  const cardEl = document.getElementById("releases-card");
  if (!cardEl) return;

  const badgeEl = document.getElementById("release-status-badge");
  const navEl = document.getElementById("releases-nav");
  const dotsEl = document.getElementById("releases-dots");
  const prevBtn = document.getElementById("release-prev");
  const nextBtn = document.getElementById("release-next");
  const coverEl = document.getElementById("release-cover");
  const playBtn = document.getElementById("release-play-btn");
  const titleEl = document.getElementById("release-title");
  const metaEl = document.getElementById("release-meta");
  const countdownEl = document.getElementById("release-countdown");
  const previewBar = document.getElementById("release-preview-bar");
  const previewFill = document.getElementById("release-preview-fill");
  const linksEl = document.getElementById("release-links");

  const fallbackCover = coverEl.src;
  const audio = new Audio();
  audio.preload = "metadata";

  let releases = [];
  let activeIdx = 0;

  const stopAudio = () => {
    audio.pause();
    audio.currentTime = 0;
    if (playBtn) playBtn.textContent = "▶";
    if (previewBar) previewBar.hidden = true;
    if (previewFill) previewFill.style.width = "0%";
  };

  coverEl.addEventListener("load", () => {
    if (coverEl.src && coverEl.src !== fallbackCover) {
      cardEl.style.setProperty("--rel-rgb", extractDominantRgb(coverEl, "139, 92, 246"));
    } else {
      cardEl.style.setProperty("--rel-rgb", "139, 92, 246");
    }
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration || !previewFill) return;
    previewFill.style.width = `${Math.min(100, (audio.currentTime / audio.duration) * 100)}%`;
  });

  audio.addEventListener("ended", () => {
    if (playBtn) playBtn.textContent = "▶";
    if (previewFill) previewFill.style.width = "0%";
  });

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      const current = releases[activeIdx];
      if (!current?.preview_url) return;

      if (!audio.paused && audio.src === current.preview_url) {
        audio.pause();
        playBtn.textContent = "▶";
        return;
      }

      if (audio.src !== current.preview_url) {
        audio.src = current.preview_url;
      }
      if (previewBar) previewBar.hidden = false;
      audio.play().catch(() => {});
      playBtn.textContent = "❚❚";
    });
  }

  const updateCountdown = () => {
    const item = releases[activeIdx];
    if (!item || !countdownEl || !badgeEl) return;

    if (!item.release_date) {
      badgeEl.textContent = t("comingSoon");
      badgeEl.classList.remove("is-out");
      countdownEl.hidden = false;
      countdownEl.textContent = t("soon");
      return;
    }

    const diff = new Date(item.release_date).getTime() - Date.now();
    if (diff <= 0) {
      countdownEl.hidden = true;
      badgeEl.textContent = t("outNow");
      badgeEl.classList.add("is-out");
      return;
    }

    badgeEl.textContent = t("upcoming");
    badgeEl.classList.remove("is-out");
    countdownEl.hidden = false;

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    countdownEl.textContent =
      `${String(days).padStart(2, "0")}${t("days")} : ` +
      `${String(hours).padStart(2, "0")}${t("hours")} : ` +
      `${String(mins).padStart(2, "0")}${t("minutes")} : ` +
      `${String(secs).padStart(2, "0")}${t("seconds")}`;
  };

  setInterval(updateCountdown, 1000);

  const renderDots = () => {
    if (!dotsEl) return;
    dotsEl.innerHTML = "";
    releases.forEach((_, idx) => {
      const dot = document.createElement("span");
      dot.className = `releases-dot${idx === activeIdx ? " is-active" : ""}`;
      dotsEl.appendChild(dot);
    });
  };

  const renderRelease = () => {
    const item = releases[activeIdx];
    if (!item) {
      titleEl.textContent = t("newReleases");
      metaEl.textContent = "PRIVATYZ";
      if (playBtn) playBtn.hidden = true;
      if (linksEl) linksEl.innerHTML = "";
      return;
    }

    titleEl.textContent = item.title || t("untitled");
    metaEl.textContent = `${item.artist || "PRIVATYZ"} · ${item.genre || "Ambient"}`;
    coverEl.src = item.cover_url || fallbackCover;

    if (playBtn) {
      playBtn.hidden = !item.preview_url;
    }

    if (linksEl) {
      linksEl.innerHTML = "";
      const platforms = [
        { label: t("yandexMusic"), url: item.yandex_url },
        { label: t("vkMusic"), url: item.vk_url },
        { label: "Spotify", url: item.spotify_url }
      ];

      platforms.forEach((p) => {
        if (!p.url) return;
        const a = document.createElement("a");
        a.className = "stream-pill";
        a.href = p.url;
        a.target = "_blank";
        a.rel = "noreferrer";
        a.textContent = `${p.label} ↗`;
        linksEl.appendChild(a);
      });
    }

    renderDots();
    updateCountdown();
  };
  window.addEventListener("site-language-change", renderRelease);

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (!releases.length) return;
      stopAudio();
      activeIdx = (activeIdx - 1 + releases.length) % releases.length;
      renderRelease();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (!releases.length) return;
      stopAudio();
      activeIdx = (activeIdx + 1) % releases.length;
      renderRelease();
    });
  }

  async function loadReleases() {
    if (!DB_CONFIG.url || !DB_CONFIG.anonKey) {
      renderRelease();
      return;
    }

    try {
      const res = await fetch(
        `${DB_CONFIG.url.replace(/\/$/, "")}/rest/v1/releases?select=*&order=id.desc`,
        {
          headers: {
            apikey: DB_CONFIG.anonKey,
            Authorization: `Bearer ${DB_CONFIG.anonKey}`
          }
        }
      );
      if (!res.ok) throw new Error("Failed to fetch releases");
      const rows = await res.json();
      if (Array.isArray(rows) && rows.length) {
        releases = rows;
        activeIdx = 0;
        if (navEl) navEl.hidden = releases.length <= 1;
      }
    } catch {
      // Оставляем заглушку, если таблица ещё не создана
    }
    renderRelease();
  }

  loadReleases();
}

/* ---------------- ИНИЦИАЛИЗАЦИЯ ---------------- */
window.addEventListener("DOMContentLoaded", () => {
  initLanguageToggle();
  typeNextChar();
  initLocalClock();
  initCustomization();
  initWinterSnow();
  initSecretReveal();
  initSnakeGame();
  initMusicActivity();
  initReleasesShowcase();
});