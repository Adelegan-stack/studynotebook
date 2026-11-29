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

  const enrolled = user.courses || [];
  document.getElementById('courseCount').textContent = `${enrolled.length} active courses`;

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

  // Check URL param or hash to auto-open specific course (e.g. returning from quiz or solutions)
  const urlParams = new URLSearchParams(window.location.search);
  const targetCourse = urlParams.get('course') || window.location.hash.replace('#', '');
  if (targetCourse && enrolled.includes(targetCourse)) {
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

          // Quizzes / Assessments
          if (week.quizzes && week.quizzes.length > 0) {
            week.quizzes.forEach(q => {
              html += `<div class="item-card" style="border-left: 3.5px solid var(--accent);">
                <div>
                  <h3 style="margin-bottom:3px;">${q.title}</h3>
                  <span style="font-family:'JetBrains Mono'; font-size:11px; color:var(--ink-soft);">Assessment</span>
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

      // Past Questions Section (files + answers/solutions)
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

      viewCourses.classList.remove('active');
      viewWeeks.classList.add('active');
      window.scrollTo(0, 0);
    } catch (err) {
      console.error(err);
      alert('Could not load ' + courseCode + ' dossier.\n\n' + err.message);
    }
  }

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
    viewWeeks.classList.remove('active');
    viewCourses.classList.add('active');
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

      // Collect all course syllabus files, markdown cheatsheets, quizzes, solutions, and documents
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

      // Add each individually to prevent one 404 from failing the entire cache operation
      let successCount = 0;
      for (const url of urlsToCache) {
        try {
          const res = await fetch(url);
          if (res.ok) {
            await cache.put(url, res.clone());
            successCount++;
          }
        } catch (e) {
          // Continue caching remaining assets
        }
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
