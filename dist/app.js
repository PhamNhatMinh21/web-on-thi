'use strict';

const groups = window.QUESTION_BANK;
const all = groups.flatMap(group => group.questions);
const byId = new Map(all.map(question => [question.id, question]));
const main = document.querySelector('main');
const storeKey = 'onti-ltm-v1';
const letters = 'ABCD';
const escapeText = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const percent = (part, total) => total ? Math.round(part * 100 / total) : 0;
const matches = (picked, answer) => picked.length === answer.length && answer.every(option => picked.includes(option));
const button = (label, action, style = 'secondary', attributes = '') =>
  `<button type="button" class="btn btn-${style}" data-action="${action}" ${attributes}>${label}</button>`;

let data = { marks: {}, draft: null };
try {
  const saved = JSON.parse(localStorage.getItem(storeKey));
  if (saved?.marks && typeof saved.marks === 'object') data = saved;
} catch {
  // Keep the current session usable if browser storage is unavailable.
}

let quiz = data.draft ?? null;
if (quiz && (!Array.isArray(quiz.ids) || !quiz.ids.length || quiz.ids.some(id => !byId.has(id)))) quiz = null;
let result = null;

function save() {
  data.draft = quiz;
  try { localStorage.setItem(storeKey, JSON.stringify(data)); } catch {
    // Current answers remain available until the page is closed.
  }
}

function wrongQuestions() {
  return all.filter(question => data.marks[question.id] === false);
}

function currentPage() {
  return location.hash.slice(1) || 'tong-quan';
}

function go(page) {
  if (currentPage() === page) render();
  else location.hash = page;
}

function render() {
  let page = currentPage();
  if (page === 'lam-bai' && quiz) renderQuiz();
  else if (page === 'ket-qua' && result) renderResult();
  else if (page === 'cau-sai') renderMistakes();
  else {
    if (page !== 'bo-cau-hoi') page = 'tong-quan';
    renderHome();
  }

  for (const nav of document.querySelectorAll('[data-nav]')) {
    if (nav.dataset.nav === page) nav.setAttribute('aria-current', 'page');
    else nav.removeAttribute('aria-current');
  }
  const wrong = wrongQuestions().length;
  const badge = document.querySelector('#mistake-count');
  badge.hidden = !wrong;
  badge.textContent = wrong;
  if (page === 'bo-cau-hoi') document.querySelector('#decks').scrollIntoView({ block: 'start' });
  else window.scrollTo(0, 0);
}

function renderHome() {
  const attempted = all.filter(question => typeof data.marks[question.id] === 'boolean').length;
  const correct = attempted - wrongQuestions().length;
  const coverage = percent(attempted, all.length);
  main.innerHTML = `
    <section class="hero" aria-labelledby="home-title">
      <div class="hero-content">
        <p class="eyebrow">Luyện thi trắc nghiệm</p>
        <h1 id="home-title">Ôn thi <em>Lập trình mạng</em></h1>
        <p class="lead">Luyện theo từng bộ câu hỏi, thử sức với đề ngẫu nhiên và ôn lại những câu đã sai.</p>
        <div class="hero-actions">
          ${quiz ? button('Tiếp tục làm bài', 'resume', 'primary') : button('Bắt đầu luyện', 'start', 'primary', 'data-set="day-1"')}
          <a class="btn btn-secondary" href="#bo-cau-hoi">Xem bộ câu hỏi</a>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true"><canvas></canvas></div>
    </section>
    <div class="dashboard">
      <section id="decks" aria-labelledby="decks-title">
        <div class="section-head"><h2 id="decks-title">Bộ câu hỏi</h2><span>${all.length} câu · ${groups.length} bộ</span></div>
        <div class="decks">
          ${groups.map((group, index) => `
            <article class="deck">
              <span class="icon ${['', 'sand', 'blue'][index % 3]}" aria-hidden="true">${['▤','✦','◈'][index % 3]}</span>
              <div class="deck-info"><h3>${escapeText(group.title)} · ${escapeText(group.subtitle)}</h3><p>${escapeText(group.topics)}</p></div>
              ${button('Luyện ngay', 'start', 'soft', `data-set="${escapeText(group.id)}" aria-label="Luyện ngay: ${escapeText(group.title)}"`) }
            </article>`).join('')}
        </div>
      </section>
      <aside>
        <section class="panel progress" aria-labelledby="progress-title">
          <div class="section-head"><h2 id="progress-title">Tiến độ của bạn</h2></div>
          <div class="progress-top"><span class="progress-number">${attempted}<small> / ${all.length} câu</small></span><span>${coverage}%</span></div>
          <progress max="${all.length}" value="${attempted}" aria-label="Số câu đã luyện"></progress>
          <div class="stat-line"><span>Đúng ở lần gần nhất</span><strong>${correct}</strong></div>
          <div class="stat-line"><span>Cần ôn lại</span><strong>${wrongQuestions().length}</strong></div>
        </section>
        <section class="panel exam-cta" aria-labelledby="exam-title">
          <span class="icon sand" aria-hidden="true">◷</span>
          <div><h3 id="exam-title">Thi thử</h3><p>Đề trộn từ các bộ câu hỏi</p></div>
          ${button('Tạo đề', 'exam', 'secondary')}
        </section>
      </aside>
    </div>
    <dialog id="exam-dialog" aria-labelledby="exam-dialog-title">
      <form id="exam-form">
        <h2 id="exam-dialog-title">Tạo đề thi thử</h2>
        <p>Chọn số câu. Đáp án sẽ hiện sau khi nộp bài.</p>
        <label class="field">Số câu
          <select name="length">
            ${[...new Set([Math.min(10, all.length), Math.min(20, all.length), all.length])].map(n => `<option value="${n}">${n === all.length ? `Tất cả (${n} câu)` : `${n} câu`}</option>`).join('')}
          </select>
        </label>
        <div class="dialog-buttons">${button('Hủy', 'close-dialog')}<button class="btn btn-primary">Bắt đầu thi</button></div>
      </form>
    </dialog>`;
  drawArt(main.querySelector('canvas'));
}

function renderMistakes() {
  const wrong = wrongQuestions();
  main.innerHTML = `<section class="inner-view">
    <h1>Câu sai</h1>
    <p>${wrong.length ? `${wrong.length} câu cần ôn lại.` : 'Những câu trả lời sai sẽ xuất hiện tại đây.'}</p>
    ${wrong.length
      ? `${button('Luyện lại câu sai', 'mistakes', 'primary')}<ol class="panel missed">${wrong.map(question => `<li>${escapeText(question.title || question.prompt)}</li>`).join('')}</ol>`
      : `<div class="panel empty"><span class="icon" aria-hidden="true">✓</span><h2>Chưa có câu cần ôn lại</h2><a class="btn btn-primary" href="#bo-cau-hoi">Chọn bộ câu hỏi</a></div>`}
    </section>`;
}

function startQuiz(questions, mode, title) {
  if (!questions.length) return;
  if (quiz && !window.confirm('Bắt đầu bài mới sẽ thay thế bài đang làm. Bạn muốn tiếp tục?')) return;
  quiz = { ids: questions.map(question => question.id), mode, title, index: 0, picks: {}, checked: {} };
  save();
  go('lam-bai');
  focusQuestion();
}

function renderQuiz() {
  const question = byId.get(quiz.ids[quiz.index]);
  const picked = quiz.picks[question.id] ?? [];
  const checked = Boolean(quiz.checked[question.id]);
  const correct = matches(picked, question.answer);
  const practice = quiz.mode === 'practice';
  const multi = question.answer.length > 1;
  const complete = quiz.ids.filter(id => practice ? quiz.checked[id] : quiz.picks[id]?.length).length;
  const isLast = quiz.index === quiz.ids.length - 1;
  main.innerHTML = `<section class="quiz">
    <div class="quiz-top">
      <div><p>${practice ? 'Luyện tập' : 'Thi thử'}</p><h1>${escapeText(quiz.title)}</h1></div>
      <a class="btn btn-secondary" href="#tong-quan">Lưu và thoát</a>
    </div>
    <div class="quiz-grid">
      <article class="panel quiz-card">
        <div class="counter">Câu ${quiz.index + 1} / ${quiz.ids.length}</div>
        <h2 id="question-heading" tabindex="-1">${escapeText(question.title || question.prompt)}</h2>
        ${question.title ? `<p class="prompt">${escapeText(question.prompt)}</p>` : ''}
        <p class="hint" id="choice-hint">${multi ? 'Chọn tất cả đáp án đúng.' : 'Chọn một đáp án.'}</p>
        <div class="choices" role="group" aria-labelledby="question-heading" aria-describedby="choice-hint">
          ${question.choices.map((text, index) => {
            const selected = picked.includes(index);
            const status = checked ? (question.answer.includes(index) ? 'good' : selected ? 'bad' : '') : '';
            return `<label class="choice ${status}"><input type="${multi ? 'checkbox' : 'radio'}" name="choice" value="${index}" ${selected ? 'checked' : ''} ${checked ? 'disabled' : ''}><b>${letters[index]}.</b><span>${escapeText(text)}</span></label>`;
          }).join('')}
        </div>
        ${checked ? `<div class="feedback ${correct ? '' : 'bad'}" id="feedback" tabindex="-1"><strong>${correct ? 'Chính xác!' : `Đáp án đúng: ${question.answer.map(i => letters[i]).join(', ')}`}</strong>${question.explanation ? `<p>${escapeText(question.explanation)}</p>` : ''}</div>` : ''}
        <div class="quiz-actions">
          ${button('Câu trước', 'previous', 'secondary', quiz.index ? '' : 'disabled')}
          <div>
            ${practice && !checked ? button('Kiểm tra', 'check', 'primary', picked.length ? '' : 'disabled') : ''}
            ${isLast ? button(practice ? 'Kết thúc' : 'Nộp bài', 'finish', practice && !checked ? 'secondary' : 'primary') : button('Câu tiếp', 'next', practice && !checked ? 'secondary' : 'primary')}
          </div>
        </div>
      </article>
      <aside class="panel quiz-side">
        <div class="section-head"><h2>Danh sách câu</h2><span id="quiz-tally">${complete} / ${quiz.ids.length} ${practice ? 'đã kiểm tra' : 'đã chọn'}</span></div>
        <progress id="quiz-progress" max="${quiz.ids.length}" value="${complete}" aria-label="Tiến độ bài làm"></progress>
        <div class="question-map">${quiz.ids.map((id, index) => {
          const done = practice ? quiz.checked[id] : quiz.picks[id]?.length;
          return `<button type="button" data-action="jump" data-index="${index}" aria-label="Câu ${index + 1}${done ? ', đã trả lời' : ''}" ${quiz.index === index ? 'aria-current="step"' : ''} class="${done ? 'done' : ''}">${index + 1}</button>`;
        }).join('')}</div>
        ${button(practice ? 'Xem kết quả' : 'Nộp bài', 'finish', 'soft')}
      </aside>
    </div>
  </section>`;
}

function focusQuestion() {
  requestAnimationFrame(() => document.querySelector('#question-heading')?.focus());
}

function setIndex(index) {
  if (index < 0 || index >= quiz.ids.length) return;
  quiz.index = index;
  save();
  renderQuiz();
  focusQuestion();
}

function checkAnswer() {
  const id = quiz.ids[quiz.index];
  if (quiz.checked[id] || !quiz.picks[id]?.length) return;
  quiz.checked[id] = true;
  data.marks[id] = matches(quiz.picks[id], byId.get(id).answer);
  save();
  renderQuiz();
  document.querySelector('#feedback')?.focus();
}

function finish() {
  const practice = quiz.mode === 'practice';
  const completed = id => practice ? quiz.checked[id] : quiz.picks[id]?.length;
  const skipped = quiz.ids.filter(id => !completed(id)).length;
  if (skipped && !window.confirm(`Còn ${skipped} câu ${practice ? 'chưa kiểm tra' : 'chưa trả lời'}. Bạn muốn kết thúc bài này?`)) return;
  result = {
    title: quiz.title,
    entries: quiz.ids.map(id => {
      const question = byId.get(id);
      const picked = completed(id) ? quiz.picks[id] : [];
      const correct = matches(picked, question.answer);
      if (!practice && picked.length) data.marks[id] = correct;
      return { question, picked, correct };
    })
  };
  quiz = null;
  save();
  go('ket-qua');
}

function renderResult() {
  const correct = result.entries.filter(entry => entry.correct).length;
  const eligible = result.entries.filter(entry => entry.picked.length && !entry.correct);
  const skipped = result.entries.length - correct - eligible.length;
  main.innerHTML = `<section class="inner-view">
    <h1>Kết quả · ${escapeText(result.title)}</h1>
    <div class="panel empty">
      <strong class="result-score">${correct} / ${result.entries.length}</strong>
      <p>${correct} câu đúng · ${eligible.length} câu sai · ${skipped} câu bỏ qua</p>
      <div class="summary-actions">
        ${eligible.length ? button('Luyện lại câu sai của bài', 'retry-result', 'primary') : ''}
        <a class="btn btn-secondary" href="#tong-quan">Về tổng quan</a>
      </div>
    </div>
    <div class="panel result-review">
      <h2>Xem đáp án</h2>
      ${result.entries.map(({question, picked, correct}, i) => `<details>
        <summary><span class="${correct ? 'good-text' : 'bad-text'}">${correct ? '✓' : picked.length ? '×' : '•'}</span> ${i + 1}. ${escapeText(question.title || question.prompt)}</summary>
        ${question.title ? `<p>${escapeText(question.prompt)}</p>` : ''}
        <p><strong>Bạn chọn:</strong> ${picked.length ? picked.map(option => `${letters[option]}. ${escapeText(question.choices[option])}`).join('<br>') : 'Bỏ qua'}</p>
        <p><strong>Đáp án:</strong> ${question.answer.map(option => `${letters[option]}. ${escapeText(question.choices[option])}`).join('<br>')}</p>
        ${question.explanation ? `<p>${escapeText(question.explanation)}</p>` : ''}
      </details>`).join('')}
    </div>
  </section>`;
}

main.addEventListener('click', event => {
  const target = event.target.closest('[data-action]');
  if (!target || target.disabled) return;
  switch (target.dataset.action) {
    case 'resume': go('lam-bai'); focusQuestion(); break;
    case 'start': {
      const group = groups.find(item => item.id === target.dataset.set);
      if (group) startQuiz(group.questions, 'practice', group.title);
      break;
    }
    case 'exam': main.querySelector('dialog').showModal(); break;
    case 'close-dialog': main.querySelector('dialog').close(); break;
    case 'mistakes': startQuiz(wrongQuestions(), 'practice', 'Ôn lại câu sai'); break;
    case 'retry-result':
      startQuiz(result.entries.filter(entry => entry.picked.length && !entry.correct).map(entry => entry.question), 'practice', 'Ôn lại câu sai');
      break;
    case 'jump': setIndex(Number(target.dataset.index)); break;
    case 'previous': setIndex(quiz.index - 1); break;
    case 'next': setIndex(quiz.index + 1); break;
    case 'check': checkAnswer(); break;
    case 'finish': finish(); break;
  }
});

main.addEventListener('change', event => {
  if (event.target.name !== 'choice' || !quiz) return;
  const id = quiz.ids[quiz.index];
  quiz.picks[id] = [...main.querySelectorAll('input[name="choice"]:checked')].map(input => Number(input.value));
  save();
  const check = main.querySelector('[data-action="check"]');
  if (check) check.disabled = !quiz.picks[id].length;
  if (quiz.mode === 'exam') {
    const count = quiz.ids.filter(questionId => quiz.picks[questionId]?.length).length;
    main.querySelector('#quiz-tally').textContent = `${count} / ${quiz.ids.length} đã chọn`;
    main.querySelector('#quiz-progress').value = count;
    const mapButton = main.querySelector(`[data-index="${quiz.index}"]`);
    const answered = quiz.picks[id].length > 0;
    mapButton.classList.toggle('done', answered);
    mapButton.setAttribute('aria-label', `Câu ${quiz.index + 1}${answered ? ', đã trả lời' : ''}`);
  }
});

main.addEventListener('submit', event => {
  if (event.target.id !== 'exam-form') return;
  event.preventDefault();
  const length = Number(new FormData(event.target).get('length'));
  const shuffled = [...all];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  event.target.closest('dialog').close();
  startQuiz(shuffled.slice(0, length), 'exam', 'Đề thi thử');
});

function drawArt(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.width = 970;
  canvas.height = 660;
  ctx.scale(2, 2);
  const circle = (x, y, r, color) => {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
  };
  const path = (points, fill, stroke, width = 1) => {
    ctx.beginPath();
    points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    if (fill) { ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  };
  const rounded = (x, y, w, h, r, color, stroke) => {
    ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = color; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
  };
  const glow = ctx.createRadialGradient(247, 168, 15, 247, 168, 190);
  glow.addColorStop(0, '#b4deca');
  glow.addColorStop(1, '#d9eee000');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 485, 330);
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 20; col++) {
      const fade = Math.max(0, .29 - Math.hypot((col - 10) / 52, (row - 5.5) / 26));
      circle(44 + col * 20, 49 + row * 20, 1.15, `rgba(58, 137, 105, ${fade})`);
    }
  }
  for (const r of [0, 1, 2]) {
    ctx.beginPath();
    ctx.ellipse(240, 165, 109 + r * 35, 65 + r * 23, -.23, 0, Math.PI * 2);
    ctx.lineWidth = 1;
    ctx.strokeStyle = ['#86bea4', '#a1ccb6', '#bbdccc'][r];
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
    path([[240, 167], [mid[0], mid[1]], [x, y]], null, '#61a889', 1.4);
    circle(mid[0], mid[1], 4, '#eaf9ee');
    circle(mid[0], mid[1], 2, '#399372');
  }
  for (const [x,y] of [[74,171],[320,59],[317,249],[430,144],[68,217],[171,68],[239,262]]) {
    circle(x,y,4,'#e6f7ea');
    circle(x,y,2,'#73b298');
  }
  for (const [x, y, symbol, rotate] of nodes) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(rotate);
    ctx.shadowColor = '#427c6145';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    rounded(-29,-26,58,52,13,'#f7fff9','#d3eadd');
    ctx.shadowColor = 'transparent';
    if (symbol === 'server') {
      for (const lineY of [-10,2]) {
        rounded(-13,lineY,26,8,2,'#d5ede0','#4d987e');
        circle(-8,lineY+4,1.3,'#2a8b67');
      }
    } else if (symbol === 'stack') {
      for (const lineY of [9,3,-3]) {
        path([[0,lineY-9],[14,lineY-3],[0,lineY+3],[-14,lineY-3]], '#e0f1e7', '#398c70',1.1);
      }
    } else if (symbol === 'link') {
      path([[-10,9],[0,-8],[11,6],[-10,9]],null,'#529f80',1.6);
      for (const [p,q] of [[-10,9],[0,-8],[11,6]]) circle(p,q,3.5,'#298a67');
    } else {
      rounded(-13,-10,26,18,3,'#e9f6ee','#378c6e');
      path([[-6,13],[6,13]],null,'#378c6e',1.4);
      path([[-7,3],[-3,-2],[1,1],[7,-5]],null,'#378c6e',1.4);
    }
    ctx.restore();
  }
  ctx.save();
  ctx.translate(240,152);
  ctx.beginPath();
  ctx.ellipse(0,70,52,14,0,0,Math.PI*2);
  ctx.fillStyle='#73a98b48'; ctx.fill();
  path([[0,-59],[63,-28],[0,7],[-63,-28]],'#9fddba','#d5f3e2',1.1);
  path([[-63,-28],[0,7],[0,69],[-63,34]],'#3d9c76','#82c6a3',1.1);
  path([[0,7],[63,-28],[63,34],[0,69]],'#21775a','#71b899',1.1);
  path([[0,-48],[49,-26],[0,1],[-49,-26]],'#b4e7c8','#cceedd',1);
  path([[-19,-27],[0,-37],[19,-27],[0,-17]],'#27795b',null);
  path([[-13,-27],[0,-34],[13,-27],[0,-20]],'#effbef',null);
  for (const row of [0, 1, 2]) {
    const v = row * 13;
    path([[-51,-9+v],[-13,12+v],[-13,19+v],[-51,-2+v]], '#246f58', '#69b891',.9);
    circle(-45,-2+v,1.65,'#b5edbd');
    path([[13,11+v],[51,-10+v],[51,-3+v],[13,18+v]], '#195b47', '#5c987f',.9);
  }
  ctx.restore();
}

window.addEventListener('hashchange', render);
render();
