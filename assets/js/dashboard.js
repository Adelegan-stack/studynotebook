document.addEventListener('DOMContentLoaded', async () => {
  const userJson = localStorage.getItem('quizUser');
  if (!userJson) {
    window.location.href = 'index.html';
    return;
  }

  const user = JSON.parse(userJson);
  document.getElementById('userName').textContent = user.name;
  document.getElementById('userMeta').textContent = 'Level ' + user.level + ' · ' + user.program;

  const courseGrid = document.getElementById('courseGrid');
  const viewCourses = document.getElementById('view-courses');
  const viewWeeks = document.getElementById('view-weeks');
  const viewPerformance = document.getElementById('view-performance');
  const tabCourses = document.getElementById('tabCourses');
  const tabPerformance = document.getElementById('tabPerformance');

  const enrolled = user.courses || [];
  document.getElementById('courseCount').textContent = `${enrolled.length} active courses`;

  // Render enrolled courses cards
  enrolled.forEach(courseCode => {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
      <h3>${courseCode}</h3>
      <div class="meta">View syllabus, cheatsheets, notes & quizzes</div>
      <div class="badge">Study Dossier</div>
    `;
    card.onclick = () => loadCourse(courseCode);
    courseGrid.appendChild(card);
  });

  // Performance helpers
  function getUserPerformances() {
    try {
      const all = JSON.parse(localStorage.getItem('quizPerformances') || '[]');
      return all.filter(r => r.userId === user.id);
    } catch (e) {
      return [];
    }
  }

  function getQuizBestScore(courseCode, quizId) {
    const perfs = getUserPerformances();
    const matched = perfs.filter(r => r.courseCode === courseCode && r.quizId === quizId);
    if (matched.length === 0) return null;
    return matched.reduce((max, r) => Math.max(max, r.percentage), 0);
  }

  function updatePerfBadge() {
    const perfs = getUserPerformances();
    const badge = document.getElementById('perfBadge');
    if (badge) badge.textContent = perfs.length;
  }
  updatePerfBadge();

  // Tab switching
  window.switchDashboardTab = (tab) => {
    if (tab === 'courses') {
      tabCourses.classList.add('active');
      tabPerformance.classList.remove('active');
      viewPerformance.classList.remove('active');
      viewCourses.classList.add('active');
      viewWeeks.classList.remove('active');
    } else if (tab === 'performance') {
      tabPerformance.classList.add('active');
      tabCourses.classList.remove('active');
      viewCourses.classList.remove('active');
      viewWeeks.classList.remove('active');
      viewPerformance.classList.add('active');
      renderPerformanceView();
    }
    window.scrollTo(0, 0);
  };

  // Check URL params for direct navigation
  const urlParams = new URLSearchParams(window.location.search);
  const targetView = urlParams.get('view') || window.location.hash.replace('#', '');
  const targetCourse = urlParams.get('course');

  if (targetView === 'performance') {
    window.switchDashboardTab('performance');
  } else if (targetCourse && enrolled.includes(targetCourse)) {
    loadCourse(targetCourse);
  }

  function renderFileButton(material) {
    const type = (material.type || '').toLowerCase();
    const file = material.file || '';

    if (type === 'md' || file.endsWith('.md')) {
      return `<button class="btn primary btn-sm" onclick="readMarkdown('${file}')">Read Note</button>`;
    }
    if (type === 'pdf' || type === 'image' || type === 'jpg' || type === 'png') {
      return `<a href="${file}" target="_blank" class="btn primary btn-sm">View</a>` +
             `<a href="${file}" download class="btn ghost btn-sm btn-download">Download</a>`;
    }
    return `<a href="${file}" download class="btn primary btn-sm">Download</a>`;
  }

  async function loadCourse(courseCode) {
    const url = 'data/courses/' + courseCode + '/course.json';
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status + ' - course dossier not found');
      const courseData = await res.json();

      document.getElementById('courseTitle').textContent = courseData.code + ': ' + courseData.title;
      document.getElementById('courseDesc').textContent = courseData.description || '';

      // Direct link to Solved Past Questions
      const solLinkBox = document.getElementById('courseSolutionsLink');
      solLinkBox.innerHTML = `
        <a href="solutions.html?course=${courseCode}" class="btn ghost btn-sm" style="text-decoration:none;">
          📖 View Solved Past Questions
        </a>
      `;

      const weeksContainer = document.getElementById('weeksContainer');
      weeksContainer.innerHTML = '';

      if (courseData.weeks && courseData.weeks.length > 0) {
        courseData.weeks.forEach(week => {
          const weekDiv = document.createElement('div');
          weekDiv.className = 'week-block';
          
          const matCount = (week.materials ? week.materials.length : 0);
          const csCount = (week.cheatsheets ? week.cheatsheets.length : 0);
          const qCount = (week.quizzes ? week.quizzes.length : 0);

          let html = `<div class="week-header">
            Week ${week.week}: ${week.title}
            <span>${matCount} Files · ${csCount} Cheatsheets · ${qCount} Quizzes</span>
          </div>`;

          // Regular Materials / Notes
          if (week.materials && week.materials.length > 0) {
            week.materials.forEach(mat => {
              html += `<div class="item-card">
                <div>
                  <h3>${mat.title}</h3>
                  <span style="font-family:'JetBrains Mono'; font-size:11px; color:var(--ink-soft);">${(mat.type || 'file').toUpperCase()} Document</span>
                </div>
                <div class="item-actions">${renderFileButton(mat)}</div>
              </div>`;
            });
          }

          // Topic Cheatsheets
          if (week.cheatsheets && week.cheatsheets.length > 0) {
            week.cheatsheets.forEach(cs => {
              html += `<div class="item-card" style="border-left: 3.5px solid var(--mark); background: var(--mark-soft);">
                <div>
                  <h3 style="margin-bottom:3px;">📝 ${cs.title}</h3>
                  <span style="font-family:'JetBrains Mono'; font-size:11px; color:var(--ink-soft);">High-Yield Quick Revision Cheatsheet</span>
                </div>
                <div class="item-actions">${renderFileButton(cs)}</div>
              </div>`;
            });
          }

          // Quizzes / Assessments with live Best Score tracking
          if (week.quizzes && week.quizzes.length > 0) {
            week.quizzes.forEach(q => {
              const bestScore = getQuizBestScore(courseCode, q.quiz);
              const scoreBadge = bestScore !== null
                ? `<span class="score-pill ${bestScore >= 70 ? 'mastery' : (bestScore >= 50 ? 'passing' : 'review')}" style="margin-left:6px; font-size:10px;">Best: ${bestScore}%</span>`
                : '';

              html += `<div class="item-card" style="border-left: 3.5px solid var(--accent);">
                <div>
                  <h3 style="margin-bottom:3px;">${q.title}</h3>
                  <div style="display:flex; align-items:center; gap:6px;">
                    <span style="font-family:'JetBrains Mono'; font-size:11px; color:var(--ink-soft);">Assessment</span>
                    ${scoreBadge}
                  </div>
                </div>
                <div class="item-actions">
                  <a href="quiz.html?course=${courseCode}&quiz=${q.quiz}&mode=practice" class="btn ghost btn-sm" style="text-decoration:none;">Practice Mode</a>
                  <a href="quiz.html?course=${courseCode}&quiz=${q.quiz}&mode=exam" class="btn primary btn-sm" style="text-decoration:none;">Exam Mode</a>
                </div>
              </div>`;
            });
          }

          weekDiv.innerHTML = html;
          weeksContainer.appendChild(weekDiv);
        });
      } else {
        weeksContainer.innerHTML = '<p style="font-family:\'JetBrains Mono\'; color:var(--ink-soft);">No weekly syllabus uploaded yet for this course.</p>';
      }

      // Past Questions Section
      const pqSection = document.getElementById('pastQuestionsContainer');
      const pqList = document.getElementById('pqList');
      pqList.innerHTML = '';

      if (courseData.pastQuestions && courseData.pastQuestions.length > 0) {
        pqSection.style.display = 'block';
        courseData.pastQuestions.forEach(pq => {
          const div = document.createElement('div');
          div.className = 'item-card';

          let actionsHtml = renderFileButton(pq);
          if (pq.solutionFile) {
            actionsHtml += `<a href="solutions.html?course=${courseCode}&file=${pq.solutionFile}" class="btn ghost btn-sm" style="margin-left:4px;">View Solutions</a>`;
          } else if (pq.solution) {
            actionsHtml += `<a href="${pq.solution}" target="_blank" class="btn ghost btn-sm" style="margin-left:4px;">Answer Key</a>`;
          }

          div.innerHTML = `
            <div>
              <h3>${pq.title}</h3>
              <span style="font-family:'JetBrains Mono'; font-size:11px; color:var(--ink-soft);">Past Question Archive</span>
            </div>
            <div class="item-actions">${actionsHtml}</div>
          `;
          pqList.appendChild(div);
        });
      } else {
        pqSection.style.display = 'none';
      }

      tabCourses.classList.add('active');
      tabPerformance.classList.remove('active');
      viewCourses.classList.remove('active');
      viewPerformance.classList.remove('active');
      viewWeeks.classList.add('active');
      window.scrollTo(0, 0);
    } catch (err) {
      console.error(err);
      alert('Could not load ' + courseCode + ' dossier.\n\n' + err.message);
    }
  }

  // Performance Tracking View Renderer
  function renderPerformanceView() {
    const records = getUserPerformances();
    updatePerfBadge();

    // Summary calculation
    const totalCount = records.length;
    const examCount = records.filter(r => r.mode === 'exam').length;
    const pracCount = records.filter(r => r.mode === 'practice').length;

    let avgScore = 0;
    let bestScore = 0;
    let bestCourse = '--';
    let totalSeconds = 0;
    let passCount = 0;

    if (totalCount > 0) {
      let scoreSum = 0;
      records.forEach(r => {
        scoreSum += (r.percentage || 0);
        if (r.percentage > bestScore) {
          bestScore = r.percentage;
          bestCourse = r.courseCode;
        }
        totalSeconds += (r.timeSpentSeconds || ((r.timeSpentMinutes || 1) * 60));
        if (r.percentage >= 50) passCount++;
      });
      avgScore = Math.round(scoreSum / totalCount);
    }

    // Populate stat cards
    const statAvgScore = document.getElementById('statAvgScore');
    const statGrade = document.getElementById('statGrade');
    const statTotalTests = document.getElementById('statTotalTests');
    const statTestBreakdown = document.getElementById('statTestBreakdown');
    const statBestScore = document.getElementById('statBestScore');
    const statBestCourse = document.getElementById('statBestCourse');
    const statTotalTime = document.getElementById('statTotalTime');
    const statPassRate = document.getElementById('statPassRate');

    if (totalCount === 0) {
      statAvgScore.textContent = '--%';
      statGrade.textContent = 'No attempts recorded';
      statTotalTests.textContent = '0';
      statTestBreakdown.textContent = '0 Exam · 0 Practice';
      statBestScore.textContent = '--%';
      statBestCourse.textContent = 'None yet';
      statTotalTime.textContent = '0m';
      statPassRate.textContent = 'Pass Rate: --%';
    } else {
      statAvgScore.textContent = avgScore + '%';
      if (avgScore >= 80) statGrade.textContent = '🌟 First Class / Mastery';
      else if (avgScore >= 60) statGrade.textContent = '✓ Credit / Strong';
      else if (avgScore >= 50) statGrade.textContent = 'Pass / Needs Practice';
      else statGrade.textContent = 'Needs Revision';

      statTotalTests.textContent = totalCount;
      statTestBreakdown.textContent = `${examCount} Exam · ${pracCount} Practice`;
      statBestScore.textContent = bestScore + '%';
      statBestCourse.textContent = `Achieved in ${bestCourse}`;

      const totalMins = Math.round(totalSeconds / 60);
      if (totalMins >= 60) {
        const hrs = Math.floor(totalMins / 60);
        const remM = totalMins % 60;
        statTotalTime.textContent = `${hrs}h ${remM}m`;
      } else {
        statTotalTime.textContent = `${Math.max(1, totalMins)}m`;
      }

      const passRate = Math.round((passCount / totalCount) * 100);
      statPassRate.textContent = `Pass Rate: ${passRate}%`;
    }

    // Course Subject Mastery
    renderCourseMastery(records);

    // Course filter dropdown setup
    const filterSelect = document.getElementById('perfFilterCourse');
    filterSelect.innerHTML = '<option value="ALL">All Courses</option>';
    const seenCourses = new Set();
    enrolled.forEach(c => seenCourses.add(c));
    records.forEach(r => seenCourses.add(r.courseCode));
    seenCourses.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      filterSelect.appendChild(opt);
    });

    filterPerformanceLog();
  }

  function renderCourseMastery(records) {
    const masteryContainer = document.getElementById('courseMasteryList');
    masteryContainer.innerHTML = '';

    const coursesToTrack = [...new Set([...enrolled, ...records.map(r => r.courseCode)])];

    if (coursesToTrack.length === 0) {
      masteryContainer.innerHTML = '<p style="color:var(--ink-soft); font-family:\'JetBrains Mono\'; font-size:12px;">No courses available.</p>';
      return;
    }

    coursesToTrack.forEach(cCode => {
      const cRecords = records.filter(r => r.courseCode === cCode);
      const count = cRecords.length;
      let avg = 0;
      let highest = 0;

      if (count > 0) {
        const sum = cRecords.reduce((acc, r) => acc + (r.percentage || 0), 0);
        avg = Math.round(sum / count);
        highest = cRecords.reduce((max, r) => Math.max(max, r.percentage || 0), 0);
      }

      let statusPill = '';
      if (count === 0) {
        statusPill = '<span class="score-pill" style="background:var(--paper2); color:var(--ink-soft);">Untested</span>';
      } else if (avg >= 75) {
        statusPill = '<span class="score-pill mastery">Mastery</span>';
      } else if (avg >= 50) {
        statusPill = '<span class="score-pill passing">Competent</span>';
      } else {
        statusPill = '<span class="score-pill review">Needs Work</span>';
      }

      const card = document.createElement('div');
      card.className = 'mastery-card';
      card.innerHTML = `
        <div class="mastery-card-header">
          <div>
            <h4>${cCode}</h4>
            <span style="font-family:'JetBrains Mono'; font-size:11px; color:var(--ink-soft);">${count} Assessment(s) Taken</span>
          </div>
          <div>${statusPill}</div>
        </div>
        <div class="mastery-bar-track">
          <div class="mastery-bar-fill" style="width: ${count > 0 ? avg : 0}%; ${avg < 50 && count > 0 ? 'background:var(--flag);' : (avg < 75 ? 'background:var(--mark);' : '')}"></div>
        </div>
        <div style="display:flex; justify-content:space-between; font-family:'JetBrains Mono'; font-size:11px; color:var(--ink-soft); margin-top:6px;">
          <span>Average: <strong>${count > 0 ? avg + '%' : '--'}</strong></span>
          <span>Highest: <strong>${count > 0 ? highest + '%' : '--'}</strong></span>
        </div>
      `;
      masteryContainer.appendChild(card);
    });
  }

  // Filter and display history log
  window.filterPerformanceLog = () => {
    const courseVal = document.getElementById('perfFilterCourse').value;
    const modeVal = document.getElementById('perfFilterMode').value;
    let records = getUserPerformances();

    if (courseVal !== 'ALL') {
      records = records.filter(r => r.courseCode === courseVal);
    }
    if (modeVal !== 'ALL') {
      records = records.filter(r => r.mode === modeVal);
    }

    renderPerformanceList(records);
  };

  function renderPerformanceList(records) {
    const container = document.getElementById('perfLogContainer');
    const countEl = document.getElementById('perfLogCount');
    countEl.textContent = `${records.length} Record${records.length === 1 ? '' : 's'} Displayed`;
    container.innerHTML = '';

    if (records.length === 0) {
      container.innerHTML = `
        <div style="text-align:center; padding:36px 16px; background:var(--paper-soft); border:1.5px dashed var(--rule);">
          <div style="font-size:28px; margin-bottom:8px;">📓</div>
          <h4 style="font-family:'Special Elite'; margin:0 0 6px 0; font-size:16px;">No Assessment Records Found</h4>
          <p style="color:var(--ink-soft); font-size:13px; max-width:420px; margin:0 auto 16px;">
            You have not completed any quizzes matching this filter. Start an assessment in Timed Exam or Practice Mode to build your performance profile.
          </p>
          <button class="btn primary btn-sm" onclick="switchDashboardTab('courses')">Browse Enrolled Courses</button>
        </div>
      `;
      return;
    }

    records.forEach((record, idx) => {
      const item = document.createElement('div');
      item.className = 'perf-log-item';
      const pct = record.percentage || 0;
      const pctClass = pct >= 70 ? 'mastery' : (pct >= 50 ? 'passing' : 'review');
      const drawerId = `drawer_${record.id || idx}`;

      let breakdownRows = '';
      if (record.noteBreakdown && Object.keys(record.noteBreakdown).length > 0) {
        for (const [section, stat] of Object.entries(record.noteBreakdown)) {
          breakdownRows += `
            <div style="display:flex; justify-content:space-between; padding:3px 0; border-bottom:1px dotted var(--rule);">
              <span>${section}</span>
              <span><strong>${stat.correct}</strong> / ${stat.total}</span>
            </div>
          `;
        }
      } else {
        breakdownRows = '<div style="color:var(--ink-soft);">No section breakdown available for this attempt.</div>';
      }

      const durationInfo = record.mode === 'exam' && record.durationLimitMinutes
        ? ` · Time Limit: ${record.durationLimitMinutes}m`
        : '';

      item.innerHTML = `
        <div class="perf-log-header">
          <div>
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
              <span class="mode-tag ${record.mode}">${record.mode === 'exam' ? 'TIMED EXAM' : 'PRACTICE'}</span>
              <strong style="font-family:'Source Serif 4'; font-size:15px; color:var(--ink);">${record.courseCode} · ${record.quizTitle}</strong>
            </div>
            <div style="font-family:'JetBrains Mono'; font-size:11px; color:var(--ink-soft);">
              📅 ${record.dateFormatted || new Date(record.timestamp || Date.now()).toLocaleDateString()}
              · Completed in ${record.timeSpentMinutes || 1} min${durationInfo}
              ${record.flaggedCount ? `· ⚑ ${record.flaggedCount} Flagged` : ''}
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <div style="text-align:right;">
              <span class="score-pill ${pctClass}" style="font-size:13px;">${pct}%</span>
              <div style="font-family:'JetBrains Mono'; font-size:11px; color:var(--ink-soft);">${record.score} / ${record.total}</div>
            </div>
            <button class="btn ghost btn-sm" onclick="toggleDrawer('${drawerId}')">Details ▾</button>
            <a href="quiz.html?course=${record.courseCode}&quiz=${record.quizId}&mode=${record.mode}" class="btn primary btn-sm" style="text-decoration:none;">Retake</a>
          </div>
        </div>
        <div id="${drawerId}" class="perf-breakdown-drawer">
          <div style="font-weight:600; margin-bottom:6px; text-transform:uppercase; font-size:11px; color:var(--ink-soft);">
            Topic Performance Breakdown
          </div>
          ${breakdownRows}
        </div>
      `;
      container.appendChild(item);
    });
  }

  window.toggleDrawer = (drawerId) => {
    const drawer = document.getElementById(drawerId);
    if (drawer) drawer.classList.toggle('open');
  };

  window.clearPerformanceHistory = () => {
    if (confirm('Are you sure you want to reset your academic performance records? This will clear all logged examination and practice attempts for this account.')) {
      try {
        const all = JSON.parse(localStorage.getItem('quizPerformances') || '[]');
        const remaining = all.filter(r => r.userId !== user.id);
        localStorage.setItem('quizPerformances', JSON.stringify(remaining));
        renderPerformanceView();
        updatePerfBadge();
      } catch (e) {
        console.error(e);
      }
    }
  };

  window.readMarkdown = async (filepath) => {
    try {
      const res = await fetch(filepath);
      if (!res.ok) throw new Error('File not found');
      const text = await res.text();
      const target = document.getElementById('materialText');
      target.innerHTML = (typeof marked !== 'undefined')
        ? marked.parse(text)
        : '<pre style="white-space:pre-wrap;">' + text + '</pre>';
      document.getElementById('materialModal').classList.add('show');
    } catch (err) {
      alert('Failed to load material: ' + err.message);
    }
  };

  window.logout = () => {
    localStorage.removeItem('quizUser');
    window.location.href = 'index.html';
  };

  document.getElementById('backToCourses').onclick = () => {
    window.switchDashboardTab('courses');
  };

  // Resilient Offline Caching Function
  document.getElementById('offlineBtn').onclick = async () => {
    if (!('caches' in window)) return alert('Caching is not supported in this browser.');
    const btn = document.getElementById('offlineBtn');
    btn.textContent = 'Saving for Offline Use...';
    try {
      const cache = await caches.open('study-hub-v6');
      const urlsToCache = new Set([
        '/',
        '/index.html',
        '/dashboard.html',
        '/quiz.html',
        '/solutions.html',
        '/admin.html',
        '/assets/css/main.css',
        '/assets/js/auth.js',
        '/assets/js/dashboard.js',
        '/assets/js/engine.js',
        '/data/users.json',
        '/manifest.webmanifest'
      ]);

      for (const course of user.courses) {
        const courseUrl = 'data/courses/' + course + '/course.json';
        urlsToCache.add(courseUrl);
        urlsToCache.add(`data/courses/${course}/solutions.json`);

        try {
          const res = await fetch(courseUrl);
          if (res.ok) {
            const cData = await res.json();
            if (cData.weeks) {
              cData.weeks.forEach(w => {
                if (w.materials) w.materials.forEach(m => { if (m.file) urlsToCache.add(m.file); });
                if (w.cheatsheets) w.cheatsheets.forEach(cs => { if (cs.file) urlsToCache.add(cs.file); });
                if (w.quizzes) w.quizzes.forEach(q => { if (q.quiz) urlsToCache.add('data/courses/' + course + '/' + q.quiz + '.json'); });
              });
            }
            if (cData.pastQuestions) {
              cData.pastQuestions.forEach(pq => {
                if (pq.file) urlsToCache.add(pq.file);
                if (pq.solution) urlsToCache.add(pq.solution);
              });
            }
          }
        } catch (e) {}
      }

      let successCount = 0;
      for (const url of urlsToCache) {
        try {
          const res = await fetch(url);
          if (res.ok) {
            await cache.put(url, res.clone());
            successCount++;
          }
        } catch (e) {}
      }

      btn.textContent = `✓ Saved Offline (${successCount} files)`;
      btn.style.background = 'var(--ink)';
      btn.style.color = 'var(--card)';
      btn.style.borderColor = 'var(--ink)';
    } catch (err) {
      console.error(err);
      btn.textContent = 'Retry Offline Save';
    }
  };
});
