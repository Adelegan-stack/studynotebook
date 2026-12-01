/**
 * Study Hub - Unified Quiz & Assessment Engine
 * Supports:
 * - Multiple Choice (mcq / obj)
 * - Fill in the Blanks (fill)
 * - Dropdown in sentence (dropdown)
 * - Drag and Drop / Matching (dnd)
 * - Theory / Self-assessment (theory)
 * Modes: Timed Exam vs Practice/Learning
 * Features: Flagging, Keyboard shortcuts, Bottom Index Nav, Dynamic Progress Bar, Journal Results
 */

let quizData = null;
let questions = [];
let currentIndex = 0;
let userAnswers = {}; // { qIndex: answer }
let flaggedQuestions = new Set();
let checkedQuestions = new Set(); // in practice mode
let currentMode = 'exam'; // 'exam' or 'practice'
let courseCode = '';
let quizId = '';
let startTime = Date.now();
let timerInterval = null;
let timeRemaining = null; // seconds
let chosenDurationMinutes = 15; // default selectable duration
let examStarted = false; // whether the timed session has commenced

document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  courseCode = params.get('course') || 'GST111';
  quizId = params.get('quiz') || 'quiz1';
  const modeParam = params.get('mode');
  if (modeParam === 'practice') {
    currentMode = 'practice';
    examStarted = true;
  }

  const durationParam = parseInt(params.get('time'));
  if (durationParam && !isNaN(durationParam)) {
    chosenDurationMinutes = durationParam;
    const selectEl = document.getElementById('examDurationSelect');
    if (selectEl) selectEl.value = durationParam;
  }

  updateModePills();
  setupKeyboardShortcuts();
  await loadQuiz(courseCode, quizId);
});

function updateModePills() {
  const examPill = document.getElementById('modeExam');
  const pracPill = document.getElementById('modePractice');
  const stamp = document.getElementById('modeStamp');
  const checkBtn = document.getElementById('checkBtn');
  const pracLegend = document.getElementById('practiceLegend');
  const timerContainer = document.getElementById('timerContainer');
  const durationSelector = document.getElementById('examDurationSelector');
  const briefingView = document.getElementById('examBriefingView');
  const quizView = document.getElementById('quizView');

  if (currentMode === 'exam') {
    examPill.classList.add('active');
    pracPill.classList.remove('active');
    stamp.innerHTML = 'EXAM<br>MODE';
    stamp.style.borderColor = 'var(--stamp-red)';
    stamp.style.color = 'var(--stamp-red)';
    if (checkBtn) checkBtn.style.display = 'none';
    if (pracLegend) pracLegend.style.display = 'none';
    if (durationSelector) durationSelector.style.display = 'inline-flex';
    if (timerContainer) timerContainer.style.display = 'inline-flex';

    if (!examStarted) {
      if (briefingView) briefingView.style.display = 'block';
      if (quizView) quizView.style.display = 'none';
    } else {
      if (briefingView) briefingView.style.display = 'none';
      if (quizView) quizView.style.display = 'block';
    }
  } else {
    pracPill.classList.add('active');
    examPill.classList.remove('active');
    stamp.innerHTML = 'PRACTICE<br>MODE';
    stamp.style.borderColor = 'var(--accent)';
    stamp.style.color = 'var(--accent)';
    if (checkBtn) checkBtn.style.display = 'inline-flex';
    if (pracLegend) pracLegend.style.display = 'inline-flex';
    if (durationSelector) durationSelector.style.display = 'none';
    if (timerContainer) timerContainer.style.display = 'none';
    if (timerInterval) clearInterval(timerInterval);

    if (briefingView) briefingView.style.display = 'none';
    if (quizView) quizView.style.display = 'block';
  }
}

function updateBriefingUI() {
  const briefCourseTag = document.getElementById('briefCourseTag');
  const briefTitle = document.getElementById('briefTitle');
  const briefSub = document.getElementById('briefSub');
  const briefQuestionCount = document.getElementById('briefQuestionCount');
  const briefExitBtn = document.getElementById('briefExitBtn');
  const briefSelectedDisplay = document.getElementById('briefSelectedDisplay');
  const briefCustomMinutes = document.getElementById('briefCustomMinutes');

  if (briefCourseTag) briefCourseTag.textContent = `${courseCode} · EXAMINATION`;
  if (briefTitle && quizData && quizData.meta) briefTitle.textContent = quizData.meta.title || `${courseCode} Assessment`;
  if (briefSub && quizData && quizData.meta) briefSub.textContent = quizData.meta.description || 'Review the examination specifications below before starting.';
  if (briefQuestionCount) briefQuestionCount.textContent = `${questions.length} Questions`;
  if (briefExitBtn) briefExitBtn.href = `dashboard.html?course=${courseCode}`;

  if (briefSelectedDisplay) briefSelectedDisplay.textContent = `Allocated Time: ${chosenDurationMinutes} Minutes`;
  if (briefCustomMinutes) briefCustomMinutes.value = chosenDurationMinutes;

  // Update preset buttons active state
  const presetBtns = document.querySelectorAll('#briefPresetGroup .time-preset-btn');
  presetBtns.forEach(btn => {
    const mins = parseInt(btn.getAttribute('data-time'));
    if (mins === chosenDurationMinutes) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Display initial time formatted in the cover timer badge (paused)
  const timerText = document.getElementById('timerText');
  if (timerText && !examStarted) {
    const mins = chosenDurationMinutes.toString().padStart(2, '0');
    timerText.textContent = `${mins}:00`;
  }
}

window.selectTimePreset = (minutes) => {
  chosenDurationMinutes = parseInt(minutes) || 15;
  const selectEl = document.getElementById('examDurationSelect');
  if (selectEl) selectEl.value = chosenDurationMinutes;
  updateBriefingUI();
};

window.onCustomTimeInput = (val) => {
  const mins = parseInt(val);
  if (!isNaN(mins) && mins >= 1 && mins <= 240) {
    chosenDurationMinutes = mins;
    const selectEl = document.getElementById('examDurationSelect');
    if (selectEl) selectEl.value = chosenDurationMinutes;
    updateBriefingUI();
  }
};

window.beginExam = () => {
  examStarted = true;
  const briefingView = document.getElementById('examBriefingView');
  const quizView = document.getElementById('quizView');
  if (briefingView) briefingView.style.display = 'none';
  if (quizView) quizView.style.display = 'block';

  startTime = Date.now();
  startTimer(chosenDurationMinutes * 60);

  renderQuestion(0);
  renderBottomNav();
  updateProgressBar();
  window.scrollTo(0, 0);
};

window.changeExamDuration = (minutes) => {
  chosenDurationMinutes = parseInt(minutes) || 15;
  updateBriefingUI();
  if (currentMode === 'exam' && examStarted) {
    startTimer(chosenDurationMinutes * 60);
  }
};

window.switchMode = (mode) => {
  if (currentMode === mode && ((mode === 'exam' && examStarted) || mode === 'practice')) return;
  if (Object.keys(userAnswers).length > 0) {
    if (!confirm('Switching modes will reset your current answers for this session. Continue?')) {
      return;
    }
  }
  currentMode = mode;
  userAnswers = {};
  flaggedQuestions.clear();
  checkedQuestions.clear();
  currentIndex = 0;
  if (timerInterval) clearInterval(timerInterval);

  if (currentMode === 'exam') {
    examStarted = false;
    updateModePills();
    updateBriefingUI();
  } else {
    examStarted = true;
    startTime = Date.now();
    updateModePills();
    renderQuestion(currentIndex);
    renderBottomNav();
    updateProgressBar();
  }
};

async function loadQuiz(course, qId) {
  const candidateUrls = [
    `data/courses/${course}/${qId}.json`,
    `data/quizzes/${course}/${qId}.json`,
    `data/quizzes/${qId}.json`
  ];

  let loaded = false;
  for (const url of candidateUrls) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        quizData = await res.json();
        loaded = true;
        break;
      }
    } catch (e) {
      // try next
    }
  }

  if (!loaded || !quizData || !quizData.questions) {
    document.getElementById('quizTitle').textContent = 'Unable to Load Assessment';
    document.getElementById('quizSub').textContent = `Could not locate data for ${course} (${qId}).`;
    return;
  }

  questions = quizData.questions;
  const meta = quizData.meta || {};

  document.getElementById('quizEyebrow').textContent = `${course} · ASSESSMENT`;
  document.getElementById('quizTitle').textContent = meta.title || `${course} Quiz`;
  document.getElementById('quizSub').textContent = meta.description || 'Test and deepen your subject comprehension.';

  // Ensure exit and return buttons route directly back to this course dossier
  const exitBtn = document.getElementById('exitQuizBtn');
  if (exitBtn) exitBtn.href = `dashboard.html?course=${course}`;
  const resBtn = document.getElementById('resultsBackBtn');
  if (resBtn) resBtn.href = `dashboard.html?course=${course}`;

  const params = new URLSearchParams(window.location.search);
  const durationParam = parseInt(params.get('time'));

  // Preset time initial value: from quiz meta or default 15
  if (meta.timeMinutes && !durationParam) {
    chosenDurationMinutes = meta.timeMinutes;
  }
  const selectEl = document.getElementById('examDurationSelect');
  if (selectEl) selectEl.value = chosenDurationMinutes;

  updateBriefingUI();

  if (currentMode === 'exam') {
    examStarted = false;
    document.getElementById('examBriefingView').style.display = 'block';
    document.getElementById('quizView').style.display = 'none';
    const timerContainer = document.getElementById('timerContainer');
    if (timerContainer) timerContainer.style.display = 'inline-flex';
  } else {
    examStarted = true;
    document.getElementById('examBriefingView').style.display = 'none';
    document.getElementById('quizView').style.display = 'block';
    renderQuestion(0);
    renderBottomNav();
    updateProgressBar();
  }
}

function startTimer(totalSeconds) {
  timeRemaining = totalSeconds;
  const timerContainer = document.getElementById('timerContainer');
  const timerText = document.getElementById('timerText');
  timerContainer.style.display = 'inline-flex';

  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeRemaining--;
    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      alert('Time has expired! Submitting your assessment now.');
      endQuiz();
      return;
    }
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    timerText.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    if (timeRemaining < 120) {
      timerContainer.classList.add('warning');
    }
  }, 1000);
}

function getQuestionTypeLabel(type) {
  switch ((type || '').toLowerCase()) {
    case 'mcq':
    case 'obj':
      return 'MULTIPLE CHOICE';
    case 'fill':
      return 'FILL IN THE BLANK';
    case 'dropdown':
      return 'SELECT INLINE';
    case 'dnd':
    case 'matching':
      return 'DRAG & DROP MATCHING';
    case 'theory':
      return 'WRITTEN THEORY';
    default:
      return 'QUESTION';
  }
}

function renderQuestion(idx) {
  currentIndex = idx;
  const q = questions[idx];
  if (!q) return;

  // Header meta
  document.getElementById('qnum').textContent = `QUESTION ${idx + 1} OF ${questions.length}`;
  document.getElementById('qtype').textContent = getQuestionTypeLabel(q.type);
  document.getElementById('sectiontag').textContent = q.note || q.section || courseCode;

  // Question Prompt
  document.getElementById('qtext').textContent = q.q;

  // Media
  const mediaContainer = document.getElementById('mediaContainer');
  if (q.image || q.media) {
    const imgUrl = q.image || q.media;
    mediaContainer.innerHTML = `<img src="${imgUrl}" style="max-width:100%; max-height:280px; border:1.5px solid var(--ink); cursor:zoom-in;" onclick="openLightbox('${imgUrl}')" alt="Figure">`;
    mediaContainer.style.display = 'block';
  } else {
    mediaContainer.innerHTML = '';
    mediaContainer.style.display = 'none';
  }

  // Answer Area
  const answerArea = document.getElementById('answerArea');
  answerArea.innerHTML = '';
  const currentAnswer = userAnswers[idx];

  const qType = (q.type || 'mcq').toLowerCase();

  if (qType === 'mcq' || qType === 'obj') {
    renderMcq(q, answerArea, currentAnswer);
  } else if (qType === 'fill') {
    renderFill(q, answerArea, currentAnswer);
  } else if (qType === 'dropdown') {
    renderDropdown(q, answerArea, currentAnswer);
  } else if (qType === 'dnd' || qType === 'matching') {
    renderDnd(q, answerArea, currentAnswer);
  } else if (qType === 'theory') {
    renderTheory(q, answerArea, currentAnswer);
  }

  // Flag Button status
  const flagBtn = document.getElementById('flagBtn');
  if (flaggedQuestions.has(idx)) {
    flagBtn.textContent = '⚑ Flagged';
    flagBtn.classList.add('flagged');
  } else {
    flagBtn.textContent = '⚑ Flag Question';
    flagBtn.classList.remove('flagged');
  }

  // Nav Buttons
  document.getElementById('prevBtn').disabled = (idx === 0);
  const nextBtn = document.getElementById('nextBtn');
  if (idx === questions.length - 1) {
    nextBtn.textContent = 'Review & Finish →';
  } else {
    nextBtn.textContent = 'Next Question →';
  }

  // Practice feedback check
  const verdict = document.getElementById('verdict');
  if (currentMode === 'practice' && checkedQuestions.has(idx)) {
    showPracticeFeedback(q, currentAnswer);
  } else {
    verdict.className = 'verdict';
    verdict.innerHTML = '';
  }

  renderBottomNav();
  updateProgressBar();
}

/* --- Render Question Types --- */

function renderMcq(q, container, currentAnswer) {
  const optionsDiv = document.createElement('div');
  optionsDiv.className = 'options';

  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

  q.options.forEach((optText, i) => {
    const opt = document.createElement('div');
    opt.className = 'opt';
    if (currentAnswer === i) opt.classList.add('selected');

    if (currentMode === 'practice' && checkedQuestions.has(currentIndex)) {
      if (i === q.correct) opt.classList.add('correct-reveal');
      else if (currentAnswer === i && currentAnswer !== q.correct) opt.classList.add('incorrect-reveal');
    }

    opt.innerHTML = `
      <div class="letter">${letters[i] || i + 1}</div>
      <span class="otext">${optText}</span>
      <span class="key-hint">${letters[i] || ''}</span>
    `;

    opt.onclick = () => {
      userAnswers[currentIndex] = i;
      renderQuestion(currentIndex);
    };

    optionsDiv.appendChild(opt);
  });

  container.appendChild(optionsDiv);
}

function renderFill(q, container, currentAnswer) {
  const fillWrap = document.createElement('div');
  fillWrap.className = 'fillwrap';

  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Type your answer here...';
  input.value = currentAnswer || '';

  if (currentMode === 'practice' && checkedQuestions.has(currentIndex)) {
    const isRight = checkFillCorrectness(q, currentAnswer);
    input.classList.add(isRight ? 'correct-reveal' : 'incorrect-reveal');
  }

  input.oninput = (e) => {
    userAnswers[currentIndex] = e.target.value.trim();
    updateProgressBar();
  };

  input.onkeydown = (e) => {
    if (e.key === 'Enter') {
      goNext();
    }
  };

  fillWrap.appendChild(input);

  const hint = document.createElement('div');
  hint.className = 'fillhint';
  hint.textContent = 'Fill in the exact term or phrase required.';
  fillWrap.appendChild(hint);

  container.appendChild(fillWrap);
}

function renderDropdown(q, container, currentAnswer) {
  // q.sentence has placeholders like [blank1] or array of segments
  const wrap = document.createElement('div');
  wrap.className = 'fillwrap';

  const sentence = q.sentence || q.q;
  const select = document.createElement('select');
  select.className = 'dropdown-inline';
  
  const defOption = document.createElement('option');
  defOption.value = '';
  defOption.textContent = '-- Choose best option --';
  select.appendChild(defOption);

  (q.options || []).forEach(opt => {
    const optEl = document.createElement('option');
    optEl.value = opt;
    optEl.textContent = opt;
    if (currentAnswer === opt) optEl.selected = true;
    select.appendChild(optEl);
  });

  select.onchange = (e) => {
    userAnswers[currentIndex] = e.target.value;
    updateProgressBar();
    renderBottomNav();
  };

  wrap.innerHTML = `<p style="font-size:16px; line-height:1.6; margin-bottom:12px;">${sentence}</p>`;
  wrap.appendChild(select);
  container.appendChild(wrap);
}

function renderDnd(q, container, currentAnswer) {
  // Matching items: pairs = [{ left: "Item 1", right: "Definition 1" }]
  const pairs = q.pairs || [];
  const wrap = document.createElement('div');
  wrap.className = 'dnd-container';

  if (!userAnswers[currentIndex]) {
    userAnswers[currentIndex] = {}; // { leftItem: assignedRightItem }
  }
  const currentMatches = userAnswers[currentIndex];

  const leftCol = document.createElement('div');
  leftCol.className = 'dnd-column';
  leftCol.innerHTML = '<h4>Concepts / Terms</h4>';

  const rightCol = document.createElement('div');
  rightCol.className = 'dnd-column';
  rightCol.innerHTML = '<h4>Matched Definitions</h4>';

  pairs.forEach((pair, idx) => {
    const leftItem = document.createElement('div');
    leftItem.className = 'dnd-item';
    leftItem.textContent = pair.left;
    leftCol.appendChild(leftItem);

    const slot = document.createElement('div');
    slot.className = 'dnd-slot';
    const assigned = currentMatches[pair.left] || '';

    const select = document.createElement('select');
    select.style.margin = '0';
    select.innerHTML = '<option value="">-- Match with --</option>' +
      pairs.map(p => `<option value="${p.right}" ${assigned === p.right ? 'selected' : ''}>${p.right}</option>`).join('');

    select.onchange = (e) => {
      currentMatches[pair.left] = e.target.value;
      updateProgressBar();
      renderBottomNav();
    };

    slot.appendChild(select);
    rightCol.appendChild(slot);
  });

  wrap.appendChild(leftCol);
  wrap.appendChild(rightCol);
  container.appendChild(wrap);
}

function renderTheory(q, container, currentAnswer) {
  const wrap = document.createElement('div');
  wrap.className = 'fillwrap';

  const textarea = document.createElement('textarea');
  textarea.className = 'theory-textarea';
  textarea.placeholder = 'Draft your points, essay response, or study notes here...';
  textarea.value = currentAnswer || '';

  textarea.oninput = (e) => {
    userAnswers[currentIndex] = e.target.value;
    updateProgressBar();
  };

  wrap.appendChild(textarea);

  const guide = document.createElement('p');
  guide.style.fontSize = '12px';
  guide.style.color = 'var(--ink-soft)';
  guide.textContent = 'Theory questions allow self-reflection and notebook study. Key pointers and reference answers will be displayed upon review.';
  wrap.appendChild(guide);

  container.appendChild(wrap);
}

/* --- Navigation & State --- */

window.goNext = () => {
  if (currentIndex < questions.length - 1) {
    renderQuestion(currentIndex + 1);
  } else {
    // Reached the end
    confirmEndQuiz();
  }
};

window.goPrev = () => {
  if (currentIndex > 0) {
    renderQuestion(currentIndex - 1);
  }
};

window.toggleFlag = () => {
  if (flaggedQuestions.has(currentIndex)) {
    flaggedQuestions.delete(currentIndex);
  } else {
    flaggedQuestions.add(currentIndex);
  }
  renderQuestion(currentIndex);
};

window.checkCurrentAnswer = () => {
  if (currentMode !== 'practice') return;
  checkedQuestions.add(currentIndex);
  renderQuestion(currentIndex);
};

function checkFillCorrectness(q, ans) {
  if (!ans) return false;
  const clean = (ans || '').trim().toLowerCase();
  const accepted = (q.accepted || [q.answer || q.display || '']).map(a => a.toLowerCase().trim());
  return accepted.includes(clean);
}

function showPracticeFeedback(q, ans) {
  const verdict = document.getElementById('verdict');
  const qType = (q.type || 'mcq').toLowerCase();
  let isCorrect = false;
  let correctText = '';

  if (qType === 'mcq' || qType === 'obj') {
    isCorrect = (ans === q.correct);
    correctText = q.options[q.correct] || '';
  } else if (qType === 'fill') {
    isCorrect = checkFillCorrectness(q, ans);
    correctText = q.display || (q.accepted ? q.accepted[0] : '');
  } else if (qType === 'dropdown') {
    const expected = (typeof q.correct === 'number' && q.options) ? q.options[q.correct] : q.correct;
    isCorrect = (ans === expected);
    correctText = expected || '';
  } else if (qType === 'dnd' || qType === 'matching') {
    const pairs = q.pairs || [];
    const matches = ans || {};
    isCorrect = pairs.length > 0 && pairs.every(p => matches[p.left] === p.right);
    correctText = pairs.map(p => `${p.left} → ${p.right}`).join('; ');
  } else if (qType === 'theory') {
    isCorrect = true; // Theory is self-evaluated
    correctText = q.modelAnswer || q.explain || 'Self-assessed response.';
  }

  verdict.className = 'verdict show ' + (isCorrect ? 'right' : 'wrong');
  verdict.innerHTML = `
    <div>
      <b>${isCorrect ? '✓ Well Done!' : '✗ Needs Review'}</b>
      <div>Correct: <strong>${correctText}</strong></div>
      ${q.explain ? `<div class="note">${q.explain}</div>` : ''}
    </div>
  `;
}

function updateProgressBar() {
  const answeredCount = Object.keys(userAnswers).filter(k => {
    const val = userAnswers[k];
    if (typeof val === 'object' && val !== null) {
      return Object.values(val).some(v => !!v);
    }
    return val !== undefined && val !== '';
  }).length;

  const total = questions.length || 1;
  const pct = Math.round((answeredCount / total) * 100);

  document.getElementById('progressFill').style.width = `${pct}%`;
  document.getElementById('progressLabel').textContent = `${answeredCount} / ${total} answered (${pct}%)`;
}

function renderBottomNav() {
  const grid = document.getElementById('gridNav');
  grid.innerHTML = '';

  questions.forEach((q, i) => {
    const btn = document.createElement('button');
    btn.className = 'qbtn';
    btn.textContent = (i + 1);

    const hasAns = (userAnswers[i] !== undefined && userAnswers[i] !== '');
    if (hasAns) btn.classList.add('touched');
    if (flaggedQuestions.has(i)) btn.classList.add('flagged');
    if (i === currentIndex) btn.classList.add('current');

    if (currentMode === 'practice' && checkedQuestions.has(i)) {
      let right = false;
      if (q.type === 'mcq') right = (userAnswers[i] === q.correct);
      else if (q.type === 'fill') right = checkFillCorrectness(q, userAnswers[i]);
      btn.classList.add(right ? 'correct' : 'incorrect');
    }

    btn.onclick = () => renderQuestion(i);
    grid.appendChild(btn);
  });

  const flaggedCount = flaggedQuestions.size;
  document.getElementById('navStats').textContent = flaggedCount > 0 ? `${flaggedCount} flagged` : '';
}

/* --- Keyboard Shortcuts --- */

function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    // Ignore keystrokes when typing in inputs/textareas
    const active = document.activeElement;
    const isInput = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT');

    if (e.key === 'ArrowRight' && !isInput) {
      goNext();
    } else if (e.key === 'ArrowLeft' && !isInput) {
      goPrev();
    } else if ((e.key === 'f' || e.key === 'F') && !isInput) {
      toggleFlag();
    } else if (!isInput) {
      const q = questions[currentIndex];
      if (q && (q.type === 'mcq' || q.type === 'obj') && q.options) {
        const keyMap = { 'a': 0, 'b': 1, 'c': 2, 'd': 3, 'e': 4, '1': 0, '2': 1, '3': 2, '4': 3, '5': 4 };
        const selected = keyMap[e.key.toLowerCase()];
        if (selected !== undefined && selected < q.options.length) {
          userAnswers[currentIndex] = selected;
          renderQuestion(currentIndex);
        }
      }
    }
  });
}

/* --- Lightbox --- */

window.openLightbox = (src) => {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  img.src = src;
  lb.classList.add('show');
};

/* --- Finish / Results Screen --- */

window.confirmEndQuiz = () => {
  const unanswered = questions.length - Object.keys(userAnswers).filter(k => userAnswers[k] !== undefined && userAnswers[k] !== '').length;
  let msg = 'Are you ready to submit your assessment and view your dossier review?';
  if (unanswered > 0) {
    msg = `You still have ${unanswered} unanswered question(s). Are you sure you want to finalize now?`;
  }
  if (confirm(msg)) {
    endQuiz();
  }
};

function endQuiz() {
  if (timerInterval) clearInterval(timerInterval);

  let correctCount = 0;
  let scorableTotal = 0;
  const noteBreakdown = {}; // { note: { correct, total } }

  questions.forEach((q, i) => {
    const note = q.note || q.section || 'General';
    if (!noteBreakdown[note]) noteBreakdown[note] = { correct: 0, total: 0 };

    const qType = (q.type || 'mcq').toLowerCase();
    const userAns = userAnswers[i];
    let isCorrect = false;

    if (qType === 'theory') {
      // Not graded numerically
    } else {
      scorableTotal++;
      noteBreakdown[note].total++;

      if (qType === 'mcq' || qType === 'obj') {
        if (userAns === q.correct) isCorrect = true;
      } else if (qType === 'fill') {
        if (checkFillCorrectness(q, userAns)) isCorrect = true;
      } else if (qType === 'dropdown') {
        const expected = (typeof q.correct === 'number' && q.options) ? q.options[q.correct] : q.correct;
        if (userAns === expected) isCorrect = true;
      } else if (qType === 'dnd' || qType === 'matching') {
        const pairs = q.pairs || [];
        const matches = userAns || {};
        const allCorrect = pairs.every(p => matches[p.left] === p.right);
        if (allCorrect && pairs.length > 0) isCorrect = true;
      }

      if (isCorrect) {
        correctCount++;
        noteBreakdown[note].correct++;
      }
    }
  });

  const finalScoreEl = document.getElementById('finalScore');
  const finalPctEl = document.getElementById('finalPct');
  const pct = scorableTotal > 0 ? Math.round((correctCount / scorableTotal) * 100) : 100;

  finalScoreEl.textContent = `${correctCount} / ${scorableTotal}`;
  
  const elapsedMinutes = Math.max(1, Math.round((Date.now() - startTime) / 60000));
  document.getElementById('timeSpent').textContent = `${elapsedMinutes} min`;
  finalPctEl.textContent = `${pct}% Overall Mastery`;

  // Cozy Journal Note based on performance
  const journalNote = document.getElementById('journalNote');
  if (pct >= 80) {
    journalNote.textContent = '"Splendid work! Your grasp of this material is firm and disciplined. Make a quick note of the few minor slips and proceed to the next unit."';
  } else if (pct >= 50) {
    journalNote.textContent = '"Steady progress. You have the core foundation in place. Revisit the lecture notes for your flagged concepts before attempting the next past question set."';
  } else {
    journalNote.textContent = '"A valuable diagnosis. Don\'t be discouraged—this page highlights exactly where deeper reading will yield the highest returns. Return to the week slides and try again."';
  }

  // Breakdown by section
  const breakdownList = document.getElementById('breakdownList');
  breakdownList.innerHTML = '';
  for (const [note, stat] of Object.entries(noteBreakdown)) {
    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.justifyContent = 'space-between';
    row.style.padding = '8px 0';
    row.style.borderBottom = '1px dashed var(--rule)';
    row.style.fontSize = '13.5px';
    row.style.fontFamily = "'JetBrains Mono', monospace";
    row.innerHTML = `<span>${note}</span><span>${stat.correct} / ${stat.total}</span>`;
    breakdownList.appendChild(row);
  }

  // Save performance record to Performance Tracking
  const elapsedSeconds = Math.max(1, Math.round((Date.now() - startTime) / 1000));
  savePerformanceRecord(correctCount, scorableTotal, pct, elapsedSeconds, noteBreakdown);

  // Build Full Review Notebook
  buildReviewList();

  // Toggle views
  document.getElementById('quizView').style.display = 'none';
  document.getElementById('resultsView').style.display = 'block';
  window.scrollTo(0, 0);
}

function savePerformanceRecord(correctCount, scorableTotal, pct, elapsedSeconds, noteBreakdown) {
  try {
    const userJson = localStorage.getItem('quizUser');
    const currentUser = userJson ? JSON.parse(userJson) : null;
    const userId = currentUser ? currentUser.id : 'guest';
    const userName = currentUser ? currentUser.name : 'Student';

    const record = {
      id: 'perf_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
      userId: userId,
      userName: userName,
      courseCode: courseCode,
      quizId: quizId,
      quizTitle: (quizData && quizData.meta && quizData.meta.title) ? quizData.meta.title : `${courseCode} Assessment`,
      mode: currentMode,
      score: correctCount,
      total: scorableTotal,
      percentage: pct,
      timeSpentSeconds: elapsedSeconds,
      timeSpentMinutes: Math.max(1, Math.round(elapsedSeconds / 60)),
      durationLimitMinutes: (currentMode === 'exam' ? chosenDurationMinutes : null),
      timestamp: Date.now(),
      dateFormatted: new Date().toLocaleDateString(undefined, { 
        month: 'short', day: 'numeric', year: 'numeric', 
        hour: '2-digit', minute: '2-digit' 
      }),
      noteBreakdown: noteBreakdown,
      flaggedCount: flaggedQuestions.size,
      passed: pct >= 50
    };

    const existing = JSON.parse(localStorage.getItem('quizPerformances') || '[]');
    
    // Find previous attempts for this user and this quiz
    const previousAttempts = existing.filter(r => r.userId === userId && r.quizId === quizId && r.courseCode === courseCode);
    const prevBest = previousAttempts.length > 0
      ? previousAttempts.reduce((max, r) => Math.max(max, r.percentage || 0), 0)
      : -1;

    existing.unshift(record);
    if (existing.length > 200) existing.length = 200;
    localStorage.setItem('quizPerformances', JSON.stringify(existing));

    // Update feedback compare text on results card
    const compareEl = document.getElementById('perfHistoryCompare');
    if (compareEl) {
      if (previousAttempts.length === 0) {
        compareEl.innerHTML = `First recorded evaluation for <strong>${record.quizTitle}</strong> (${record.mode === 'exam' ? 'Timed Exam' : 'Practice Mode'}). Performance tracking dossier updated!`;
      } else {
        const lastScore = previousAttempts[0].percentage;
        if (pct > prevBest) {
          compareEl.innerHTML = `🌟 <strong>New Personal Best!</strong> You scored ${pct}%, surpassing your prior record of ${prevBest}%. (Attempt #${previousAttempts.length + 1})`;
        } else {
          compareEl.innerHTML = `Prior attempt: ${lastScore}% · All-time best: ${Math.max(prevBest, pct)}% (Attempt #${previousAttempts.length + 1})`;
        }
      }
    }

    return record;
  } catch (err) {
    console.error('Failed to save performance record:', err);
    return null;
  }
}

function buildReviewList() {
  const reviewList = document.getElementById('reviewList');
  reviewList.innerHTML = '';

  questions.forEach((q, i) => {
    const qType = (q.type || 'mcq').toLowerCase();
    const userAns = userAnswers[i];
    let isCorrect = false;
    let userAnsText = 'No Answer Given';
    let correctAnsText = '';

    if (qType === 'mcq' || qType === 'obj') {
      if (userAns !== undefined) userAnsText = q.options[userAns] || 'None';
      correctAnsText = q.options[q.correct] || '';
      isCorrect = (userAns === q.correct);
    } else if (qType === 'fill') {
      userAnsText = userAns || 'No Answer Given';
      correctAnsText = q.display || (q.accepted ? q.accepted.join(' / ') : '');
      isCorrect = checkFillCorrectness(q, userAns);
    } else if (qType === 'dropdown') {
      const expected = (typeof q.correct === 'number' && q.options) ? q.options[q.correct] : q.correct;
      userAnsText = userAns || 'No Answer Given';
      correctAnsText = expected || '';
      isCorrect = (userAns === expected);
    } else if (qType === 'dnd' || qType === 'matching') {
      const pairs = q.pairs || [];
      const matches = userAns || {};
      userAnsText = Object.keys(matches).length > 0
        ? pairs.map(p => `${p.left} → ${matches[p.left] || '—'}`).join('; ')
        : 'No Matches Selected';
      correctAnsText = pairs.map(p => `${p.left} → ${p.right}`).join('; ');
      isCorrect = pairs.length > 0 && pairs.every(p => matches[p.left] === p.right);
    } else if (qType === 'theory') {
      userAnsText = userAns || 'No written response';
      correctAnsText = q.modelAnswer || q.explain || 'Self-assessed';
      isCorrect = true;
    }

    const item = document.createElement('div');
    item.className = 'revitem ' + (isCorrect ? 'ok' : 'bad');
    item.innerHTML = `
      <div class="rq">Q${i + 1}: ${q.q}</div>
      <div class="ryour">Your Record: ${userAnsText}</div>
      <div class="rcorrect">Standard Key: ${correctAnsText}</div>
      ${q.explain ? `<div class="rexplain">Note: ${q.explain}</div>` : ''}
    `;
    reviewList.appendChild(item);
  });
}

window.toggleReview = () => {
  const reviewList = document.getElementById('reviewList');
  reviewList.style.display = (reviewList.style.display === 'none') ? 'block' : 'none';
};

window.retakeQuiz = () => {
  userAnswers = {};
  flaggedQuestions.clear();
  checkedQuestions.clear();
  currentIndex = 0;
  if (timerInterval) clearInterval(timerInterval);

  document.getElementById('resultsView').style.display = 'none';

  if (currentMode === 'exam') {
    examStarted = false;
    updateBriefingUI();
    document.getElementById('examBriefingView').style.display = 'block';
    document.getElementById('quizView').style.display = 'none';
  } else {
    examStarted = true;
    startTime = Date.now();
    document.getElementById('examBriefingView').style.display = 'none';
    document.getElementById('quizView').style.display = 'block';
    renderQuestion(0);
    renderBottomNav();
    updateProgressBar();
  }
  window.scrollTo(0, 0);
};
