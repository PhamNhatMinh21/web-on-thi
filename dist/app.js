'use strict';

const TOPICS = window.QUESTION_TOPICS || [];
const EXPLANATIONS = window.EXPLANATIONS || {};
const QUESTIONS = window.QUESTIONS || [];
const DECKS = window.DECKS || [];

const topicById = new Map(TOPICS.map(t => [t.id, t]));
const byId = new Map(QUESTIONS.map(q => [q.id, q]));
const deckById = new Map(DECKS.map(d => [d.id, d]));
const tongHopDeck = deckById.get('tong-hop');
const canonicalQuestions = (tongHopDeck?.questionIds || []).map(id => byId.get(id)).filter(Boolean);
const byCanon = new Map();
for (const q of QUESTIONS) {
  if (!byCanon.has(q.canonId)) byCanon.set(q.canonId, []);
  byCanon.get(q.canonId).push(q.id);
}

const main = document.querySelector('main');
const storeKey = 'onti-ltm-v2';
const letters = 'ABCD';
const MAX_HISTORY = 100;

const escapeText = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));
const percent = (part, total) => total ? Math.round(part * 100 / total) : 0;
const matches = (picked, answer) => picked.length === answer.length && answer.every(opt => picked.includes(opt));
const btn = (label, action, style = 'secondary', attrs = '') =>
  `<button type="button" class="btn btn-${style}" data-action="${action}" ${attrs}>${label}</button>`;

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(iso) {
  try {
    const d = new Date(iso);
    const pad = n => String(n).padStart(2, '0');
    return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  } catch {
    return '';
  }
}

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const pad = n => String(n).padStart(2, '0');
  return h ? `${h}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
}

function formatDuration(sec) {
  if (!sec || sec < 0) return '';
  const total = Math.round(sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h) return `${h}g ${String(m).padStart(2, '0')}p ${String(s).padStart(2, '0')}s`;
  return m ? `${m}p ${s}s` : `${s}s`;
}

function makeScopeKey(deckId, topicId, customKey) {
  if (customKey) return customKey;
  if (deckId && topicId) return `topic:${deckId}:${topicId}`;
  if (deckId) return `deck:${deckId}`;
  return 'mistakes';
}

function deriveRecordScopeKey(rec) {
  if (rec?.scopeKey) return rec.scopeKey;
  if (rec?.deckId && rec?.topicId) return `topic:${rec.deckId}:${rec.topicId}`;
  if (rec?.deckId) return `deck:${rec.deckId}`;
  return 'other';
}

function isValidDraft(d) {
  return Boolean(d && Array.isArray(d.ids) && d.ids.length && d.ids.every(id => byId.has(id)));
}

function normalizeDraft(d, fallbackScope) {
  const scopeKey = d.scopeKey || makeScopeKey(d.deckId, d.topicId, fallbackScope);
  const elapsedMs = typeof d.elapsedMs === 'number' && Number.isFinite(d.elapsedMs) && d.elapsedMs >= 0
    ? d.elapsedMs
    : 0;
  const updatedAt = typeof d.updatedAt === 'number' && Number.isFinite(d.updatedAt)
    ? d.updatedAt
    : (typeof d.startedAt === 'number' ? d.startedAt : Date.now());
  const mode = d.isAdaptiveAI ? 'practice' : d.mode;
  return {
    ...d,
    mode,
    scopeKey,
    picks: d.picks && typeof d.picks === 'object' ? d.picks : {},
    checked: d.checked && typeof d.checked === 'object' ? d.checked : {},
    bookmarked: d.bookmarked && typeof d.bookmarked === 'object' ? d.bookmarked : {},
    elapsedMs,
    updatedAt,
  };
}

// Persistent state
let data = {
  prefs: { shuffle: true, practiceMode: 'practice', snow: true, xmas: true, dark: false },
  marks: {},
  scopeMarks: {},
  drafts: {},
  activeScopeKey: null,
  history: [],
};

try {
  const saved = JSON.parse(localStorage.getItem(storeKey));
  if (saved && typeof saved === 'object') {
    data.prefs = {
      shuffle: typeof saved.prefs?.shuffle === 'boolean' ? saved.prefs.shuffle : true,
      practiceMode: saved.prefs?.practiceMode === 'exam' ? 'exam' : 'practice',
      snow: typeof saved.prefs?.snow === 'boolean' ? saved.prefs.snow : true,
      xmas: typeof saved.prefs?.xmas === 'boolean' ? saved.prefs.xmas : true,
      dark: typeof saved.prefs?.dark === 'boolean' ? saved.prefs.dark : false,
    };
    if (saved.marks && typeof saved.marks === 'object') data.marks = saved.marks;
    if (saved.scopeMarks && typeof saved.scopeMarks === 'object') data.scopeMarks = saved.scopeMarks;
    if (Array.isArray(saved.history)) data.history = saved.history.filter(h => h && Array.isArray(h.items));
    if (saved.drafts && typeof saved.drafts === 'object') {
      for (const [k, d] of Object.entries(saved.drafts)) {
        if (isValidDraft(d)) data.drafts[k] = normalizeDraft(d, k);
      }
    }
    // Migrate legacy single draft into per-scope drafts
    if (isValidDraft(saved.draft) && !Object.keys(data.drafts).length) {
      const migrated = normalizeDraft(saved.draft);
      data.drafts[migrated.scopeKey] = migrated;
      data.activeScopeKey = migrated.scopeKey;
    } else if (typeof saved.activeScopeKey === 'string' && data.drafts[saved.activeScopeKey]) {
      data.activeScopeKey = saved.activeScopeKey;
    }
  }
} catch {
  // Keep working if localStorage is unavailable.
}

function getDraft(scopeKey) {
  const d = scopeKey ? data.drafts[scopeKey] : null;
  return isValidDraft(d) ? d : null;
}

function getMostRecentDraft() {
  if (data.activeScopeKey && getDraft(data.activeScopeKey)) return data.drafts[data.activeScopeKey];
  let best = null;
  for (const d of Object.values(data.drafts)) {
    if (!isValidDraft(d)) continue;
    if (!best || (d.updatedAt || 0) > (best.updatedAt || 0)) best = d;
  }
  return best;
}

function draftProgress(d) {
  if (!isValidDraft(d)) return { done: 0, total: 0, elapsedSec: 0 };
  const practice = d.mode === 'practice';
  const done = d.ids.filter(id => practice ? Boolean(d.checked?.[id]) : Boolean(d.picks?.[id]?.length)).length;
  return { done, total: d.ids.length, elapsedSec: getSessionElapsedSec(d) };
}

let quiz = getMostRecentDraft();
let lastResultId = data.history[0]?.id ?? null;
let reportFilter = 'all';
let bankQuery = '';
let bankTopic = 'all';
let bankShowExplain = false;
let bankSearchTimer = null;
let historyDeckFilter = 'all';
let historyTopicFilter = 'all';
let historyOnlyStarred = false;
let statsDeckFilter = 'all';
let pendingResume = null;
let activeTimerInterval = null;
let sessionActiveSince = null;
let timerSaveCounter = 0;

function getSessionElapsedSec(session) {
  if (!session) return 0;
  const liveAdd = session === quiz && sessionActiveSince ? Math.max(0, Date.now() - sessionActiveSince) : 0;
  return Math.floor(((session.elapsedMs || 0) + liveAdd) / 1000);
}

function updateTimerBadge() {
  const el = document.querySelector('#quiz-timer');
  if (el && quiz) el.textContent = `⏱ ${formatClock(getSessionElapsedSec(quiz))}`;
}

function flushActiveTimer(shouldSave = true) {
  if (!quiz || !sessionActiveSince) return;
  const now = Date.now();
  const delta = Math.max(0, now - sessionActiveSince);
  quiz.elapsedMs = (quiz.elapsedMs || 0) + delta;
  quiz.updatedAt = now;
  sessionActiveSince = now;
  if (quiz.scopeKey) data.drafts[quiz.scopeKey] = quiz;
  if (shouldSave) save();
}

function pauseActiveTimer() {
  if (sessionActiveSince && quiz) {
    const now = Date.now();
    quiz.elapsedMs = (quiz.elapsedMs || 0) + Math.max(0, now - sessionActiveSince);
    quiz.updatedAt = now;
    if (quiz.scopeKey) data.drafts[quiz.scopeKey] = quiz;
    sessionActiveSince = null;
    save();
  } else {
    sessionActiveSince = null;
  }
  if (activeTimerInterval) {
    clearInterval(activeTimerInterval);
    activeTimerInterval = null;
  }
}

function startActiveTimer() {
  if (activeTimerInterval) {
    clearInterval(activeTimerInterval);
    activeTimerInterval = null;
  }
  if (!quiz || activeRouteKey !== 'lam-bai' || document.hidden) return;
  sessionActiveSince = Date.now();
  timerSaveCounter = 0;
  updateTimerBadge();
  activeTimerInterval = setInterval(() => {
    if (!quiz || activeRouteKey !== 'lam-bai' || document.hidden) {
      pauseActiveTimer();
      return;
    }
    updateTimerBadge();
    timerSaveCounter++;
    if (timerSaveCounter >= 5) {
      timerSaveCounter = 0;
      flushActiveTimer(true);
    }
  }, 1000);
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseActiveTimer();
  else if (activeRouteKey === 'lam-bai' && quiz) startActiveTimer();
});
window.addEventListener('pagehide', () => pauseActiveTimer());

function save() {
  if (quiz && quiz.scopeKey) {
    data.drafts[quiz.scopeKey] = quiz;
    data.activeScopeKey = quiz.scopeKey;
  }
  try {
    localStorage.setItem(storeKey, JSON.stringify(data));
  } catch {
    // Trim oldest history if quota is exceeded.
    while (data.history.length > 5) {
      data.history.pop();
      try {
        localStorage.setItem(storeKey, JSON.stringify(data));
        return;
      } catch {
        // continue trimming
      }
    }
  }
}

function backfillScopeMarks() {
  let changed = false;
  // 1) Backfill from saved history (newest -> oldest, never overwriting newer scopeMarks)
  for (const rec of data.history) {
    const sk = deriveRecordScopeKey(rec);
    if (!data.scopeMarks[sk] || typeof data.scopeMarks[sk] !== 'object') {
      data.scopeMarks[sk] = {};
    }
    for (const [id, picked] of (rec.items || [])) {
      if (!Array.isArray(picked) || !picked.length) continue;
      const q = byId.get(id);
      if (!q) continue;
      if (typeof data.scopeMarks[sk][id] !== 'boolean') {
        data.scopeMarks[sk][id] = matches(picked, q.answer);
        changed = true;
      }
    }
  }
  // 2) Fallback: if a topic still has no scopeMarks, migrate its existing marks from global data.marks
  for (const deck of DECKS) {
    if (!deck.hasTopics) continue;
    const topicIds = new Set(deck.questionIds.map(id => byId.get(id)?.topic).filter(Boolean));
    for (const tid of topicIds) {
      const sk = makeScopeKey(deck.id, tid);
      if (data.scopeMarks[sk] && Object.keys(data.scopeMarks[sk]).length > 0) continue;
      for (const qid of deck.questionIds) {
        if (byId.get(qid)?.topic !== tid) continue;
        if (typeof data.marks[qid] === 'boolean') {
          if (!data.scopeMarks[sk]) data.scopeMarks[sk] = {};
          data.scopeMarks[sk][qid] = data.marks[qid];
          changed = true;
        }
      }
    }
  }
  if (changed) save();
}
backfillScopeMarks();

// =========================================================
// Adaptive Reinforcement Learning Exam Engine (Q-Learning + UCB1 + Forgetting Curve)
// =========================================================
const AdaptiveRL = (() => {
  const TRAP_RE = /không|ngoại trừ|sai|nhầm|khác biệt|nhược điểm|hạn chế|tránh|bẫy|chọn tất cả|lưu ý/i;

  function ensureStat(map, canonId) {
    if (!map.has(canonId)) {
      map.set(canonId, {
        canonId,
        attempts: 0,
        wrong: 0,
        correct: 0,
        skipped: 0,
        partialSlips: 0,
        streak: 0,
        lastResult: null,
        lastAt: 0,
        qVal: 0.25, // neutral prior
      });
    }
    return map.get(canonId);
  }

  function buildModel() {
    const stats = new Map();
    const topicAgg = new Map();
    let totalGraded = 0;

    // Replay history chronologically (oldest -> newest) for asymmetric Q-Learning updates
    const chrono = [...data.history].reverse();
    for (const rec of chrono) {
      const recAt = new Date(rec.at).getTime() || Date.now();
      for (const [id, picked] of (rec.items || [])) {
        const q = byId.get(id);
        if (!q) continue;
        const st = ensureStat(stats, q.canonId);
        if (!topicAgg.has(q.topic)) topicAgg.set(q.topic, { attempts: 0, wrong: 0 });
        const tAgg = topicAgg.get(q.topic);

        if (!Array.isArray(picked) || !picked.length) {
          st.skipped++;
          st.qVal = (1 - 0.35) * st.qVal + 0.35 * 0.65;
          if (!st.lastAt || recAt > st.lastAt) st.lastAt = recAt;
          continue;
        }

        const isOk = matches(picked, q.answer);
        st.attempts++;
        totalGraded++;
        tAgg.attempts++;
        st.lastAt = Math.max(st.lastAt, recAt);
        st.lastResult = isOk;

        if (isOk) {
          st.correct++;
          st.streak = st.streak > 0 ? st.streak + 1 : 1;
          // Slower cool-down so previously missed items stay warm until repeatedly mastered
          st.qVal = (1 - 0.24) * st.qVal;
        } else {
          st.wrong++;
          tAgg.wrong++;
          st.streak = st.streak < 0 ? st.streak - 1 : -1;
          // Detect partial slip on multi-answer questions
          if (q.answer.length > 1 && picked.some(i => q.answer.includes(i))) {
            st.partialSlips++;
          }
          // Strong spike when missed so RL immediately hammers weak spots
          st.qVal = (1 - 0.58) * st.qVal + 0.58 * 1.0;
        }
      }
    }

    // Fold in global marks not yet reflected in history (e.g., from mid-session practice)
    for (const [id, isOk] of Object.entries(data.marks || {})) {
      if (typeof isOk !== 'boolean') continue;
      const q = byId.get(id);
      if (!q) continue;
      const st = ensureStat(stats, q.canonId);
      if (st.attempts === 0) {
        st.attempts = 1;
        totalGraded++;
        if (!topicAgg.has(q.topic)) topicAgg.set(q.topic, { attempts: 0, wrong: 0 });
        topicAgg.get(q.topic).attempts++;
        st.lastResult = isOk;
        st.lastAt = Date.now();
        if (isOk) {
          st.correct = 1;
          st.qVal = 0.12;
        } else {
          st.wrong = 1;
          topicAgg.get(q.topic).wrong++;
          st.qVal = 0.85;
        }
      } else if (!isOk && st.lastResult !== false) {
        st.lastResult = false;
        st.qVal = Math.max(st.qVal, 0.78);
      }
    }

    const topicWeakness = new Map();
    for (const [tid, agg] of topicAgg.entries()) {
      topicWeakness.set(tid, (agg.wrong + 0.5) / (agg.attempts + 2));
    }

    return { stats, topicWeakness, totalGraded, historyRuns: data.history.length };
  }

  function computeTrapScore(q, st) {
    let s = 0;
    if (q.answer.length >= 2) s += 0.30;
    if (st.partialSlips > 0) s += 0.25;
    if (TRAP_RE.test(`${q.title || ''} ${q.prompt || ''}`)) s += 0.15;
    return Math.min(1, s);
  }

  function scoreQuestion(q, model, nowMs) {
    const st = model.stats.get(q.canonId) || {
      attempts: 0, wrong: 0, correct: 0, skipped: 0, partialSlips: 0,
      streak: 0, lastResult: null, lastAt: 0, qVal: 0.25,
    };
    const wrongRate = st.attempts ? st.wrong / st.attempts : 0;
    const topicWeak = model.topicWeakness.get(q.topic) ?? 0.25;
    const trapScore = computeTrapScore(q, st);
    const hoursSince = st.lastAt ? Math.max(0, (nowMs - st.lastAt) / 3600000) : 0;
    const forgettingBonus = st.wrong > 0 && hoursSince > 6 ? Math.min(1, hoursSince / 72) : 0;
    const ucbExplore = Math.min(1, Math.sqrt(Math.log(model.totalGraded + 2) / (st.attempts + 1)) / 2.2);

    const score =
      0.40 * st.qVal +
      0.20 * wrongRate +
      0.14 * (st.lastResult === false ? 1 : 0) +
      0.12 * topicWeak +
      0.10 * trapScore +
      0.08 * forgettingBonus +
      0.06 * ucbExplore;

    let reason = 'Dò lỗ hổng kiến thức';
    if (st.wrong >= 2 && wrongRate >= 0.4) reason = `Hay sai (${st.wrong}/${st.attempts} lần)`;
    else if (st.lastResult === false) reason = 'Mới làm sai';
    else if (st.wrong >= 1 && st.partialSlips > 0) reason = 'Hay chọn sót ý';
    else if (st.wrong >= 1) reason = 'Từng sai · ôn chống quên';
    else if (q.answer.length >= 2 && topicWeak >= 0.25) reason = 'Bẫy nhiều ý · chủ đề yếu';
    else if (q.answer.length >= 2) reason = 'Câu dễ nhầm';

    const isWeak = st.wrong > 0 || st.lastResult === false;
    const isTrap = trapScore >= 0.30;
    return { q, st, score, trapScore, topicWeak, isWeak, isTrap, reason };
  }

  function dedupeByCanon(pool) {
    const seen = new Set();
    const out = [];
    for (const q of pool) {
      if (!q || seen.has(q.canonId)) continue;
      seen.add(q.canonId);
      out.push(q);
    }
    return out;
  }

  function selectQuestions(pool, targetCount) {
    const model = buildModel();
    const nowMs = Date.now();
    const unique = dedupeByCanon(pool);
    const desired = Math.min(Math.max(1, targetCount || 30), unique.length);
    const scored = unique.map(q => scoreQuestion(q, model, nowMs));

    const weakBudget = Math.round(desired * 0.65);
    const trapBudget = Math.round(desired * 0.20);
    const chosen = [];
    const used = new Set();

    const addPicked = item => {
      if (!item || used.has(item.q.canonId)) return false;
      used.add(item.q.canonId);
      chosen.push(item);
      return true;
    };

    // Bucket 1: Exploit highest RL priority (mild jitter breaks ties while hammering worst offenders)
    const exploitRanked = [...scored]
      .filter(x => x.isWeak || x.st.qVal >= 0.45)
      .map(x => ({ x, k: x.score + Math.random() * 0.045 }))
      .sort((a, b) => b.k - a.k)
      .map(o => o.x);
    for (const item of exploitRanked) {
      if (chosen.length >= weakBudget) break;
      addPicked(item);
    }

    // Bucket 2: Trap / multi-answer questions in weak topics
    const trapRanked = [...scored]
      .filter(x => !used.has(x.q.canonId) && x.isTrap)
      .map(x => ({ x, k: x.score + x.trapScore * 0.22 + x.topicWeak * 0.18 + Math.random() * 0.06 }))
      .sort((a, b) => b.k - a.k)
      .map(o => o.x);
    let trapAdded = 0;
    for (const item of trapRanked) {
      if (chosen.length >= desired || trapAdded >= trapBudget) break;
      if (addPicked(item)) trapAdded++;
    }

    // Bucket 3: Fill remaining via weighted UCB exploration / top remaining score
    const rest = [...scored]
      .filter(x => !used.has(x.q.canonId))
      .map(x => ({ x, k: x.score + Math.random() * 0.10 }))
      .sort((a, b) => b.k - a.k)
      .map(o => o.x);
    for (const item of rest) {
      if (chosen.length >= desired) break;
      addPicked(item);
    }

    const reasonsById = {};
    for (const item of chosen) reasonsById[item.q.id] = item.reason;

    const weakestTopics = [...model.topicWeakness.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([tid, w]) => ({ id: tid, title: topicById.get(tid)?.title || tid, errPct: Math.round(w * 100) }));

    return {
      questions: chosen.map(item => item.q),
      reasonsById,
      summary: {
        historyRuns: model.historyRuns,
        weakCount: scored.filter(x => x.isWeak).length,
        trapCount: scored.filter(x => x.isTrap).length,
        weakestTopics,
      },
    };
  }

  function getSummary(deckId = 'tong-hop') {
    const deck = deckById.get(deckId) || tongHopDeck;
    const pool = (deck?.questionIds || []).map(id => byId.get(id)).filter(Boolean);
    const model = buildModel();
    const nowMs = Date.now();
    const unique = dedupeByCanon(pool);
    const weakCount = unique.filter(q => scoreQuestion(q, model, nowMs).isWeak).length;
    const repeatWrong = unique.filter(q => (model.stats.get(q.canonId)?.wrong || 0) >= 2).length;
    const weakestTopics = [...model.topicWeakness.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([tid, w]) => ({ id: tid, title: topicById.get(tid)?.title || tid, errPct: Math.round(w * 100) }));
    return { historyRuns: model.historyRuns, weakCount, repeatWrong, weakestTopics };
  }

  return { selectQuestions, getSummary };
})();

function openOrResumeScope(scopeKey, startFreshFn) {
  pauseActiveTimer();
  const existing = getDraft(scopeKey);
  if (!existing) {
    startFreshFn();
    return;
  }
  const dialog = document.querySelector('#resume-dialog');
  if (!dialog) {
    quiz = existing;
    data.activeScopeKey = scopeKey;
    save();
    go('lam-bai');
    focusQuestion();
    return;
  }
  const prog = draftProgress(existing);
  const titleEl = dialog.querySelector('#resume-dialog-title');
  const descEl = dialog.querySelector('#resume-dialog-desc');
  const metaEl = dialog.querySelector('#resume-dialog-meta');
  if (titleEl) titleEl.textContent = existing.title || 'Tiếp tục bài đang làm dở?';
  if (descEl) descEl.textContent = 'Phần này đang có tiến độ lưu sẵn. Bạn muốn làm tiếp hay làm lại từ đầu? (Các phần/chủ đề khác vẫn giữ nguyên.)';
  if (metaEl) {
    metaEl.innerHTML = `
      <span class="badge badge-resume">Đã làm ${prog.done} / ${prog.total} câu</span>
      <span class="badge badge-timer">⏱ ${formatClock(prog.elapsedSec)}</span>
      <span class="badge badge-gray">${existing.mode === 'exam' ? 'Thi thử' : 'Luyện tập'}</span>
      <span class="badge badge-gray">Câu hiện tại: ${Math.min(existing.index + 1, existing.ids.length)}</span>
    `;
  }
  pendingResume = { scopeKey, startFreshFn };
  dialog.showModal();
}

function discardDraft(scopeKey) {
  if (!scopeKey) return;
  if (quiz && quiz.scopeKey === scopeKey) {
    pauseActiveTimer();
    quiz = null;
  }
  delete data.drafts[scopeKey];
  if (data.activeScopeKey === scopeKey) {
    const next = getMostRecentDraft();
    data.activeScopeKey = next ? next.scopeKey : null;
    quiz = next || null;
  }
  save();
  render({ preserveScroll: true });
}

document.querySelector('#resume-dialog')?.addEventListener('click', event => {
  const dialog = event.currentTarget;
  if (event.target === dialog) {
    pendingResume = null;
    dialog.close();
    return;
  }
  const btnEl = event.target.closest('[data-resume-choice]');
  if (!btnEl) return;
  const choice = btnEl.dataset.resumeChoice;
  const ctx = pendingResume;
  pendingResume = null;
  dialog.close();
  if (!ctx) return;
  if (choice === 'continue') {
    const existing = getDraft(ctx.scopeKey);
    if (existing) {
      quiz = existing;
      data.activeScopeKey = ctx.scopeKey;
      save();
      routeScroll.delete('lam-bai');
      go('lam-bai');
      focusQuestion();
    } else {
      ctx.startFreshFn();
    }
  } else if (choice === 'discard') {
    discardDraft(ctx.scopeKey);
  } else if (choice === 'restart') {
    delete data.drafts[ctx.scopeKey];
    if (quiz && quiz.scopeKey === ctx.scopeKey) quiz = null;
    if (data.activeScopeKey === ctx.scopeKey) data.activeScopeKey = getMostRecentDraft()?.scopeKey || null;
    save();
    ctx.startFreshFn();
  }
});

function getChoiceOrder(q, orderMap) {
  const ord = orderMap?.[q.id];
  if (Array.isArray(ord) && ord.length === q.choices.length) return ord;
  return q.choices.map((_, idx) => idx);
}

function displayLettersForOrigIndices(origIndices, order) {
  return origIndices
    .map(origIdx => order.indexOf(origIdx))
    .filter(dispIdx => dispIdx >= 0)
    .sort((a, b) => a - b)
    .map(dispIdx => letters[dispIdx])
    .join(', ');
}

function wrongQuestions() {
  return QUESTIONS.filter(q => data.marks[q.id] === false);
}

function formatRichText(raw) {
  let html = escapeText(raw);
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  return html;
}

function renderExplanationList(canonId) {
  const bullets = EXPLANATIONS[canonId];
  if (!Array.isArray(bullets) || !bullets.length) return '';
  return `<div class="explain-box"><div class="explain-title">Giải thích ngắn</div><ul class="explain-list">${bullets.map(b => `<li>${formatRichText(b)}</li>`).join('')}</ul></div>`;
}

function renderAIExplanation(q, order) {
  const entry = (window.AI_EXPLANATIONS || {})[q.canonId];
  if (!entry || !Array.isArray(entry.choices) || entry.choices.length < q.choices.length) {
    return renderExplanationList(q.canonId);
  }
  const rows = order.map((origIdx, dispIdx) => {
    const isAns = q.answer.includes(origIdx);
    const txt = entry.choices[origIdx] || '';
    return `<div class="ai-explain-row ${isAns ? 'is-good' : 'is-bad'}">
      <span class="ai-exp-letter">${letters[dispIdx]}.</span>
      <span class="ai-exp-tag ${isAns ? 'good' : 'bad'}">${isAns ? '✓ Đúng' : '× Sai'}</span>
      <span class="ai-exp-text">${formatRichText(txt)}</span>
    </div>`;
  }).join('');
  const tipHtml = entry.tip
    ? `<div class="ai-explain-tip">(Mẹo nhớ: ${formatRichText(entry.tip)})</div>`
    : '';
  return `<div class="ai-explain-box"><div class="ai-explain-title">Giải thích 4 đáp án</div><div class="ai-explain-list">${rows}</div>${tipHtml}</div>`;
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const SCROLL_KEY = 'onti-ltm-scroll-v1';
const routeScroll = new Map();
try {
  const savedScroll = JSON.parse(sessionStorage.getItem(SCROLL_KEY) || '{}');
  if (savedScroll && typeof savedScroll === 'object') {
    for (const [k, v] of Object.entries(savedScroll)) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) routeScroll.set(k, v);
    }
  }
} catch {}

let activeRouteKey = null;
let isRestoringScroll = false;
let scrollSaveTimer = null;

function persistRouteScroll() {
  try {
    sessionStorage.setItem(SCROLL_KEY, JSON.stringify(Object.fromEntries(routeScroll)));
  } catch {}
}

function getRouteKey(route) {
  return route.param ? `${route.name}/${route.param}` : (route.name || 'tong-quan');
}

function restoreScrollTo(y) {
  const targetY = Math.max(0, Math.round(y || 0));
  isRestoringScroll = true;
  window.scrollTo(0, targetY);
  requestAnimationFrame(() => {
    window.scrollTo(0, targetY);
    requestAnimationFrame(() => {
      isRestoringScroll = false;
    });
  });
}

window.addEventListener('scroll', () => {
  if (isRestoringScroll || !activeRouteKey) return;
  routeScroll.set(activeRouteKey, Math.round(window.scrollY));
  if (!scrollSaveTimer) {
    scrollSaveTimer = setTimeout(() => {
      scrollSaveTimer = null;
      persistRouteScroll();
    }, 120);
  }
}, { passive: true });

function deckReturnTarget(deckId) {
  if (deckId === 'chuan') return { href: '#bo/chuan', label: 'Quay lại Bộ Chuẩn', short: 'Bộ Chuẩn' };
  if (deckId === 'bo-sung') return { href: '#bo/bo-sung', label: 'Quay lại Bộ Bổ sung', short: 'Bộ Bổ sung' };
  if (deckId === 'tong-hop') return { href: '#bo-cau-hoi', label: 'Quay lại Bộ câu hỏi', short: 'Bộ câu hỏi' };
  return { href: '#cau-sai', label: 'Quay lại Câu sai', short: 'Câu sai' };
}

function parseRoute() {
  const raw = location.hash.slice(1) || 'tong-quan';
  const parts = raw.split('/');
  return { name: parts[0], param: parts.slice(1).join('/') };
}

function go(hash) {
  if (location.hash.slice(1) === hash || (!location.hash && hash === 'tong-quan')) render({ preserveScroll: true });
  else location.hash = hash;
}

function updateNav(routeName) {
  const activeNav =
    routeName === 'bo' ? 'bo-cau-hoi' :
    routeName === 'danh-sach' ? 'danh-sach' :
    routeName === 'thong-ke' ? 'thong-ke' :
    routeName === 'lich-su' || routeName === 'ket-qua' ? 'lich-su' :
    routeName === 'cau-sai' ? 'cau-sai' :
    routeName === 'bo-cau-hoi' ? 'bo-cau-hoi' :
    routeName === 'tong-quan' ? 'tong-quan' : '';

  for (const nav of document.querySelectorAll('[data-nav]')) {
    if (nav.dataset.nav === activeNav) nav.setAttribute('aria-current', 'page');
    else nav.removeAttribute('aria-current');
  }

  const wrongCount = wrongQuestions().length;
  const mistakeBadge = document.querySelector('#mistake-count');
  mistakeBadge.hidden = !wrongCount;
  mistakeBadge.textContent = wrongCount;

  const histCount = data.history.length;
  const histBadge = document.querySelector('#history-count');
  histBadge.hidden = !histCount;
  histBadge.textContent = histCount;
}

function render(opts = {}) {
  const preserveScroll = Boolean(opts && opts.preserveScroll);
  const prevY = window.scrollY;
  if (activeRouteKey && !isRestoringScroll) {
    routeScroll.set(activeRouteKey, Math.round(prevY));
    persistRouteScroll();
  }
  isRestoringScroll = true;

  const route = parseRoute();
  const nextKey = getRouteKey(route);
  if (activeRouteKey === 'lam-bai' && nextKey !== 'lam-bai') {
    pauseActiveTimer();
  }
  activeRouteKey = nextKey;
  let navKey = route.name;

  if (route.name === 'lam-bai' && quiz) {
    renderQuiz();
    startActiveTimer();
  } else if (route.name === 'bo' && (route.param === 'chuan' || route.param === 'bo-sung')) {
    renderDeckTopics(route.param);
  } else if (route.name === 'danh-sach') {
    renderQuestionBank();
  } else if (route.name === 'thong-ke') {
    renderStats();
  } else if (route.name === 'ket-qua') {
    const rec = data.history.find(h => h.id === (route.param || lastResultId));
    if (rec) renderReport(rec, true);
    else { navKey = 'tong-quan'; renderHome(); }
  } else if (route.name === 'lich-su') {
    if (route.param) {
      const rec = data.history.find(h => h.id === route.param);
      if (rec) renderReport(rec, false);
      else renderHistoryList();
    } else {
      renderHistoryList();
    }
  } else if (route.name === 'cau-sai') {
    renderMistakes();
  } else {
    if (route.name !== 'bo-cau-hoi') navKey = 'tong-quan';
    renderHome();
  }

  updateNav(navKey);
  if (preserveScroll) {
    restoreScrollTo(prevY);
  } else if (routeScroll.has(nextKey)) {
    restoreScrollTo(routeScroll.get(nextKey));
  } else if (route.name === 'bo-cau-hoi') {
    requestAnimationFrame(() => {
      const el = document.querySelector('#decks');
      const y = el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76) : 0;
      window.scrollTo(0, y);
      routeScroll.set(nextKey, Math.round(y));
      persistRouteScroll();
      requestAnimationFrame(() => {
        isRestoringScroll = false;
      });
    });
  } else {
    restoreScrollTo(0);
  }
}

function renderShuffleToggle(compact = false) {
  const s = data.prefs.shuffle;
  return `<div class="mode-bar-group">
    ${compact ? '' : '<span class="mode-label">Thứ tự câu &amp; đáp án:</span>'}
    <div class="segmented" role="group" aria-label="Chế độ trộn câu hỏi và đảo đáp án">
      <button type="button" data-action="set-shuffle" data-value="true" class="${s ? 'active' : ''}" aria-pressed="${s}">Trộn &amp; đảo đáp án</button>
      <button type="button" data-action="set-shuffle" data-value="false" class="${!s ? 'active' : ''}" aria-pressed="${!s}">Mặc định</button>
    </div>
  </div>`;
}

function renderPracticeModeToggle() {
  const m = data.prefs.practiceMode;
  return `<div class="mode-bar-group">
    <span class="mode-label">Chế độ:</span>
    <div class="segmented" role="group" aria-label="Chế độ làm bài">
      <button type="button" data-action="set-mode" data-value="practice" class="${m === 'practice' ? 'active' : ''}" aria-pressed="${m === 'practice'}">Luyện tập</button>
      <button type="button" data-action="set-mode" data-value="exam" class="${m === 'exam' ? 'active' : ''}" aria-pressed="${m === 'exam'}">Thi thử</button>
    </div>
  </div>`;
}

function christmasCountdownText() {
  const now = new Date();
  const y = now.getFullYear();
  const xmas = new Date(y, 11, 25);
  const startOfToday = new Date(y, now.getMonth(), now.getDate());
  const diffDays = Math.round((xmas - startOfToday) / 86400000);
  if (diffDays === 0) return '🎅 Chúc mừng Giáng sinh!';
  if (diffDays === 1) return '🎄 Ngày mai là Giáng sinh rồi!';
  if (diffDays > 1 && diffDays <= 60) return `🎄 Còn ${diffDays} ngày đến Giáng sinh`;
  if (diffDays === -1) return '🎅 Chúc mừng mùa Giáng sinh an lành!';
  const nextXmas = new Date(y + 1, 11, 25);
  const nextDiff = Math.round((nextXmas - startOfToday) / 86400000);
  return `🎄 Còn ${nextDiff} ngày đến Giáng sinh`;
}

function renderHome() {
  let attemptedUnique = 0;
  let correctUnique = 0;
  for (const q of canonicalQuestions) {
    const memberIds = byCanon.get(q.canonId) || [q.id];
    const marks = memberIds.map(id => data.marks[id]).filter(v => typeof v === 'boolean');
    if (marks.length) {
      attemptedUnique++;
      if (marks.includes(true) && !marks.includes(false)) correctUnique++;
    }
  }
  const wrongTotal = wrongQuestions().length;
  const coverage = percent(attemptedUnique, canonicalQuestions.length);

  const mainDecks = DECKS;
  const recent = data.history.slice(0, 3);
  const latestDraft = getMostRecentDraft();
  const activeDraftCount = Object.values(data.drafts).filter(isValidDraft).length;

  main.innerHTML = `
    <section class="hero" aria-labelledby="home-title">
      <div class="hero-content">
        <div class="xmas-countdown">${escapeText(christmasCountdownText())}</div>
        <p class="eyebrow">Ngân hàng đầy đủ · ${QUESTIONS.length} câu hỏi nguyên văn</p>
        <h1 id="home-title">Ôn thi <em>Lập trình mạng</em></h1>
        <p class="lead">Đủ 100% câu hỏi gốc từ tài liệu mới, phân rõ Bộ Chuẩn &amp; Bộ Bổ sung theo từng chủ đề, Bộ Tổng hợp đã lọc trùng, lưu tiến độ riêng từng phần &amp; thống kê biểu đồ.</p>
        <div class="hero-actions">
          ${latestDraft
            ? `${btn(`▶ Tiếp tục (${draftProgress(latestDraft).done}/${latestDraft.ids.length})`, 'resume', 'primary', `data-scope="${escapeText(latestDraft.scopeKey)}"`)}
               ${btn('× Hủy bài dở', 'discard-draft', 'secondary', `data-scope="${escapeText(latestDraft.scopeKey)}" title="Hủy bài đang làm dở, quay lại tiến độ trước đó"`)}`
            : btn('Luyện Bộ Tổng hợp', 'start-deck', 'primary', 'data-deck="tong-hop"')}
          <a class="btn btn-secondary" href="#bo-cau-hoi">Chọn bộ câu hỏi</a>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true"><canvas></canvas></div>
    </section>

    <div class="dashboard">
      <section id="decks" aria-labelledby="decks-title">
        <div class="section-head">
          <h2 id="decks-title">Bộ câu hỏi</h2>
          <span>${QUESTIONS.length} câu gốc · ${canonicalQuestions.length} câu không trùng${activeDraftCount ? ` · ${activeDraftCount} bài đang dở` : ''}</span>
        </div>

        <div class="mode-bar">
          ${renderShuffleToggle()}
          ${renderPracticeModeToggle()}
        </div>

        <div class="decks">
          ${mainDecks.map(deck => {
            const toneClass = deck.tone === 'sand' ? 'sand' : deck.tone === 'blue' ? 'blue' : '';
            const topicCount = new Set(deck.questionIds.map(id => byId.get(id)?.topic)).size;
            const deckDraft = getDraft(makeScopeKey(deck.id, null));
            const dp = deckDraft ? draftProgress(deckDraft) : null;
            const subTopicDrafts = deck.hasTopics
              ? Object.values(data.drafts).filter(d => isValidDraft(d) && d.deckId === deck.id && d.topicId).length
              : 0;
            return `<article class="deck">
              <span class="icon ${toneClass}" aria-hidden="true">${escapeText(deck.icon)}</span>
              <div class="deck-info">
                <div class="deck-title-row">
                  <h3>${escapeText(deck.title)}</h3>
                  <span class="deck-sub ${toneClass}">${escapeText(deck.subtitle)}</span>
                  ${subTopicDrafts ? `<span class="badge badge-resume">${subTopicDrafts} chủ đề đang dở</span>` : ''}
                </div>
                <p>${escapeText(deck.description)}</p>
              </div>
              <div class="deck-actions">
                ${deck.hasTopics
                  ? `<a class="btn btn-primary" href="#bo/${deck.id}">Chọn chủ đề (${topicCount})</a>
                     ${btn(dp ? `▶ Tiếp tục (${dp.done}/${dp.total})` : 'Làm hết bộ', 'start-deck', dp ? 'secondary' : 'soft', `data-deck="${deck.id}"`)}`
                  : `${btn(dp ? `▶ Tiếp tục (${dp.done}/${dp.total})` : 'Luyện ngay', 'start-deck', 'primary', `data-deck="${deck.id}"`)}
                     <a class="btn btn-soft" href="#danh-sach">Xem DS &amp; đáp án</a>`}
              </div>
            </article>`;
          }).join('')}
        </div>
      </section>

      <aside>
        <section class="panel progress" aria-labelledby="progress-title">
          <div class="section-head"><h2 id="progress-title">Tiến độ Bộ Tổng hợp</h2></div>
          <div class="progress-top">
            <span class="progress-number">${attemptedUnique}<small> / ${canonicalQuestions.length} câu</small></span>
            <span>${coverage}%</span>
          </div>
          <progress max="${canonicalQuestions.length}" value="${attemptedUnique}" aria-label="Số câu độc nhất đã làm"></progress>
          <div class="stat-line"><span>Đúng ở lần gần nhất</span><strong>${correctUnique}</strong></div>
          <div class="stat-line"><span>Câu sai cần ôn lại</span><strong class="${wrongTotal ? 'bad-text' : ''}">${wrongTotal}</strong></div>
          <div class="stat-line"><span>Số lần đã làm</span><strong>${data.history.length}</strong></div>
          <a class="btn btn-soft btn-sm" style="width:100%;margin-top:12px;" href="#thong-ke">Xem thống kê &amp; biểu đồ</a>
        </section>

        <section class="panel exam-cta" aria-labelledby="exam-title">
          <span class="icon sand" aria-hidden="true">🤖</span>
          <div>
            <h3 id="exam-title">Tạo đề thi thử AI</h3>
            <p>Học tăng cường · 30 câu đè câu hay sai</p>
          </div>
          ${(() => {
            const aiDraft = getDraft('exam-ai');
            const ep = aiDraft ? draftProgress(aiDraft) : null;
            return ep
              ? `<div class="exam-cta-actions">
                  ${btn(`▶ Tiếp (${ep.done}/${ep.total})`, 'resume', 'primary btn-sm', 'data-scope="exam-ai"')}
                  ${btn('× Hủy', 'discard-draft', 'danger-soft btn-sm', 'data-scope="exam-ai" title="Hủy đề AI đang làm dở"')}
                </div>`
              : btn('Tạo đề', 'open-exam', 'secondary');
          })()}
        </section>

        <section class="panel" aria-labelledby="recent-title">
          <div class="section-head side-card-head">
            <h2 id="recent-title">Lịch sử gần đây</h2>
            ${data.history.length ? `<a class="badge badge-green" href="#lich-su">Xem tất cả</a>` : ''}
          </div>
          ${recent.length
            ? `<div class="recent-list">${recent.map(h => `
                <a class="recent-item" href="#lich-su/${escapeText(h.id)}">
                  <div class="recent-item-info">
                    <div class="recent-item-title">${h.starred ? '<span class="bookmark-text">★</span> ' : ''}${escapeText(h.title)}</div>
                    <div class="recent-item-meta">${formatTime(h.at)} · ${h.mode === 'exam' ? 'Thi thử' : 'Luyện tập'} · ${h.shuffled ? 'Trộn' : 'Gốc'}</div>
                  </div>
                  <span class="recent-score">${h.correct}/${h.total}</span>
                </a>`).join('')}</div>`
            : `<p style="font-size:.86rem;color:var(--sub);margin:0;">Chưa có lần làm nào. Hoàn thành một bài để lưu lịch sử tại đây.</p>`}
        </section>
      </aside>
    </div>

    <dialog id="exam-dialog" aria-labelledby="exam-dialog-title">
      <form id="exam-form">
        <h2 id="exam-dialog-title">Tạo đề thi thử AI</h2>
        ${(() => {
          const s = AdaptiveRL.getSummary('tong-hop');
          return `<div class="ai-exam-summary">
            ${s.historyRuns > 0
              ? `<div><strong>Đã học từ ${s.historyRuns} lần làm bài:</strong> phát hiện <strong>${s.weakCount} câu</strong> từng sai${s.repeatWrong ? ` (<strong>${s.repeatWrong} câu</strong> sai nhiều lần)` : ''}.</div>
                 ${s.weakestTopics.length ? `<div class="ai-exam-topics">Chủ đề yếu ưu tiên: ${s.weakestTopics.map(t => `<span class="badge badge-red">${escapeText(t.title)}</span>`).join(' ')}</div>` : ''}`
              : `<div><strong>Chưa có lịch sử làm bài:</strong> AI sẽ ưu tiên các câu nhiều đáp án và câu bẫy dễ nhầm trước, rồi tự học ngay sau bài đầu tiên!</div>`}
          </div>`;
        })()}
        <label class="field">Chiến lược chọn câu
          <select name="strategy">
            <option value="rl" selected>AI học tăng cường (Ưu tiên câu hay sai)</option>
            <option value="random">Ngẫu nhiên toàn bộ (Như đề thi thật)</option>
          </select>
        </label>
        <label class="field">Nguồn câu hỏi
          <select name="deckId">
            <option value="tong-hop">Bộ Tổng hợp (${tongHopDeck?.questionIds.length || 0} câu · Đã lọc trùng)</option>
            <option value="chuan">Bộ Chuẩn (${deckById.get('chuan')?.questionIds.length || 0} câu)</option>
            <option value="bo-sung">Bộ Bổ sung (${deckById.get('bo-sung')?.questionIds.length || 0} câu)</option>
          </select>
        </label>
        <label class="field">Số câu
          <select name="length">
            <option value="10">10 câu</option>
            <option value="20">20 câu</option>
            <option value="30" selected>30 câu</option>
            <option value="50">50 câu</option>
            <option value="100">100 câu</option>
            <option value="0">Tất cả câu trong bộ</option>
          </select>
        </label>
        <label class="dialog-check">
          <input type="checkbox" name="shuffle" ${data.prefs.shuffle ? 'checked' : ''}>
          Trộn thứ tự câu hỏi và đảo đáp án A/B/C/D
        </label>
        <div class="dialog-buttons">
          ${btn('Hủy', 'close-dialog', 'secondary')}
          <button type="submit" class="btn btn-primary">Bắt đầu đề thi thử</button>
        </div>
      </form>
    </dialog>`;

  drawArt(main.querySelector('canvas'));
}

function renderDeckTopics(deckId) {
  const deck = deckById.get(deckId);
  if (!deck) { go('bo-cau-hoi'); return; }
  const deckQs = deck.questionIds.map(id => byId.get(id)).filter(Boolean);

  const grouped = new Map();
  for (const q of deckQs) {
    if (!grouped.has(q.topic)) grouped.set(q.topic, []);
    grouped.get(q.topic).push(q);
  }

  const activeTopics = TOPICS.filter(t => grouped.has(t.id));
  const deckDraft = getDraft(makeScopeKey(deck.id, null));
  const deckProg = deckDraft ? draftProgress(deckDraft) : null;
  const deckHistCount = data.history.filter(h => h.deckId === deck.id).length;

  main.innerHTML = `<section class="inner-view">
    <a class="back-link" href="#bo-cau-hoi">← Quay lại danh sách bộ câu hỏi</a>
    <div class="page-head">
      <div>
        <h1>${escapeText(deck.title)}</h1>
        <p class="lead-sub">${escapeText(deck.description)} (${deckQs.length} câu · ${activeTopics.length} chủ đề)</p>
      </div>
      ${deckHistCount ? btn(`◷ Lịch sử bộ này (${deckHistCount})`, 'open-deck-history', 'secondary', `data-deck="${deck.id}"`) : ''}
    </div>

    <div class="mode-bar">
      ${renderShuffleToggle()}
      ${renderPracticeModeToggle()}
    </div>

    <div class="topic-hero-cta">
      <div>
        <h2>${deckProg ? `Đang làm dở toàn bộ ${escapeText(deck.title)}` : `Làm toàn bộ ${escapeText(deck.title)}`}</h2>
        <p>${deckProg ? `Đã làm ${deckProg.done}/${deckProg.total} câu · ⏱ ${formatClock(deckProg.elapsedSec)}. Nhấn để làm tiếp hoặc làm lại từ đầu.` : `Gồm cả ${deckQs.length} câu (${data.prefs.shuffle ? 'đang bật trộn câu & đảo đáp án' : 'đang giữ nguyên thứ tự gốc'}).`}</p>
      </div>
      <div class="topic-hero-actions">
        ${btn(deckProg ? `▶ Tiếp tục (${deckProg.done}/${deckProg.total})` : `Làm hết ${deckQs.length} câu`, 'start-deck', 'primary', `data-deck="${deck.id}"`)}
        ${deckProg ? btn('× Hủy', 'discard-draft', 'danger-soft btn-sm', `data-scope="${escapeText(makeScopeKey(deck.id, null))}" title="Hủy bài đang làm dở, quay lại tiến độ trước đó"`) : ''}
      </div>
    </div>

    <div class="topic-grid">
      ${activeTopics.map(t => {
        const list = grouped.get(t.id);
        const scopeKey = makeScopeKey(deck.id, t.id);
        const draft = getDraft(scopeKey);
        const dp = draft ? draftProgress(draft) : null;
        const sMarks = data.scopeMarks[scopeKey] || {};
        const done = dp ? dp.done : list.filter(q => typeof sMarks[q.id] === 'boolean').length;
        const ok = list.filter(q => sMarks[q.id] === true).length;
        const histCount = data.history.filter(h => h.deckId === deck.id && h.topicId === t.id).length;
        const pct = percent(done, list.length);
        return `<div class="topic-card ${dp ? 'has-draft' : ''}" role="button" tabindex="0" data-action="start-topic" data-deck="${deck.id}" data-topic="${t.id}">
          <div class="topic-card-top">
            <span class="topic-icon" aria-hidden="true">${escapeText(t.icon)}</span>
            <div>
              <h3>${escapeText(t.title)}</h3>
              <p>${escapeText(t.subtitle)}</p>
            </div>
          </div>
          <div class="topic-meta">
            ${dp
              ? `<span class="badge badge-resume">▶ Tiếp tục (${dp.done}/${dp.total})</span>
                 <span class="badge badge-timer">⏱ ${formatClock(dp.elapsedSec)}</span>
                 <button type="button" class="badge badge-cancel-draft" data-action="discard-draft" data-scope="${escapeText(scopeKey)}" title="Hủy bài đang làm dở, quay lại tiến độ trước đó">× Hủy</button>`
              : `<span class="topic-count">${list.length} câu</span>
                 <span class="badge badge-gray">${ok}/${list.length} đúng</span>
                 ${histCount ? `<span class="badge badge-blue">${histCount} lần</span>` : ''}`}
            <div class="topic-mini-prog">
              <progress max="${list.length}" value="${done}" aria-label="Tiến độ chủ đề ${escapeText(t.title)}"></progress>
              <span>${pct}% đã làm</span>
            </div>
          </div>
        </div>`;
      }).join('')}
    </div>
  </section>`;
}

function buildSession(questions, opts) {
  if (!questions.length) return;
  pauseActiveTimer();

  const shuffle = typeof opts.shuffle === 'boolean' ? opts.shuffle : data.prefs.shuffle;
  const ordered = shuffle ? shuffleArray(questions) : [...questions];
  const choiceOrders = {};
  for (const q of ordered) {
    const base = q.choices.map((_, idx) => idx);
    choiceOrders[q.id] = shuffle ? shuffleArray(base) : base;
  }

  const scopeKey = makeScopeKey(opts.deckId || null, opts.topicId || null, opts.scopeKey || null);
  quiz = {
    scopeKey,
    ids: ordered.map(q => q.id),
    choiceOrders,
    mode: opts.mode || data.prefs.practiceMode,
    shuffled: shuffle,
    title: opts.title,
    deckId: opts.deckId || null,
    topicId: opts.topicId || null,
    isAdaptiveAI: Boolean(opts.isAdaptiveAI),
    aiReasons: opts.aiReasons || null,
    index: 0,
    picks: {},
    checked: {},
    bookmarked: {},
    elapsedMs: 0,
    startedAt: Date.now(),
    updatedAt: Date.now(),
  };
  data.drafts[scopeKey] = quiz;
  data.activeScopeKey = scopeKey;
  save();
  if (activeRouteKey && !isRestoringScroll) {
    routeScroll.set(activeRouteKey, Math.round(window.scrollY));
  }
  routeScroll.delete('lam-bai');
  persistRouteScroll();
  go('lam-bai');
  focusQuestion();
}

function startDeck(deckId, overrideMode) {
  const deck = deckById.get(deckId);
  if (!deck) return;
  const scopeKey = makeScopeKey(deck.id, null);
  openOrResumeScope(scopeKey, () => {
    const qs = deck.questionIds.map(id => byId.get(id)).filter(Boolean);
    buildSession(qs, {
      scopeKey,
      mode: overrideMode || data.prefs.practiceMode,
      title: deck.title,
      deckId: deck.id,
      topicId: null,
    });
  });
}

function startTopic(deckId, topicId) {
  const deck = deckById.get(deckId);
  const topic = topicById.get(topicId);
  if (!deck || !topic) return;
  const scopeKey = makeScopeKey(deckId, topicId);
  openOrResumeScope(scopeKey, () => {
    const qs = deck.questionIds.map(id => byId.get(id)).filter(q => q && q.topic === topicId);
    buildSession(qs, {
      scopeKey,
      mode: data.prefs.practiceMode,
      title: `${deck.title} · ${topic.title}`,
      deckId,
      topicId,
    });
  });
}

function renderQuiz() {
  const q = byId.get(quiz.ids[quiz.index]);
  const order = getChoiceOrder(q, quiz.choiceOrders);
  const picked = quiz.picks[q.id] ?? [];
  const checked = Boolean(quiz.checked[q.id]);
  const correct = matches(picked, q.answer);
  const practice = quiz.mode === 'practice';
  const multi = q.answer.length > 1;
  const complete = quiz.ids.filter(id => practice ? quiz.checked[id] : quiz.picks[id]?.length).length;
  const isLast = quiz.index === quiz.ids.length - 1;
  const topic = topicById.get(q.topic);
  const answerLetters = displayLettersForOrigIndices(q.answer, order);
  const ret = deckReturnTarget(quiz.deckId);
  const isBookmarked = Boolean(quiz.bookmarked?.[q.id]);
  const bookmarkedCount = quiz.ids.filter(id => Boolean(quiz.bookmarked?.[id])).length;

  main.innerHTML = `<section class="quiz">
    <div class="quiz-top">
      <div>
        <div class="quiz-meta-badges">
          <span class="badge ${practice ? 'badge-green' : 'badge-sand'}">${practice ? 'Luyện tập' : 'Thi thử'}</span>
          ${quiz.isAdaptiveAI
            ? '<span class="badge badge-ai">AI học tăng cường</span>'
            : `<span class="badge badge-gray">${quiz.shuffled ? 'Trộn & đảo đáp án' : 'Thứ tự gốc'}</span>
               ${topic ? `<span class="badge badge-blue">${escapeText(topic.title)}</span>` : ''}`}
          <span class="badge badge-timer" id="quiz-timer" aria-label="Thời gian làm bài">⏱ ${formatClock(getSessionElapsedSec(quiz))}</span>
        </div>
        <h1>${escapeText(quiz.title)}</h1>
      </div>
      <a class="btn btn-secondary" href="${ret.href}">Lưu &amp; về ${escapeText(ret.short)}</a>
    </div>

    <div class="quiz-grid">
      <article class="panel quiz-card ${checked ? (correct ? 'card-good' : 'card-bad') : ''}">
        <div class="quiz-card-top">
          <div class="quiz-card-top-left">
            <span class="counter">Câu ${quiz.index + 1} / ${quiz.ids.length}</span>
            ${topic ? `<span class="badge badge-blue">${escapeText(topic.title)}</span>` : ''}
          </div>
          <div class="quiz-card-top-right">
            <span class="source-tag">
              ${quiz.isAdaptiveAI && quiz.aiReasons?.[q.id] ? `<span class="badge badge-ai-reason">${escapeText(quiz.aiReasons[q.id])}</span> ` : ''}
              ${quiz.isAdaptiveAI ? '' : escapeText(q.sourceLabel)}
            </span>
            <button type="button" class="btn-bookmark ${isBookmarked ? 'is-on' : ''}" data-action="toggle-bookmark" aria-pressed="${isBookmarked}" title="Đánh dấu câu này để xem lại sau khi kết thúc">${isBookmarked ? '★ Đã đánh dấu' : '☆ Đánh dấu'}</button>
          </div>
        </div>

        <h2 id="question-heading" tabindex="-1">${escapeText(q.title || q.prompt)}</h2>
        ${q.title ? `<p class="prompt">${escapeText(q.prompt)}</p>` : ''}
        <p class="hint" id="choice-hint">${multi
          ? (practice ? `Chọn tất cả đáp án đúng (${q.answer.length} ý), rồi nhấn Kiểm tra.` : `Chọn tất cả đáp án đúng (${q.answer.length} ý).`)
          : 'Chọn một đáp án đúng.'}</p>

        <div class="choices" role="group" aria-labelledby="question-heading" aria-describedby="choice-hint">
          ${order.map((origIdx, dispIdx) => {
            const selected = picked.includes(origIdx);
            let status = '';
            let tag = '';
            if (checked) {
              if (selected && q.answer.includes(origIdx)) {
                status = 'good';
                tag = '<span class="choice-tag tag-good">✓ Đúng</span>';
              } else if (selected && !q.answer.includes(origIdx)) {
                status = 'bad';
                tag = '<span class="choice-tag tag-bad">× Chọn sai</span>';
              } else if (!selected && q.answer.includes(origIdx)) {
                status = 'missed-good';
                tag = '<span class="choice-tag tag-good">✓ Đáp án đúng</span>';
              }
            }
            const control = status === 'missed-good'
              ? '<span class="choice-check-mark" aria-hidden="true">✓</span>'
              : `<input type="${multi ? 'checkbox' : 'radio'}" name="choice" value="${origIdx}" ${selected ? 'checked' : ''} ${checked ? 'disabled' : ''}>`;
            return `<label class="choice ${status}">
              ${control}
              <b>${letters[dispIdx]}.</b>
              <span class="choice-text">${escapeText(q.choices[origIdx])}</span>
              ${tag}
            </label>`;
          }).join('')}
        </div>

        <div class="quiz-actions">
          ${btn('← Câu trước', 'previous', 'secondary', quiz.index ? '' : 'disabled')}
          <div>
            ${practice && multi && !checked ? btn('Kiểm tra', 'check', 'primary', picked.length ? '' : 'disabled') : ''}
            ${isLast
              ? btn(practice ? 'Kết thúc & xem kết quả' : 'Nộp bài', 'finish', practice && !checked ? 'secondary' : 'primary')
              : btn('Câu tiếp →', 'next', practice && !checked ? 'secondary' : 'primary')}
          </div>
        </div>

        ${checked ? `<div class="feedback ${correct ? '' : 'bad'}" id="feedback" tabindex="-1">
          <div class="feedback-head">${correct ? `✓ Chính xác! (${answerLetters})` : `× Chưa đúng · Đáp án đúng: ${answerLetters}`}</div>
          ${quiz.isAdaptiveAI ? renderAIExplanation(q, order) : ''}
        </div>` : ''}
      </article>

      <aside class="panel quiz-side">
        <div class="section-head">
          <h2>Danh sách câu</h2>
          <span id="quiz-tally">${complete} / ${quiz.ids.length} ${practice ? 'đã kiểm tra' : 'đã chọn'}${bookmarkedCount ? ` · ★ ${bookmarkedCount}` : ''}</span>
        </div>
        <progress id="quiz-progress" max="${quiz.ids.length}" value="${complete}" aria-label="Tiến độ bài làm"></progress>
        <div class="question-map">${quiz.ids.map((id, idx) => {
          const itemQ = byId.get(id);
          let cls = '';
          if (practice && quiz.checked[id]) {
            cls = matches(quiz.picks[id] ?? [], itemQ.answer) ? 'done-good' : 'done-bad';
          } else if (!practice && quiz.picks[id]?.length) {
            cls = 'done';
          }
          const bm = Boolean(quiz.bookmarked?.[id]);
          if (bm) cls += ' is-bookmarked';
          return `<button type="button" data-action="jump" data-index="${idx}" class="${cls.trim()}" aria-label="Câu ${idx + 1}${bm ? ', đã đánh dấu' : ''}" ${quiz.index === idx ? 'aria-current="step"' : ''}>${idx + 1}</button>`;
        }).join('')}</div>
        <div class="quiz-side-actions">
          ${btn(practice ? 'Kết thúc & xem kết quả' : 'Nộp bài', 'finish', 'soft')}
        </div>
      </aside>
    </div>
  </section>`;

  const mapEl = main.querySelector('.question-map');
  const currentBtn = mapEl?.querySelector('[aria-current="step"]');
  if (mapEl && currentBtn) {
    const top = currentBtn.offsetTop - mapEl.offsetTop;
    const bottom = top + currentBtn.offsetHeight;
    if (top < mapEl.scrollTop) mapEl.scrollTop = Math.max(0, top - 6);
    else if (bottom > mapEl.scrollTop + mapEl.clientHeight) mapEl.scrollTop = bottom - mapEl.clientHeight + 6;
  }
}

function focusQuestion() {
  requestAnimationFrame(() => {
    const heading = document.querySelector('#question-heading');
    if (heading) heading.focus({ preventScroll: true });
  });
}

function setIndex(index) {
  if (!quiz || index < 0 || index >= quiz.ids.length) return;
  const prevY = window.scrollY;
  isRestoringScroll = true;
  quiz.index = index;
  save();
  renderQuiz();
  restoreScrollTo(prevY);
  focusQuestion();
}

function checkAnswer() {
  if (!quiz) return;
  const id = quiz.ids[quiz.index];
  if (quiz.checked[id] || !quiz.picks[id]?.length) return;
  const prevY = window.scrollY;
  isRestoringScroll = true;
  quiz.checked[id] = true;
  const isOk = matches(quiz.picks[id], byId.get(id).answer);
  data.marks[id] = isOk;
  flushActiveTimer(true);
  renderQuiz();
  restoreScrollTo(prevY);
  if (isOk && (data.prefs.snow || data.prefs.xmas)) {
    const fb = document.querySelector('#feedback');
    const r = fb?.getBoundingClientRect();
    SnowEngine.burstFestive(r ? r.left + Math.min(r.width * 0.5, 220) : window.innerWidth * 0.5, r ? Math.max(80, r.top) : window.innerHeight * 0.4, 20);
  }
  document.querySelector('#feedback')?.focus({ preventScroll: true });
}

function finish() {
  if (!quiz) return;
  const practice = quiz.mode === 'practice';
  const completed = id => practice ? Boolean(quiz.checked[id]) : Boolean(quiz.picks[id]?.length);
  const skipped = quiz.ids.filter(id => !completed(id)).length;
  if (skipped && !window.confirm(`Còn ${skipped} câu ${practice ? 'chưa kiểm tra' : 'chưa trả lời'}. Bạn muốn kết thúc và lưu vào lịch sử?`)) return;

  pauseActiveTimer();
  const finishedScope = quiz.scopeKey || makeScopeKey(quiz.deckId, quiz.topicId);
  if (!data.scopeMarks[finishedScope]) data.scopeMarks[finishedScope] = {};

  let correctCount = 0;
  let wrongCount = 0;
  let skipCount = 0;
  const items = quiz.ids.map(id => {
    const q = byId.get(id);
    const picked = completed(id) ? [...(quiz.picks[id] || [])] : [];
    const order = getChoiceOrder(q, quiz.choiceOrders);
    if (!picked.length) {
      skipCount++;
    } else {
      const isOk = matches(picked, q.answer);
      data.marks[id] = isOk;
      data.scopeMarks[finishedScope][id] = isOk;
      if (isOk) correctCount++;
      else wrongCount++;
    }
    return [id, picked, order];
  });

  const rec = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    at: new Date().toISOString(),
    durationSec: Math.max(1, Math.round((quiz.elapsedMs || 0) / 1000)),
    scopeKey: finishedScope,
    title: quiz.title,
    deckId: quiz.deckId,
    topicId: quiz.topicId,
    mode: quiz.mode,
    shuffled: Boolean(quiz.shuffled),
    isAdaptiveAI: Boolean(quiz.isAdaptiveAI),
    aiReasons: quiz.aiReasons || null,
    bookmarkedIds: quiz.ids.filter(id => Boolean(quiz.bookmarked?.[id])),
    total: items.length,
    correct: correctCount,
    wrong: wrongCount,
    skipped: skipCount,
    items,
  };

  data.history.unshift(rec);
  if (data.history.length > MAX_HISTORY) data.history = data.history.slice(0, MAX_HISTORY);
  lastResultId = rec.id;
  reportFilter = 'all';
  delete data.drafts[finishedScope];
  quiz = null;
  data.activeScopeKey = getMostRecentDraft()?.scopeKey || null;
  save();
  if (percent(rec.correct, rec.total) >= 70 && (data.prefs.snow || data.prefs.xmas)) {
    SnowEngine.burstFestive(window.innerWidth * 0.5, window.innerHeight * 0.28, 36);
  }
  routeScroll.delete(`ket-qua/${rec.id}`);
  persistRouteScroll();
  go(`ket-qua/${rec.id}`);
}

function renderReport(rec, isFresh) {
  const entries = rec.items.map(([id, picked, order], idx) => {
    const q = byId.get(id);
    if (!q) return null;
    const ok = picked.length > 0 && matches(picked, q.answer);
    const isWrong = picked.length > 0 && !ok;
    const isSkip = picked.length === 0;
    return { idx, q, picked, order: Array.isArray(order) && order.length === q.choices.length ? order : [0, 1, 2, 3], ok, isWrong, isSkip };
  }).filter(Boolean);

  const wrongEntries = entries.filter(e => e.isWrong);
  const wrongAndSkipEntries = entries.filter(e => e.isWrong || e.isSkip);
  const bookmarkedSet = new Set(rec.bookmarkedIds || []);
  const bookmarkedEntries = entries.filter(e => bookmarkedSet.has(e.q.id));

  const filtered = entries.filter(e => {
    if (reportFilter === 'wrong') return e.isWrong;
    if (reportFilter === 'correct') return e.ok;
    if (reportFilter === 'skipped') return e.isSkip;
    if (reportFilter === 'bookmarked') return bookmarkedSet.has(e.q.id);
    return true;
  });

  const pct = percent(rec.correct, rec.total);
  const dur = formatDuration(rec.durationSec);
  const ret = deckReturnTarget(rec.deckId);

  main.innerHTML = `<section class="inner-view">
    <a class="back-link" href="${isFresh ? ret.href : '#lich-su'}">← ${isFresh ? escapeText(ret.label) : 'Quay lại Lịch sử'}</a>
    <h1>${isFresh ? 'Kết quả' : 'Xem lại lịch sử'} · ${escapeText(rec.title)}</h1>
    <div class="quiz-meta-badges" style="margin-bottom:14px;">
      <span class="badge ${rec.mode === 'exam' ? 'badge-sand' : 'badge-green'}">${rec.mode === 'exam' ? 'Thi thử' : 'Luyện tập'}</span>
      ${rec.isAdaptiveAI ? '<span class="badge badge-ai">AI học tăng cường</span>' : ''}
      ${rec.starred ? '<span class="badge badge-gold">★ Đã đánh dấu</span>' : ''}
      <span class="badge badge-gray">${rec.shuffled ? 'Trộn & đảo đáp án' : 'Thứ tự gốc'}</span>
      <span class="badge badge-gray">${formatTime(rec.at)}${dur ? ` · ${dur}` : ''}</span>
    </div>

    <div class="panel result-summary">
      <strong class="result-score">${rec.correct} / ${rec.total}</strong>
      <div class="result-pct">${pct}% chính xác</div>
      <div class="result-stats">
        <span class="good-text">✓ Đúng: <strong>${rec.correct}</strong></span>
        <span class="bad-text">× Sai: <strong>${rec.wrong}</strong></span>
        <span>• Bỏ qua: <strong>${rec.skipped}</strong></span>
        ${bookmarkedEntries.length ? `<span class="bookmark-text">★ Đã đánh dấu: <strong>${bookmarkedEntries.length}</strong></span>` : ''}
        ${dur ? `<span>⏱ Tổng thời gian: <strong>${dur}</strong></span>` : ''}
      </div>
      <div class="summary-actions">
        ${wrongEntries.length ? btn(`Làm lại chỉ câu sai (${wrongEntries.length})`, 'retry-wrong', 'danger', `data-history-id="${escapeText(rec.id)}"`) : ''}
        ${bookmarkedEntries.length ? btn(`★ Làm lại câu đánh dấu (${bookmarkedEntries.length})`, 'retry-bookmarked', 'secondary', `data-history-id="${escapeText(rec.id)}"`) : ''}
        ${rec.skipped > 0 && wrongAndSkipEntries.length > wrongEntries.length ? btn(`Làm lại sai & bỏ qua (${wrongAndSkipEntries.length})`, 'retry-wrong-skip', 'danger-soft', `data-history-id="${escapeText(rec.id)}"`) : ''}
        ${btn(`Làm lại bộ này (${entries.length})`, 'retry-all', 'primary', `data-history-id="${escapeText(rec.id)}"`)}
        <button type="button" class="btn ${rec.starred ? 'btn-gold' : 'btn-secondary'}" data-action="toggle-history-star" data-history-id="${escapeText(rec.id)}" aria-pressed="${Boolean(rec.starred)}">${rec.starred ? '★ Đã đánh dấu bài này' : '☆ Đánh dấu bài này'}</button>
        ${rec.isAdaptiveAI ? btn('Tạo đề AI 30 câu mới', 'start-ai-exam', 'secondary', `data-deck="${escapeText(rec.deckId || 'tong-hop')}"`) : ''}
        <a class="btn btn-secondary" href="${ret.href}">← ${escapeText(ret.label)}</a>
        <a class="btn btn-secondary" href="#lich-su">Xem lịch sử</a>
        ${!isFresh ? btn('Xóa lần làm này', 'delete-history-detail', 'danger-soft', `data-history-id="${escapeText(rec.id)}"`) : ''}
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-chips" role="group" aria-label="Lọc danh sách câu">
        <button type="button" class="chip ${reportFilter === 'all' ? 'active' : ''}" data-action="filter-report" data-filter="all">Tất cả (${entries.length})</button>
        <button type="button" class="chip ${reportFilter === 'wrong' ? 'active' : ''}" data-action="filter-report" data-filter="wrong">Chỉ câu sai (${wrongEntries.length})</button>
        <button type="button" class="chip ${reportFilter === 'correct' ? 'active' : ''}" data-action="filter-report" data-filter="correct">Đúng (${rec.correct})</button>
        <button type="button" class="chip ${reportFilter === 'skipped' ? 'active' : ''}" data-action="filter-report" data-filter="skipped">Bỏ qua (${rec.skipped})</button>
        <button type="button" class="chip chip-gold ${reportFilter === 'bookmarked' ? 'active' : ''}" data-action="filter-report" data-filter="bookmarked">★ Đã đánh dấu (${bookmarkedEntries.length})</button>
      </div>
    </div>

    <div class="panel result-review">
      ${filtered.length ? filtered.map(({ idx, q, picked, order, ok, isWrong }) => {
        const mark = ok ? '✓' : isWrong ? '×' : '•';
        const markCls = ok ? 'good-text' : isWrong ? 'bad-text' : '';
        const pickedStr = picked.length ? displayLettersForOrigIndices(picked, order) : 'Bỏ qua';
        const ansStr = displayLettersForOrigIndices(q.answer, order);
        const topic = topicById.get(q.topic);
        return `<article class="result-item">
          <div class="result-item-head">
            <span class="sum-mark ${markCls}">${mark}</span>
            <span class="sum-text">
              ${idx + 1}. ${escapeText(q.title || q.prompt)}
              ${bookmarkedSet.has(q.id) ? ' <span class="badge badge-gold">★ Đã đánh dấu</span>' : ''}
              ${rec.isAdaptiveAI && rec.aiReasons?.[q.id] ? ` <span class="badge badge-ai-reason">${escapeText(rec.aiReasons[q.id])}</span>` : ''}
            </span>
          </div>
          <div class="result-detail-body">
            ${q.title ? `<p style="margin:0;">${escapeText(q.prompt)}</p>` : ''}
            <div class="source-tag">${escapeText(q.sourceLabel)}${topic ? ` · <strong>${escapeText(topic.title)}</strong>` : ''} · Bạn chọn: <strong>${escapeText(pickedStr)}</strong> · Đáp án đúng: <strong>${escapeText(ansStr)}</strong></div>
            <div class="result-choices">
              ${order.map((origIdx, dispIdx) => {
                const isAns = q.answer.includes(origIdx);
                const isPick = picked.includes(origIdx);
                const cls = isAns ? (isPick ? 'good picked-good' : 'good') : isPick ? 'bad' : '';
                const note = isAns && isPick ? ' ✓ (bạn chọn đúng)' : isAns ? ' ✓ (đáp án đúng)' : isPick ? ' × (bạn chọn)' : '';
                return `<div class="rc-opt ${cls}"><strong>${letters[dispIdx]}.</strong> <span class="rc-opt-text">${escapeText(q.choices[origIdx])}</span><span style="font-size:.82rem;">${note}</span></div>`;
              }).join('')}
            </div>
            ${rec.isAdaptiveAI ? renderAIExplanation(q, order) : renderExplanationList(q.canonId)}
          </div>
        </article>`;
      }).join('') : `<p style="color:var(--sub);margin:8px 0;">Không có câu nào khớp bộ lọc này.</p>`}
    </div>
  </section>`;
}

function getFilteredBankQuestions() {
  const kw = bankQuery.trim().toLowerCase();
  return canonicalQuestions.map((q, idx) => ({ q, num: idx + 1 })).filter(({ q }) => {
    if (bankTopic !== 'all' && q.topic !== bankTopic) return false;
    if (kw) {
      const hay = `${q.title || ''} ${q.prompt || ''} ${q.choices.join(' ')} ${q.sourceLabel || ''}`.toLowerCase();
      if (!hay.includes(kw)) return false;
    }
    return true;
  });
}

function renderBankResults() {
  const container = main.querySelector('#bank-results');
  const countEl = main.querySelector('#bank-count');
  const clearBtn = main.querySelector('#bank-search-clear');
  if (!container) return;
  if (clearBtn) clearBtn.hidden = !bankQuery.length;

  const list = getFilteredBankQuestions();
  if (countEl) countEl.textContent = `Hiển thị ${list.length} / ${canonicalQuestions.length} câu hỏi không trùng`;

  if (!list.length) {
    container.innerHTML = `<div class="panel empty" style="max-width:960px;"><p style="margin:0;">Không tìm thấy câu nào khớp bộ lọc hiện tại.</p></div>`;
    return;
  }

  container.innerHTML = `<div class="bank-list">${list.map(({ q, num }) => {
    const topic = topicById.get(q.topic);
    return `<article class="bank-item">
      <div class="bank-item-head">
        <span class="badge badge-gray">Câu ${num}</span>
        ${topic ? `<span class="badge badge-green">${escapeText(topic.title)}</span>` : ''}
        <span class="badge badge-blue">${escapeText(q.sourceLabel)}</span>
      </div>
      <h3>${escapeText(q.title || q.prompt)}</h3>
      ${q.title ? `<p class="bank-item-prompt">${escapeText(q.prompt)}</p>` : ''}
      <div class="result-choices">
        ${q.choices.map((txt, ci) => {
          const isAns = q.answer.includes(ci);
          return `<div class="rc-opt ${isAns ? 'good' : ''}"><strong>${letters[ci]}.</strong> <span class="rc-opt-text">${escapeText(txt)}</span>${isAns ? '<span class="choice-tag tag-good">✓ Đáp án đúng</span>' : ''}</div>`;
        }).join('')}
      </div>
      ${bankShowExplain ? renderExplanationList(q.canonId) : ''}
    </article>`;
  }).join('')}</div>`;
}

function renderQuestionBank() {
  const activeTopics = TOPICS.filter(t => canonicalQuestions.some(q => q.topic === t.id));

  main.innerHTML = `<section class="inner-view">
    <div class="page-head">
      <div>
        <h1>Danh sách câu hỏi &amp; đáp án</h1>
        <p class="lead-sub">Tổng hợp đầy đủ ${canonicalQuestions.length} câu không trùng từ Bộ Tổng hợp, hiển thị nguyên văn kèm đáp án đúng.</p>
      </div>
      ${btn('Luyện Bộ Tổng hợp', 'start-deck', 'primary', 'data-deck="tong-hop"')}
    </div>

    <div class="bank-toolbar">
      <div class="bank-search-wrap">
        <input id="bank-search" class="bank-search" type="search" value="${escapeText(bankQuery)}" placeholder="Tìm câu hỏi, từ khóa, đáp án..." aria-label="Tìm kiếm câu hỏi và đáp án">
        <button type="button" id="bank-search-clear" class="bank-search-clear" data-action="bank-clear-search" aria-label="Xóa từ khóa" ${bankQuery ? '' : 'hidden'}>×</button>
      </div>
      <select id="bank-topic" class="bank-select" aria-label="Lọc theo chủ đề">
        <option value="all" ${bankTopic === 'all' ? 'selected' : ''}>Tất cả chủ đề (${canonicalQuestions.length})</option>
        ${activeTopics.map(t => {
          const cnt = canonicalQuestions.filter(q => q.topic === t.id).length;
          return `<option value="${escapeText(t.id)}" ${bankTopic === t.id ? 'selected' : ''}>${escapeText(t.title)} (${cnt})</option>`;
        }).join('')}
      </select>
    </div>

    <div class="bank-subbar">
      <span id="bank-count" class="bank-count"></span>
      <button type="button" class="btn ${bankShowExplain ? 'btn-primary' : 'btn-soft'} btn-sm" data-action="toggle-bank-explain" aria-pressed="${bankShowExplain}">${bankShowExplain ? 'Giải thích ngắn: Bật' : 'Giải thích ngắn: Tắt'}</button>
    </div>

    <div id="bank-results"></div>
  </section>`;

  renderBankResults();
}

function filterRecordsByDeck(records, deckKey) {
  if (deckKey === 'all') return records;
  if (deckKey === 'other') return records.filter(h => !['chuan', 'bo-sung', 'tong-hop'].includes(h.deckId));
  return records.filter(h => h.deckId === deckKey);
}

function renderTrendLineChart(records) {
  const recent = records.slice(0, 20).reverse();
  if (!recent.length) return '<div class="chart-empty">Chưa có dữ liệu. Hoàn thành một bài để xem xu hướng điểm số!</div>';
  const W = 720, H = 220, padL = 42, padR = 26, padT = 28, padB = 34;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const xAt = idx => recent.length === 1 ? padL + innerW / 2 : padL + (idx * innerW) / (recent.length - 1);
  const yAt = pct => padT + innerH - (Math.max(0, Math.min(100, pct)) / 100) * innerH;

  const pts = recent.map((r, i) => {
    const pct = percent(r.correct, r.total);
    const d = new Date(r.at);
    const dateLbl = `${d.getDate()}/${d.getMonth() + 1}`;
    return { x: xAt(i), y: yAt(pct), pct, label: dateLbl, title: `${r.title}: ${r.correct}/${r.total} (${pct}%)` };
  });

  const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = pts.length > 1
    ? `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${(padT + innerH).toFixed(1)} L${pts[0].x.toFixed(1)},${(padT + innerH).toFixed(1)} Z`
    : '';
  const dotColor = pct => pct >= 80 ? '#16a34a' : pct >= 60 ? '#d97706' : '#dc2626';

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ đường xu hướng điểm số">
    <defs>
      <linearGradient id="trendAreaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#16a34a" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#16a34a" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    ${[0, 50, 80, 100].map(v => {
      const y = yAt(v).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--chart-grid)" stroke-dasharray="${v === 0 ? '' : '4 4'}" stroke-width="1"/>
              <text x="${padL - 8}" y="${(Number(y) + 4).toFixed(1)}" text-anchor="end" fill="var(--chart-text)" font-size="11" font-weight="600">${v}%</text>`;
    }).join('')}
    ${areaPath ? `<path d="${areaPath}" fill="url(#trendAreaGrad)"/>` : ''}
    ${pts.length > 1 ? `<path d="${linePath}" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
    ${pts.map(p => `<g>
      <title>${escapeText(p.title)}</title>
      <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5.5" fill="${dotColor(p.pct)}" stroke="#fff" stroke-width="2"/>
      <text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" fill="var(--chart-text)" font-size="11" font-weight="700">${p.pct}%</text>
      <text x="${p.x.toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="var(--chart-text)" font-size="10.5">${p.label}</text>
    </g>`).join('')}
  </svg>`;
}

function renderDonutChart(correct, wrong, skipped) {
  const total = correct + wrong + skipped;
  if (!total) return '<div class="chart-empty">Chưa có câu nào được thống kê.</div>';
  const r = 64;
  const C = 2 * Math.PI * r;
  const segs = [
    { label: 'Đúng', val: correct, color: '#16a34a' },
    { label: 'Sai', val: wrong, color: '#dc2626' },
    { label: 'Bỏ qua', val: skipped, color: '#94a3b8' },
  ].filter(s => s.val > 0);
  let offset = 0;
  const pctOk = percent(correct, total);

  return `<div class="donut-wrap">
    <svg class="donut-svg" viewBox="0 0 180 180" role="img" aria-label="Biểu đồ tròn tỷ lệ đúng sai bỏ qua">
      <circle cx="90" cy="90" r="${r}" fill="none" stroke="var(--chart-ring-bg)" stroke-width="24"/>
      ${segs.map(s => {
        const len = (s.val / total) * C;
        const dash = `${len.toFixed(2)} ${C.toFixed(2)}`;
        const dOff = (-offset).toFixed(2);
        offset += len;
        return `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${s.color}" stroke-width="24" stroke-dasharray="${dash}" stroke-dashoffset="${dOff}" transform="rotate(-90 90 90)"><title>${s.label}: ${s.val} (${percent(s.val, total)}%)</title></circle>`;
      }).join('')}
      <text x="90" y="88" text-anchor="middle" fill="var(--ink)" font-size="28" font-weight="800">${pctOk}%</text>
      <text x="90" y="109" text-anchor="middle" fill="var(--chart-text)" font-size="12" font-weight="600">chính xác</text>
    </svg>
    <div class="donut-legend">
      <div class="legend-row"><span class="legend-dot" style="background:#16a34a"></span><span>Đúng</span><span class="legend-val">${correct} (${percent(correct, total)}%)</span></div>
      <div class="legend-row"><span class="legend-dot" style="background:#dc2626"></span><span>Sai</span><span class="legend-val">${wrong} (${percent(wrong, total)}%)</span></div>
      <div class="legend-row"><span class="legend-dot" style="background:#94a3b8"></span><span>Bỏ qua</span><span class="legend-val">${skipped} (${percent(skipped, total)}%)</span></div>
    </div>
  </div>`;
}

function renderDailyBarChart(records) {
  if (!records.length) return '<div class="chart-empty">Chưa có dữ liệu theo ngày.</div>';
  const byDay = new Map();
  for (const r of records) {
    const d = new Date(r.at);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const lbl = `${d.getDate()}/${d.getMonth() + 1}`;
    if (!byDay.has(key)) byDay.set(key, { key, lbl, ok: 0, bad: 0 });
    const entry = byDay.get(key);
    entry.ok += r.correct || 0;
    entry.bad += r.wrong || 0;
  }
  const days = [...byDay.values()].sort((a, b) => a.key.localeCompare(b.key)).slice(-10);
  const maxVal = Math.max(1, ...days.map(d => d.ok + d.bad));
  const W = 540, H = 210, padL = 34, padR = 16, padT = 26, padB = 34;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const slotW = innerW / days.length;
  const barW = Math.min(38, slotW * 0.62);

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ cột số câu làm theo ngày">
    ${[0, 0.5, 1].map(f => {
      const y = (padT + innerH - f * innerH).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--chart-grid)" stroke-dasharray="${f === 0 ? '' : '4 4'}" stroke-width="1"/>
              <text x="${padL - 7}" y="${(Number(y) + 4).toFixed(1)}" text-anchor="end" fill="var(--chart-text)" font-size="10.5">${Math.round(f * maxVal)}</text>`;
    }).join('')}
    ${days.map((d, i) => {
      const total = d.ok + d.bad;
      const cx = padL + i * slotW + slotW / 2;
      const x = cx - barW / 2;
      const okH = (d.ok / maxVal) * innerH;
      const badH = (d.bad / maxVal) * innerH;
      const okY = padT + innerH - okH;
      const badY = okY - badH;
      return `<g>
        <title>${d.lbl}: ${d.ok} đúng, ${d.bad} sai (tổng ${total})</title>
        ${d.ok ? `<rect x="${x.toFixed(1)}" y="${okY.toFixed(1)}" width="${barW.toFixed(1)}" height="${okH.toFixed(1)}" rx="4" fill="#16a34a"/>` : ''}
        ${d.bad ? `<rect x="${x.toFixed(1)}" y="${badY.toFixed(1)}" width="${barW.toFixed(1)}" height="${badH.toFixed(1)}" rx="4" fill="#dc2626"/>` : ''}
        <text x="${cx.toFixed(1)}" y="${(badY - 6).toFixed(1)}" text-anchor="middle" fill="var(--chart-text)" font-size="11" font-weight="700">${total}</text>
        <text x="${cx.toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="var(--chart-text)" font-size="10.5">${d.lbl}</text>
      </g>`;
    }).join('')}
  </svg>`;
}

function renderTopicMasterySection(records) {
  const agg = new Map();
  for (const r of records) {
    for (const [id, picked] of (r.items || [])) {
      const q = byId.get(id);
      if (!q || !picked?.length) continue;
      const tid = q.topic || 'other';
      if (!agg.has(tid)) agg.set(tid, { tid, ok: 0, total: 0 });
      const entry = agg.get(tid);
      entry.total++;
      if (matches(picked, q.answer)) entry.ok++;
    }
  }
  const rows = [...agg.values()].map(a => {
    const t = topicById.get(a.tid);
    const pct = percent(a.ok, a.total);
    return { ...a, title: t ? t.title : a.tid, pct };
  }).sort((a, b) => a.pct - b.pct || b.total - a.total);

  if (!rows.length) return '<div class="chart-empty">Chưa có dữ liệu theo chủ đề. Hãy làm ít nhất 1 bài luyện tập hoặc thi thử nhé!</div>';

  const weak = rows.filter(r => r.pct < 80).slice(0, 3);
  const deckForWeak = statsDeckFilter === 'bo-sung' ? 'bo-sung' : 'chuan';

  return `<div class="topic-bar-list">
    ${rows.map(r => {
      const cls = r.pct >= 80 ? 'good' : r.pct >= 60 ? 'mid' : 'bad';
      return `<div class="topic-bar-row">
        <span class="topic-bar-name" title="${escapeText(r.title)}">${escapeText(r.title)}</span>
        <div class="topic-bar-track"><div class="topic-bar-fill ${cls}" style="width:${r.pct}%"></div></div>
        <span class="topic-bar-stat">${r.pct}% (${r.ok}/${r.total})</span>
      </div>`;
    }).join('')}
  </div>
  ${weak.length ? `<div class="weak-topics-box">
    <h3>⚠ Chủ đề cần ôn thêm (&lt; 80%)</h3>
    <div class="weak-topics-list">
      ${weak.map(r => btn(`${r.title} (${r.pct}%)`, 'start-topic', 'danger-soft btn-sm', `data-deck="${deckForWeak}" data-topic="${escapeText(r.tid)}"`)).join('')}
    </div>
  </div>` : ''}`;
}

function renderStats() {
  const recs = filterRecordsByDeck(data.history, statsDeckFilter);
  const totalSessions = recs.length;
  const activeDraftCount = Object.values(data.drafts).filter(isValidDraft).length;
  const totalCorrect = recs.reduce((s, r) => s + (r.correct || 0), 0);
  const totalWrong = recs.reduce((s, r) => s + (r.wrong || 0), 0);
  const totalSkipped = recs.reduce((s, r) => s + (r.skipped || 0), 0);
  const totalAnswered = totalCorrect + totalWrong;
  const totalQuestions = totalAnswered + totalSkipped;
  const avgPct = totalSessions ? percent(totalCorrect, totalQuestions) : 0;
  const totalSec = recs.reduce((s, r) => s + (r.durationSec || 0), 0);
  const avgSecPerQ = totalAnswered ? Math.round(totalSec / totalAnswered) : 0;

  let deltaHtml = '';
  if (recs.length >= 2) {
    const mid = Math.floor(recs.length / 2);
    const newer = recs.slice(0, mid);
    const older = recs.slice(mid);
    const newerPct = percent(newer.reduce((s, r) => s + r.correct, 0), newer.reduce((s, r) => s + r.total, 0));
    const olderPct = percent(older.reduce((s, r) => s + r.correct, 0), older.reduce((s, r) => s + r.total, 0));
    const diff = newerPct - olderPct;
    if (diff !== 0) {
      deltaHtml = `<span class="kpi-delta ${diff > 0 ? 'up' : 'down'}">${diff > 0 ? `↑ +${diff}%` : `↓ ${diff}%`}</span>`;
    }
  }

  main.innerHTML = `<section class="inner-view">
    <div class="page-head">
      <div>
        <h1>Thống kê học tập</h1>
        <p class="lead-sub">Theo dõi xu hướng điểm số, tốc độ làm bài và những chủ đề cần ưu tiên ôn lại.</p>
      </div>
      <a class="btn btn-secondary" href="#lich-su">Xem lịch sử (${data.history.length})</a>
    </div>

    <div class="filter-bar" style="max-width:none;margin-top:8px;">
      <div class="filter-chips" role="group" aria-label="Lọc thống kê theo bộ câu hỏi">
        ${[['all', 'Tất cả'], ['chuan', 'Bộ Chuẩn'], ['bo-sung', 'Bộ Bổ sung'], ['tong-hop', 'Bộ Tổng hợp'], ['other', 'Khác']].map(([val, lbl]) =>
          `<button type="button" class="chip ${statsDeckFilter === val ? 'active' : ''}" data-action="stats-filter-deck" data-value="${val}">${lbl}</button>`
        ).join('')}
      </div>
    </div>

    <div class="stats-kpis">
      <div class="kpi-card">
        <span class="kpi-label">Số lần hoàn thành</span>
        <strong class="kpi-val">${totalSessions}</strong>
        <span class="kpi-sub">${activeDraftCount ? `${activeDraftCount} phần đang làm dở` : 'Không có bài dở'}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Tỷ lệ chính xác TB</span>
        <strong class="kpi-val">${totalSessions ? `${avgPct}%` : '—'}</strong>
        <span class="kpi-sub">${deltaHtml || (totalSessions ? 'Qua tất cả bài lọc' : 'Chưa có dữ liệu')}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Tổng câu đã làm</span>
        <strong class="kpi-val">${totalAnswered}</strong>
        <span class="kpi-sub">${totalCorrect} đúng · ${totalWrong} sai · ${totalSkipped} bỏ qua</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Tổng thời gian ôn</span>
        <strong class="kpi-val">${totalSec ? formatDuration(totalSec) : '0s'}</strong>
        <span class="kpi-sub">${avgSecPerQ ? `TB ~${avgSecPerQ}s / câu` : 'Tính theo thời gian thực'}</span>
      </div>
    </div>

    <div class="stats-grid">
      <article class="chart-card chart-card-wide">
        <div class="chart-head">
          <h2>Xu hướng điểm số (tối đa 20 lần gần nhất)</h2>
          <span>Xanh ≥ 80% · Vàng 60–79% · Đỏ &lt; 60%</span>
        </div>
        ${renderTrendLineChart(recs)}
      </article>

      <article class="chart-card">
        <div class="chart-head">
          <h2>Tỷ lệ Đúng / Sai / Bỏ qua</h2>
          <span>Tổng hợp ${totalQuestions} lượt câu</span>
        </div>
        ${renderDonutChart(totalCorrect, totalWrong, totalSkipped)}
      </article>

      <article class="chart-card">
        <div class="chart-head">
          <h2>Số câu làm theo ngày</h2>
          <span>Xanh = đúng · Đỏ = sai</span>
        </div>
        ${renderDailyBarChart(recs)}
      </article>

      <article class="chart-card chart-card-wide">
        <div class="chart-head">
          <h2>Độ thành thạo theo Chủ đề</h2>
          <span>Sắp xếp từ yếu nhất đến vững nhất</span>
        </div>
        ${renderTopicMasterySection(recs)}
      </article>
    </div>
  </section>`;
}

function renderHistoryList() {
  let list = filterRecordsByDeck(data.history, historyDeckFilter);
  const deckTopics = (historyDeckFilter === 'chuan' || historyDeckFilter === 'bo-sung')
    ? TOPICS.filter(t => list.some(h => h.topicId === t.id))
    : [];
  if (historyTopicFilter !== 'all' && deckTopics.length) {
    list = list.filter(h => h.topicId === historyTopicFilter);
  }
  const starredCount = data.history.filter(h => h.starred).length;
  if (historyOnlyStarred) {
    list = list.filter(h => h.starred);
  }

  main.innerHTML = `<section class="inner-view">
    <div class="page-head">
      <div>
        <h1>Lịch sử làm bài</h1>
        <p class="lead-sub">${data.history.length ? `Đã lưu ${data.history.length} lần làm trên trình duyệt này. Mỗi bộ &amp; chủ đề được lưu tiến độ riêng, có thể xóa từng mục hoặc xóa tất cả.` : 'Mỗi lần hoàn thành bài luyện hoặc thi thử sẽ được lưu tự động tại đây.'}</p>
      </div>
      ${data.history.length ? btn('Xóa tất cả lịch sử', 'clear-history', 'danger-soft') : ''}
    </div>

    ${data.history.length ? `<div class="history-toolbar">
      <div class="filter-chips" role="group" aria-label="Lọc lịch sử theo bộ câu hỏi">
        ${[['all', 'Tất cả'], ['chuan', 'Bộ Chuẩn'], ['bo-sung', 'Bộ Bổ sung'], ['tong-hop', 'Bộ Tổng hợp'], ['other', 'Khác']].map(([val, lbl]) =>
          `<button type="button" class="chip ${historyDeckFilter === val ? 'active' : ''}" data-action="history-filter-deck" data-value="${val}">${lbl}</button>`
        ).join('')}
        <button type="button" class="chip chip-gold ${historyOnlyStarred ? 'active' : ''}" data-action="history-filter-star" aria-pressed="${historyOnlyStarred}">★ Đã đánh dấu (${starredCount})</button>
      </div>
      ${deckTopics.length ? `<select id="history-topic" class="bank-select" aria-label="Lọc theo chủ đề">
        <option value="all" ${historyTopicFilter === 'all' ? 'selected' : ''}>Tất cả chủ đề</option>
        ${deckTopics.map(t => `<option value="${escapeText(t.id)}" ${historyTopicFilter === t.id ? 'selected' : ''}>${escapeText(t.title)}</option>`).join('')}
      </select>` : ''}
    </div>` : ''}

    ${data.history.length ? `<div class="history-results">
      ${list.length ? `<div class="history-list">
      ${list.map(h => {
        const pct = percent(h.correct, h.total);
        const dur = formatDuration(h.durationSec);
        return `<article class="history-card ${h.starred ? 'is-starred' : ''}">
          <button type="button" class="history-star-btn ${h.starred ? 'is-on' : ''}" data-action="toggle-history-star" data-history-id="${escapeText(h.id)}" aria-pressed="${Boolean(h.starred)}" title="${h.starred ? 'Bỏ đánh dấu bài này' : 'Đánh dấu bài này'}" aria-label="${h.starred ? 'Bỏ đánh dấu bài này' : 'Đánh dấu bài này'}">${h.starred ? '★' : '☆'}</button>
          <div class="history-main" data-action="open-history" data-history-id="${escapeText(h.id)}" tabindex="0" role="link" aria-label="Xem lại ${escapeText(h.title)}">
            <div class="history-title-row">
              <h3>${escapeText(h.title)}</h3>
              <span class="badge ${h.mode === 'exam' ? 'badge-sand' : 'badge-green'}">${h.mode === 'exam' ? 'Thi thử' : 'Luyện tập'}</span>
              <span class="badge badge-gray">${h.shuffled ? 'Trộn' : 'Gốc'}</span>
            </div>
            <div class="history-meta">
              <span class="history-score-pill ${pct < 60 ? 'low' : ''}">${h.correct}/${h.total} (${pct}%)</span>
              <span>Đúng: ${h.correct} · Sai: <strong class="${h.wrong ? 'bad-text' : ''}">${h.wrong}</strong> · Bỏ qua: ${h.skipped}</span>
              <span>${formatTime(h.at)}${dur ? ` · ⏱ ${dur}` : ''}</span>
            </div>
          </div>
          <div class="history-actions">
            <a class="btn btn-secondary btn-sm" href="#lich-su/${escapeText(h.id)}">Xem lại</a>
            ${h.wrong ? btn(`Làm lại câu sai (${h.wrong})`, 'retry-wrong', 'danger-soft btn-sm', `data-history-id="${escapeText(h.id)}"`) : ''}
            ${btn('Làm lại bộ', 'retry-all', 'soft btn-sm', `data-history-id="${escapeText(h.id)}"`)}
            ${btn('Xóa', 'delete-history', 'danger-soft btn-sm', `data-history-id="${escapeText(h.id)}" aria-label="Xóa lần làm này"`)}
          </div>
        </article>`;
      }).join('')}
      </div>` : `<div class="panel empty" style="max-width:920px;margin-top:12px;"><p style="margin:0;">Không có lần làm nào khớp bộ lọc hiện tại.</p></div>`}
    </div>` : `<div class="panel empty">
          <span class="icon" aria-hidden="true">◷</span>
          <h2>Chưa có lịch sử làm bài</h2>
          <p>Hãy hoàn thành một bài luyện tập hoặc thi thử để bắt đầu lưu lịch sử.</p>
          <a class="btn btn-primary" href="#bo-cau-hoi">Chọn bộ câu hỏi</a>
        </div>`}
  </section>`;
}

function renderMistakes() {
  const wrong = wrongQuestions();
  const mistDraft = getDraft('mistakes');
  const mp = mistDraft ? draftProgress(mistDraft) : null;
  main.innerHTML = `<section class="inner-view">
    <div class="page-head">
      <div>
        <h1>Câu sai cần ôn lại</h1>
        <p class="lead-sub">${wrong.length ? `Hiện có ${wrong.length} câu trả lời sai ở lần làm gần nhất.` : 'Những câu bạn trả lời sai sẽ tự động xuất hiện ở đây.'}</p>
      </div>
      ${wrong.length || mp ? `<div class="topic-hero-actions">
        ${btn(mp ? `▶ Tiếp tục (${mp.done}/${mp.total})` : `Luyện lại tất cả (${wrong.length})`, 'practice-mistakes', 'primary')}
        ${mp ? btn('× Hủy', 'discard-draft', 'danger-soft btn-sm', 'data-scope="mistakes" title="Hủy bài đang làm dở"') : ''}
      </div>` : ''}
    </div>

    ${wrong.length ? `
      <div class="mode-bar">
        ${renderShuffleToggle()}
        ${renderPracticeModeToggle()}
      </div>
      <div class="panel missed">
        <div class="missed-list">
          ${wrong.map((q, i) => {
            const topic = topicById.get(q.topic);
            return `<article class="missed-row">
              <div class="missed-row-title">${i + 1}. ${escapeText(q.title || q.prompt)}</div>
              ${q.title ? `<p class="bank-item-prompt" style="margin:0;">${escapeText(q.prompt)}</p>` : ''}
              <div class="missed-row-meta">
                <span class="badge badge-gray">${escapeText(q.sourceLabel)}</span>
                ${topic ? `<span class="badge badge-green">${escapeText(topic.title)}</span>` : ''}
              </div>
              <div class="result-choices">
                ${q.choices.map((txt, ci) => {
                  const isAns = q.answer.includes(ci);
                  return `<div class="rc-opt ${isAns ? 'good' : ''}"><strong>${letters[ci]}.</strong> <span class="rc-opt-text">${escapeText(txt)}</span>${isAns ? '<span class="choice-tag tag-good">✓ Đáp án đúng</span>' : ''}</div>`;
                }).join('')}
              </div>
              ${renderExplanationList(q.canonId)}
            </article>`;
          }).join('')}
        </div>
      </div>`
    : `<div class="panel empty">
        <span class="icon" aria-hidden="true">✓</span>
        <h2>Tuyệt vời, chưa có câu sai!</h2>
        <p>Chọn một bộ câu hỏi để tiếp tục ôn luyện.</p>
        <a class="btn btn-primary" href="#bo-cau-hoi">Chọn bộ câu hỏi</a>
      </div>`}
  </section>`;
}

function retryFromHistory(historyId, kind) {
  const rec = data.history.find(h => h.id === historyId);
  if (!rec) return;
  const scopeKey = `retry:${rec.id}:${kind}`;
  openOrResumeScope(scopeKey, () => {
    let qs = [];
    let title = rec.title;
    if (kind === 'wrong') {
      qs = rec.items
        .filter(([id, picked]) => {
          const q = byId.get(id);
          return q && picked.length > 0 && !matches(picked, q.answer);
        })
        .map(([id]) => byId.get(id));
      title = `Câu sai · ${rec.title}`;
    } else if (kind === 'bookmarked') {
      const bmSet = new Set(rec.bookmarkedIds || []);
      qs = rec.items
        .filter(([id]) => bmSet.has(id))
        .map(([id]) => byId.get(id))
        .filter(Boolean);
      title = `Đánh dấu · ${rec.title}`;
    } else if (kind === 'wrong-skip') {
      qs = rec.items
        .filter(([id, picked]) => {
          const q = byId.get(id);
          return q && (picked.length === 0 || !matches(picked, q.answer));
        })
        .map(([id]) => byId.get(id));
      title = `Sai & bỏ qua · ${rec.title}`;
    } else {
      qs = rec.items.map(([id]) => byId.get(id)).filter(Boolean);
    }
    if (!qs.length) return;
    buildSession(qs, {
      scopeKey,
      mode: rec.isAdaptiveAI ? 'practice' : data.prefs.practiceMode,
      isAdaptiveAI: Boolean(rec.isAdaptiveAI),
      aiReasons: rec.aiReasons || null,
      title,
      deckId: rec.deckId,
      topicId: rec.topicId,
      shuffle: data.prefs.shuffle,
    });
  });
}

// Event delegation
main.addEventListener('click', event => {
  const target = event.target.closest('[data-action]');
  if (!target || target.disabled) return;
  const action = target.dataset.action;

  switch (action) {
    case 'resume': {
      const sk = target.dataset.scope || getMostRecentDraft()?.scopeKey;
      const d = getDraft(sk);
      if (!d) break;
      openOrResumeScope(sk, () => {
        if (d.isAdaptiveAI) {
          const deck = deckById.get(d.deckId || 'tong-hop') || tongHopDeck;
          const pool = deck.questionIds.map(id => byId.get(id)).filter(Boolean);
          const { questions, reasonsById } = AdaptiveRL.selectQuestions(pool, d.ids.length || 30);
          buildSession(questions, {
            scopeKey: sk,
            mode: 'practice',
            isAdaptiveAI: true,
            aiReasons: reasonsById,
            title: `Thi thử AI · ${deck.title} (${questions.length} câu)`,
            deckId: deck.id,
            shuffle: data.prefs.shuffle,
          });
        } else if (d.topicId && d.deckId) {
          const deck = deckById.get(d.deckId);
          const qs = deck ? deck.questionIds.map(id => byId.get(id)).filter(q => q && q.topic === d.topicId) : d.ids.map(id => byId.get(id)).filter(Boolean);
          buildSession(qs, { scopeKey: sk, mode: data.prefs.practiceMode, title: d.title, deckId: d.deckId, topicId: d.topicId });
        } else if (d.deckId && deckById.has(d.deckId)) {
          const deck = deckById.get(d.deckId);
          const qs = deck.questionIds.map(id => byId.get(id)).filter(Boolean);
          buildSession(qs, { scopeKey: sk, mode: data.prefs.practiceMode, title: d.title, deckId: d.deckId, topicId: null });
        } else {
          const qs = d.ids.map(id => byId.get(id)).filter(Boolean);
          buildSession(qs, { scopeKey: sk, mode: data.prefs.practiceMode, title: d.title, deckId: d.deckId, topicId: d.topicId });
        }
      });
      break;
    }
    case 'open-deck-history':
      historyDeckFilter = target.dataset.deck || 'all';
      historyTopicFilter = 'all';
      go('lich-su');
      break;
    case 'history-filter-deck': {
      const prevY = window.scrollY;
      isRestoringScroll = true;
      historyDeckFilter = target.dataset.value || 'all';
      historyTopicFilter = 'all';
      renderHistoryList();
      restoreScrollTo(prevY);
      break;
    }
    case 'history-filter-star': {
      const prevY = window.scrollY;
      isRestoringScroll = true;
      historyOnlyStarred = !historyOnlyStarred;
      renderHistoryList();
      restoreScrollTo(prevY);
      break;
    }
    case 'toggle-history-star': {
      const id = target.dataset.historyId;
      const rec = data.history.find(h => h.id === id);
      if (!rec) break;
      const prevY = window.scrollY;
      isRestoringScroll = true;
      rec.starred = !rec.starred;
      save();
      const route = parseRoute();
      if (route.name === 'ket-qua' || (route.name === 'lich-su' && route.param)) {
        renderReport(rec, route.name === 'ket-qua');
      } else {
        renderHistoryList();
      }
      restoreScrollTo(prevY);
      break;
    }
    case 'stats-filter-deck': {
      const prevY = window.scrollY;
      isRestoringScroll = true;
      statsDeckFilter = target.dataset.value || 'all';
      renderStats();
      restoreScrollTo(prevY);
      break;
    }
    case 'set-shuffle':
      data.prefs.shuffle = target.dataset.value === 'true';
      save();
      render({ preserveScroll: true });
      break;
    case 'set-mode':
      data.prefs.practiceMode = target.dataset.value === 'exam' ? 'exam' : 'practice';
      save();
      render({ preserveScroll: true });
      break;
    case 'discard-draft':
      event.stopPropagation();
      discardDraft(target.dataset.scope);
      break;
    case 'start-ai-exam': {
      const deckId = target.dataset.deck || 'tong-hop';
      const deck = deckById.get(deckId) || tongHopDeck;
      const pool = deck.questionIds.map(id => byId.get(id)).filter(Boolean);
      const { questions, reasonsById } = AdaptiveRL.selectQuestions(pool, 30);
      buildSession(questions, {
        scopeKey: 'exam-ai',
        mode: 'practice',
        isAdaptiveAI: true,
        aiReasons: reasonsById,
        title: `Thi thử AI · ${deck.title} (${questions.length} câu)`,
        deckId: deck.id,
        shuffle: data.prefs.shuffle,
      });
      break;
    }
    case 'start-deck':
      startDeck(target.dataset.deck);
      break;
    case 'start-topic':
      startTopic(target.dataset.deck, target.dataset.topic);
      break;
    case 'open-exam':
      main.querySelector('#exam-dialog')?.showModal();
      break;
    case 'close-dialog':
      main.querySelector('#exam-dialog')?.close();
      break;
    case 'practice-mistakes':
      openOrResumeScope('mistakes', () => {
        buildSession(wrongQuestions(), { scopeKey: 'mistakes', mode: data.prefs.practiceMode, title: 'Ôn lại câu sai' });
      });
      break;
    case 'retry-wrong':
      retryFromHistory(target.dataset.historyId, 'wrong');
      break;
    case 'toggle-bookmark': {
      if (!quiz) break;
      const id = quiz.ids[quiz.index];
      const prevY = window.scrollY;
      isRestoringScroll = true;
      if (!quiz.bookmarked || typeof quiz.bookmarked !== 'object') quiz.bookmarked = {};
      if (quiz.bookmarked[id]) delete quiz.bookmarked[id];
      else quiz.bookmarked[id] = true;
      save();
      renderQuiz();
      restoreScrollTo(prevY);
      break;
    }
    case 'retry-bookmarked':
      retryFromHistory(target.dataset.historyId, 'bookmarked');
      break;
    case 'retry-wrong-skip':
      retryFromHistory(target.dataset.historyId, 'wrong-skip');
      break;
    case 'retry-all':
      retryFromHistory(target.dataset.historyId, 'all');
      break;
    case 'open-history':
      go(`lich-su/${target.dataset.historyId}`);
      break;
    case 'delete-history': {
      const id = target.dataset.historyId;
      if (!window.confirm('Xóa mục lịch sử này?')) break;
      const prevY = window.scrollY;
      isRestoringScroll = true;
      data.history = data.history.filter(h => h.id !== id);
      if (lastResultId === id) lastResultId = data.history[0]?.id ?? null;
      save();
      renderHistoryList();
      updateNav('lich-su');
      restoreScrollTo(prevY);
      break;
    }
    case 'delete-history-detail': {
      const id = target.dataset.historyId;
      if (!window.confirm('Xóa lần làm này khỏi lịch sử?')) break;
      data.history = data.history.filter(h => h.id !== id);
      if (lastResultId === id) lastResultId = data.history[0]?.id ?? null;
      save();
      go('lich-su');
      break;
    }
    case 'clear-history':
      if (!window.confirm('Xóa toàn bộ lịch sử làm bài trên trình duyệt này?')) break;
      data.history = [];
      lastResultId = null;
      save();
      renderHistoryList();
      updateNav('lich-su');
      break;
    case 'filter-report': {
      const prevY = window.scrollY;
      isRestoringScroll = true;
      reportFilter = target.dataset.filter || 'all';
      const route = parseRoute();
      const rec = data.history.find(h => h.id === (route.param || lastResultId));
      if (rec) renderReport(rec, route.name === 'ket-qua');
      restoreScrollTo(prevY);
      break;
    }
    case 'bank-clear-search': {
      bankQuery = '';
      const input = main.querySelector('#bank-search');
      if (input) {
        input.value = '';
        input.focus();
      }
      renderBankResults();
      break;
    }
    case 'toggle-bank-explain': {
      const prevY = window.scrollY;
      isRestoringScroll = true;
      bankShowExplain = !bankShowExplain;
      renderQuestionBank();
      restoreScrollTo(prevY);
      break;
    }
    case 'jump':
      setIndex(Number(target.dataset.index));
      break;
    case 'previous':
      setIndex(quiz.index - 1);
      break;
    case 'next':
      setIndex(quiz.index + 1);
      break;
    case 'check':
      checkAnswer();
      break;
    case 'finish':
      finish();
      break;
  }
});

main.addEventListener('keydown', event => {
  if (event.key === 'Enter' && event.target.dataset?.action === 'open-history') {
    go(`lich-su/${event.target.dataset.historyId}`);
  } else if ((event.key === 'Enter' || event.key === ' ') && event.target.dataset?.action === 'start-topic') {
    event.preventDefault();
    startTopic(event.target.dataset.deck, event.target.dataset.topic);
  }
});

main.addEventListener('input', event => {
  if (event.target.id !== 'bank-search') return;
  bankQuery = event.target.value;
  clearTimeout(bankSearchTimer);
  bankSearchTimer = setTimeout(renderBankResults, 100);
});

main.addEventListener('change', event => {
  if (event.target.id === 'bank-topic') {
    bankTopic = event.target.value || 'all';
    renderBankResults();
    return;
  }
  if (event.target.id === 'history-topic') {
    const prevY = window.scrollY;
    isRestoringScroll = true;
    historyTopicFilter = event.target.value || 'all';
    renderHistoryList();
    restoreScrollTo(prevY);
    return;
  }
  if (event.target.name !== 'choice' || !quiz) return;
  const id = quiz.ids[quiz.index];
  quiz.picks[id] = [...main.querySelectorAll('input[name="choice"]:checked')].map(input => Number(input.value));
  save();
  const q = byId.get(id);
  if (quiz.mode === 'practice' && !quiz.checked[id]) {
    if (q && q.answer.length === 1 && quiz.picks[id].length === 1) {
      checkAnswer();
      return;
    }
    const check = main.querySelector('[data-action="check"]');
    if (check) check.disabled = !quiz.picks[id].length;
    return;
  }
  const check = main.querySelector('[data-action="check"]');
  if (check) check.disabled = !quiz.picks[id].length;
  if (quiz.mode === 'exam') {
    const count = quiz.ids.filter(qid => quiz.picks[qid]?.length).length;
    main.querySelector('#quiz-tally').textContent = `${count} / ${quiz.ids.length} đã chọn`;
    main.querySelector('#quiz-progress').value = count;
    const mapBtn = main.querySelector(`.question-map [data-index="${quiz.index}"]`);
    if (mapBtn) mapBtn.classList.toggle('done', quiz.picks[id].length > 0);
  }
});

main.addEventListener('submit', event => {
  if (event.target.id !== 'exam-form') return;
  event.preventDefault();
  const fd = new FormData(event.target);
  const deckId = String(fd.get('deckId') || 'tong-hop');
  const strategy = String(fd.get('strategy') || 'rl');
  const deck = deckById.get(deckId) || tongHopDeck;
  const len = Number(fd.get('length') || 0);
  const shuffle = fd.get('shuffle') === 'on';
  const pool = deck.questionIds.map(id => byId.get(id)).filter(Boolean);
  event.target.closest('dialog')?.close();

  if (strategy === 'rl') {
    const targetLen = len > 0 ? len : pool.length;
    const { questions, reasonsById } = AdaptiveRL.selectQuestions(pool, targetLen);
    buildSession(questions, {
      scopeKey: 'exam-ai',
      mode: 'practice',
      isAdaptiveAI: true,
      aiReasons: reasonsById,
      title: `Thi thử AI · ${deck.title} (${questions.length} câu)`,
      deckId: deck.id,
      shuffle,
    });
    return;
  }

  const pickedPool = shuffle ? shuffleArray(pool) : pool;
  const selected = len > 0 ? pickedPool.slice(0, Math.min(len, pickedPool.length)) : pickedPool;
  buildSession(selected, {
    scopeKey: `exam:${deck.id}:${selected.length}`,
    mode: 'exam',
    title: `Thi thử · ${deck.title} (${selected.length} câu)`,
    deckId: deck.id,
    shuffle,
  });
});

function drawArt(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.width = 970;
  canvas.height = 660;
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, 485, 330);
  const isXmas = Boolean(data.prefs.xmas);
  const circle = (x, y, r, color) => {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
  };
  const star4 = (x, y, r, color) => {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x + r * 0.18, y - r * 0.18, x + r, y);
    ctx.quadraticCurveTo(x + r * 0.18, y + r * 0.18, x, y + r);
    ctx.quadraticCurveTo(x - r * 0.18, y + r * 0.18, x - r, y);
    ctx.quadraticCurveTo(x - r * 0.18, y - r * 0.18, x, y - r);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  };
  const path = (points, fill, stroke, width = 1) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (fill) { ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  };
  const rounded = (x, y, w, h, r, color, stroke) => {
    ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = color; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
  };

  if (isXmas) {
    // Festive starry glow behind central gift-wrapped server
    const glow = ctx.createRadialGradient(244, 162, 16, 244, 162, 195);
    glow.addColorStop(0, 'rgba(253, 230, 138, 0.38)');
    glow.addColorStop(0.45, 'rgba(196, 30, 58, 0.16)');
    glow.addColorStop(1, 'rgba(11, 51, 38, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 485, 330);

    // Subtle twinkling stars & snow speckles
    for (const [sx, sy, sr, col] of [
      [58, 52, 8, '#fde68a'], [422, 62, 9, '#fef08a'], [182, 34, 6.5, '#ffffff'],
      [338, 42, 7.5, '#fde68a'], [446, 178, 6, '#bae6fd'], [42, 184, 7, '#fde68a'],
      [296, 274, 6.5, '#ffffff'], [152, 286, 5.5, '#fde68a']
    ]) {
      star4(sx, sy, sr, col);
    }
    for (const [dx, dy, dr] of [
      [92, 42, 2], [148, 58, 1.5], [220, 26, 1.8], [392, 38, 1.7], [438, 118, 2],
      [64, 128, 1.6], [88, 268, 2], [204, 294, 1.7], [362, 278, 1.9], [418, 258, 1.5]
    ]) {
      circle(dx, dy, dr, 'rgba(255, 255, 255, 0.72)');
    }

    // Orbit rings
    for (const r of [0, 1, 2]) {
      ctx.beginPath();
      ctx.ellipse(240, 165, 109 + r * 35, 65 + r * 23, -.23, 0, Math.PI * 2);
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = ['rgba(253,230,138,.58)', 'rgba(186,230,253,.38)', 'rgba(255,255,255,.28)'][r];
      ctx.setLineDash(r === 2 ? [4, 7] : []);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    const nodes = [
      [111, 96, 'server', -0.14], [371, 94, 'stack', 0.13],
      [118, 238, 'link', .12], [376, 221, 'screen', -.1]
    ];
    for (const [x, y] of nodes) {
      const mid = [(240 + x) / 2 + (x < 240 ? 3 : -3), (167 + y) / 2];
      path([[240, 167], [mid[0], mid[1]], [x, y]], null, 'rgba(253, 230, 138, 0.75)', 1.5);
      circle(mid[0], mid[1], 4.5, '#c41e3a');
      circle(mid[0], mid[1], 2.1, '#fde68a');
    }
    // Festive ornament dots along orbits
    for (const [x, y, col] of [
      [74, 171, '#ff4d6d'], [320, 59, '#fde047'], [317, 249, '#4ade80'],
      [430, 144, '#ff4d6d'], [68, 217, '#7dd3fc'], [171, 68, '#fde047'], [239, 262, '#ff4d6d']
    ]) {
      circle(x, y, 5, col);
      circle(x - 1.5, y - 1.5, 1.5, 'rgba(255,255,255,.8)');
    }

    // Snowy node cards
    for (const [x, y, symbol, rotate] of nodes) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotate);
      ctx.shadowColor = 'rgba(0,0,0,.35)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 7;
      rounded(-29, -26, 58, 52, 13, '#ffffff', '#fde68a');
      ctx.shadowColor = 'transparent';
      // Little snow cap on top edge of card
      path([[-27, -21], [-18, -28], [-2, -26], [12, -29], [27, -21], [27, -18], [-27, -18]], '#eef7ff', null);
      if (symbol === 'server') {
        for (const lineY of [-8, 4]) {
          rounded(-13, lineY, 26, 8, 2, '#d5ede0', '#1c7c57');
          circle(-8, lineY + 4, 1.5, lineY < 0 ? '#c41e3a' : '#eab308');
        }
      } else if (symbol === 'stack') {
        for (const lineY of [10, 4, -2]) {
          path([[0, lineY - 9], [14, lineY - 3], [0, lineY + 3], [-14, lineY - 3]], '#fef3c7', '#c41e3a', 1.1);
        }
      } else if (symbol === 'link') {
        path([[-10, 9], [0, -8], [11, 6], [-10, 9]], null, '#156c4a', 1.7);
        for (const [p, q, c] of [[-10, 9, '#c41e3a'], [0, -8, '#eab308'], [11, 6, '#156c4a']]) circle(p, q, 3.8, c);
      } else {
        rounded(-13, -8, 26, 18, 3, '#e9f6ee', '#156c4a');
        path([[-6, 14], [6, 14]], null, '#156c4a', 1.5);
        path([[-7, 4], [-3, -1], [1, 2], [7, -4]], null, '#c41e3a', 1.6);
      }
      ctx.restore();
    }

    // Central gift-wrapped server cube with Santa hat
    ctx.save();
    ctx.translate(240, 158);
    ctx.beginPath();
    ctx.ellipse(0, 72, 58, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)'; ctx.fill();
    // Cube faces
    path([[0, -59], [63, -28], [0, 7], [-63, -28]], '#21835e', '#d6f5e5', 1.2);
    path([[-63, -28], [0, 7], [0, 69], [-63, 34]], '#166146', '#56a985', 1.1);
    path([[0, 7], [63, -28], [63, 34], [0, 69]], '#0f4733', '#3e8d6b', 1.1);
    // Red & gold gift ribbon wrapping the server
    path([[-9, -54], [9, -45], [9, 64], [-9, 55]], '#c41e3a', '#fde68a', 0.9);
    path([[9, -54], [-9, -45], [-9, 64], [9, 55]], null, null, 0);
    // Left-to-right top ribbon stripe
    path([[-36, -42], [-22, -49], [36, -15], [22, -8]], '#c41e3a', '#fde68a', 0.8);
    path([[22, -8], [36, -15], [36, 48], [22, 55]], '#a6162e', '#f5b942', 0.8);
    // Front server slot lights (twinkling Christmas LEDs)
    for (const row of [0, 1, 2]) {
      const v = row * 13;
      path([[-51, -9 + v], [-15, 11 + v], [-15, 18 + v], [-51, -2 + v]], '#0d3b2b', '#4d9c7a', .9);
      circle(-44, -1 + v, 2.2, ['#ff4d6d', '#fde047', '#4ade80'][row]);
      circle(-36, 3 + v, 1.8, ['#fde047', '#7dd3fc', '#ff4d6d'][row]);
    }
    // Snow dusting on right roof edge
    path([[0, -59], [63, -28], [50, -21], [0, -45], [-48, -21], [-63, -28]], 'rgba(255,255,255,0.22)', null);
    // Cute Santa hat perched on top of the cube
    ctx.save();
    ctx.translate(-8, -50);
    ctx.rotate(-0.18);
    path([[-26, 2], [-4, -36], [28, -14], [18, 6]], '#d62839', '#b5172a', 1);
    path([[24, -15], [34, -8], [34, 2]], null, '#b5172a', 6);
    circle(35, 3, 7, '#ffffff');
    rounded(-29, -2, 52, 11, 5.5, '#ffffff', '#e2e8f0');
    ctx.restore();
    ctx.restore();
    return;
  }

  // Mint / dark network illustration (when Noel theme is toggled OFF)
  const isDark = Boolean(data.prefs.dark);
  const glow = ctx.createRadialGradient(247, 168, 15, 247, 168, 190);
  glow.addColorStop(0, isDark ? 'rgba(34, 197, 139, 0.34)' : '#b4deca');
  glow.addColorStop(1, isDark ? 'rgba(13, 27, 42, 0)' : '#d9eee000');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 485, 330);
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 20; col++) {
      const fade = Math.max(0, .29 - Math.hypot((col - 10) / 52, (row - 5.5) / 26));
      circle(44 + col * 20, 49 + row * 20, 1.15, isDark ? `rgba(110, 231, 183, ${fade})` : `rgba(58, 137, 105, ${fade})`);
    }
  }
  for (const r of [0, 1, 2]) {
    ctx.beginPath();
    ctx.ellipse(240, 165, 109 + r * 35, 65 + r * 23, -.23, 0, Math.PI * 2);
    ctx.lineWidth = 1;
    ctx.strokeStyle = isDark
      ? ['rgba(110,231,183,.45)', 'rgba(125,211,252,.3)', 'rgba(167,243,208,.2)'][r]
      : ['#86bea4', '#a1ccb6', '#bbdccc'][r];
    ctx.setLineDash(r === 2 ? [3, 6] : []);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  const nodes = [
    [111, 96, 'server', -0.14], [371, 94, 'stack', 0.13],
    [118, 238, 'link', .12], [376, 221, 'screen', -.1]
  ];
  for (const [x, y] of nodes) {
    const mid = [(240 + x) / 2 + (x < 240 ? 3 : -3), (167 + y) / 2];
    path([[240, 167], [mid[0], mid[1]], [x, y]], null, isDark ? '#34d399' : '#61a889', 1.4);
    circle(mid[0], mid[1], 4, isDark ? '#0f2922' : '#eaf9ee');
    circle(mid[0], mid[1], 2, isDark ? '#6ee7b7' : '#399372');
  }
  for (const [x, y] of [[74, 171], [320, 59], [317, 249], [430, 144], [68, 217], [171, 68], [239, 262]]) {
    circle(x, y, 4, isDark ? 'rgba(34,197,139,.25)' : '#e6f7ea');
    circle(x, y, 2, isDark ? '#6ee7b7' : '#73b298');
  }
  for (const [x, y, symbol, rotate] of nodes) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotate);
    ctx.shadowColor = isDark ? 'rgba(0,0,0,.45)' : '#427c6145';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    rounded(-29, -26, 58, 52, 13, isDark ? '#142235' : '#f7fff9', isDark ? 'rgba(110,231,183,.4)' : '#d3eadd');
    ctx.shadowColor = 'transparent';
    if (symbol === 'server') {
      for (const lineY of [-10, 2]) {
        rounded(-13, lineY, 26, 8, 2, isDark ? '#16352e' : '#d5ede0', isDark ? '#34d399' : '#4d987e');
        circle(-8, lineY + 4, 1.3, isDark ? '#6ee7b7' : '#2a8b67');
      }
    } else if (symbol === 'stack') {
      for (const lineY of [9, 3, -3]) {
        path([[0, lineY - 9], [14, lineY - 3], [0, lineY + 3], [-14, lineY - 3]], isDark ? '#16352e' : '#e0f1e7', isDark ? '#34d399' : '#398c70', 1.1);
      }
    } else if (symbol === 'link') {
      path([[-10, 9], [0, -8], [11, 6], [-10, 9]], null, isDark ? '#34d399' : '#529f80', 1.6);
      for (const [p, q] of [[-10, 9], [0, -8], [11, 6]]) circle(p, q, 3.5, isDark ? '#6ee7b7' : '#298a67');
    } else {
      rounded(-13, -10, 26, 18, 3, isDark ? '#16352e' : '#e9f6ee', isDark ? '#34d399' : '#378c6e');
      path([[-6, 13], [6, 13]], null, isDark ? '#34d399' : '#378c6e', 1.4);
      path([[-7, 3], [-3, -2], [1, 1], [7, -5]], null, isDark ? '#6ee7b7' : '#378c6e', 1.4);
    }
    ctx.restore();
  }
  ctx.save();
  ctx.translate(240, 152);
  ctx.beginPath();
  ctx.ellipse(0, 70, 52, 14, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#73a98b48'; ctx.fill();
  path([[0, -59], [63, -28], [0, 7], [-63, -28]], '#9fddba', '#d5f3e2', 1.1);
  path([[-63, -28], [0, 7], [0, 69], [-63, 34]], '#3d9c76', '#82c6a3', 1.1);
  path([[0, 7], [63, -28], [63, 34], [0, 69]], '#21775a', '#71b899', 1.1);
  path([[0, -48], [49, -26], [0, 1], [-49, -26]], '#b4e7c8', '#cceedd', 1.1);
  path([[-19, -27], [0, -37], [19, -27], [0, -17]], '#27795b', null);
  path([[-13, -27], [0, -34], [13, -27], [0, -20]], '#effbef', null);
  for (const row of [0, 1, 2]) {
    const v = row * 13;
    path([[-51, -9 + v], [-13, 12 + v], [-13, 19 + v], [-51, -2 + v]], '#246f58', '#69b891', .9);
    circle(-45, -2 + v, 1.65, '#b5edbd');
    path([[13, 11 + v], [51, -10 + v], [51, -3 + v], [13, 18 + v]], '#195b47', '#5c987f', .9);
  }
  ctx.restore();
}

// =========================================================
// Continuous Snowfall + Festive Burst Particle Engine
// =========================================================
const SnowEngine = (() => {
  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas?.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = 1;
  let flakes = [];
  let bursts = [];
  let rafId = null;
  let lastTime = 0;
  let snowEnabled = true;

  function resize() {
    if (!canvas || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncFlakeCount();
  }

  function makeFlake(randomY = false) {
    const roll = Math.random();
    // 3 depth layers: distant dots, soft mid flakes, near crystalline 6-point snowflakes
    const layer = roll < 0.45 ? 0 : roll < 0.8 ? 1 : 2;
    const radius = layer === 0 ? 1.4 + Math.random() * 1.4
      : layer === 1 ? 2.6 + Math.random() * 2.0
      : 5.5 + Math.random() * 3.8;
    const speedY = layer === 0 ? 22 + Math.random() * 18
      : layer === 1 ? 40 + Math.random() * 28
      : 56 + Math.random() * 32;
    return {
      layer,
      x: Math.random() * Math.max(width, 320),
      y: randomY ? Math.random() * Math.max(height, 320) : -radius - Math.random() * 40,
      r: radius,
      vy: speedY,
      driftAmp: layer === 0 ? 10 + Math.random() * 12 : 18 + Math.random() * 22,
      driftFreq: 0.45 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * (layer === 2 ? 0.9 : 0.35),
      alpha: layer === 0 ? 0.52 + Math.random() * 0.25 : layer === 1 ? 0.72 + Math.random() * 0.24 : 0.82 + Math.random() * 0.16,
    };
  }

  function syncFlakeCount() {
    const target = width < 720 ? 52 : 95;
    while (flakes.length < target) flakes.push(makeFlake(true));
    if (flakes.length > target) flakes.length = target;
  }

  function drawCrystal(x, y, r, angle, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.shadowColor = 'rgba(120, 175, 215, 0.55)';
    ctx.shadowBlur = 4;
    ctx.lineWidth = Math.max(1, r * 0.14);
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.moveTo(0, -r * 0.56);
      ctx.lineTo(-r * 0.24, -r * 0.76);
      ctx.moveTo(0, -r * 0.56);
      ctx.lineTo(r * 0.24, -r * 0.76);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
    ctx.restore();
  }

  function drawStar(x, y, r, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.42;
      const a = (i * Math.PI) / 4;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function tick(now) {
    if (!ctx) return;
    const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;
    const t = now * 0.001;
    const wind = Math.sin(t * 0.18) * 14 + 8;

    ctx.clearRect(0, 0, width, height);

    if (snowEnabled) {
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy * dt;
        f.x += (wind * (0.4 + f.layer * 0.35) + Math.sin(t * f.driftFreq + f.phase) * f.driftAmp) * dt;
        f.angle += f.spin * dt;

        if (f.y > height + 16) {
          flakes[i] = makeFlake(false);
          continue;
        }
        if (f.x > width + 20) f.x = -16;
        else if (f.x < -20) f.x = width + 16;

        if (f.layer === 2) {
          drawCrystal(f.x, f.y, f.r, f.angle, f.alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = f.alpha;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = f.layer === 1 ? 'rgba(130, 180, 220, 0.5)' : 'rgba(130, 180, 220, 0.28)';
          ctx.shadowBlur = f.layer === 1 ? 5 : 2;
          ctx.fill();
          ctx.restore();
        }
      }
    }

    if (bursts.length) {
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          bursts.splice(i, 1);
          continue;
        }
        p.vy += 170 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;
        const fade = 1 - p.life / p.maxLife;
        if (p.star) drawStar(p.x, p.y, p.r, p.rot, p.color, fade);
        else {
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.65, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    if (snowEnabled || bursts.length) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
      lastTime = 0;
      ctx.clearRect(0, 0, width, height);
    }
  }

  function ensureRunning() {
    if (!rafId && canvas && ctx) {
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  function setSnowEnabled(enabled) {
    snowEnabled = Boolean(enabled);
    if (snowEnabled) {
      if (!flakes.length) resize();
      ensureRunning();
    } else if (!bursts.length && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
      lastTime = 0;
      ctx?.clearRect(0, 0, width, height);
    }
  }

  function burstFestive(x, y, count = 22) {
    if (!canvas || !ctx) return;
    const palette = ['#fde047', '#ff4d6d', '#ffffff', '#4ade80', '#f59e0b'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 70 + Math.random() * 190;
      bursts.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 90,
        r: 4 + Math.random() * 5.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 6,
        color: palette[i % palette.length],
        star: i % 3 !== 0,
        life: 0,
        maxLife: 0.9 + Math.random() * 0.65,
      });
    }
    ensureRunning();
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();
  return { setSnowEnabled, burstFestive };
})();

function applyTheme() {
  const isXmas = Boolean(data.prefs.xmas);
  const isSnow = Boolean(data.prefs.snow);
  const isDark = Boolean(data.prefs.dark);
  document.body.classList.toggle('theme-xmas', isXmas);
  document.body.classList.toggle('theme-dark', isDark);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', isDark ? '#0b1220' : (isXmas ? '#0d3b2c' : '#f8faf7'));

  const darkBtn = document.getElementById('toggle-dark');
  if (darkBtn) {
    darkBtn.setAttribute('aria-pressed', String(isDark));
    darkBtn.classList.toggle('is-on', isDark);
    darkBtn.textContent = isDark ? '☀ Sáng' : '🌙 Tối';
  }
  const snowBtn = document.getElementById('toggle-snow');
  if (snowBtn) {
    snowBtn.setAttribute('aria-pressed', String(isSnow));
    snowBtn.classList.toggle('is-on', isSnow);
    snowBtn.textContent = isSnow ? '❄ Tuyết: Bật' : '❄ Tuyết: Tắt';
  }
  const xmasBtn = document.getElementById('toggle-xmas');
  if (xmasBtn) {
    xmasBtn.setAttribute('aria-pressed', String(isXmas));
    xmasBtn.classList.toggle('is-on', isXmas);
    xmasBtn.textContent = isXmas ? '🎄 Noel: Bật' : '🎄 Noel: Tắt';
  }
  SnowEngine.setSnowEnabled(isSnow);
  const heroCanvas = main.querySelector('.hero-art canvas');
  if (heroCanvas) drawArt(heroCanvas);
}

document.querySelector('.xmas-controls')?.addEventListener('click', event => {
  const target = event.target.closest('[data-xmas-action]');
  if (!target) return;
  const act = target.dataset.xmasAction;
  if (act === 'toggle-dark') {
    data.prefs.dark = !data.prefs.dark;
    save();
    applyTheme();
  } else if (act === 'toggle-snow') {
    data.prefs.snow = !data.prefs.snow;
    save();
    applyTheme();
  } else if (act === 'toggle-xmas') {
    data.prefs.xmas = !data.prefs.xmas;
    save();
    applyTheme();
  }
});

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange', () => render());
applyTheme();
render();
