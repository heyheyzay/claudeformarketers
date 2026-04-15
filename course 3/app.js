const COURSE_NAV = [
  { num:'00', title:'The Shift', lessons:[
    { href:'../../modules/0/index.html', title:'What changed and what it means' }
  ]},
  { num:'01', title:'Your First Tool', lessons:[
    { href:'../../modules/1/index.html', title:'What to build' },
    { href:'../../modules/1/lesson-2.html', title:'Claude Artifacts — build in browser' },
    { href:'../../modules/1/lesson-3.html', title:'The review loop' },
    { href:'../../modules/1/lesson-4.html', title:'Export, deploy, share' },
  ]},
  { num:'02', title:'The Brief', lessons:[
    { href:'../../modules/2/index.html', title:'The spec format' },
    { href:'../../modules/2/lesson-2.html', title:'Anti-patterns' },
    { href:'../../modules/2/lesson-3.html', title:'Templates for marketing tools' },
  ]},
  { num:'03', title:'The Three Decisions', lessons:[
    { href:'../../modules/3/index.html', title:'Do I need to save data?' },
    { href:'../../modules/3/lesson-2.html', title:'Do I need login?' },
    { href:'../../modules/3/lesson-3.html', title:'Is it safe to share?' },
  ]},
  { num:'04', title:'Your First Five Skills', lessons:[
    { href:'../../modules/4/index.html', title:'Lead calculator skill' },
    { href:'../../modules/4/lesson-2.html', title:'Campaign landing page skill' },
    { href:'../../modules/4/lesson-3.html', title:'Brief generator skill' },
    { href:'../../modules/4/lesson-4.html', title:'Comparison page skill' },
    { href:'../../modules/4/lesson-5.html', title:'Client dashboard skill' },
  ]},
  { num:'05', title:'Context Engineering', lessons:[
    { href:'../../modules/5/index.html', title:'CLAUDE.md + your brand files' },
    { href:'../../modules/5/lesson-2.html', title:'Projects, memory + template library' },
  ]},
  { num:'06', title:'Skills + Agents', lessons:[
    { href:'../../modules/6/index.html', title:'Skills — reusable workflows' },
    { href:'../../modules/6/lesson-2.html', title:'Agents — your AI team members' },
    { href:'../../modules/6/lesson-3.html', title:'Routing + running the full team' },
  ]},
];

function buildSidebar(currentHref) {
  const done = JSON.parse(localStorage.getItem('btl_done') || '[]');
  const total = COURSE_NAV.reduce((a,m) => a + m.lessons.length, 0);
  const pct = Math.round((done.length / total) * 100);
  let html = `<div class="sidebar-label">Course outline</div>`;
  html += `<div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>`;
  COURSE_NAV.forEach(mod => {
    html += `<div class="sidebar-module"><div class="sidebar-module-title">${mod.num} · ${mod.title}</div><div class="sidebar-lessons">`;
    mod.lessons.forEach(l => {
      const fn = l.href.split('/').pop();
      const isDone = done.some(d => d.includes(fn));
      const isCurrent = currentHref && currentHref.includes(fn);
      html += `<a href="${l.href}" class="sidebar-lesson${isCurrent?' active':''}${isDone?' done':''}">${l.title}</a>`;
    });
    html += `</div></div>`;
  });
  return html;
}

document.addEventListener('DOMContentLoaded', () => {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.innerHTML = buildSidebar(window.location.pathname);

  // Copy buttons
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const box = btn.closest('.prompt-box');
      const label = box.querySelector('.prompt-label');
      let text = box.innerText;
      if (label) text = text.replace(label.innerText, '').replace(/^copy\n?/i,'').replace(/copied\n?/i,'').trim();
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = 'Copied'; btn.classList.add('copied');
        setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
      });
    });
  });

  // Mark done on scroll
  let marked = false;
  const page = window.location.pathname;
  window.addEventListener('scroll', () => {
    if (marked) return;
    if ((window.scrollY + window.innerHeight) / document.body.scrollHeight > 0.85) {
      marked = true;
      const done = JSON.parse(localStorage.getItem('btl_done') || '[]');
      const fn = page.split('/').pop();
      if (fn && !done.includes(fn)) { done.push(fn); localStorage.setItem('btl_done', JSON.stringify(done)); }
    }
  });
});
