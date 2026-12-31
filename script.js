const projectDetails = {
  retention: {
    eyebrow: 'Data analytics / Business intelligence',
    title: 'Customer Retention & Churn Analysis',
    intro: 'An AI-assisted case study using the IBM Telco public sample to explore churn and retention decisions.',
    bullets: ['7,043 customer records analysed using a relational SQL model.', 'Month-to-month customers show 42.71% churn versus 2.83% for two-year contracts.', 'Logistic regression achieved 0.844 ROC-AUC on a held-out snapshot test set.', 'Power BI and Plotly reports cover churn, risk segments and assumption-based campaign economics.', 'The data are a public sample, not longitudinal evidence; associations are not causal.'],
    tech: ['Python', 'SQL', 'Power BI', 'DAX', 'Scikit-learn', 'Plotly']
  },
  legal: {
    eyebrow: 'AI / NLP / Information Retrieval',
    title: 'Multilingual Legal Information Retrieval & RAG System',
    intro: 'A Bangla-English legal information retrieval system built for cross-lingual evidence retrieval.',
    bullets: [
      'Used BGE-M3 for multilingual dense representations.',
      'Combined FAISS-based dense retrieval with BM25 sparse retrieval.',
      'Added reranking before retrieval-augmented generation.',
      'Focused on retrieving supporting legal evidence across Bangla and English content.'
    ],
    tech: ['BGE-M3', 'FAISS', 'BM25', 'Reranking', 'RAG']
  },
  vision: {
    eyebrow: 'Computer Vision / Self-Supervised Learning',
    title: 'Object Detection with YOLO, RF-DETR & SSL',
    intro: 'An investigation of self-supervised feature transfer for object detection across multiple initialization strategies.',
    bullets: [
      'Compared DINOv3, SimCLR, BYOL, random initialization, and COCO-pretrained models.',
      'Worked with YOLO and RF-DETR object-detection approaches.',
      'Evaluated experiments using mAP, precision, recall, and F1.',
      'Focused on how learned representations transfer into downstream object-detection performance.'
    ],
    tech: ['YOLO', 'RF-DETR', 'DINOv3', 'SimCLR', 'BYOL', 'mAP', 'Precision', 'Recall', 'F1']
  }
};
const previewDescriptions = {"1":'Churn rate 26.54% across 7,043 records. Month-to-month 42.71%, two-year 2.83%.',"2":'Churn by contract length. Month-to-month 42.71%, two-year 2.83%.',"3":'Retention campaign estimates depend on costs and retained revenue.',"4":'Held-out logistic regression ROC-AUC of 0.844.'};
const preview = document.querySelector('#dashboard-preview');
const tabs = document.querySelectorAll('[data-preview]');
tabs.forEach(tab => tab.addEventListener('click', () => {
  const key = tab.dataset.preview;
  const path = 'reports/' + key + '.svg';
  preview.src = path;
  preview.alt = previewDescriptions[key];
  document.querySelector('#dashboard-image-link').href = path;
  tabs.forEach(item => item.setAttribute('aria-pressed', String(item === tab)));
}));

// Desktop shell. Only one document occupies the main workspace at a time.
const $ = selector => document.querySelector(selector);
const apps = [...document.querySelectorAll('#workspace section')];
const launcher = $('#launcher');
const start = $('#start');
const tasks = $('#tasks');
const compact = matchMedia('(max-width: 1050px), (max-height: 650px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const taskMap = new Map();
const stack = [];
const sideApp = app => ['skills', 'contact'].includes(app.id);
let active;
let layer = 2;
let sound;

function icon(id) {
  return '<img alt="" src="icons/' + id + '.svg">';
}
function button(label, action, markup = label) {
  const b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('aria-label', label);
  b.innerHTML = markup;
  b.addEventListener('click', action);
  return b;
}
function animateWindow(app, opening) {
  if (reduced.matches) return;
  const frames = [{opacity:0, transform:'scale(.98)'}, {opacity:1, transform:'scale(1)'}];
  return app.animate(opening ? frames : frames.reverse(), {duration: opening ? 125 : 85});
}
function sync() {
  for (const app of apps) {
    const current = app === active;
    const secondary = !compact.matches && active && !active.classList.contains('max');
    const visible = stack.includes(app) && (current || (secondary &&
      !app.classList.contains('max') && (sideApp(app) ||
      app === stack.find(item => !sideApp(item) && !item.classList.contains('max')))));
    app.hidden = !visible;
    app.classList.toggle('active', current);
    taskMap.get(app)?.setAttribute('aria-pressed', String(current));
  }
}
function openApp(app, focus = true) {
  dismiss();
  if (!taskMap.has(app)) {
    const label = app.id === 'skills' ? 'MS-DOS Prompt' : app.dataset.title;
    const tab = button(app.dataset.label, () => active === app ? hideApp(app) : openApp(app),
      icon(app.id === 'skills' ? 'terminal' : app.id) + '<span>' + label + '</span>');
    tab.title = label;
    tasks.append(tab);
    taskMap.set(app, tab);
  }
  const entering = app.hidden;
  app.getAnimations().forEach(a => a.cancel());
  if (stack.includes(app)) stack.splice(stack.indexOf(app), 1);
  stack.unshift(app);
  active = app;
  app.style.zIndex = ++layer;
  sync();
  if (entering) animateWindow(app, true);
  if (focus) {
    app.querySelector('.pane').focus({preventScroll:true});
    beep();
  }
}
function hideApp(app, close = false) {
  const finish = () => {
    if (stack.includes(app)) stack.splice(stack.indexOf(app), 1);
    if (close) {
      taskMap.get(app)?.remove();
      taskMap.delete(app);
      restorePosition(app);
      app.querySelector('.pane').scrollTop = 0;
      if (app.id === 'projects') showProject();
    }
    active = stack[0];
    sync();
    (active?.querySelector('.pane') || start).focus({preventScroll:true});
  };
  const animation = animateWindow(app, false);
  if (animation) animation.onfinish = finish;
  else finish();
}
function restorePosition(app) {
  app.style.left = app.style.top = '';
  app.classList.remove('max');
  app.querySelector('.maximize').setAttribute('aria-label', 'Maximize');
}
function maximize(app) {
  const max = app.classList.toggle('max');
  app.querySelector('.maximize').setAttribute('aria-label', max ? 'Restore' : 'Maximize');
  sync();
}
function drag(app, title) {
  title.onpointerdown = event => {
    if (event.target.closest('button') || event.button !== 0 || event.pointerType !== 'mouse' ||
        app.classList.contains('max') || innerWidth <= 740) return;
    const box = app.getBoundingClientRect();
    const x = event.clientX - box.left, y = event.clientY - box.top;
    title.setPointerCapture(event.pointerId);
    title.onpointermove = move => {
      const bound = (n, limit) => Math.max(0, Math.min(limit, n)) + 'px';
      app.style.left = bound(move.clientX - x, $('#desktop').clientWidth - box.width);
      app.style.top = bound(move.clientY - y, $('#desktop').clientHeight - box.height);
    };
    title.onlostpointercapture = () => { title.onpointermove = null; };
  };
  title.ondblclick = e => { if (!e.target.closest('button')) maximize(app); };
}
function dismiss() {
  launcher.hidden = true;
  start.setAttribute('aria-expanded','false');
  document.querySelectorAll('.dropdown').forEach(item => item.remove());
  document.querySelectorAll('.menus button').forEach(b => b.setAttribute('aria-expanded','false'));
}
function addMenus(app) {
  const row = document.createElement('div');
  row.className = 'menus';
  const actions = {
    File: [['Welcome', () => openApp($('#home'))],['My CV', () => openApp($('#cv'))],['Close', () => hideApp(app,true)]],
    View: [['Maximize / Restore', () => maximize(app)],['Minimize', () => hideApp(app)],['Arrange windows', arrange]],
    Go: apps.map(item => [item.dataset.label, () => openApp(item)]),
    Help: [['Desktop help', () => $('dialog').showModal()]]
  };
  for (const [label, entries] of Object.entries(actions)) {
    const trigger = button(label, () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      dismiss();
      if (expanded) return;
      const list = document.createElement('div');
      list.className = 'dropdown';
      for (const [name,fn] of entries) list.append(button(name, () => { dismiss(); fn(); }));
      row.append(list);
      list.style.maxHeight = Math.max(72, app.clientHeight - row.offsetTop - row.offsetHeight - 6) + 'px';
      list.style.left = Math.min(trigger.offsetLeft, row.clientWidth - list.offsetWidth) + 'px';
      trigger.setAttribute('aria-expanded','true');
      list.querySelector('button').focus();
    }, '<u>'+label[0]+'</u>'+label.slice(1));
    trigger.setAttribute('aria-expanded','false');
    row.append(trigger);
  }
  app.prepend(row);
}
function arrange() {
  apps.forEach(restorePosition);
  for (const id of ['contact','skills','home']) openApp($('#'+id),false);
  if (compact.matches) {
    stack.splice(1);
    sync();
  }
}
for (const app of apps) {
  app.hidden = true;
  const data = app.dataset;
  const title = document.createElement('div');
  title.className = 'title';
  title.innerHTML = icon(app.id === 'skills' ? 'terminal' : data.icon) + '<strong>'+data.title+'</strong>';
  for (const [label,fn] of [['Minimize',()=>hideApp(app)],['Maximize',()=>maximize(app)],['Close',()=>hideApp(app,true)]]) {
    const control = button(label,fn,'<i></i>');
    control.className = label.toLowerCase();
    title.append(control);
  }
  if (app.id !== 'skills') addMenus(app);
  app.prepend(title);
  const status = document.createElement('div');
  status.className = 'status';
  status.textContent = data.status;
  app.append(status);
  app.addEventListener('pointerdown', () => { if (active !== app) openApp(app,false); },true);
  app.addEventListener('focusin', () => { if (active !== app) openApp(app,false); });
  drag(app,title);
  const launch = () => openApp(app);
  const markup = icon(data.icon)+'<span>'+data.label+'</span>';
  launcher.append(button(data.label,launch,markup));
  if (app.id !== 'home') {
    const shortcut = button(data.label,launch,markup);
    shortcut.addEventListener('dblclick',launch);
    $('#shortcuts').append(shortcut);
  }
}
launcher.append(button('Arrange windows', arrange));
start.onclick = () => {
  const expand = launcher.hidden;
  dismiss();
  launcher.hidden = !expand;
  start.setAttribute('aria-expanded',String(expand));
  if (expand) launcher.querySelector('button').focus();
};
document.addEventListener('pointerdown', event => {
  if (!event.target.closest('#launcher,#start,.menus')) dismiss();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const origin = !launcher.hidden ? start : $('.menus [aria-expanded=true]');
  dismiss();
  origin?.focus();
});
document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => openApp($('#'+b.dataset.open)));
$('.skip').onclick = event => { event.preventDefault(); openApp($('#home')); };
window.addEventListener('resize', () => {
  for (const app of apps) app.style.left = app.style.top = '';
  sync();
});

// Project files share the directory's window and retain their report tabs.
function showProject(key) {
  const project = projectDetails[key];
  const app = $('#projects');
  app.querySelector('.directory').hidden = !!project;
  app.querySelector('.title strong').textContent = project?.title || 'Projects';
  app.querySelector('.status').textContent = project?.eyebrow || '3 object(s)';
  app.classList.toggle('reading', !!project);
  for (const article of app.querySelectorAll('article')) article.hidden = article.id !== key;
  app.querySelector('.pane').scrollTop = 0;
  if (project) {
    const details = $('#'+key+' .details');
    details.innerHTML = '<p>'+project.intro+'</p><h3>Technologies</h3><p>'+project.tech.join(', ')+'</p><h3>Technical contributions</h3><ul>'+
      project.bullets.map(item=>'<li>'+item+'</li>').join('')+'</ul>';
    $('#'+key+' .back').focus({preventScroll:true});
  }
}
for (const b of document.querySelectorAll('[data-project]')) b.onclick = () => showProject(b.dataset.project);
for (const b of document.querySelectorAll('.back')) b.onclick = () => {
  const key = b.parentElement.id;
  showProject();
  $('[data-project="'+key+'"]').focus();
};

function clock() {
  const now = new Date();
  $('time').textContent = now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
  $('time').title = now.toLocaleDateString(undefined,{dateStyle:'full'});
}
function beep() {
  if (!sound || $('#audio').getAttribute('aria-pressed') !== 'true') return;
  const osc = sound.createOscillator(), gain = sound.createGain();
  osc.connect(gain).connect(sound.destination);
  osc.frequency.value = 660;
  gain.gain.setValueAtTime(.035,sound.currentTime);
  gain.gain.exponentialRampToValueAtTime(.0001,sound.currentTime+.09);
  osc.start(); osc.stop(sound.currentTime+.1);
}
$('#audio').onclick = () => {
  sound ??= new AudioContext();
  const enabled = $('#audio').getAttribute('aria-pressed') !== 'true';
  $('#audio').setAttribute('aria-pressed',String(enabled));
  beep();
};
clock();
setInterval(clock,1000);
arrange();
