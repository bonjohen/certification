// Quiz page (quiz.html): one question at a time, saved to localStorage as it goes. A plain script, no modules.
(function(){
  // ---- Read ?exam=<slug>, default to az-305 ----
  const params = new URLSearchParams(location.search);
  const examSlug = (params.get('exam') || 'az-305').toLowerCase();
  const STATE_KEY = `atlas:${examSlug}:state`;

  const defaultState = {
    idx: 0,
    answers: {},
    revealed: {},
    hintsOpen: {}
  };

  let state = loadState();
  let questions = [];
  let meta = {};

  // ---- Determine provider from exam slug ----
  function getProvider(id) {
    if (id.startsWith('az-') || id.startsWith('dp-') || id.startsWith('ai-') || id.startsWith('sc-')) return 'azure';
    if (id.startsWith('clf-') || id.startsWith('saa-') || id.startsWith('sap-') || id.startsWith('dva-') || id.startsWith('soa-') || id.startsWith('dea-') || id.startsWith('mla-') || id.startsWith('aif-') || id.startsWith('aip-') || id.startsWith('aib-')) return 'aws';
    if (id.startsWith('gcp-') || id === 'cloud-data-engineer' || id === 'gen-ai-leader' || id === 'pro-ml-eng') return 'gcp';
    if (/^cc(a|ar|dv|ao)-/.test(id)) return 'anthropic';
    if (id.startsWith('sy0-') || id.startsWith('cas-') || id.startsWith('cv0-') || id.startsWith('core') || id.startsWith('pt0-') || id.startsWith('cs0-')) return 'comptia';
    if (id === 'cissp' || id === 'ccsp' || id === 'sscp' || id === 'cap') return 'isc2';
    if (id.startsWith('gh-')) return 'github';
    if (id.startsWith('db-')) return 'databricks';
    if (id.startsWith('nv-')) return 'nvidia';
    if (id.startsWith('810-') || id === 'aitech') return 'cisco';
    return 'azure';
  }
  const provider = getProvider(examSlug);

  // ---- Set provider-aware navigation ----
  const providerPages = {azure:'azure.html',aws:'aws.html',gcp:'gcp.html',anthropic:'anthropic.html',comptia:'comptia.html',isc2:'isc2.html',github:'github.html',databricks:'databricks.html',nvidia:'nvidia.html',cisco:'cisco.html'};
  const crumbLink = document.getElementById('crumb-link');
  if (crumbLink) crumbLink.href = providerPages[provider] || 'index.html';
  document.documentElement.style.setProperty('--p-current', `var(--p-${provider})`);

  // ---- Load exam JSON ----
  fetch(`data/${provider}/${examSlug}.json`)
    .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
    .then(data => {
      questions = data.questions || [];
      meta = data.metadata || {};
      const code = (meta.examCode || examSlug).toUpperCase();
      const crumbText = document.getElementById('crumb-text');
      if (crumbText) crumbText.textContent = code;
      window.__examCode = code;
      // ?q=<question id> opens one question, used by the results page
      const want = questions.findIndex(q => String(q.id) === params.get('q'));
      if (want >= 0) state.idx = want;
      if (!questions[state.idx]) state.idx = 0;
      setAsideOldAnswers();
      window.__categories = meta.categories || {};
      render();
    })
    .catch(err => {
      document.getElementById('qroot').innerHTML =
        `<h1>This exam didn\u2019t load</h1><p>Your progress is safe in this browser. Reload the page, or <a href="index.html">choose another exam</a>. (${escapeHtml(examSlug)}: ${escapeHtml(err.message)})</p>`;
    });

  function loadState(){
    try {
      const s = JSON.parse(localStorage.getItem(STATE_KEY));
      return { ...defaultState, ...s, answers: s?.answers || {}, revealed: s?.revealed || {}, hintsOpen: s?.hintsOpen || {} };
    } catch { return { ...defaultState }; }
  }
  function saveState(){
    state.at = Date.now();
    state.score = { right: correctCount() };
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  }

  // A question can be replaced by one with another number of right answers. The old answer doesn't fit
  // any more, so the question is open again. The answer is kept under `replaced`, never deleted.
  function setAsideOldAnswers(){
    const old = questions.filter(q => state.revealed[q.id] && (state.answers[q.id] || '').length !== q.correctAnswer.length);
    if (!old.length) return;
    old.forEach(q => {
      state.replaced = { ...state.replaced, [q.id]: state.answers[q.id] };
      delete state.answers[q.id];
      delete state.revealed[q.id];
    });
    saveState();
  }

  // ---- Render ----
  const root = document.getElementById('qroot');
  const progNum = document.getElementById('prog-num');
  const progBar = document.getElementById('prog-bar');
  const hintBtn = document.getElementById('hint-btn');
  const nextBtn = document.getElementById('next-btn');
  const prevBtn = document.getElementById('prev-btn');

  function correctCount(){
    return Object.entries(state.answers).filter(([qid, ans]) => {
      const q = questions.find(qq => String(qq.id) === String(qid));
      return q && q.correctAnswer === ans;
    }).length;
  }

  // `correctAnswer` and a saved answer are letters in order: "C", or "BD" when two answers are right.
  const NUMBER = ['none', 'one', 'two', 'three'];
  const listed = letters => [...letters].join(', ').replace(/, (\w)$/, ' and $1');
  let full = false; // the visitor tapped one more answer than the question takes

  function pick(q, letter){
    const had = state.answers[q.id] || '', need = q.correctAnswer.length;
    full = false;
    if (need === 1) state.answers[q.id] = letter;
    else if (had.includes(letter)) state.answers[q.id] = had.replace(letter, '');
    else if (had.length < need) state.answers[q.id] = [...had, letter].sort().join('');
    else full = true;
    saveState();
    render();
  }

  function render(){
    if (!questions.length) return;
    const q = questions[state.idx];
    const picked = state.answers[q.id] || '', need = q.correctAnswer.length, several = need > 1, left = need - picked.length;
    const revealed = !!state.revealed[q.id];
    const hintsOpen = state.hintsOpen[q.id] || [];

    const last = state.idx === questions.length - 1;
    const hint = level => (q.hints || []).find(h => h.level === level);
    const body = h => /^\s*<ul>/.test(h.content) ? h.content : `<p>${rich(h.content)}</p>`;

    progNum.textContent = `${state.idx + 1} of ${questions.length}`;
    progBar.style.width = ((state.idx + 1) / questions.length * 100) + '%';
    document.title = `${window.__examCode || 'Exam'}, question ${state.idx + 1} · Certification study`;

    const choicesHtml = q.choices.map(c => {
      const on = picked.includes(c.letter), right = revealed && q.correctAnswer.includes(c.letter), mine = revealed && on;
      const mark = right ? (mine ? 'Correct, your answer' : several ? 'Correct, you missed this one' : 'Correct answer') : mine ? 'Your answer' : '';
      return `
        <button type="button" class="choice" data-letter="${c.letter}" aria-pressed="${on}"${right ? ' data-state="correct"' : mine ? ' data-state="wrong"' : ''}${revealed ? ' disabled' : ''}>
          ${several ? '<i class="box" aria-hidden="true"></i>' : ''}<b class="key">${c.letter}</b>
          <span>${mark ? `<b class="mark">${mark}</b>` : ''}${rich(c.text)}</span>
        </button>`;
    }).join('');

    const cat = (window.__categories && window.__categories[q.categoryRef]) || q.categoryRef || '';
    const brief = hint(1), why = hint(2), deep = hint(3);
    const hits = [...picked].filter(l => q.correctAnswer.includes(l)).length;
    root.innerHTML = `
      <p class="topic-line">${escapeHtml(cat)}${q.difficulty ? `, ${escapeHtml(q.difficulty)}` : ''}</p>
      <p class="scenario">${rich(q.scenario || '')}</p>
      <h1>${rich(q.questionText)}</h1>
      ${several ? `<p class="howmany"><b>Choose ${NUMBER[need]}.</b> ${need === 2 ? 'Both' : `All ${NUMBER[need]}`} have to be right to count.</p>` : ''}
      <div class="choices" role="group" aria-label="Answers${several ? `, choose ${NUMBER[need]}` : ''}">${choicesHtml}</div>
      ${full && !revealed ? `<p class="full" role="status">You\u2019ve already chosen ${NUMBER[need]}. Tap one of them to take it back.</p>` : ''}
      ${!revealed && brief && hintsOpen.includes(1) ? `<div class="hint-text" role="status">${body(brief)}</div>` : ''}
      ${revealed ? `<section class="why">
        <div role="status"><h2>${picked === q.correctAnswer ? 'That\u2019s right' : `Why it\u2019s ${escapeHtml(listed(q.correctAnswer))}`}</h2>${several && hits && hits < need ? `<p class="partly">You had ${NUMBER[hits]} of the ${NUMBER[need]}. The question counts as missed.</p>` : ''}</div>
        ${why ? body(why) : ''}
        ${deep ? `<details class="deep" data-level="3"${hintsOpen.includes(3) ? ' open' : ''}><summary>Go deeper</summary>${body(deep)}</details>` : ''}
      </section>` : ''}`;

    // Wire choices
    root.querySelectorAll('.choice').forEach(btn => {
      btn.addEventListener('click', () => {
        if (revealed) return;
        pick(q, btn.dataset.letter);
        root.querySelector(`.choice[data-letter="${btn.dataset.letter}"]`).focus();
      });
    });

    // Remember whether "Go deeper" is open
    const more = root.querySelector('.deep');
    if (more) more.addEventListener('toggle', () => setHint(q.id, 3, more.open));

    prevBtn.disabled = state.idx === 0;
    hintBtn.hidden = revealed || !brief || hintsOpen.includes(1);
    nextBtn.textContent = !revealed ? (several && left ? `Choose ${left}${picked ? ' more' : ''}` : 'Check answer') : last ? 'See your results' : 'Next question';
    nextBtn.disabled = !revealed && left > 0;
  }

  function setHint(qid, level, open){
    const arr = (state.hintsOpen[qid] || []).filter(l => l !== level);
    if (open) arr.push(level);
    state.hintsOpen[qid] = arr;
    saveState();
  }
  function openHint(){
    const q = questions[state.idx];
    if (state.revealed[q.id]) return;
    setHint(q.id, 1, true);
    render();
  }

  function submitOrNext(){
    const q = questions[state.idx];
    if (!state.revealed[q.id]) {
      if ((state.answers[q.id] || '').length !== q.correctAnswer.length) return;
      state.revealed[q.id] = true;
      saveState();
      render();
    } else {
      if (state.idx < questions.length - 1) {
        state.idx += 1; full = false;
        saveState();
        render();
        window.scrollTo({ top: 0 });
      } else {
        location.href = `results.html?exam=${encodeURIComponent(examSlug)}`;
      }
    }
  }
  function prev(){
    if (state.idx > 0) {
      state.idx -= 1; full = false;
      saveState();
      render();
      window.scrollTo({ top: 0 });
    }
  }

  nextBtn.addEventListener('click', submitOrNext);
  prevBtn.addEventListener('click', prev);
  hintBtn.addEventListener('click', openHint);

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!questions.length) return;
    const k = e.key.toLowerCase();
    const q = questions[state.idx];
    if (q.choices.some(c => c.letter === k.toUpperCase()) && !state.revealed[q.id]) {
      pick(q, k.toUpperCase());
    } else if (e.key === 'Enter') {
      if (e.target.closest('a, summary, #prev-btn, #hint-btn, #next-btn')) return; // the control handles its own Enter
      e.preventDefault();
      submitOrNext();
    } else if (e.key === 'ArrowLeft') {
      prev();
    } else if (e.key === 'ArrowRight') {
      if (state.revealed[q.id] && state.idx < questions.length - 1) {
        state.idx += 1; full = false; saveState(); render(); window.scrollTo({top:0});
      }
    } else if (k === '1') {
      openHint();
    } else if (k === '3') {
      const more = root.querySelector('.deep');
      if (more) more.open = !more.open;
    }
  });

  function escapeHtml(s){
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  // Bank text: code, em, strong and escaped characters show as meant, any other markup stays text.
  function rich(s){
    return escapeHtml(s)
      .replace(/&lt;(\/?(?:code|em|strong))&gt;/g, '<$1>')
      .replace(/&amp;(lt|gt|amp|quot);/g, '&$1;');
  }

  // initial render handled by fetch().then()
})();
