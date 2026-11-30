const projects = [
  { id: 'echo', title: 'ECHO CHAMBER ARCHIVES', subtitle: '回声室档案', year: '2025—2026', accent: '#00f060', image: 'assets/projects/echo/web/main-01-small.jpg', tags: 'Information Visualization / Interactive Media / TouchDesigner' },
  { id: 'abreath', title: 'ABREATH', subtitle: '一息 · 永春', year: '2025', accent: '#4d8f73', image: 'assets/projects/abreath/cover.svg', tags: 'Brand Identity / Packaging / Visual Identity' },
  { id: 'mengxi', title: 'MENGXI BITAN', subtitle: '梦溪笔谈', year: '2025', accent: '#f035a5', image: 'assets/projects/mengxi/cover.svg', tags: 'Information Visualization / Editorial Design' },
  { id: 'bodhisattva', title: 'DIGITAL BODHISATTVA', subtitle: '数字观音', year: '2024', accent: '#a8b7ff', image: 'assets/projects/bodhisattva/cover.svg', tags: 'Digital Art / Editorial Design' },
  { id: 'healing', title: 'HEALING TRANSFORMATION', subtitle: '重塑疗愈手册', year: '2024', accent: '#f239ac', image: 'assets/projects/healing/cover.svg', tags: 'Information Visualization / Illustration' },
  { id: 'pattern', title: 'CULTURAL PATTERN', subtitle: '文化纹样', year: '2024', accent: '#69d4d0', image: 'assets/projects/pattern/cover.svg', tags: 'Cultural Design / Pattern Design / Merchandise' }
];
const state = { language: localStorage.getItem('portfolio-language') || 'en', project: 'echo' };
const cursor = document.querySelector('.cursor');
const preview = document.querySelector('.preview-image');
const previewNumber = document.querySelector('.preview-meta b');
const projectRows = [...document.querySelectorAll('.project-row')];
const projectDetail = document.querySelector('#project-detail');
const finePointer = window.matchMedia('(pointer: fine) and (min-width: 801px)');
const roleTranslations = { 'New Media Operations Intern': '新媒体运营实习生' };
let languageTimer;
const echoMedia = document.querySelector('#echo-media');
const detailFields = ['overview', 'background', 'objective', 'process', 'outcome'];
const defaultDetails = Object.fromEntries(detailFields.map(field => [field, { ...document.querySelector(`#detail-${field}`).dataset }]));
const echoDetails = {
  overview: {
    en: 'Echo Chamber Archives turns the echo chamber effect into a visual archive. Information graphics, motion posters, editorial objects and an interactive installation reveal how recommendations can narrow what we see.',
    zh: '《回声室档案》将回声室效应转化为可观看、可追溯的视觉档案，通过信息图表、动态海报、纸本物料与互动装置，呈现推荐机制如何逐步收窄信息视野。'
  },
  background: {
    en: 'Similar voices gather and amplify, while dissent is pushed to the margins. The project frames information flows as clues, records and annotations, making the formation of an echo chamber visible.',
    zh: '相似者聚集，回声增益；异见被排远，讨论趋同。项目把信息流拆成线索、记录与注释，像证据一样归档，让回声室的形成与放大过程变得可见。'
  },
  objective: {
    en: 'Make recommendation, selective exposure and polarization tangible, and invite viewers to reflect on whether they are choosing information or being guided by it.',
    zh: '将算法推荐、选择性接触与群体极化转化为直观的视觉体验，引导观众思考：我们是在选择信息，还是正在被信息引导？'
  },
  process: {
    en: 'Three information environments — open, soft echo chamber and deep echo chamber — are expressed through particle structures and motion. The visual system extends across explanatory posters, TouchDesigner imagery and printed archive materials.',
    zh: '以开放型信息场、轻度回声室、重度回声室三种状态组织粒子形态与动态视觉，并将视觉系统延展至说明海报、TouchDesigner 影像与纸本档案物料。'
  },
  outcome: {
    en: 'The presentation brings together three information posters, three secondary posters and their motion versions, a project film, Echo Town Daily, an exhibition board and installation photographs.',
    zh: '作品呈现包括三张信息可视化主海报、三张副海报及其动态版本、项目展示视频、《回声镇日报》、线上展板与展览现场记录。'
  }
};

function pauseProjectVideos() {
  echoMedia.querySelectorAll('video').forEach(video => video.pause());
}

function activateEchoMedia() {
  echoMedia.querySelectorAll('img[data-src], video[data-src]').forEach(media => {
    if (media.dataset.srcset) media.srcset = media.dataset.srcset;
    if (media.dataset.poster) media.poster = media.dataset.poster;
    media.src = media.dataset.src;
    delete media.dataset.src;
  });
}


function setProject(project) {
  const item = projects.find(entry => entry.id === project);
  const index = projects.indexOf(item) + 1;
  preview.src = item.image;
  preview.alt = `${item.title} / ${item.subtitle}`;
  preview.style.setProperty('--project-accent', item.accent);
  previewNumber.textContent = String(index).padStart(2, '0');
  preview.style.clipPath = 'inset(0 100% 0 0)';
  requestAnimationFrame(() => { preview.style.clipPath = 'inset(0 0 0 0)'; });
}

projectRows.forEach(row => {
  row.addEventListener('mouseenter', () => setProject(row.dataset.project));
  row.addEventListener('focus', () => setProject(row.dataset.project));
  row.addEventListener('click', event => { event.preventDefault(); openProject(row.dataset.project); });
  row.addEventListener('mousemove', event => {
    if (!finePointer.matches) return;
    const bounds = row.getBoundingClientRect();
    const shift = ((event.clientX - bounds.left) / bounds.width - .5) * 5;
    preview.style.transform = `translateY(${shift}px) scale(1.01)`;
  });
  row.addEventListener('mouseleave', () => { preview.style.transform = ''; });
});

function updateDetail(projectId) {
  const item = projects.find(entry => entry.id === projectId) || projects[0];
  const index = projects.indexOf(item);
  if (state.project !== item.id) pauseProjectVideos();
  state.project = item.id;
  echoMedia.hidden = item.id !== 'echo';
  projectDetail.classList.toggle('is-echo', item.id === 'echo');
  if (item.id === 'echo' && !projectDetail.hidden) activateEchoMedia();
  detailFields.forEach(field => {
    const element = document.querySelector(`#detail-${field}`);
    const copy = item.id === 'echo' ? echoDetails[field] : defaultDetails[field];
    element.dataset.en = copy.en;
    element.dataset.zh = copy.zh;
    element.textContent = copy[state.language];
  });
  document.querySelector('.detail-index b').textContent = String(index + 1).padStart(2, '0');
  document.querySelector('#detail-title').textContent = item.title;
  document.querySelector('#detail-subtitle').textContent = item.subtitle;
  document.querySelector('#detail-year').textContent = item.year;
  document.querySelector('#detail-tools').textContent = item.id === 'echo' ? 'TouchDesigner' : item.tags;
  document.querySelector('#detail-role').textContent = state.language === 'zh' ? '待补充' : 'To be confirmed';
  const detailImage = document.querySelector('#detail-image');
  detailImage.src = item.image;
  detailImage.alt = `${item.title} / ${item.subtitle}`;
  document.querySelector('#previous-project strong').textContent = projects[(index - 1 + projects.length) % projects.length].title;
  document.querySelector('#next-project strong').textContent = projects[(index + 1) % projects.length].title;
  document.querySelector('#previous-project').dataset.project = projects[(index - 1 + projects.length) % projects.length].id;
  document.querySelector('#next-project').dataset.project = projects[(index + 1) % projects.length].id;
}

function showProject(projectId, pushHistory = true) {
  const wasHidden = projectDetail.hidden;
  const changedProject = state.project !== projectId;
  projectDetail.hidden = false;
  updateDetail(projectId);
  document.body.classList.add('detail-open');
  document.querySelectorAll('main > section:not(#project-detail), footer').forEach(section => { section.inert = true; });
  if (pushHistory) history.pushState({ project: projectId }, '', `#project-detail-${projectId}`);
  if (wasHidden || changedProject) projectDetail.scrollTop = 0;
  document.querySelector('#detail-title').focus({ preventScroll: true });
}

function openProject(projectId) {
  showProject(projectId);
}

function closeProject(pushHistory = true, hash = '#work') {
  pauseProjectVideos();
  projectDetail.hidden = true;
  document.body.classList.remove('detail-open');
  document.querySelectorAll('main > section:not(#project-detail), footer').forEach(section => { section.inert = false; });
  if (pushHistory) history.pushState({}, '', hash);
  document.querySelector(`.project-row[data-project="${state.project}"]`)?.focus({ preventScroll: true });
}

function syncProjectFromLocation() {
  const projectId = location.hash.match(/^#project-detail-(.+)$/)?.[1];
  if (projects.some(project => project.id === projectId)) showProject(projectId, false);
  else if (!projectDetail.hidden) closeProject(false);
}

document.querySelector('.back-to-works').addEventListener('click', event => { event.preventDefault(); closeProject(); });
document.querySelectorAll('.detail-navigation a').forEach(link => link.addEventListener('click', event => { event.preventDefault(); openProject(link.dataset.project); }));
document.querySelectorAll('.main-nav a, .wordmark').forEach(link => link.addEventListener('click', () => { if (!projectDetail.hidden) closeProject(false); }));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !projectDetail.hidden) closeProject(); });
echoMedia.addEventListener('play', event => {
  echoMedia.querySelectorAll('video').forEach(video => { if (video !== event.target) video.pause(); });
}, true);
window.addEventListener('popstate', syncProjectFromLocation);
window.addEventListener('hashchange', syncProjectFromLocation);

function updateLanguage(language) {
  state.language = language;
  localStorage.setItem('portfolio-language', language);
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.body.classList.add('is-switching');
  document.querySelectorAll('.lang-button').forEach(button => {
    const active = button.dataset.lang === language;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  window.clearTimeout(languageTimer);
  languageTimer = window.setTimeout(() => {
    document.querySelectorAll('[data-en][data-zh]').forEach(element => {
      const value = element.dataset[language];
      if (value.includes('<br>')) element.innerHTML = value;
      else element.textContent = value;
    });
    document.querySelectorAll('.timeline-item .role').forEach(role => {
      const englishRole = role.dataset.en || role.textContent;
      role.dataset.en = englishRole;
      role.textContent = language === 'zh' ? (roleTranslations[englishRole] || englishRole) : englishRole;
    });
    document.querySelectorAll('[data-alt-en]').forEach(media => {
      const value = media.dataset[language === 'zh' ? 'altZh' : 'altEn'];
      if (media.tagName === 'IMG') media.alt = value;
      else media.setAttribute('aria-label', value);
    });
    updateDetail(state.project);
    document.body.classList.remove('is-switching');
  }, 220);
}

document.querySelectorAll('.lang-button').forEach(button => button.addEventListener('click', () => updateLanguage(button.dataset.lang)));

document.addEventListener('mousemove', event => {
  document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
  document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);
  if (finePointer.matches) {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  }
});

document.querySelectorAll('a, button').forEach(element => {
  element.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
  element.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
});
projectRows.forEach(row => {
  row.addEventListener('mouseenter', () => cursor.classList.add('is-view'));
  row.addEventListener('mouseleave', () => cursor.classList.remove('is-view'));
});

let scrollFrame;
window.addEventListener('scroll', () => {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    document.querySelector('.scroll-progress').style.width = `${scrollable ? (window.scrollY / scrollable) * 100 : 0}%`;
    scrollFrame = null;
  });
}, { passive: true });

const timeline = document.querySelector('.timeline');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); });
}, { threshold: .14 });
observer.observe(timeline);

function initializeCursor() {
  document.body.classList.toggle('cursor-ready', finePointer.matches && !!cursor);
}

initializeCursor();
finePointer.addEventListener('change', initializeCursor);
updateLanguage(state.language);
setProject('echo');
syncProjectFromLocation();

window.addEventListener('load', () => {
  document.querySelector('.loading-screen').classList.add('is-done');
});
