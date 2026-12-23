window.BARNABY_SVG_HTML = `<svg viewBox="0 0 80 80" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="40" cy="42" r="34" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>
  <polygon points="16,28 22,8 34,24" fill="#EA580C" stroke="#9A3412" stroke-width="2.5"/>
  <polygon points="64,28 58,8 46,24" fill="#EA580C" stroke="#9A3412" stroke-width="2.5"/>
  <polygon points="19,25 23,13 31,24" fill="#FDE68A"/>
  <polygon points="61,25 57,13 49,24" fill="#FDE68A"/>
  <ellipse cx="40" cy="45" rx="24" ry="21" fill="#F97316" stroke="#9A3412" stroke-width="2.5"/>
  <path d="M18 46 C26 62, 54 62, 62 46 C55 42, 48 48, 40 48 C32 48, 25 42, 18 46 Z" fill="#FFFBEB"/>
  <circle cx="31" cy="39" r="4.2" fill="#1E293B"/>
  <circle cx="49" cy="39" r="4.2" fill="#1E293B"/>
  <circle cx="32.2" cy="37.8" r="1.4" fill="#FFFFFF"/>
  <circle cx="50.2" cy="37.8" r="1.4" fill="#FFFFFF"/>
  <circle cx="49" cy="39" r="8" stroke="#D97706" stroke-width="2" fill="rgba(254,243,199,0.2)"/>
  <ellipse cx="40" cy="47" rx="4.5" ry="3.2" fill="#1E293B"/>
  <path d="M35 53 Q40 57 45 53" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round"/>
  <polygon points="40,6 16,15 40,24 64,15" fill="#1E293B" stroke="#0F172A" stroke-width="2"/>
  <path d="M58 17 L62 29" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>
</svg>`;
// =========================================================================
// 1. EXPANDED OXFORD ENGLISH FILE B1–B1+ CURRICULUM (DEFAULT LESSONS + CUSTOM CMS)
// =========================================================================
const DEFAULT_LESSONS = window.DEFAULT_LESSONS; // js/lessons.js

const DEFAULT_LEADERBOARD_PEERS = [
  { id: "peer1", name: "Екатерина Волкова", avatar: "🦊", cefr: "B2", xp: 820, streak: 19, completed: 9 },
  { id: "peer2", name: "Дмитрий Соколов", avatar: "🦁", cefr: "B1+", xp: 640, streak: 14, completed: 7 },
  { id: "peer3", name: "Анна Морозова", avatar: "🦉", cefr: "B1", xp: 510, streak: 11, completed: 5 },
  { id: "peer4", name: "Максим Лебедев", avatar: "🚀", cefr: "B1", xp: 410, streak: 6, completed: 4 },
  { id: "peer5", name: "София Орлова", avatar: "🇬🇧", cefr: "B1", xp: 290, streak: 4, completed: 3 },
  { id: "peer6", name: "Илья Козлов", avatar: "🎸", cefr: "B1", xp: 185, streak: 2, completed: 2 }
];

const DEFAULT_STATE = {
  user: {
    name: "Ученик",
    email: "student@example.com",
    avatar: "🎓",
    cefrTarget: "B2 Upper-Intermediate",
    dailyGoalXp: 150,
    soundEffects: true,
    sidebarCollapsed: false,
    sidebarFullyHidden: false,
    isAdminAuthenticated: false,
    theme: "light"
  },
  stats: {
    xp: 0,
    level: 1,
    streak: 0,
    completedLessons: [],
    lessonScores: {},
    watchedVideos: [],
    claimedVocab: [],
    claimedQuizzes: [],
    currentLessonId: "1A",
    unlockedViaMap: false
  },
  customLessons: [],
  weakSpots: {}, // копия профиля с сервера
  debugLogs: []
};

let appState = loadAppState();

function getAllLessons() {
  return [...DEFAULT_LESSONS, ...(appState.customLessons || [])];
}

function loadAppState() {
  try {
    const raw = localStorage.getItem("oxford_fox_state_v4");
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        user: { ...DEFAULT_STATE.user, ...(parsed.user || {}) },
        stats: {
          ...DEFAULT_STATE.stats,
          ...(parsed.stats || {}),
          watchedVideos: parsed.stats?.watchedVideos || [],
          claimedVocab: parsed.stats?.claimedVocab || [],
          claimedQuizzes: parsed.stats?.claimedQuizzes || []
        },
        customLessons: parsed.customLessons || [],
        weakSpots: parsed.weakSpots || DEFAULT_STATE.weakSpots,
        debugLogs: parsed.debugLogs || DEFAULT_STATE.debugLogs
      };
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function saveAppState() {
  try {
    localStorage.setItem("oxford_fox_state_v4", JSON.stringify(appState));
  } catch (e) {}
  applyTheme();
  updateSidebarHud();
}

function applyTheme() {
  const root = document.documentElement;
  if (appState.user.theme === "dark") {
    root.classList.add("dark");
    document.body.className = "min-h-screen flex bg-slate-950 text-slate-100 overflow-x-hidden";
  } else {
    root.classList.remove("dark");
    document.body.className = "min-h-screen flex bg-slate-50 text-slate-800 overflow-x-hidden";
  }
}

function playFeedbackSound(type) {
  if (!appState.user.soundEffects) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;
    if (type === "success") {
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.32);
    } else if (type === "warn") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.setValueAtTime(190, now + 0.12);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === "fanfare") {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554.37, now + 0.1);
      osc.frequency.setValueAtTime(659.25, now + 0.2);
      osc.frequency.setValueAtTime(880, now + 0.3);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.55);
    }
  } catch (e) {}
}

function logEvent(agent, event, delta) {
  const now = new Date();
  const timeStr = now.toTimeString().split(" ")[0];
  appState.debugLogs.unshift({ time: timeStr, agent, event, delta });
  if (appState.debugLogs.length > 60) appState.debugLogs.pop();
  saveAppState();
}

function showToast(title, subtitle, tone = "emerald") {
  const host = document.getElementById("toast-container");
  if (!host) return;
  const colorMap = {
    emerald: "bg-emerald-600 border-emerald-800 text-white",
    rose: "bg-rose-600 border-rose-800 text-white",
    amber: "bg-amber-500 border-amber-700 text-slate-950",
    indigo: "bg-indigo-600 border-indigo-800 text-white"
  };
  const el = document.createElement("div");
  el.className = `animate-pop px-4 py-3 rounded-2xl border-b-4 shadow-xl flex items-center gap-3 text-sm font-bold ${colorMap[tone] || colorMap.emerald}`;
  el.innerHTML = `
    <span class="text-xl">🦊</span>
    <div class="flex-1">
      <div>${title}</div>
      ${subtitle ? `<div class="text-xs font-normal opacity-90">${subtitle}</div>` : ""}
    </div>
  `;
  host.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateY(-8px)";
    el.style.transition = "all 0.25s";
    setTimeout(() => el.remove(), 260);
  }, 3200);
}

function getLeaderboardList() {
  const all = [
    ...DEFAULT_LEADERBOARD_PEERS,
    {
      id: "current_user",
      name: appState.user.name + " (Ты)",
      avatar: appState.user.avatar,
      cefr: appState.user.cefrTarget.split(" ")[0] || "B1",
      xp: appState.stats.xp,
      streak: appState.stats.streak,
      completed: appState.stats.completedLessons.length,
      isMe: true
    }
  ];
  return all.sort((a, b) => b.xp - a.xp);
}

function getUserRank() {
  const list = getLeaderboardList();
  const idx = list.findIndex(item => item.isMe);
  return idx >= 0 ? idx + 1 : list.length;
}

function modifyXP(delta, reason = "Практика Oxford") {
  const prevRank = getUserRank();
  appState.stats.xp = Math.max(0, appState.stats.xp + delta);
  appState.stats.level = Math.floor(appState.stats.xp / 100) + 1;
  const newRank = getUserRank();

  if (delta > 0) {
    playFeedbackSound("success");
    const rankMsg = newRank < prevRank
      ? `🎉 Ты поднялся на #${newRank} место в Таблице лидеров!`
      : `Место в рейтинге: #${newRank} • Уровень ${appState.stats.level} (${appState.stats.xp} XP)`;
    showToast(`+${delta} XP • ${reason}`, rankMsg, "amber");
  }
  logEvent("XP & Leaderboard", reason, `${delta >= 0 ? "+" : ""}${delta} XP`);
  saveAppState();
  refreshCurrentView();
}

function markVideoWatchedOnce(lessonId) {
  if (!appState.stats.watchedVideos) appState.stats.watchedVideos = [];
  if (appState.stats.watchedVideos.includes(lessonId)) {
    playFeedbackSound("warn");
    showToast("Видео уже отмечено просмотренным!", "Анти-абуз защита: опыт за это видео уже был начислен ранее.", "indigo");
    return;
  }
  appState.stats.watchedVideos.push(lessonId);
  logEvent("Anti-Abuse Guard", `Видео урока ${lessonId} засчитано (1/1 раз)`, "+25 XP");
  modifyXP(25, `Просмотр видеолекции Unit ${lessonId}`);
}

function claimVocabOnce(lessonId, word) {
  const key = `${lessonId}::${word}`;
  if (!appState.stats.claimedVocab) appState.stats.claimedVocab = [];
  if (appState.stats.claimedVocab.includes(key)) {
    showToast("Слово уже изучено ✅", "Очки опыта за эту карточку уже получены.", "indigo");
    return;
  }
  appState.stats.claimedVocab.push(key);
  modifyXP(5, `Изучено слово: ${word}`);
}

function toggleSidebarCollapse() {
  if (appState.user.sidebarFullyHidden) {
    appState.user.sidebarFullyHidden = false;
    appState.user.sidebarCollapsed = false;
  } else {
    appState.user.sidebarCollapsed = !appState.user.sidebarCollapsed;
  }
  saveAppState();
}

function toggleFullHideSidebar() {
  appState.user.sidebarFullyHidden = !appState.user.sidebarFullyHidden;
  saveAppState();
}

function toggleMobileSidebar() {
  const sb = document.getElementById("left-sidebar");
  const backdrop = document.getElementById("mobile-backdrop");
  if (!sb) return;
  appState.user.sidebarFullyHidden = false;
  sb.classList.remove("sidebar-hidden-desktop");
  sb.classList.toggle("-translate-x-full");
  if (backdrop) backdrop.classList.toggle("hidden");
}

function updateSidebarHud() {
  const s = appState.stats;
  const rank = getUserRank();
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt("hud-streak", `${s.streak} дн.`);
  setTxt("hud-xp", `${s.xp} XP`);
  setTxt("hud-level", `Ур. ${s.level}`);
  setTxt("hud-rank", `#${rank} в лиге`);
  setTxt("hud-xp-compact", `${s.xp}`);
  setTxt("hud-rank-compact", `#${rank}`);
  setTxt("hud-streak-compact", `${s.streak}`);
  setTxt("hud-user-name", appState.user.name);
  setTxt("hud-user-avatar", appState.user.avatar);

  const sb = document.getElementById("left-sidebar");
  const toggleIcon = document.getElementById("sidebar-collapse-icon");
  const reopenBtn = document.getElementById("desktop-reopen-sidebar-btn");
  if (sb) {
    if (appState.user.sidebarFullyHidden) {
      sb.classList.add("sidebar-hidden-desktop");
      if (reopenBtn) reopenBtn.classList.remove("hidden");
    } else {
      sb.classList.remove("sidebar-hidden-desktop");
      if (reopenBtn) reopenBtn.classList.add("hidden");
    }

    if (appState.user.sidebarCollapsed) {
      sb.classList.add("sidebar-collapsed");
      if (toggleIcon) toggleIcon.textContent = "➡️";
    } else {
      sb.classList.remove("sidebar-collapsed");
      if (toggleIcon) toggleIcon.textContent = "⬅️ Компактный вид";
    }
  }

  const currentPage = window.CURRENT_PAGE || "index";
  document.querySelectorAll("[data-nav-page]").forEach(btn => {
    const target = btn.getAttribute("data-nav-page");
    if (target === "admin" && !appState.user.isAdminAuthenticated) {
      btn.className = "hidden";
      return;
    }
    if (target === currentPage) {
      btn.className = "w-full px-3.5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm bg-emerald-500 text-white shadow-sm flex items-center gap-3 transition-all";
    } else {
      btn.className = "w-full px-3.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 transition-all";
    }
  });
}

function openLessonFromRoadmap(lessonId) {
  appState.stats.currentLessonId = lessonId;
  appState.stats.unlockedViaMap = true;
  logEvent("Agent #1 Router", `Переход с карты чекпоинтов в урок Unit ${lessonId}`, "Map -> Lesson");
  saveAppState();
  navigateTo("lesson", lessonId, true);
}

function navigateTo(page, lessonId = null, fromRoadmap = false) {
  if (page === "lesson" && !fromRoadmap && !appState.stats.unlockedViaMap) {
    showToast("Доступ к урокам только через Карту чекпоинтов! 🗺️", "Выбери нужный чекпоинт на карте курса, чтобы начать урок.", "amber");
    page = "roadmap";
  }
  if (page === "admin" && !appState.user.isAdminAuthenticated) {
    showToast("🔒 Доступ закрыт для обычных пользователей", "Админ-студия доступна только преподавателям после ввода ключа в Настройках или Отладке.", "rose");
    page = "settings";
  }

  if (lessonId) {
    appState.stats.currentLessonId = lessonId;
    saveAppState();
  }

  if (window.SPA_MODE) {
    window.CURRENT_PAGE = page;
    document.querySelectorAll(".spa-page-section").forEach(sec => sec.classList.add("hidden"));
    const targetSec = document.getElementById(`page-${page}`);
    if (targetSec) targetSec.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    updateSidebarHud();
    refreshCurrentView();
    return;
  }

  const fileMap = {
    index: "index.html",
    roadmap: "roadmap.html",
    lesson: `lesson.html?unit=${encodeURIComponent(lessonId || appState.stats.currentLessonId || "1A")}&fromMap=1`,
    leaderboard: "leaderboard.html",
    admin: "admin.html",
    settings: "settings.html",
    debug: "debug.html"
  };
  window.location.href = fileMap[page] || "index.html";
}

function refreshCurrentView() {
  const page = window.CURRENT_PAGE || "index";
  if (page === "index") renderHubPage();
  else if (page === "roadmap") renderRoadmapPage();
  else if (page === "lesson") renderLessonPage();
  else if (page === "leaderboard") renderLeaderboardPage();
  else if (page === "admin") renderAdminPage();
  else if (page === "settings") renderSettingsPage();
  else if (page === "debug") renderDebugPage();
  afterRender();
}

function afterRender() {
  focusChat();
  drawChat("hub-chat-log");
  drawChat("lesson-barnaby-chat");
  drawAiStatus();
}

function renderHubPage() {
  const container = document.getElementById("hub-dynamic-root");
  if (!container) return;

  const lessons = getAllLessons();
  const s = appState.stats;
  const u = appState.user;
  const completedCount = s.completedLessons.length;
  const totalCount = lessons.length;
  const coursePct = Math.round((completedCount / totalCount) * 100);
  const rank = getUserRank();
  const top3 = getLeaderboardList().slice(0, 4);

  const fileGroups = [
    { name: "File 1–2: Present, Future & Experiences", units: "Units 1A, 1B, 2A, 2B", desc: "Настоящие и будущие времена, Present Perfect vs Past Simple и длительность с for/since.", icon: "🌱" },
    { name: "File 3–4: Comparisons, Articles & Modals", units: "Units 3A, 3B, 4A", desc: "Степени сравнения, система артиклей A/An/The и модальные глаголы обязанности и способности.", icon: "⚡" },
    { name: "File 5–6: Narrative Tenses, Habits & Passive", units: "Units 5A, 5B, 6A, 6B", desc: "Времена для историй (Past Perfect), прошлые привычки (used to / would), пассивный залог и дедукция.", icon: "🎬" },
    { name: "File 7–10: Conditionals, Reported Speech & Clauses", units: "Units 7A, 8A, 9A, 10A + Custom", desc: "Условные предложения 1, 2 и 3 типа, косвенная речь, Relative Clauses и разделительные вопросы.", icon: "👑" }
  ];

  const groupsHtml = fileGroups.map(g => `
    <div class="duo-card bg-white dark:bg-slate-800 p-4 flex flex-col justify-between hover:border-amber-400">
      <div>
        <div class="flex items-center justify-between mb-2">
          <span class="text-2xl">${g.icon}</span>
          <span class="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">${g.units}</span>
        </div>
        <h4 class="font-extrabold text-sm sm:text-base mb-1">${g.name}</h4>
        <p class="text-xs text-slate-500 dark:text-slate-400 mb-3">${g.desc}</p>
      </div>
      <button onclick="navigateTo('roadmap')" class="w-full duo-btn bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white font-extrabold py-2 rounded-xl text-xs">
        🗺️ Перейти к урокам на Карте чекпоинтов →
      </button>
    </div>
  `).join("");

  const top3Html = top3.map((p, idx) => `
    <div class="flex items-center justify-between p-2.5 rounded-xl ${p.isMe ? 'bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-400' : 'bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700'}">
      <div class="flex items-center gap-2.5">
        <span class="w-6 text-center font-black text-xs ${idx === 0 ? 'text-amber-500' : idx === 1 ? 'text-slate-400' : idx === 2 ? 'text-orange-600' : 'text-slate-500'}">
          ${idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
        </span>
        <span class="text-lg">${p.avatar}</span>
        <div>
          <div class="text-xs font-extrabold">${p.name}</div>
          <div class="text-[10px] text-slate-400">CEFR ${p.cefr} • 🔥 ${p.streak} дн.</div>
        </div>
      </div>
      <span class="text-xs font-black text-amber-600 dark:text-amber-400">${p.xp} XP</span>
    </div>
  `).join("");

  container.innerHTML = `
    <div class="duo-card bg-gradient-to-br from-amber-500 via-orange-500 to-indigo-700 text-white p-6 sm:p-8 border-amber-700 mb-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-8 flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <div class="w-24 h-24 sm:w-28 sm:h-28 shrink-0 mascot-float bg-white/15 backdrop-blur rounded-3xl p-2 border-2 border-white/30 shadow-lg">
            ${window.BARNABY_SVG_HTML || "🦊"}
          </div>
          <div class="space-y-2.5 text-center sm:text-left">
            <div class="inline-flex items-center gap-2 bg-black/25 px-3 py-1 rounded-full text-xs font-extrabold">
              <span>🦊 Учебный помощник: Лорд Барнаби (Barnaby the Oxford Fox)</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-black leading-tight">
              Привет, ${u.name}! Добро пожаловать в Оксфордский Хаб!
            </h2>
            <p class="text-xs sm:text-sm text-amber-50 leading-relaxed">
              «Я — <strong>Лорд Барнаби</strong>, лис-профессор Оксфорда и лицо нашей платформы! Я управляю командой из <strong>5 ИИ-агентов</strong> и буду сопровождать тебя внутри каждого урока. Помни: попасть на страницы уроков можно только по цепочке на <strong>Карте чекпоинтов</strong>!»
            </p>
            <div class="flex flex-wrap justify-center sm:justify-start gap-3 pt-1">
              <a href="#chat" class="duo-btn bg-amber-400 border-amber-600 text-slate-950 font-black px-5 py-2.5 rounded-xl text-sm">Спросить Барнаби →</a>
              <button onclick="navigateTo('roadmap')" class="duo-btn bg-white text-slate-900 hover:bg-amber-50 border-slate-300 font-black px-5 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2">
                <span>🗺️ Открыть Карту чекпоинтов (${completedCount}/${totalCount})</span>
              </button>
              <button onclick="navigateTo('leaderboard')" class="duo-btn bg-slate-900/80 hover:bg-slate-900 border-black text-amber-300 font-extrabold px-4 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2">
                <span>🏆 Таблица лидеров (#${rank} место)</span>
              </button>
              ${appState.user.isAdminAuthenticated ? `
              <button onclick="navigateTo('admin')" class="duo-btn bg-indigo-600 hover:bg-indigo-500 border-indigo-800 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs sm:text-sm flex items-center gap-2">
                <span>🛠️ Админ-студия преподавателя</span>
              </button>` : ""}
            </div>
          </div>
        </div>

        <div class="lg:col-span-4 bg-black/25 backdrop-blur-md rounded-2xl p-5 border border-white/20 space-y-3">
          <div class="flex justify-between items-center">
            <span class="text-xs uppercase tracking-wider font-bold text-amber-200">Прогресс программы B1</span>
            <span class="text-lg font-black">${coursePct}%</span>
          </div>
          <div class="w-full bg-black/30 h-3.5 rounded-full overflow-hidden">
            <div class="bg-emerald-400 h-full transition-all duration-500" style="width: ${coursePct}%"></div>
          </div>
          <div class="grid grid-cols-3 gap-2 text-center text-xs pt-1">
            <div class="bg-white/10 p-2 rounded-xl">
              <div class="text-[10px] text-amber-200">Уроков</div>
              <div class="font-black text-sm">${completedCount}/${totalCount}</div>
            </div>
            <div class="bg-white/10 p-2 rounded-xl">
              <div class="text-[10px] text-amber-200">Опыт XP</div>
              <div class="font-black text-sm">${s.xp}</div>
            </div>
            <div class="bg-white/10 p-2 rounded-xl">
              <div class="text-[10px] text-amber-200">Лига</div>
              <div class="font-black text-sm">#${rank}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="duo-card bg-white dark:bg-slate-800 p-5 mb-6">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span class="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400"><span data-ai-status>Проверяю подключение…</span></span>
          <h3 class="text-lg font-black">🤖 Команда из 5 агентов Лорда Барнаби (LangGraph)</h3>
        </div>
        <button onclick="navigateTo('debug')" class="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline">
          Открыть живую телеметрию агентов →
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div class="p-3.5 rounded-2xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50/50 dark:bg-amber-950/30">
          <div class="flex items-center justify-between mb-1">
            <span class="text-lg">🧭</span>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-200 text-amber-900">Агент #1</span>
          </div>
          <div class="font-extrabold text-xs sm:text-sm">Router Agent</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Анализирует твой вопрос и мгновенно выбирает нужного агента-специалиста.</p>
        </div>

        <div class="p-3.5 rounded-2xl border-2 border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/30">
          <div class="flex items-center justify-between mb-1">
            <span class="text-lg">💬</span>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-200 text-emerald-900">Агент #2</span>
          </div>
          <div class="font-extrabold text-xs sm:text-sm">Speaking Partner</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Ведёт диалог на английском и мягко исправляет ошибки.</p>
        </div>

        <div class="p-3.5 rounded-2xl border-2 border-rose-300 dark:border-rose-700 bg-rose-50/50 dark:bg-rose-950/30">
          <div class="flex items-center justify-between mb-1">
            <span class="text-lg">🔍</span>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-rose-200 text-rose-900">Агент #3</span>
          </div>
          <div class="font-extrabold text-xs sm:text-sm">Error & Memory</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Находит ошибки в каждом сообщении и хранит слабые темы в базе.</p>
        </div>

        <div class="p-3.5 rounded-2xl border-2 border-purple-300 dark:border-purple-700 bg-purple-50/50 dark:bg-purple-950/30">
          <div class="flex items-center justify-between mb-1">
            <span class="text-lg">🧠</span>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-purple-200 text-purple-900">Агент #4</span>
          </div>
          <div class="font-extrabold text-xs sm:text-sm">Интервальное повторение</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Выбирает слабую тему по алгоритму FSRS и создаёт задание.</p>
        </div>

        <div class="p-3.5 rounded-2xl border-2 border-indigo-300 dark:border-indigo-700 bg-indigo-50/50 dark:bg-indigo-950/30">
          <div class="flex items-center justify-between mb-1">
            <span class="text-lg">📚</span>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-indigo-200 text-indigo-900">Агент #5</span>
          </div>
          <div class="font-extrabold text-xs sm:text-sm">Curriculum Prof.</div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Объясняет правила Oxford, нюансы грамматики, артиклей и лексики.</p>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="text-lg font-black">🗺️ Архитектура курса Oxford English File (${totalCount} модулей)</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">Уроки открываются строго через Карту чекпоинтов по цепочке</p>
          </div>
          <button onclick="navigateTo('roadmap')" class="text-xs font-extrabold text-emerald-600 hover:underline">Открыть карту →</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${groupsHtml}
        </div>
      </div>

      <div class="lg:col-span-5 space-y-6">
        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="font-black text-sm flex items-center gap-2">🏆 Топ Лиги по XP (соперники — демо)</h4>
            <button onclick="navigateTo('leaderboard')" class="text-xs font-extrabold text-amber-600 hover:underline">Вся таблица →</button>
          </div>
          <div class="space-y-2">
            ${top3Html}
          </div>
        </div>

        <div id="chat" class="duo-card bg-white dark:bg-slate-800 p-5 space-y-3">
          <a class="chat-return" href="#hub-dynamic-root">← К курсу</a>
          <div class="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700 pb-3">
            <div class="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-xl">🦊</div>
            <div class="flex-1">
              <div class="font-black text-sm">Лорд Барнаби</div>
              <div class="text-[11px] text-slate-500">Задай вопрос по любой теме курса или проверь фразу</div>
            </div>
          </div>

          <div id="hub-chat-log" class="space-y-2 text-xs max-h-48 overflow-y-auto pr-1">
            <div class="bg-amber-50 dark:bg-slate-700/70 p-3 rounded-xl border border-amber-200 dark:border-slate-600">
              <div class="font-extrabold text-amber-800 dark:text-amber-300 mb-0.5">🦊 Лорд Барнаби</div>
              Напиши что-нибудь по-английски, спроси о правиле или попроси задание. Я запомню твои ошибки и помогу их исправить.
            </div>
          </div>

          <div class="flex gap-2">
            <input id="hub-chat-input" type="text" placeholder="Спроси Барнаби или напиши фразу по-английски..."
              class="flex-1 border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-amber-500"
              onkeydown="if(event.key==='Enter') runHubChat()" />
            <button onclick="runHubChat()" class="duo-btn bg-amber-500 hover:bg-amber-400 border-amber-700 text-slate-950 font-black px-3.5 py-1.5 rounded-xl text-xs">
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function escapeText(value) {
  const node = document.createElement("span");
  node.textContent = value;
  return node.innerHTML;
}

function renderRoadmapPage() {
  const container = document.getElementById("roadmap-dynamic-root");
  if (!container) return;

  const lessons = getAllLessons();
  const s = appState.stats;
  let foundFirstUnfinished = false;

  const nodesHtml = lessons.map((les, idx) => {
    const isCompleted = s.completedLessons.includes(les.id);
    const isWatched = (s.watchedVideos || []).includes(les.id);
    let status = "available";
    if (isCompleted) {
      status = "completed";
    } else if (!foundFirstUnfinished) {
      status = "current";
      foundFirstUnfinished = true;
    }

    const offsetClasses = [
      "sm:translate-x-0",
      "sm:translate-x-8",
      "sm:translate-x-14",
      "sm:translate-x-4",
      "sm:-translate-x-8",
      "sm:translate-x-0"
    ];
    const offset = offsetClasses[idx % offsetClasses.length];

    const badgeColor = status === "completed"
      ? "bg-emerald-500 border-emerald-700 text-white ring-4 ring-emerald-200 dark:ring-emerald-900"
      : status === "current"
      ? "bg-amber-400 border-amber-600 text-slate-950 ring-8 ring-amber-200 dark:ring-amber-900/60"
      : "bg-indigo-600 border-indigo-800 text-white";

    const icon = status === "completed" ? "⭐" : status === "current" ? "🦊" : "📘";

    return `
      <div class="relative flex flex-col items-center w-full ${offset}">
        ${idx > 0 ? `<div class="w-1.5 h-8 ${isCompleted ? 'bg-emerald-400' : 'bg-slate-300 dark:bg-slate-700'} rounded-full -mt-1 mb-1"></div>` : ""}
        <div class="duo-card bg-white dark:bg-slate-800 p-5 w-full max-w-2xl checkpoint-node flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${status === 'current' ? 'border-amber-400 dark:border-amber-500 shadow-lg' : ''}">
          <div class="flex items-center gap-4">
            <button onclick="openLessonFromRoadmap('${les.id}')" class="w-16 h-16 rounded-2xl border-b-4 flex flex-col items-center justify-center shrink-0 font-black ${badgeColor}">
              <span class="text-xl">${icon}</span>
              <span class="text-[11px]">${les.id}</span>
            </button>
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">${les.unit}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">${les.fileGroup || 'Oxford B1'}</span>
                ${les.isCustom ? '<span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">Авторский урок</span>' : ''}
              </div>
              <h3 class="font-extrabold text-base sm:text-lg mt-0.5">${les.title}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${les.summary}</p>
              <div class="flex flex-wrap items-center gap-3 mt-2 text-xs font-bold text-slate-500">
                <span>${isWatched ? '✅ Видео просмотрено' : '🎬 Видеоурок Oxford'}</span>
                <span class="text-amber-500">⚡ +${les.xpReward} XP</span>
                <span>⏱ ${les.estTime}</span>
              </div>
            </div>
          </div>
          <button onclick="openLessonFromRoadmap('${les.id}')" class="duo-btn w-full sm:w-auto shrink-0 px-4 py-2.5 rounded-xl font-extrabold text-xs ${status === 'current' ? 'bg-amber-400 hover:bg-amber-300 border-amber-600 text-slate-950' : 'bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white'}">
            ${status === "completed" ? "Открыть чекпоинт" : "Войти в урок →"}
          </button>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="max-w-4xl mx-auto">
      <div class="duo-card bg-white dark:bg-slate-800 p-6 mb-8 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950 p-1.5 shrink-0">${window.BARNABY_SVG_HTML || "🦊"}</div>
          <div>
            <span class="text-xs font-black uppercase tracking-wider text-emerald-600">Единственный вход в уроки • Oxford B1–B1+</span>
            <h2 class="text-2xl font-black mt-0.5">🗺️ Карта чекпоинтов курса (${lessons.length} уроков)</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Нажми на любой чекпоинт ниже, чтобы открыть страницу урока вместе с Лордом Барнаби, видеолекцией YouTube и тестом.
            </p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div class="px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-center">
            <div class="text-[11px] font-bold text-emerald-700 dark:text-emerald-300">Пройдено чекпоинтов</div>
            <div class="text-base font-black text-emerald-600">${s.completedLessons.length} из ${lessons.length}</div>
          </div>
        </div>
      </div>

      <div class="flex flex-col items-center space-y-2 pb-12">
        ${nodesHtml}
      </div>
    </div>
  `;
}

let currentQuizAnswers = {};

function renderLessonPage() {
  const container = document.getElementById("lesson-dynamic-root");
  if (!container) return;

  const lessons = getAllLessons();

  if (!window.SPA_MODE) {
    const params = new URLSearchParams(window.location.search);
    const qUnit = params.get("unit");
    const fromMap = params.get("fromMap");
    if (!fromMap && !appState.stats.unlockedViaMap) {
      navigateTo("roadmap");
      return;
    }
    if (qUnit && lessons.some(l => l.id === qUnit)) {
      appState.stats.currentLessonId = qUnit;
    }
  }

  const lessonId = appState.stats.currentLessonId || "1A";
  const lesson = lessons.find(l => l.id === lessonId) || lessons[0];
  const isCompleted = appState.stats.completedLessons.includes(lesson.id);
  const isVideoWatched = (appState.stats.watchedVideos || []).includes(lesson.id);

  const rulesHtml = lesson.rules.map(r => `
    <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700">
      <h4 class="font-extrabold text-sm text-indigo-700 dark:text-indigo-400 mb-1.5">${r.heading}</h4>
      <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">${r.body}</p>
    </div>
  `).join("");

  const examplesHtml = lesson.examples.map(ex => `
    <div class="p-3.5 rounded-xl border-2 border-emerald-100 dark:border-slate-700 bg-emerald-50/40 dark:bg-slate-800/60 flex flex-col justify-between">
      <div>
        <span class="inline-block text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 mb-1.5">${ex.tag}</span>
        <p class="font-extrabold text-sm text-slate-900 dark:text-white">«${ex.en}»</p>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-400 mt-1.5">${ex.ru}</p>
    </div>
  `).join("");

  const vocabHtml = lesson.vocab.map(v => {
    const vKey = `${lesson.id}::${v.word}`;
    const isClaimed = (appState.stats.claimedVocab || []).includes(vKey);
    const safeWord = v.word.replace(/'/g, "\\'");
    return `
      <div class="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
        <div>
          <div class="font-extrabold text-sm text-slate-800 dark:text-slate-100">${v.word} <span class="text-xs font-mono text-slate-400">${v.pron}</span></div>
          <div class="text-xs text-slate-500 dark:text-slate-400">${v.meaning}</div>
        </div>
        <button ${isClaimed ? 'disabled' : ''} onclick="claimVocabOnce('${lesson.id}', '${safeWord}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold shrink-0 ${isClaimed ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 cursor-not-allowed' : 'bg-amber-100 hover:bg-amber-200 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300'}">
          ${isClaimed ? '✅ Изучено (+5 XP)' : '+5 XP Запомнить'}
        </button>
      </div>
    `;
  }).join("");

  const quizHtml = lesson.quiz.map((qItem, qIdx) => {
    const key = `${lesson.id}_${qIdx}`;
    const chosen = currentQuizAnswers[key];
    const alreadyRewarded = (appState.stats.claimedQuizzes || []).includes(key);
    return `
      <div class="p-4 rounded-2xl border-2 ${chosen ? (chosen === qItem.correct ? 'border-emerald-400 bg-emerald-50/30 dark:bg-emerald-950/20' : 'border-rose-400 bg-rose-50/30 dark:bg-rose-950/20') : 'border-slate-200 dark:border-slate-700'} space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-black uppercase text-slate-400">Задание ${qIdx + 1} из ${lesson.quiz.length}</span>
          ${chosen ? `<span class="text-xs font-extrabold ${chosen === qItem.correct ? 'text-emerald-600' : 'text-rose-600'}">${chosen === qItem.correct ? (alreadyRewarded ? '✅ Верно (+20 XP получено)' : '✅ Верно!') : '❌ Ошибка (Записано в FSRS Агентом #3)'}</span>` : ""}
        </div>
        <p class="font-extrabold text-sm sm:text-base">${qItem.q}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${qItem.options.map(opt => {
            const isSelected = chosen === opt;
            const isRight = opt === qItem.correct;
            let btnStyle = "border-slate-200 dark:border-slate-700 hover:border-indigo-400 bg-white dark:bg-slate-900";
            if (chosen) {
              if (isRight) btnStyle = "border-emerald-500 bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-100";
              else if (isSelected) btnStyle = "border-rose-500 bg-rose-100 dark:bg-rose-900/60 text-rose-900 dark:text-rose-100";
            }
            const safeOpt = opt.replace(/'/g, "\\'");
            return `
              <button onclick="answerLessonQuiz('${lesson.id}', ${qIdx}, '${safeOpt}')" class="p-3 rounded-xl border-2 text-left text-xs sm:text-sm font-bold transition-all ${btnStyle}">
                ${opt}
              </button>
            `;
          }).join("")}
        </div>
        ${chosen ? `
          <div class="p-3 rounded-xl text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <strong>🦊 Комментарий Лорда Барнаби:</strong> ${qItem.explain}
          </div>
        ` : ""}
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <button onclick="navigateTo('roadmap')" class="duo-btn bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 px-4 py-2 rounded-xl text-xs font-extrabold text-slate-700 dark:text-slate-200 flex items-center gap-2">
        <span>🗺️ ← Вернуться на Карту чекпоинтов для выбора другого урока</span>
      </button>
      <div class="text-xs font-bold text-slate-400">
        🔒 Переход между уроками осуществляется через Карту курса
      </div>
    </div>

    <div class="duo-card bg-white dark:bg-slate-800 p-6 mb-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2 mb-1">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-black bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">${lesson.unit}</span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">${lesson.cefr}</span>
            <span class="text-xs font-bold text-amber-500">⚡ Награда за чекпоинт: +${lesson.xpReward} XP</span>
          </div>
          <h2 class="text-xl sm:text-2xl font-black">${lesson.title}</h2>
          <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">${lesson.summary}</p>
        </div>
        <div>
          ${isCompleted
            ? `<span class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 font-extrabold text-xs">✅ Чекпоинт пройден (+${lesson.xpReward} XP получено)</span>`
            : `<button onclick="completeLessonCheckpoint('${lesson.id}')" class="duo-btn bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs">Завершить чекпоинт (+${lesson.xpReward} XP)</button>`
          }
        </div>
      </div>
    </div>

    <div class="duo-card bg-gradient-to-r from-amber-50 via-orange-50 to-indigo-50 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900 border-amber-300 dark:border-amber-700 p-5 mb-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div class="lg:col-span-5 flex items-start gap-4">
          <div class="w-16 h-16 sm:w-20 sm:h-20 shrink-0 mascot-float bg-white dark:bg-slate-900 rounded-2xl p-1.5 border-2 border-amber-400 shadow">
            ${window.BARNABY_SVG_HTML || "🦊"}
          </div>
          <div>
            <span class="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-amber-400 text-slate-950"><span data-ai-status>Проверяю подключение…</span></span>
            <h3 class="font-black text-base mt-1">Лорд Барнаби и 5 агентов по теме ${lesson.unit}</h3>
            <p class="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Не понял правило или сомневаешься в примере? Спроси меня прямо здесь или нажми быструю кнопку ниже — я подключу нужного агента!
            </p>
            <div class="flex flex-wrap gap-1.5 mt-3">
              <button onclick="askLessonBarnaby('Объясни главное правило этого урока проще и с примером', 'curriculum')" class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-bold">
                📚 Объясни правило проще (#5)
              </button>
              <button onclick="askLessonBarnaby('Какие у меня слабые места?', 'memory')" class="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-[11px] font-bold">
                🔍 Мои слабые места (#3)
              </button>
              <button onclick="askLessonBarnaby('Дай задание', 'srs')" class="px-2.5 py-1 rounded-lg bg-amber-600 text-white text-[11px] font-bold">
                🎯 Дай задание (#4)
              </button>
              <button onclick="askLessonBarnaby('Let us practice speaking on this topic!', 'speaking')" class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">
                💬 Диалог по теме (#2)
              </button>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 flex flex-col bg-white dark:bg-slate-950 rounded-2xl p-4 border-2 border-amber-200 dark:border-slate-700">
          <div id="lesson-barnaby-chat" class="space-y-2 text-xs max-h-44 overflow-y-auto mb-3 pr-1">
            <div class="p-3 rounded-xl bg-amber-50 dark:bg-slate-900 border border-amber-200 dark:border-slate-800">
              <div class="font-extrabold text-amber-800 dark:text-amber-400">🦊 Лорд Барнаби (Куратор урока ${lesson.unit})</div>
              <div class="mt-0.5">Мы разбираем тему <strong>«${lesson.title}»</strong>. Задай мне любой вопрос — что именно кажется непонятным?</div>
            </div>
          </div>
          <div class="flex gap-2">
            <input id="lesson-barnaby-input" type="text" placeholder="Спроси Лорда Барнаби: «Почему здесь такая форма?» или напиши свой пример..."
              class="flex-1 border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-500"
              onkeydown="if(event.key==='Enter') askLessonBarnaby()" />
            <button onclick="askLessonBarnaby()" class="duo-btn bg-amber-500 hover:bg-amber-400 border-amber-700 text-slate-950 font-black px-4 py-2 rounded-xl text-xs">
              Спросить 🦊
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 space-y-6">
        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-4">
          <h3 class="font-black text-base sm:text-lg flex items-center gap-2">
            <span>📘</span> Грамматические правила (Oxford Grammar Bank)
          </h3>
          <div class="space-y-3">
            ${rulesHtml}
          </div>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-4">
          <h3 class="font-black text-base sm:text-lg flex items-center gap-2">
            <span>💬</span> Примеры из реальной речи с разбором
          </h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${examplesHtml}
          </div>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-black text-base sm:text-lg">🎯 Практический чекпоинт по ${lesson.unit}</h3>
              <p class="text-xs text-slate-500 dark:text-slate-400">Правильный ответ даёт +20 XP в Таблицу лидеров (1 раз за задание). Ошибка записывает тему в память FSRS!</p>
            </div>
          </div>
          <div class="space-y-4">
            ${quizHtml}
          </div>
        </div>
      </div>

      <div class="lg:col-span-5 space-y-6">
        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-black text-base flex items-center gap-2">
              <span>🎬</span> Видеолекция курса (YouTube Player)
            </h3>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-700">Oxford Video</span>
          </div>
          <p class="text-xs font-semibold text-slate-600 dark:text-slate-300">${lesson.youtubeTitle}</p>

          <div class="relative w-full overflow-hidden rounded-2xl bg-slate-950 border-2 border-slate-200 dark:border-slate-700" style="padding-top: 56.25%;">
            <button type="button" class="absolute inset-0 w-full text-white font-bold" onclick="this.replaceWith(this.nextElementSibling.content.cloneNode(true))">
              ▶ Загрузить видео<br><span class="text-xs text-slate-300">Для YouTube нужен интернет</span>
            </button>
            <template>
            <iframe
              class="absolute inset-0 w-full h-full"
              src="https://www.youtube-nocookie.com/embed/${lesson.youtubeId}?rel=0"
              title="${lesson.youtubeTitle}"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen>
            </iframe>
            </template>
          </div>

          <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
            <div class="text-xs font-bold text-slate-500">Прямая ссылка на ролик YouTube:</div>
            <div class="flex items-center justify-between gap-2">
              <a href="${lesson.youtubeUrl}" target="_blank" rel="noopener noreferrer" class="text-xs font-mono text-indigo-600 dark:text-indigo-400 underline break-all">
                ${lesson.youtubeUrl}
              </a>
              <button onclick="copyVideoLink('${lesson.youtubeUrl}')" class="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-xs font-bold shrink-0">
                Копировать
              </button>
            </div>
            ${isVideoWatched
              ? `<button disabled class="w-full mt-2 bg-emerald-100 dark:bg-emerald-950 border-2 border-emerald-400 text-emerald-800 dark:text-emerald-300 font-extrabold py-2.5 rounded-xl text-xs cursor-not-allowed">
                   ✅ Видео уже просмотрено (+25 XP начислено, повтор запрещён)
                 </button>`
              : `<button onclick="markVideoWatchedOnce('${lesson.id}')" class="w-full mt-2 duo-btn bg-indigo-600 hover:bg-indigo-500 border-indigo-800 text-white font-bold py-2.5 rounded-xl text-xs">
                   📺 Отметить видео просмотренным (+25 XP • 1 раз)
                 </button>`
            }
          </div>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-3">
          <h3 class="font-black text-base flex items-center gap-2">
            <span>🔤</span> Vocabulary Bank (${lesson.unit})
          </h3>
          <p class="text-xs text-slate-500 dark:text-slate-400">Каждое слово начисляет +5 XP один раз без возможности накрутки:</p>
          <div class="space-y-2.5">
            ${vocabHtml}
          </div>
        </div>
      </div>
    </div>
  `;
}

function copyVideoLink(url) {
  try {
    const temp = document.createElement("textarea");
    temp.value = url;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast("Ссылка скопирована!", url, "indigo");
  } catch (e) {}
}

function answerLessonQuiz(lessonId, qIdx, selectedOption) {
  const lessons = getAllLessons();
  const lesson = lessons.find(l => l.id === lessonId);
  if (!lesson) return;
  const qItem = lesson.quiz[qIdx];
  const key = `${lessonId}_${qIdx}`;

  if (!appState.stats.claimedQuizzes) appState.stats.claimedQuizzes = [];
  currentQuizAnswers[key] = selectedOption;

  if (selectedOption === qItem.correct) {
    if (!appState.stats.claimedQuizzes.includes(key)) {
      appState.stats.claimedQuizzes.push(key);
      modifyXP(20, `Верный ответ в ${lesson.unit} (#${qIdx + 1})`);
    } else {
      showToast("Верно! ✅", "Опыт за этот вопрос уже был начислен ранее.", "emerald");
      refreshCurrentView();
    }
  } else {
    playFeedbackSound("warn");
    recordMistake(lesson, selectedOption, qItem.correct);
    showToast("Ошибка разобрана Лордом Барнаби 🦊", "Тема добавлена в FSRS-профиль для интервального повторения", "rose");
    refreshCurrentView();
  }
}

function completeLessonCheckpoint(lessonId) {
  const lessons = getAllLessons();
  const lesson = lessons.find(l => l.id === lessonId);
  if (!lesson) return;
  if (appState.stats.completedLessons.includes(lessonId)) {
    showToast("Чекпоинт уже завершён!", "Награда за этот урок уже получена.", "indigo");
    return;
  }
  if (!lesson.quiz.every((_, i) => appState.stats.claimedQuizzes.includes(lessonId + "_" + i))) {
    showToast("Сначала пройди мини-тест", "Ответь верно на каждый вопрос хотя бы один раз.", "amber");
    return;
  }
  appState.stats.completedLessons.push(lessonId);
  appState.stats.streak += 1;
  appState.stats.lessonScores[lessonId] = 100;
  playFeedbackSound("fanfare");
  modifyXP(lesson.xpReward, `Чекпоинт ${lesson.unit} успешно завершён!`);
  refreshCurrentView();
}

function renderLeaderboardPage() {
  const container = document.getElementById("leaderboard-dynamic-root");
  if (!container) return;

  const list = getLeaderboardList();
  const myRank = getUserRank();
  const s = appState.stats;

  const rowsHtml = list.map((p, idx) => {
    const rankNum = idx + 1;
    const medal = rankNum === 1 ? "🥇 1" : rankNum === 2 ? "🥈 2" : rankNum === 3 ? "🥉 3" : `#${rankNum}`;
    return `
      <tr class="border-b border-slate-100 dark:border-slate-800 ${p.isMe ? 'bg-amber-50/90 dark:bg-amber-950/40 font-extrabold' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'}">
        <td class="py-3.5 px-4 text-sm font-black ${rankNum <= 3 ? 'text-amber-500' : 'text-slate-500'}">${medal}</td>
        <td class="py-3.5 px-4">
          <div class="flex items-center gap-3">
            <span class="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-lg">${p.avatar}</span>
            <div>
              <div class="text-sm font-extrabold flex items-center gap-2">
                <span>${p.name}</span>
                ${p.isMe ? '<span class="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black">Это ты</span>' : ''}
              </div>
              <div class="text-xs text-slate-400">Целевой уровень: CEFR ${p.cefr}</div>
            </div>
          </div>
        </td>
        <td class="py-3.5 px-4 text-xs font-bold text-orange-500">🔥 ${p.streak} дн.</td>
        <td class="py-3.5 px-4 text-xs font-bold text-emerald-600 dark:text-emerald-400">✅ ${p.completed} ур.</td>
        <td class="py-3.5 px-4 text-right font-black text-sm text-amber-600 dark:text-amber-400">⚡ ${p.xp} XP</td>
      </tr>
    `;
  }).join("");

  container.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <div class="duo-card bg-gradient-to-r from-amber-500 via-orange-500 to-indigo-700 text-white p-6 border-amber-700 flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-2xl bg-white/15 p-1.5 shrink-0">${window.BARNABY_SVG_HTML || "🦊"}</div>
          <div>
            <span class="text-xs font-black uppercase tracking-wider text-amber-100">Oxford Championship League</span>
            <h2 class="text-2xl font-black mt-0.5">🏆 Таблица лидеров по опыту (XP)</h2>
            <p class="text-xs text-amber-50 mt-1">
              Зарабатывай честный XP за прохождение чекпоинтов на карте, ответы в тестах и изучение лексики, чтобы занять #1 место в Оксфордской лиге!
            </p>
          </div>
        </div>
        <div class="bg-black/25 px-5 py-3 rounded-2xl text-center border border-white/20">
          <div class="text-xs text-amber-200 font-bold">Твоё текущее место</div>
          <div class="text-2xl font-black">#${myRank} из ${list.length}</div>
          <div class="text-xs font-bold text-emerald-300">${s.xp} XP</div>
        </div>
      </div>

      <div class="duo-card bg-white dark:bg-slate-800 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="border-b-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-[11px] font-black uppercase text-slate-400">
                <th class="py-3 px-4">Ранг</th>
                <th class="py-3 px-4">Студент курса</th>
                <th class="py-3 px-4">Ударный режим</th>
                <th class="py-3 px-4">Чекпоинты</th>
                <th class="py-3 px-4 text-right">Опыт (XP)</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

function extractYoutubeId(urlOrId) {
  if (!urlOrId) return "7dvV6oPbRxE";
  const trimmed = urlOrId.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "7dvV6oPbRxE";
}

// Dynamic draft arrays for multi-rule, multi-example, multi-vocab, and multi-question lesson builder
let adminDraftRules = [
  { heading: "1. Основное грамматическое правило", body: "Подробное объяснение структуры, маркеров времени и исключений." },
  { heading: "2. Нюансы употребления и ловушки CEFR", body: "В каких случаях носители языка выбирают альтернативную конструкцию." }
];
let adminDraftExamples = [
  { en: "We had to put off the meeting until Friday because of the strike.", ru: "Нам пришлось отложить встречу до пятницы из-за забастовки.", tag: "Context 1" },
  { en: "Never put off until tomorrow what you can do today.", ru: "Никогда не откладывай на завтра то, что можешь сделать сегодня.", tag: "Idiom" }
];
let adminDraftVocab = [
  { word: "put off", pron: "/pʊt ɒf/", meaning: "отложить на более поздний срок (postpone)" },
  { word: "call off", pron: "/kɔːl ɒf/", meaning: "полностью отменить мероприятие (cancel)" }
];
let adminDraftQuizzes = [
  {
    q: "Какой фразовый глагол означает «отменить встречу» (to cancel)?",
    options: ["call off", "put off", "look after", "take off"],
    correct: "call off",
    explain: "Call off = отменить полностью; put off = перенести на другое время."
  },
  {
    q: "Выбери грамматически правильный порядок слов с местоимением:",
    options: ["Please turn it off.", "Please turn off it.", "Please off turn it.", "Please it turn off."],
    correct: "Please turn it off.",
    explain: "Личное местоимение (it/them) у разделяемых фразовых глаголов всегда ставится МЕЖДУ глаголом и частицей."
  }
];

function syncAdminDraftInputsFromDom() {
  adminDraftRules.forEach((r, idx) => {
    const h = document.getElementById(`adm-rule-h-${idx}`);
    const b = document.getElementById(`adm-rule-b-${idx}`);
    if (h) r.heading = h.value;
    if (b) r.body = b.value;
  });
  adminDraftExamples.forEach((ex, idx) => {
    const en = document.getElementById(`adm-ex-en-${idx}`);
    const ru = document.getElementById(`adm-ex-ru-${idx}`);
    const tag = document.getElementById(`adm-ex-tag-${idx}`);
    if (en) ex.en = en.value;
    if (ru) ex.ru = ru.value;
    if (tag) ex.tag = tag.value;
  });
  adminDraftVocab.forEach((v, idx) => {
    const w = document.getElementById(`adm-voc-w-${idx}`);
    const p = document.getElementById(`adm-voc-p-${idx}`);
    const m = document.getElementById(`adm-voc-m-${idx}`);
    if (w) v.word = w.value;
    if (p) v.pron = p.value;
    if (m) v.meaning = m.value;
  });
  adminDraftQuizzes.forEach((qItem, idx) => {
    const q = document.getElementById(`adm-q-text-${idx}`);
    const o0 = document.getElementById(`adm-q-opt0-${idx}`);
    const o1 = document.getElementById(`adm-q-opt1-${idx}`);
    const o2 = document.getElementById(`adm-q-opt2-${idx}`);
    const o3 = document.getElementById(`adm-q-opt3-${idx}`);
    const exp = document.getElementById(`adm-q-exp-${idx}`);
    if (q) qItem.q = q.value;
    if (o0 && o1 && o2 && o3) {
      qItem.options = [o0.value, o1.value, o2.value, o3.value];
      qItem.correct = o0.value;
    }
    if (exp) qItem.explain = exp.value;
  });
}

function addAdminRuleRow() {
  syncAdminDraftInputsFromDom();
  adminDraftRules.push({
    heading: `${adminDraftRules.length + 1}. Дополнительное правило`,
    body: "Описание грамматической конструкции и случаев употребления..."
  });
  renderAdminPage();
}

function removeAdminRuleRow(idx) {
  if (adminDraftRules.length <= 1) return;
  syncAdminDraftInputsFromDom();
  adminDraftRules.splice(idx, 1);
  renderAdminPage();
}

function addAdminExampleRow() {
  syncAdminDraftInputsFromDom();
  adminDraftExamples.push({
    en: "New example sentence in English.",
    ru: "Перевод примера и грамматический комментарий.",
    tag: `Example #${adminDraftExamples.length + 1}`
  });
  renderAdminPage();
}

function removeAdminExampleRow(idx) {
  if (adminDraftExamples.length <= 1) return;
  syncAdminDraftInputsFromDom();
  adminDraftExamples.splice(idx, 1);
  renderAdminPage();
}

function addAdminVocabRow() {
  syncAdminDraftInputsFromDom();
  adminDraftVocab.push({
    word: "new expression",
    pron: "/njuː ɪkˈspreʃn/",
    meaning: "перевод и значение выражения"
  });
  renderAdminPage();
}

function removeAdminVocabRow(idx) {
  if (adminDraftVocab.length <= 1) return;
  syncAdminDraftInputsFromDom();
  adminDraftVocab.splice(idx, 1);
  renderAdminPage();
}

function addAdminQuizRow() {
  syncAdminDraftInputsFromDom();
  adminDraftQuizzes.push({
    q: `Вопрос #${adminDraftQuizzes.length + 1}: Выбери правильный вариант ответа:`,
    options: ["Правильный ответ", "Дистрактор 2", "Дистрактор 3", "Дистрактор 4"],
    correct: "Правильный ответ",
    explain: "Развёрнутое пояснение от Лорда Барнаби, почему этот ответ верный."
  });
  renderAdminPage();
}

function removeAdminQuizRow(idx) {
  if (adminDraftQuizzes.length <= 1) return;
  syncAdminDraftInputsFromDom();
  adminDraftQuizzes.splice(idx, 1);
  renderAdminPage();
}

function lockAdminSession() {
  appState.user.isAdminAuthenticated = false;
  logEvent("Security Guard", "Выход из режима администратора (Админ-студия скрыта)", "LOCKED");
  saveAppState();
  showToast("Режим администратора выключен 🔒", "Админ-студия скрыта от обычных пользователей", "indigo");
  navigateTo("index");
}

function renderAdminPage() {
  const container = document.getElementById("admin-dynamic-root");
  if (!container) return;

  if (!appState.user.isAdminAuthenticated) {
    container.innerHTML = `
      <div class="max-w-md mx-auto duo-card bg-white dark:bg-slate-800 p-6 text-center space-y-4">
        <div class="text-4xl">🔒</div>
        <h2 class="text-xl font-black">Доступ только для преподавателей и администраторов</h2>
        <p class="text-xs text-slate-500">Обычные студенты не имеют доступа к загрузке и редактированию уроков курса.</p>
        <button onclick="navigateTo('settings')" class="duo-btn bg-indigo-600 border-indigo-800 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl">
          Перейти к авторизации преподавателя в Настройках →
        </button>
      </div>
    `;
    return;
  }

  const customList = appState.customLessons || [];
  const customHtml = customList.length === 0
    ? `<div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs text-slate-500">Пока нет пользовательских уроков. Создай свой урок с любым количеством правил и вопросов слева или загрузи демо-урок B2!</div>`
    : customList.map(les => `
        <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
          <div>
            <span class="text-xs font-black text-purple-600 dark:text-purple-400">${les.unit} (${les.cefr}) • Правил: ${les.rules.length}, Вопросов: ${les.quiz.length}</span>
            <h4 class="font-extrabold text-sm">${les.title}</h4>
            <p class="text-xs text-slate-500 mt-0.5">${les.summary}</p>
          </div>
          <div class="flex gap-2 shrink-0">
            <button onclick="openLessonFromRoadmap('${les.id}')" class="px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-bold">Проверить</button>
            <button onclick="deleteCustomLesson('${les.id}')" class="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold">Удалить</button>
          </div>
        </div>
      `).join("");

  const rulesBuilderHtml = adminDraftRules.map((r, idx) => `
    <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-xs font-black text-indigo-600 dark:text-indigo-400">📘 Правило #${idx + 1}</span>
        ${adminDraftRules.length > 1 ? `<button onclick="removeAdminRuleRow(${idx})" class="text-[11px] font-bold text-rose-500 hover:underline">✕ Удалить правило</button>` : ""}
      </div>
      <input id="adm-rule-h-${idx}" type="text" value="${r.heading.replace(/"/g, '&quot;')}" placeholder="Заголовок правила" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-3 py-1.5 text-xs font-bold" />
      <textarea id="adm-rule-b-${idx}" rows="2" placeholder="Подробное объяснение правила..." class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-3 py-1.5 text-xs">${r.body}</textarea>
    </div>
  `).join("");

  const examplesBuilderHtml = adminDraftExamples.map((ex, idx) => `
    <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-xs font-black text-emerald-600 dark:text-emerald-400">💬 Пример #${idx + 1}</span>
        ${adminDraftExamples.length > 1 ? `<button onclick="removeAdminExampleRow(${idx})" class="text-[11px] font-bold text-rose-500 hover:underline">✕ Удалить пример</button>` : ""}
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <input id="adm-ex-en-${idx}" type="text" value="${ex.en.replace(/"/g, '&quot;')}" placeholder="Фраза на английском" class="sm:col-span-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-bold" />
        <input id="adm-ex-tag-${idx}" type="text" value="${(ex.tag || 'Grammar').replace(/"/g, '&quot;')}" placeholder="Тег (напр. Idiom)" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
      </div>
      <input id="adm-ex-ru-${idx}" type="text" value="${ex.ru.replace(/"/g, '&quot;')}" placeholder="Перевод и комментарий на русском" class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
    </div>
  `).join("");

  const vocabBuilderHtml = adminDraftVocab.map((v, idx) => `
    <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
      <input id="adm-voc-w-${idx}" type="text" value="${v.word.replace(/"/g, '&quot;')}" placeholder="Слово (EN)" class="sm:col-span-4 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-bold" />
      <input id="adm-voc-p-${idx}" type="text" value="${v.pron.replace(/"/g, '&quot;')}" placeholder="/транскрипция/" class="sm:col-span-3 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-mono" />
      <input id="adm-voc-m-${idx}" type="text" value="${v.meaning.replace(/"/g, '&quot;')}" placeholder="Значение (RU)" class="sm:col-span-4 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
      ${adminDraftVocab.length > 1 ? `<button onclick="removeAdminVocabRow(${idx})" class="sm:col-span-1 text-rose-500 font-bold text-xs">✕</button>` : `<span class="sm:col-span-1"></span>`}
    </div>
  `).join("");

  const quizzesBuilderHtml = adminDraftQuizzes.map((qItem, idx) => `
    <div class="p-4 rounded-xl bg-indigo-50/50 dark:bg-slate-900 border-2 border-indigo-200 dark:border-slate-700 space-y-2.5">
      <div class="flex items-center justify-between">
        <span class="text-xs font-black text-indigo-700 dark:text-indigo-300">🎯 Тестовый вопрос #${idx + 1}</span>
        ${adminDraftQuizzes.length > 1 ? `<button onclick="removeAdminQuizRow(${idx})" class="text-[11px] font-bold text-rose-500 hover:underline">✕ Удалить вопрос</button>` : ""}
      </div>
      <input id="adm-q-text-${idx}" type="text" value="${qItem.q.replace(/"/g, '&quot;')}" placeholder="Формулировка вопроса или предложения с пропуском..." class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-3 py-1.5 text-xs font-bold" />
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <input id="adm-q-opt0-${idx}" type="text" value="${(qItem.options[0] || '').replace(/"/g, '&quot;')}" placeholder="✅ Правильный ответ" class="border-2 border-emerald-500 bg-emerald-50/40 dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-bold" />
        <input id="adm-q-opt1-${idx}" type="text" value="${(qItem.options[1] || '').replace(/"/g, '&quot;')}" placeholder="❌ Вариант 2 (неверный)" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
        <input id="adm-q-opt2-${idx}" type="text" value="${(qItem.options[2] || '').replace(/"/g, '&quot;')}" placeholder="❌ Вариант 3 (неверный)" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
        <input id="adm-q-opt3-${idx}" type="text" value="${(qItem.options[3] || '').replace(/"/g, '&quot;')}" placeholder="❌ Вариант 4 (неверный)" class="border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
      </div>
      <input id="adm-q-exp-${idx}" type="text" value="${(qItem.explain || '').replace(/"/g, '&quot;')}" placeholder="Пояснение Лорда Барнаби при ответе ученика..." class="w-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 text-xs" />
    </div>
  `).join("");

  container.innerHTML = `
    <div class="max-w-5xl mx-auto space-y-6">
      <div class="duo-card bg-slate-900 text-white p-6 border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span class="text-xs font-black uppercase tracking-wider text-amber-400">🔒 Закрытая зона преподавателя • CMS & Curriculum Builder</span>
          <h2 class="text-2xl font-black mt-0.5">🛠️ Админ-студия: Многоблочный конструктор уроков</h2>
          <p class="text-xs text-slate-300 mt-1">
            Обычным пользователям эта страница недоступна. Добавляй сколько угодно правил, примеров, слов и тестовых вопросов!
          </p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button onclick="addPresetCustomLesson()" class="duo-btn bg-amber-400 hover:bg-amber-300 border-amber-600 text-slate-950 font-black px-4 py-2 rounded-xl text-xs">
            ⚡ Загрузить демо-урок Unit 10B
          </button>
          <button onclick="lockAdminSession()" class="duo-btn bg-rose-600 hover:bg-rose-500 border-rose-800 text-white font-bold px-4 py-2 rounded-xl text-xs">
            🔒 Выйти из режима админа
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 duo-card bg-white dark:bg-slate-800 p-6 space-y-5">
          <h3 class="font-black text-base">➕ Создать новый урок (с несколькими правилами и вопросами)</h3>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="text-xs font-bold text-slate-500 block mb-1">Код юнита (напр. 11A)</label>
              <input id="adm-id" type="text" placeholder="11A" value="11A" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-2 text-xs font-bold" />
            </div>
            <div>
              <label class="text-xs font-bold text-slate-500 block mb-1">Уровень CEFR</label>
              <input id="adm-cefr" type="text" value="CEFR B2" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-2 text-xs font-bold" />
            </div>
            <div>
              <label class="text-xs font-bold text-slate-500 block mb-1">Награда за урок (XP)</label>
              <input id="adm-xp" type="number" value="85" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3 py-2 text-xs font-bold" />
            </div>
          </div>

          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Название темы урока</label>
            <input id="adm-title" type="text" value="Phrasal Verbs: Separable vs Inseparable" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3.5 py-2 text-sm font-semibold" />
          </div>

          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Краткое описание (для Карты чекпоинтов)</label>
            <input id="adm-summary" type="text" value="Разбираем разделяемые и неразделяемые фразовые глаголы с видеолекцией и практикой." class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3.5 py-2 text-xs" />
          </div>

          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Ссылка на ролик YouTube (или 11-значный ID видео)</label>
            <input id="adm-yt" type="text" value="https://www.youtube.com/watch?v=4GMU08J98MQ" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3.5 py-2 text-xs font-mono" />
          </div>

          <!-- ДИНАМИЧЕСКИЙ СПИСОК ПРАВИЛ -->
          <div class="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase text-slate-500">📘 Блок правил урока (${adminDraftRules.length})</span>
              <button onclick="addAdminRuleRow()" class="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold">+ Добавить ещё правило</button>
            </div>
            <div class="space-y-2.5">
              ${rulesBuilderHtml}
            </div>
          </div>

          <!-- ДИНАМИЧЕСКИЙ СПИСОК ПРИМЕРОВ -->
          <div class="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase text-slate-500">💬 Примеры предложений (${adminDraftExamples.length})</span>
              <button onclick="addAdminExampleRow()" class="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold">+ Добавить ещё пример</button>
            </div>
            <div class="space-y-2.5">
              ${examplesBuilderHtml}
            </div>
          </div>

          <!-- ДИНАМИЧЕСКИЙ СЛОВАРЬ УРОКА -->
          <div class="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase text-slate-500">🔤 Словарь урока Vocabulary (${adminDraftVocab.length})</span>
              <button onclick="addAdminVocabRow()" class="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 text-xs font-black">+ Добавить слово</button>
            </div>
            <div class="space-y-2">
              ${vocabBuilderHtml}
            </div>
          </div>

          <!-- ДИНАМИЧЕСКИЙ КОНСТРУКТОР ТЕСТОВЫХ ВОПРОСОВ -->
          <div class="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase text-slate-500">🎯 Вопросы квиза (${adminDraftQuizzes.length})</span>
              <button onclick="addAdminQuizRow()" class="px-3 py-1 rounded-lg bg-purple-600 text-white text-xs font-bold">+ Добавить ещё вопрос</button>
            </div>
            <div class="space-y-3">
              ${quizzesBuilderHtml}
            </div>
          </div>

          <button onclick="createCustomLessonFromForm()" class="w-full duo-btn bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white font-black py-3 rounded-xl text-xs sm:text-sm">
            🚀 Опубликовать урок в курс (${adminDraftRules.length} правил, ${adminDraftQuizzes.length} вопросов)
          </button>
        </div>

        <div class="lg:col-span-5 space-y-6">
          <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-3">
            <h3 class="font-black text-base">📦 Загруженные авторские уроки (${customList.length})</h3>
            <div class="space-y-2.5">
              ${customHtml}
            </div>
          </div>

          <div class="duo-card bg-white dark:bg-slate-800 p-5 space-y-3">
            <h3 class="font-black text-sm">📥 Импорт урока через JSON</h3>
            <p class="text-xs text-slate-500">Можно вставить готовый JSON-объект урока с массивом rules и quiz:</p>
            <textarea id="adm-json-box" rows="4" placeholder='{"id":"12A","unit":"Unit 12A","title":"Inversion in English","rules":[...],"quiz":[...]}' class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl p-2.5 text-xs font-mono"></textarea>
            <button onclick="importLessonFromJson()" class="w-full duo-btn bg-indigo-600 border-indigo-800 text-white font-bold py-2 rounded-xl text-xs">
              Импортировать JSON-урок
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function createCustomLessonFromForm() {
  syncAdminDraftInputsFromDom();
  const rawId = (document.getElementById("adm-id")?.value.trim() || `U${Date.now().toString().slice(-3)}`).toUpperCase();
  const cefr = document.getElementById("adm-cefr")?.value.trim() || "CEFR B2";
  const xpReward = parseInt(document.getElementById("adm-xp")?.value || "85", 10);
  const title = document.getElementById("adm-title")?.value.trim() || "Custom Oxford Module";
  const summary = document.getElementById("adm-summary")?.value.trim() || "Авторский урок, созданный в Админ-студии курса.";
  const ytRaw = document.getElementById("adm-yt")?.value.trim() || "https://www.youtube.com/watch?v=4GMU08J98MQ";
  const ytId = extractYoutubeId(ytRaw);

  const newLesson = {
    id: rawId,
    unit: `Unit ${rawId}`,
    fileGroup: "Custom Admin Modules",
    title,
    cefr,
    category: "Custom Module",
    xpReward,
    estTime: "20 мин",
    youtubeId: ytId,
    youtubeUrl: `https://www.youtube.com/watch?v=${ytId}`,
    youtubeTitle: `${title} — Video Lesson`,
    summary,
    isCustom: true,
    rules: JSON.parse(JSON.stringify(adminDraftRules)),
    examples: JSON.parse(JSON.stringify(adminDraftExamples)),
    vocab: JSON.parse(JSON.stringify(adminDraftVocab)),
    quiz: JSON.parse(JSON.stringify(adminDraftQuizzes))
  };

  appState.customLessons = (appState.customLessons || []).filter(l => l.id !== rawId);
  appState.customLessons.push(newLesson);
  logEvent("Admin CMS", `Добавлен урок Unit ${rawId} (${newLesson.rules.length} правил, ${newLesson.quiz.length} вопр.)`, "+1 Lesson");
  saveAppState();
  playFeedbackSound("fanfare");
  showToast(`Урок Unit ${rawId} опубликован! 🎉`, `Правил: ${newLesson.rules.length}, Вопросов: ${newLesson.quiz.length}`, "emerald");
  renderAdminPage();
}

function addPresetCustomLesson() {
  const preset = {
    id: "10B",
    unit: "Unit 10B",
    fileGroup: "File 7–10: Conditionals, Reported Speech & Clauses",
    title: "Expressing Wishes & Regrets: I wish / If only (Past & Would)",
    cefr: "CEFR B2",
    category: "Advanced Grammar",
    xpReward: 95,
    estTime: "20 мин",
    youtubeId: "4GMU08J98MQ",
    youtubeUrl: "https://www.youtube.com/watch?v=4GMU08J98MQ",
    youtubeTitle: "Complete Guide to Advanced English Modals & Wishes — Oxford Online English",
    summary: "Как выражать желания относительно настоящего (I wish I knew), раздражение (I wish you wouldn't...) и сожаления о прошлом (I wish I had studied harder).",
    isCustom: true,
    rules: [
      {
        heading: "1. I wish / If only + Past Simple (Желание изменить настоящее)",
        body: "Когда мы хотим, чтобы ситуация сейчас была другой: 'I wish I spoke Spanish' (жаль, что я сейчас не говорю по-испански), 'I wish I were taller'."
      },
      {
        heading: "2. I wish / If only + Past Perfect (Сожаление о прошлом)",
        body: "Для сожалений о том, что уже произошло или не произошло в прошлом: 'I wish I hadn't bought those expensive shoes'."
      },
      {
        heading: "3. I wish / If only + Would + Infinitive (Раздражение поведением)",
        body: "Когда мы хотим, чтобы кто-то другой перестал делать что-то раздражающее: 'I wish you wouldn't interrupt me all the time!' (Не используется с I о самом себе)."
      }
    ],
    examples: [
      { en: "I wish I lived closer to my office.", ru: "Желание в настоящем -> Past Simple (lived).", tag: "Present Wish" },
      { en: "If only we had booked the tickets earlier!", ru: "Сожаление о прошлом -> Past Perfect (had booked).", tag: "Past Regret" },
      { en: "I wish the neighbours wouldn't play loud music at night.", ru: "Жалоба на чужое поведение -> would(n't) + V1.", tag: "Annoyance" }
    ],
    vocab: [
      { word: "regret doing sth", pron: "/rɪˈɡret/", meaning: "сожалеть о сделанном в прошлом" },
      { word: "if only", pron: "/ɪf ˈəʊnli/", meaning: "если бы только (усиленный аналог I wish)" }
    ],
    quiz: [
      {
        q: "«I'm exhausted today. I wish I ___ to bed so late last night.»",
        options: ["hadn't gone", "didn't go", "wouldn't go", "haven't gone"],
        correct: "hadn't gone",
        explain: "Сожаление о прошлом (last night) после I wish требует Past Perfect (hadn't gone)."
      },
      {
        q: "«I wish I ___ how to play the piano right now.»",
        options: ["knew", "know", "would know", "had known"],
        correct: "knew",
        explain: "Желание изменить состояние в настоящем (right now) требует Past Simple после I wish."
      }
    ]
  };
  appState.customLessons = (appState.customLessons || []).filter(l => l.id !== "10B");
  appState.customLessons.push(preset);
  logEvent("Admin CMS", "Загружен демо-урок Unit 10B (3 правила, 2 вопроса)", "+1 Lesson");
  saveAppState();
  playFeedbackSound("fanfare");
  showToast("Демо-урок Unit 10B добавлен!", "Открой Карту чекпоинтов, чтобы пройти его", "emerald");
  renderAdminPage();
}

function deleteCustomLesson(id) {
  appState.customLessons = (appState.customLessons || []).filter(l => l.id !== id);
  logEvent("Admin CMS", `Удалён пользовательский урок ${id}`, "Deleted");
  saveAppState();
  showToast(`Урок ${id} удалён`, "Карта чекпоинтов обновлена", "rose");
  renderAdminPage();
}

function importLessonFromJson() {
  const raw = document.getElementById("adm-json-box")?.value.trim();
  if (!raw) return;
  try {
    const obj = JSON.parse(raw);
    const id = (obj.id || "12A").toString();
    const lesson = {
      id,
      unit: obj.unit || `Unit ${id}`,
      fileGroup: obj.fileGroup || "Custom Imported",
      title: obj.title || "Imported Oxford Lesson",
      cefr: obj.cefr || "CEFR B2",
      category: "Imported",
      xpReward: obj.xpReward || 75,
      estTime: obj.estTime || "15 мин",
      youtubeId: extractYoutubeId(obj.youtubeUrl || obj.youtubeId || "7dvV6oPbRxE"),
      youtubeUrl: obj.youtubeUrl || "https://www.youtube.com/watch?v=7dvV6oPbRxE",
      youtubeTitle: obj.youtubeTitle || "Oxford English Video Lesson",
      summary: obj.summary || "Импортированный через JSON урок.",
      isCustom: true,
      rules: obj.rules || [{ heading: "1. Основное правило", body: obj.summary || "Правило урока" }],
      examples: obj.examples || [{ en: "Example sentence in English.", ru: "Пример предложения с переводом.", tag: "Imported" }],
      vocab: obj.vocab || [{ word: "fluency", pron: "/ˈfluːənsi/", meaning: "беглость речи" }],
      quiz: obj.quiz || [{ q: "Проверочный вопрос урока:", options: ["Верный ответ", "Вариант 2"], correct: "Верный ответ", explain: "Пояснение к ответу." }]
    };
    appState.customLessons = (appState.customLessons || []).filter(l => l.id !== id);
    appState.customLessons.push(lesson);
    saveAppState();
    showToast(`JSON-урок ${lesson.unit} успешно импортирован!`, lesson.title, "emerald");
    renderAdminPage();
  } catch (e) {
    showToast("Ошибка разбора JSON", "Проверь синтаксис кавычек в JSON-строке", "rose");
  }
}

function renderSettingsPage() {
  const container = document.getElementById("settings-dynamic-root");
  if (!container) return;

  const u = appState.user;
  const avatars = ["🎓", "🦊", "🦁", "🦉", "🚀", "🇬🇧"];

  container.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <div class="duo-card bg-white dark:bg-slate-800 p-6">
        <h2 class="text-2xl font-black">⚙️ Настройки пользователя и темы оформления</h2>
        <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Настрой свой профиль для Таблицы лидеров, выбери светлую или тёмную тему и параметры бокового меню.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="duo-card bg-white dark:bg-slate-800 p-6 space-y-4">
          <h3 class="font-black text-base">👤 Профиль в Таблице лидеров</h3>
          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1.5">Аватар студента</label>
            <div class="flex gap-2">
              ${avatars.map(av => `
                <button onclick="updateUserSetting('avatar', '${av}')" class="w-11 h-11 rounded-xl text-xl flex items-center justify-center border-2 ${u.avatar === av ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950' : 'border-slate-200 dark:border-slate-700'}">
                  ${av}
                </button>
              `).join("")}
            </div>
          </div>

          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Имя в рейтинге</label>
            <input id="set-name" type="text" value="${u.name}" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3.5 py-2 text-sm font-semibold" />
          </div>

          <div>
            <label class="text-xs font-bold text-slate-500 block mb-1">Email аккаунта</label>
            <input id="set-email" type="email" value="${u.email}" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-transparent rounded-xl px-3.5 py-2 text-sm font-semibold" />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-xs font-bold text-slate-500 block mb-1">Целевой уровень CEFR</label>
              <select id="set-cefr" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl px-3 py-2 text-xs font-bold">
                <option value="B1 Intermediate" ${u.cefrTarget === 'B1 Intermediate' ? 'selected' : ''}>B1 Intermediate</option>
                <option value="B2 Upper-Intermediate" ${u.cefrTarget === 'B2 Upper-Intermediate' ? 'selected' : ''}>B2 Upper-Intermediate</option>
                <option value="C1 Advanced" ${u.cefrTarget === 'C1 Advanced' ? 'selected' : ''}>C1 Advanced</option>
              </select>
            </div>
            <div>
              <label class="text-xs font-bold text-slate-500 block mb-1">Дневная цель (XP)</label>
              <select id="set-goal" class="w-full border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl px-3 py-2 text-xs font-bold">
                <option value="100" ${u.dailyGoalXp == 100 ? 'selected' : ''}>100 XP</option>
                <option value="150" ${u.dailyGoalXp == 150 ? 'selected' : ''}>150 XP</option>
                <option value="250" ${u.dailyGoalXp == 250 ? 'selected' : ''}>250 XP</option>
              </select>
            </div>
          </div>

          <button onclick="saveProfileForm()" class="w-full duo-btn bg-emerald-500 hover:bg-emerald-600 border-emerald-700 text-white font-extrabold py-2.5 rounded-xl text-xs">
            💾 Сохранить профиль
          </button>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-6 space-y-4">
          <h3 class="font-black text-base">🎨 Интерфейс и тема</h3>

          <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div>
              <div class="font-extrabold text-sm">Тема оформления</div>
              <div class="text-xs text-slate-500">Светлая или тёмная тема сайта</div>
            </div>
            <button onclick="toggleThemeMode()" class="duo-btn px-4 py-2 rounded-xl text-xs font-extrabold ${u.theme === 'dark' ? 'bg-amber-400 border-amber-600 text-slate-950' : 'bg-slate-800 border-slate-950 text-white'}">
              ${u.theme === "dark" ? "☀️ Светлая тема" : "🌙 Тёмная тема"}
            </button>
          </div>

          <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div>
              <div class="font-extrabold text-sm">Боковая панель слева</div>
              <div class="text-xs text-slate-500">Развёрнутое или компактное меню</div>
            </div>
            <button onclick="toggleSidebarCollapse(); renderSettingsPage();" class="px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">
              ${u.sidebarCollapsed ? "Развернуть меню" : "Свернуть меню"}
            </button>
          </div>

          <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div>
              <div class="font-extrabold text-sm">Звуковые эффекты (Web Audio)</div>
              <div class="text-xs text-slate-500">Мелодия при начислении XP и повышении ранга</div>
            </div>
            <input type="checkbox" ${u.soundEffects ? "checked" : ""} onchange="updateUserSetting('soundEffects', this.checked)" class="w-5 h-5 accent-emerald-500" />
          </div>

          <div class="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-2">
            <div class="font-extrabold text-xs text-indigo-800 dark:text-indigo-200 uppercase">🔐 Доступ преподавателя (Админ-студия уроков)</div>
            <p class="text-[11px] text-slate-500">Обычным студентам добавление уроков недоступно. Введи ключ преподавателя (код: <strong>oxford2026</strong>), чтобы открыть Админ-студию в меню:</p>
            ${u.isAdminAuthenticated ? `
              <div class="flex items-center justify-between gap-2 pt-1">
                <span class="text-xs font-extrabold text-emerald-600">✅ Режим преподавателя активен</span>
                <div class="flex gap-1.5">
                  <button onclick="navigateTo('admin')" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold">Открыть студию</button>
                  <button onclick="lockAdminSession()" class="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold">Выйти</button>
                </div>
              </div>
            ` : `
              <div class="flex gap-2 pt-1">
                <input id="admin-pin-input" type="password" placeholder="Код преподавателя (oxford2026)" class="flex-1 border border-indigo-300 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-lg px-3 py-1.5 text-xs font-mono" />
                <button onclick="unlockAdminWithPin()" class="px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold">Войти</button>
              </div>
            `}
          </div>

          <div class="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 space-y-2">
            <div class="font-extrabold text-xs text-rose-800 dark:text-rose-200 uppercase">Сброс данных</div>
            <button onclick="resetAllProgress()" class="w-full px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold">
              🔄 Сбросить прогресс и анти-абуз метки
            </button>
          </div>
        </div>
      </div>

      <div class="duo-card bg-white dark:bg-slate-800 p-6 space-y-4">
        <h3 class="font-black text-base">🔌 Подключение нейросети</h3>
        <p class="text-sm font-bold" data-ai-status>Проверяю подключение…</p>
        <p class="text-xs text-slate-500 dark:text-slate-400">Ключ хранится на сервере в файле .env и не передаётся в браузер. Как его вставить, написано в файле КЛЮЧ_API.md.</p>
      </div>
    </div>
  `;
}

function updateUserSetting(key, val) {
  appState.user[key] = val;
  saveAppState();
  showToast("Настройка сохранена", `${key}: ${val}`, "emerald");
  refreshCurrentView();
}

function toggleThemeMode() {
  appState.user.theme = appState.user.theme === "dark" ? "light" : "dark";
  saveAppState();
  refreshCurrentView();
}

function unlockAdminWithPin() {
  const pin = document.getElementById("admin-pin-input")?.value.trim();
  if (pin === "oxford2026" || pin === "admin") {
    appState.user.isAdminAuthenticated = true;
    logEvent("Security Guard", "Преподаватель авторизован в Админ-студии", "ADMIN_OK");
    saveAppState();
    playFeedbackSound("fanfare");
    showToast("Доступ преподавателя открыт! 🔓", "Теперь в левом меню доступна Админ-студия уроков", "emerald");
    navigateTo("admin");
  } else {
    playFeedbackSound("warn");
    showToast("Неверный ключ преподавателя", "Подсказка для теста: введи oxford2026", "rose");
  }
}

function saveProfileForm() {
  const name = document.getElementById("set-name")?.value.trim();
  const email = document.getElementById("set-email")?.value.trim();
  const cefr = document.getElementById("set-cefr")?.value;
  const goal = parseInt(document.getElementById("set-goal")?.value || "150", 10);
  if (name) appState.user.name = name;
  if (email) appState.user.email = email;
  if (cefr) appState.user.cefrTarget = cefr;
  appState.user.dailyGoalXp = goal;
  saveAppState();
  showToast("Профиль обновлён!", `${appState.user.name} • Таблица лидеров синхронизирована`, "emerald");
  refreshCurrentView();
}

function resetAllProgress() {
  localStorage.removeItem("oxford_fox_state_v4");
  Object.keys(sessionStorage).filter(k => k.startsWith("oxford_fox_chat_")).forEach(k => sessionStorage.removeItem(k));
  api("/api/reset", {}).catch(showError);
  appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
  currentQuizAnswers = {};
  saveAppState();
  showToast("Состояние сброшено", "Все показатели возвращены к начальным", "rose");
  refreshCurrentView();
}

function renderDebugPage() {
  const container = document.getElementById("debug-dynamic-root");
  if (!container) return;

  const s = appState.stats;
  const myRank = getUserRank();
  const weakRows = Object.entries(appState.weakSpots).sort((a, b) => b[1].weight - a[1].weight).map(([topic, data]) => {
    const pct = Math.min(100, Math.round((data.weight / 5) * 100));
    const safeTopic = escapeText(data.topicId).replace(/['"\\]/g, "");
    return `
      <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-xs font-extrabold text-emerald-400">[Unit ${data.unit}]</span>
            <span class="text-xs font-bold text-white ml-1">${escapeText(topic)}</span>
          </div>
          <span class="text-[11px] font-mono text-rose-400">
            Weight: ${data.weight} | S=${data.stability} | D=${data.difficulty} | Next: ${data.intervalDays}d
          </span>
        </div>
        <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div class="bg-rose-500 h-full transition-all" style="width:${pct}%"></div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          <span class="text-[11px] text-slate-400 font-mono">Последняя ошибка: ${escapeText(data.lastMistake)} → ${escapeText(data.lastCorrection)}</span>
          <div class="flex gap-1.5">
            <button onclick="reviewTopic('${safeTopic}', 1)" class="px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-bold">1. Again</button>
            <button onclick="reviewTopic('${safeTopic}', 2)" class="px-2 py-1 rounded bg-amber-600 text-white text-[10px] font-bold">2. Hard</button>
            <button onclick="reviewTopic('${safeTopic}', 3)" class="px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold">3. Good</button>
            <button onclick="reviewTopic('${safeTopic}', 4)" class="px-2 py-1 rounded bg-sky-600 text-white text-[10px] font-bold">4. Easy</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const logsHtml = appState.debugLogs.map(item => `
    <div class="flex items-start justify-between gap-3 py-1.5 border-b border-slate-800 text-[11px] font-mono">
      <span class="text-slate-500 shrink-0">${item.time}</span>
      <span class="text-amber-400 font-bold shrink-0">[${item.agent}]</span>
      <span class="text-slate-200 flex-1">${item.event}</span>
      <span class="text-emerald-400 font-bold shrink-0">${item.delta}</span>
    </div>
  `).join("");

  container.innerHTML = `
    <div class="space-y-6">
      <div class="duo-card bg-slate-900 text-white p-6 border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span class="text-xs font-mono uppercase tracking-wider text-emerald-400">OxfordFox • <span data-ai-status>Проверяю подключение…</span></span>
          <h2 class="text-2xl font-black mt-0.5">🧪 Лаборатория отладки (Debug Console)</h2>
          <p class="text-xs text-slate-400 mt-1">
            Проверяй работу всех 5 агентов, расписание повторений FSRS, защиту от повторного клика по видео и динамическое продвижение в Таблице лидеров.
          </p>
        </div>
        <button onclick="resetAllProgress()" class="duo-btn bg-rose-600 border-rose-800 text-white text-xs font-extrabold px-4 py-2 rounded-xl">
          🔄 Сбросить State
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="duo-card bg-white dark:bg-slate-800 p-4 space-y-2">
          <div class="text-xs font-bold text-slate-400 uppercase">Опыт (XP ⚡ & Лига)</div>
          <div class="text-2xl font-black text-amber-500">${s.xp} XP • #${myRank} место</div>
          <div class="flex gap-2 pt-1">
            <button onclick="modifyXP(50, 'Debug: Тест +50 XP')" class="flex-1 duo-btn bg-amber-500 border-amber-700 text-slate-950 text-xs font-black py-1.5 rounded-lg">+50 XP</button>
            <button onclick="modifyXP(150, 'Debug: Тест обгона в Лиге')" class="flex-1 duo-btn bg-indigo-600 border-indigo-800 text-white text-xs font-bold py-1.5 rounded-lg">+150 XP</button>
          </div>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-4 space-y-2">
          <div class="text-xs font-bold text-slate-400 uppercase">Ударный режим (Streak 🔥)</div>
          <div class="text-2xl font-black text-orange-500">${s.streak} дней 🔥</div>
          <div class="flex gap-2 pt-1">
            <button onclick="appState.stats.streak += 1; logEvent('Streak Engine', 'Увеличен ударный режим', '+1 день 🔥'); saveAppState(); refreshCurrentView();" class="flex-1 duo-btn bg-orange-500 border-orange-700 text-white text-xs font-bold py-1.5 rounded-lg">+1 день 🔥</button>
            <button onclick="appState.stats.streak = 1; saveAppState(); refreshCurrentView();" class="flex-1 duo-btn bg-slate-200 dark:bg-slate-700 border-slate-400 text-xs font-bold py-1.5 rounded-lg">Сброс</button>
          </div>
        </div>

        <div class="duo-card bg-white dark:bg-slate-800 p-4 space-y-2">
          <div class="text-xs font-bold text-slate-400 uppercase">Анти-абуз реестр (Защита XP)</div>
          <div class="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
            Просмотрено видео: ${(s.watchedVideos || []).length} • Заданий: ${(s.claimedQuizzes || []).length}
          </div>
          <p class="text-[11px] text-slate-500">Защищает от повторного фарма XP на одном и том же видео или вопросе.</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 duo-card bg-slate-950 text-slate-100 p-5 border-slate-800 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-black text-base text-emerald-400">🧠 Память Агента #3 и расписание FSRS (Агент #4)</h3>
            <button onclick="recordMistake(DEFAULT_LESSONS.find(l => l.id === '8A'), 'asked where did I live', 'asked where I lived')" class="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold">
              + Симулировать ошибку (Unit 8A)
            </button>
          </div>
          <div class="space-y-3">
            ${weakRows}
          </div>
        </div>

        <div class="lg:col-span-5 space-y-6">
          <div class="duo-card bg-slate-950 text-slate-100 p-5 border-slate-800">
            <h3 class="font-black text-sm text-indigo-400 mb-2">📡 Журнал событий 5 агентов</h3>
            <div class="max-h-56 overflow-y-auto space-y-1">
              ${logsHtml}
            </div>
          </div>

          <div class="duo-card bg-slate-950 text-slate-100 p-5 border-slate-800">
            <h3 class="font-black text-sm text-amber-400 mb-2">📄 JSON Профиль состояния (localStorage)</h3>
            <pre class="text-[11px] text-emerald-300 font-mono overflow-x-auto max-h-60 bg-slate-900 p-3 rounded-xl">${escapeText(JSON.stringify({ stats: appState.stats, customLessonsCount: (appState.customLessons || []).length, weakSpots: appState.weakSpots }, null, 2))}</pre>
          </div>
        </div>
      </div>
    </div>
  `;
}

window.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  updateSidebarHud();
  refreshCurrentView();
});
