// Runs in a fresh Chromium profile. Exercise real application functions and localStorage.
({phrases, requests}) => {
  const cases = [];
  function check(name, condition) {
    if (!condition) throw Error(name);
    cases.push(name);
  }
  function fresh() {
    appState = JSON.parse(JSON.stringify(DEFAULT_STATE));
    appState.user.soundEffects = false;
    currentQuizAnswers = {};
  }
  const lesson = DEFAULT_LESSONS.find(l => l.id === "2A");
  // Original two conditions from app.js at e28c4d6, before moving the frontend.
  function baseline(text) {
    const s = text.toLowerCase();
    return ((s.includes("have ") || s.includes("has ")) &&
      (s.includes("yesterday") || s.includes("ago") || s.includes("last "))) ||
      s.includes("if i would") || s.includes("if he would") || s.includes("if we would");
  }
  const detector = phrases.map(({id, text, label}) => {
    fresh();
    const errors = () => Object.values(appState.weakSpots).reduce((n, w) => n + w.mistakesCount, 0);
    const before = errors();
    generateBarnabyAgentResponse(text, lesson);
    return {id, text, expected: +label, baseline: +baseline(text), actual: +(errors() > before)};
  });
  const labels = {2: "speaking", 3: "memory", 4: "srs", 5: "curriculum"};
  const router = requests.map(({id, text, label}) => {
    fresh();
    const {badge} = generateBarnabyAgentResponse(text, lesson);
    const actual = labels[badge.match(/#(\d)/)?.[1]];
    if (!actual) throw Error("No recognized role: " + badge);
    return {id, text, expected: label, actual};
  });
  fresh();
  check("unique lesson IDs", new Set(DEFAULT_LESSONS.map(l => l.id)).size === 15);
  const items = [];
  for (const l of DEFAULT_LESSONS) {
    const id = l.id;
    check(id + " structure", l.quiz.length === 3 && l.vocab.length === 4 &&
      l.examples.length && l.rules.length && l.xpReward > 0);
    check(id + " unique words", new Set(l.vocab.map(v => v.word)).size === 4);
    fresh();
    const stats = appState.stats;
    stats.completedLessons = [];
    stats.lessonScores = {};
    let start = stats.xp;
    completeLessonCheckpoint(id);
    check(id + " locked before quiz", stats.xp === start && !stats.completedLessons.length);
    for (const [i, q] of l.quiz.entries()) {
      const key = id + "_" + i;
      const topic = l.unit + ": " + l.title.split(";")[0];
      check(key + " content", q.explain && q.q && q.options.includes(q.correct) &&
        q.options.length >= 2 && new Set(q.options).size === q.options.length);
      const n = appState.weakSpots[topic]?.mistakesCount || 0;
      start = stats.xp;
      answerLessonQuiz(id, i, q.options.find(v => v !== q.correct));
      const wrong = stats.xp - start;
      const errors = loadAppState().weakSpots[topic].mistakesCount - n;
      check(key + " mistake", wrong === 0 && errors === 1 && !stats.claimedQuizzes.includes(key));
      answerLessonQuiz(id, i, q.correct);
      const first = stats.xp - start;
      check(key + " first award", first === 20 && loadAppState().stats.claimedQuizzes.includes(key));
      answerLessonQuiz(id, i, q.correct);
      const retry = stats.xp - start - first;
      check(key + " duplicate", retry === 0);
      items.push({key, errors, wrong, first, retry});
    }
    start = stats.xp;
    completeLessonCheckpoint(id);
    completeLessonCheckpoint(id);
    check(id + " complete once", stats.xp - start === l.xpReward && stats.completedLessons.length === 1);
    for (const {word} of l.vocab) {
      start = stats.xp;
      claimVocabOnce(id, word);
      claimVocabOnce(id, word);
      check(id + " " + word, stats.xp - start === 5);
    }
    start = stats.xp;
    markVideoWatchedOnce(id);
    markVideoWatchedOnce(id);
    check(id + " video once", stats.xp - start === 25);
  }
  for (const grade of [1,2,3,4]) {
    fresh();
    const topic = Object.keys(appState.weakSpots)[0];
    const spot = appState.weakSpots[topic];
    spot.stability = 10;
    rateFSRS(topic, grade);
    check("interval " + grade, grade === 1 ? spot.intervalDays === 1 : spot.intervalDays > 10);
  }
  return {detector, router, items, cases};
}
