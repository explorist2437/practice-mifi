// Связь сайта с агентами на сервере: чат, задания, память о слабых местах.

function makeId() {
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);
}

// Ученик определяется постоянным номером браузера, сессия — вкладкой.
const STUDENT_ID = localStorage.getItem("oxford_fox_student") || makeId();
localStorage.setItem("oxford_fox_student", STUDENT_ID);
const SESSION_ID = sessionStorage.getItem("oxford_fox_session") || makeId();
sessionStorage.setItem("oxford_fox_session", SESSION_ID);

const AGENT_NAMES = {
  speaking: "Агент #2 • Собеседник",
  memory: "Агент #3 • Ошибки и память",
  srs: "Агент #4 • Тренажёр",
  curriculum: "Агент #5 • Методист"
};

async function api(path, body) {
  let resp;
  try {
    resp = await fetch(path, body ? {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ student: STUDENT_ID, session: SESSION_ID, ...body })
    } : undefined);
  } catch (e) {
    throw Error("Сервер не отвечает. Проверь, что запущен run.py.");
  }
  const data = await resp.json().catch(() => ({}));
  if (!resp.ok) throw Error(data.error || "Ошибка сервера " + resp.status);
  if (data.weakSpots) applyProfile(data.weakSpots);
  return data;
}

function applyProfile(spots) {
  appState.weakSpots = Object.fromEntries(spots.map(s => [s.title, { ...s, unit: s.topicId }]));
  saveAppState();
}

function showError(e) {
  showToast("Не получилось", escapeText(e.message), "rose");
}

// Текст модели сначала экранируем, потом разрешаем только жирный шрифт, курсив, списки и переносы.
function renderMarkdown(text) {
  return escapeText(text)
    .replace(/^#+\s*(.+)$/gm, "<strong>$1</strong>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/^\s*[-*]\s+/gm, "• ")
    .replace(/\n/g, "<br>");
}

// --- чат -------------------------------------------------------------
// История хранится в sessionStorage: она не пропадает после ответа в тесте и перехода между страницами.
let chatBusy = false;

function chatKey(boxId) {
  return "oxford_fox_chat_" + boxId + (boxId === "lesson-barnaby-chat" ? "_" + appState.stats.currentLessonId : "");
}

function loadChat(boxId) {
  try { return JSON.parse(sessionStorage.getItem(chatKey(boxId))) || []; } catch (e) { return []; }
}

function saveChat(boxId, items) {
  sessionStorage.setItem(chatKey(boxId), JSON.stringify(items.slice(-40)));
  drawChat(boxId);
}

function drawChat(boxId) {
  const box = document.getElementById(boxId);
  if (!box) return;
  if (!box.dataset.intro) box.dataset.intro = box.innerHTML;
  const items = loadChat(boxId);
  box.innerHTML = box.dataset.intro + items.map(m => m.me ? `
    <div class="bg-emerald-500 text-white p-2.5 rounded-xl ml-8">
      <div class="font-bold text-[10px] opacity-80">Ты</div>
      <div>${escapeText(m.text)}</div>
    </div>` : `
    <div class="p-3 rounded-xl bg-amber-50 dark:bg-slate-900 border border-amber-300 dark:border-slate-700 mr-4">
      <div class="font-extrabold text-[10px] text-amber-800 dark:text-amber-400">🦊 ${escapeText(m.badge)}</div>
      <div class="mt-1">${renderMarkdown(m.text)}</div>
      ${m.card ? drawCard(boxId, m.card) : ""}
    </div>`).join("") + (chatBusy ? `<div class="chat-wait text-xs text-slate-500 p-2.5">🦊 Барнаби думает…</div>` : "");
  box.scrollTop = box.scrollHeight;
}

function drawCard(boxId, card) {
  const buttons = card.options.map((o, i) => {
    const state = !card.done ? "" : o === card.answer ? " right" : o === card.chosen ? " wrong" : "";
    return `<button class="card-option${state}" ${card.done ? "disabled" : ""} onclick="answerCard('${boxId}', ${card.id}, ${i})">${escapeText(o)}</button>`;
  }).join("");
  const note = card.done ? `<div class="mt-1">${card.chosen === card.answer ? "✅ Верно!" : "❌ Правильно: <strong>" + escapeText(card.answer) + "</strong>."} ${renderMarkdown(card.explanation)}</div>` : "";
  return `<div class="mt-1"><strong>${escapeText(card.question)}</strong></div><div class="card-options">${buttons}</div>${note}`;
}

async function sendChat(boxId, inputId, preset, lesson, mode) {
  const input = document.getElementById(inputId);
  const text = preset || (input ? input.value.trim() : "");
  if (!text || chatBusy) return;
  if (input && !preset) input.value = "";
  const items = loadChat(boxId);
  items.push({ me: true, text });
  chatBusy = true;
  saveChat(boxId, items);
  try {
    const r = await api("/api/chat", { text, mode, lesson_id: lesson ? lesson.id : "" });
    r.log.forEach(l => logEvent(l.agent, l.event, l.delta));
    logEvent("Graph", `Ответ за ${r.seconds} с, токенов: ${r.tokens}`, r.ai ? "LLM" : "правила");
    items.push({ badge: AGENT_NAMES[r.agent] + (r.ai ? "" : " • без нейросети"), text: r.reply, card: r.card });
    if (r.fallbacks.length) showToast("Нейросеть не ответила", escapeText(r.fallbacks[0]), "amber");
  } catch (e) {
    items.push({ badge: "Ошибка", text: e.message });
  }
  chatBusy = false;
  saveChat(boxId, items);
}

function runHubChat(preset = null) {
  sendChat("hub-chat-log", "hub-chat-input", preset, null, "auto");
}

function askLessonBarnaby(preset = null, mode = "auto") {
  const lessons = getAllLessons();
  const lesson = lessons.find(l => l.id === appState.stats.currentLessonId) || lessons[0];
  sendChat("lesson-barnaby-chat", "lesson-barnaby-input", preset, lesson, mode);
}

async function answerCard(boxId, cardId, optionIdx) {
  const items = loadChat(boxId);
  const card = items.map(m => m.card).find(c => c && c.id === cardId);
  if (!card || card.done) return;
  const chosen = card.options[optionIdx];
  try {
    const r = await api("/api/answer", { card_id: cardId, option: chosen });
    Object.assign(card, { done: true, chosen, answer: r.answer, explanation: r.explanation });
    saveChat(boxId, items);
    logEvent("Agent #4 Practice", `Ответ на задание по теме ${card.topicId}`, r.correct ? "верно" : "ошибка");
    if (r.correct) modifyXP(10, "Верный ответ в тренировке");
    else playFeedbackSound("warn");
  } catch (e) { showError(e); }
}

// --- память ----------------------------------------------------------
async function recordMistake(lesson, mistake, correction) {
  try {
    await api("/api/mistake", { topic_id: lesson.id, title: `${lesson.unit}: ${lesson.title.split(";")[0]}`, mistake, correction });
    logEvent("Agent #3 Memory", `Записана ошибка из теста: ${lesson.unit}`, "+2 к весу");
    if (window.CURRENT_PAGE === "debug") refreshCurrentView();
  } catch (e) { showError(e); }
}

async function reviewTopic(topicId, grade) {
  try {
    const r = await api("/api/review", { topic_id: topicId, grade });
    logEvent("Agent #4 Practice", `FSRS: оценка ${grade} для темы ${topicId}`, r.wasDue ? "в срок" : "досрочно");
    // Баллы только за повторение в срок, иначе их можно накрутить кнопкой.
    if (r.wasDue && grade > 1) modifyXP(15, "Повторение в срок");
    else refreshCurrentView();
  } catch (e) { showError(e); }
}

// --- запуск ----------------------------------------------------------
let aiStatus = null;

function drawAiStatus() {
  if (!aiStatus) return;
  const text = aiStatus.ai ? `Нейросеть подключена • ${aiStatus.model}` : "Нейросеть не подключена • простые правила";
  document.querySelectorAll("[data-ai-status]").forEach(el => { el.textContent = text; });
}

window.addEventListener("DOMContentLoaded", async () => {
  try {
    aiStatus = await api("/api/health");
    drawAiStatus();
    await api("/api/profile?student=" + encodeURIComponent(STUDENT_ID));
    if (window.CURRENT_PAGE === "debug") refreshCurrentView();
  } catch (e) { showError(e); }
});

function focusChat() {
  document.getElementById("chat")?.classList.toggle("focused", location.hash === "#chat");
  if (location.hash === "#chat") document.getElementById("hub-chat-input")?.focus();
}
window.addEventListener("load", focusChat);
window.addEventListener("hashchange", focusChat);
window.addEventListener("keydown", event => {
  if (event.key === "Escape" && location.hash === "#chat") location.hash = "hub-dynamic-root";
});
