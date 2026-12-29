{
  // 한국어 화면이면 내용을 번역문으로 바꿉니다. 논문, 과제, 소식, 특허는 원래 언어 그대로 둡니다.
  const put = o => { for (const k in o) typeof o[k] === 'string' ? o[k] = tr(o[k]) : o[k] && put(o[k]); };
  if (isKo) { put([RESEARCH, PROFESSOR, RESEARCHERS, STUDENTS, ALUMNI, GALLERY, MASCOT, CONTACT]); for (const s in SCENES) put(SCENES[s].steps); LAB.subway = tr(LAB.subway); document.documentElement.lang = 'ko'; document.title = tr(document.title); const d = document.querySelector('meta[name=description]'); d.content = tr(d.content); for (const e of document.querySelectorAll('.skip,#menu,#photo-close')) e.textContent = tr(e.textContent); document.querySelector('.logo').setAttribute('aria-label', tr('WEE Lab home')); }
  const $ = s => document.querySelector(s);
  let stops = [], q = '', since = false, newsType = '';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const bold = s => esc(s).replace(/\*([^*]+)\*/g, '<b>$1</b>');
  const PEOPLE = [['professor', 'Professor'], ['lab-members', 'Lab members'], ['alumni', 'Alumni']];
  const NAV = ['Research', 'People', 'Publications', 'Projects', 'Gallery', 'News', 'Contact'];

  const pic = (f, alt) => f ? `<img src="img/${esc(f)}" alt="${esc(alt)}" loading="lazy">` : '';
  const face = p => `<div class="face"${p.focus ? ` style="--focus:${esc(p.focus)}"` : ''}><span aria-hidden="true">${esc(isKo ? p.name[0] : p.name.split(',')[0].split(' ').map(w => w[0]).join(''))}</span>${pic(p.img, p.name)}</div>`;
  const shot = g => `<li${g.big ? ' class="big"' : ''}><button data-photo="${esc(g.img)}" data-text="${esc(g.text)}"><div class="shot">${pic(g.img, '')}</div><span>${esc(g.text)}</span></button></li>`;
  const authors = a => a.split(', ').map(n => LAB_AUTHORS.includes(n.replace(/'$/, '')) ? `<u>${esc(n)}</u>` : esc(n)).join(', ');
  // JCR 상위 10% 이내인 논문만 빨간색으로 강조하고, 그 비율을 논문 화면 위에 보여 줍니다.
  const top10 = p => +(p.note.match(/Top (\d+)%/)?.[1] || 100) <= 10;
  const pub = p => `<li><a href="${esc(p.url)}">${esc(p.title)}</a><p>${authors(p.authors)}</p><p><i>${esc(p.journal)}</i> ${esc(p.vol)} (${p.year})${p.note ? ` <${top10(p) ? 'strong' : 'span'} class="if">${esc(p.note)}</${top10(p) ? 'strong' : 'span'}>` : ''}</p></li>`;
  // 소식 구분 표시: 이름 앞의 작은 그림
  const ICON = {
    '학회': '<rect x="2" y="2.5" width="12" height="8" rx="1"/><path d="M8 10.5v3M5 13.5h6"/>',
    '논문': '<path d="M3.5 1.5h6l3 3v10h-9zM5.8 7.5h4.4M5.8 10.5h4.4"/>',
    '연구실': '<path d="M6 1.5h4M6.8 1.5v4.6L3 13a1 1 0 0 0 .9 1.5h8.2A1 1 0 0 0 13 13L9.2 6.1V1.5M4.8 10.5h6.4"/>',
    '교류': '<path d="M2 5.5h11M10 2.5l3 3-3 3M14 10.5H3M6 7.5l-3 3 3 3"/>',
    'MT': '<path d="M1.5 13.5 6.5 4l3.2 6M8.2 7.2 10 5l4.5 8.5z"/>',
  };
  const tag = t => `<b class="tag" data-type="${esc(t)}"><svg viewBox="0 0 16 16" aria-hidden="true">${ICON[t] || ''}</svg>${esc(t)}</b>`;
  const news = l => `<ul class="news" lang="ko">${l.map(n => `<li><span class="date">${esc(n.date)}</span>${tag(n.type)}<div><h3>${esc(n.title)}${n.place ? ` <span class="at">at ${esc(n.place)}</span>` : ''}${n.first ? ` <span class="at">제1저자 ${esc(n.first)}</span>` : ''}</h3>${n.note ? `<p>${esc(n.note)}</p>` : ''}${n.people?.length ? `<p class="soft"><b>참여 학생</b> ${n.people.map(esc).join(', ')}</p>` : ''}</div></li>`).join('')}</ul>`;
  const head = (h, p = '') => `<div class="page"><h1>${tr(h)}</h1>${p ? `<p>${p}</p>` : ''}</div>`;

  // 구성원 소개: 왼쪽 제목, 오른쪽 목록, 사이에 구분선
  const row = (title, items) => items ? `<section class="row"><h3>${tr(title)}</h3><ul>${items.join('')}</ul></section>` : '';
  const edu = p => row('Education', p.education?.map(([y, x]) => `<li><b class="when">${esc(isKo ? y.replace('present', '현재') : y)}</b><span>${bold(x)}</span></li>`)) +
    row('Experiences', p.experiences?.map(([y, r, x]) => `<li><b class="when">${esc(isKo ? y.replace('present', '현재') : y)}</b><span><b class="key">${esc(r)}</b>, ${bold(x)}</span></li>`));
  const bio = p => edu(p) + row('Research interests', p.interests?.map(([k, x]) => `<li><span><b>${esc(k)}</b> – ${esc(x)}</span></li>`));
  const interest = ([k, x]) => `<li><b>${esc(k)}</b><br>${esc(x)}</li>`;
  const person = m => `<article class="person">${face(m)}<div class="who"><h3>${esc(m.name)}</h3><p><b class="key">${esc(m.role)}</b> <span class="soft">${isKo ? m.joined + ' 합류' : 'Joined in ' + m.joined}</span></p></div><div class="more-info"><ul>${m.interests.map(interest).join('')}</ul><details><summary>${tr(m.experiences ? 'Education and experience' : 'Education')}</summary>${edu(m)}</details></div></article>`;

  // 연구 분야의 작은 그림
  const AREA = {
    water: '<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    ai: '<circle cx="5" cy="7" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="12" cy="12" r="2.4"/><circle cx="19" cy="7" r="2"/><circle cx="19" cy="17" r="2"/><path d="M6.8 8.2l3.2 2.4M6.8 15.8l3.2-2.4M14 10.6l3.2-2.4M14 13.4l3.2 2.4"/>',
    energy: '<path d="M13 2.5 5.5 13.5H11L10 21.5l8-11.5h-5.6z"/>',
    carbon: '<path d="M7 18.5h10a4 4 0 0 0 .6-7.95A5.6 5.6 0 0 0 6.8 9.6 4.5 4.5 0 0 0 7 18.5z"/><path d="M12 9.5v5.5M9.8 13l2.2 2.2 2.2-2.2"/>',
  };
  const areaIcon = id => `<svg viewBox="0 0 24 24" aria-hidden="true">${AREA[id] || ''}</svg>`;

  // Publications 안의 논문/특허 메뉴
  const pubTabs = on => `<div class="subtabs" role="navigation" aria-label="${tr('Publication types')}">${[['publications', 'Journal articles', PUBLICATIONS.length], ['patents', 'Patents', PATENTS.length]].map(([id, t, n]) => `<a href="#${id}"${id === on ? ' aria-current="page"' : ''}>${tr(t)} <span>${n}</span></a>`).join('')}</div>`;

  // 지금 집중하는 주제 모음: 첫 화면과 Research 맨 위에 나옵니다.
  const focusBox = () => `<section class="focus"><h2>${tr('Current focus')}</h2><ul>${RESEARCH.flatMap(r => r.topics.filter(x => x.focus).map(x => `<li><a href="#${x.scene}" data-area="${r.id}"><b>${areaIcon(r.id)}${esc(r.name)}</b><h3>${esc(x.name)}</h3><p>${esc(x.focus)}</p></a></li>`)).join('')}</ul></section>`;

  const V = {
    home: () => `
      <section class="hero"><h1>${tr('Clean water for nature')}</h1><p>${tr('We link water treatment, energy, carbon capture and AI into one system for a clean water environment. With us, since 2023 at PKNU.')}</p></section>
      <section class="system" aria-label="${tr('How our research fits together')}"><canvas id="system" role="img" aria-label="${tr('Seawater passes a seawater battery, nanofiltration and capacitive deionization to become clean water, while an AI model controls the process and the battery supplies electricity.')}"></canvas>
        <div class="areas">${RESEARCH.map(r => `<a href="#${r.id}"><h2>${esc(r.name)}</h2><p>${esc(r.line)}</p></a>`).join('')}</div></section>
      ${focusBox()}
      <section class="band"><div class="top"><h2>${tr('Recent papers')}</h2><a class="more" href="#publications">${tr('See all publications')}</a></div><ul class="pubs">${PUBLICATIONS.slice(0, 4).map(pub).join('')}</ul></section>
      <section class="band"><div class="top"><h2>${tr('News')}</h2><a class="more" href="#news">${tr('See all news')}</a></div>${news(NEWS.filter(n => n.type !== '논문').slice(0, 3))}</section>
      <section class="band"><div class="top"><h2>${tr('Life at the lab')}</h2><a class="more" href="#gallery">${tr('See all photos')}</a></div><ul class="photos">${GALLERY.filter(g => g.big).slice(0, 2).map(shot).join('')}</ul></section>`,
    research: () => head('Research', esc(tr(RESEARCH_LEAD))) + focusBox() + `<div class="jump" role="navigation" aria-label="${tr('Research areas')}">${RESEARCH.map(r => `<a href="#${r.id}" data-area="${r.id}">${areaIcon(r.id)}<span>${esc(r.name)}</span></a>`).join('')}</div>` +
      RESEARCH.map(r => `<section class="band area" id="${r.id}" data-area="${r.id}"><div class="area-head">${areaIcon(r.id)}<div><h2>${esc(r.name)}</h2><p>${esc(r.line)}</p></div></div><div class="why"><div><h3>${tr('Why it matters')}</h3><p>${esc(r.why)}</p>${r.src.length ? `<p class="src">${tr('Sources')}: ${r.src.map(([n, u]) => `<a href="${esc(u)}">${esc(n)}</a>`).join(', ')}</p>` : ''}</div><div><h3>${tr('Our approach')}</h3><p>${esc(r.how)}</p></div></div>${[...r.topics].sort((a, b) => !!b.focus - !!a.focus).map(x => `<article class="topic${x.focus ? ' on' : ''}" id="${x.scene}"><div class="anim"><canvas data-scene="${x.scene}" role="img" aria-label="${tr('Animation')}: ${esc(x.name)}"></canvas>${SCENES[x.scene].steps ? `<ol>${SCENES[x.scene].steps.map(i => `<li>${esc(i)}</li>`).join('')}</ol>` : ''}</div><div>${x.focus ? `<b class="badge">${tr('Current focus')}</b>` : ''}<h3>${esc(x.name)}</h3><ul>${x.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div></article>`).join('')}
        ${r.img ? `<details><summary>${tr('See the detailed figures')}</summary><figure style="aspect-ratio:${r.ratio}"><button data-photo="${r.img}" data-text="${esc(r.name)}" aria-label="${tr('Enlarge figure')}">${pic(r.img, r.name)}</button></figure></details>` : ''}
        ${r.papers.length ? `<h3 class="sub">${tr('Related papers')}</h3><ul class="pubs">${r.papers.map(k => PUBLICATIONS.find(p => p.title.startsWith(k))).filter(Boolean).map(pub).join('')}</ul>` : ''}</section>`).join(''),
    professor: () => head('Professor') + `
      <section class="band"><div class="prof">${face(PROFESSOR)}<div><h3>${esc(PROFESSOR.name)}</h3><p class="key">${esc(PROFESSOR.role)}</p><p>${PROFESSOR.dept.map(esc).join('<br>')}</p><p>${tr('Tel')}: ${LAB.tel}<br>${tr('Email')}: <a href="mailto:${LAB.email}">${LAB.email}</a><br><a href="${LAB.scholar}">Google Scholar</a></p></div></div>${bio(PROFESSOR)}</section>`,
    'lab-members': () => head('Lab members') + `
      <section class="band"><h2>${tr('Researchers')}</h2>${RESEARCHERS.map(person).join('')}</section>
      <section class="band"><h2>${tr('Student members')}</h2>${STUDENTS.map(person).join('')}</section>`,
    alumni: () => head('Alumni') + `
      <section class="band"><ul class="alumni">${ALUMNI.map(a => `<li>${face(a)}<div><h3>${esc(a.name)}</h3><p class="soft">${esc(a.period)}</p></div><p><b>${tr('Current position')}</b><br>${esc(a.now)}</p><p><b>${tr('Research field')}</b><br>${esc(a.field)}</p></li>`).join('')}</ul></section>`,
    publications: () => head('Publications') + pubTabs('publications') + `
      <section class="band"><div class="top10"><b>${Math.round(PUBLICATIONS.filter(top10).length / PUBLICATIONS.length * 100)}%</b><p>${tr('of our papers are in JCR Top 10% journals')}<span>${isKo ? `전체 ${PUBLICATIONS.length}편 중 ${PUBLICATIONS.filter(top10).length}편, ${JCR_RELEASE}년 발표 기준` : `${PUBLICATIONS.filter(top10).length} of ${PUBLICATIONS.length} papers, JCR ${JCR_RELEASE} release`}</span></p></div><ul class="notes"><li>${tr('Journal articles (SCIE)')}</li><li>${tr('Underlined authors are WEE Lab members')}</li><li>${tr('IF and JCR rank: JCR ' + JCR_RELEASE + ' release (category with the highest JIF percentile)')}</li><li>${tr('Red marks JCR Top 10% journals')}</li><li>${tr('Last updated')}: ${PUBLICATIONS_UPDATED}</li></ul><div class="tools"><input type="search" id="q" aria-label="${tr('Search publications')}" placeholder="${tr('Search title, author or journal')}"><label><input type="checkbox" id="since">${tr('Only since joining PKNU')}</label><span class="soft" id="count" aria-live="polite"></span></div><div id="list"></div></section>`,
    patents: () => head('Publications') + pubTabs('patents') + `
      <section class="band"><ul class="notes"><li>${tr('Registered patents, Republic of Korea')}</li><li>${tr('Prof. Sanghun Park is an inventor on each patent')}</li></ul><ul class="patents" lang="ko">${PATENTS.map(p => `<li><span class="date">${esc(p.date)}</span><div><h3>${esc(p.title)}</h3><p class="soft">등록번호 ${esc(p.no)}, 출원인 ${esc(p.by)}</p></div></li>`).join('')}</ul></section>`,
    projects: () => head('Projects') + `<section class="band" lang="ko"><ul class="projects">${PROJECTS.map(p => `<li><h3>${esc(p.title)}</h3><p>${esc(p.funder)}, <b class="key">${esc(p.role)}</b></p><p class="soft">${p.from.replaceAll('-', '.')} – ${p.to.replaceAll('-', '.')}${Date.parse(p.to) < Date.now() ? ', 종료' : ''}</p></li>`).join('')}</ul></section>`,
    gallery: () => head('Gallery') + `<section class="band"><ul class="photos">${GALLERY.map(shot).join('')}</ul></section>
      <section class="band"><div class="top"><h2>${tr('JJoggo, the mascot of WEE Lab')}</h2><a class="more" href="${LAB.mascot}">${tr('JJoggolog on Instagram')}</a></div><ul class="photos">${MASCOT.map(shot).join('')}</ul></section>`,
    news: () => head('News') + `<div class="subtabs filter" role="group" aria-label="${tr('Filter news')}" lang="ko">${['', ...new Set(NEWS.map(n => n.type))].map(t => `<button data-type="${esc(t)}" aria-pressed="${t === newsType}">${t || '전체'} <span>${NEWS.filter(n => !t || n.type === t).length}</span></button>`).join('')}</div><section class="band" id="news-list">${news(NEWS.filter(n => !newsType || n.type === newsType))}</section>`,
    contact: () => head('Contact', esc(tr(CONTACT_LEAD))) + `<section class="band"><div class="ask">${CONTACT.map(c => `<article><h2>${esc(c.title)}</h2><p>${esc(c.text)}</p><p class="key">${tr('Please include')}</p><ul>${c.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul><a class="btn" href="mailto:${LAB.email}?subject=${encodeURIComponent(c.subject)}">${esc(c.button)}</a></article>`).join('')}</div>
      ${row('Email', [`<li><a href="mailto:${LAB.email}">${LAB.email}</a></li>`])}${row('Tel', [`<li>${LAB.tel}</li>`])}${row('Address', [...(isKo ? [] : [`<li><span>${esc(LAB.address)}</span></li>`]), `<li lang="ko"><span>${esc(LAB.addressKo)}</span></li>`])}${row('Getting here', [`<li><span>${esc(LAB.subway)}</span></li>`])}
      <div class="maps"><a class="btn line" href="${LAB.map}">${tr('Open in Google Maps')}</a><a class="btn line" href="${LAB.naverMap}">${tr('Open in Naver Map')}</a></div></section>`,
  };

  function list() {
    const k = q.trim().toLowerCase();
    const l = PUBLICATIONS.filter(p => (!since || !p.before) && (!k || `${p.title} ${p.authors} ${p.journal} ${p.year}`.toLowerCase().includes(k)));
    $('#count').textContent = isKo ? `${l.length}편` : l.length === 1 ? '1 paper' : `${l.length} papers`;
    $('#list').innerHTML = l.length ? [...new Set(l.map(p => p.year))].map(y => `<section class="year"><h2>${y}</h2><ul class="pubs">${l.filter(p => p.year === y).map(pub).join('')}</ul></section>`).join('') : `<p>${tr('No papers match. Try a shorter search.')}</p>`;
  }
  // 화면마다 브라우저 제목을 바꾸고, 방문 통계(구글 애널리틱스)는 그 제목으로 화면을 구분합니다.
  // 처음 연 화면은 구글 코드가 스스로 한 번 세므로, 그다음 화면부터 page_view를 보냅니다.
  const siteTitle = document.title; let seen = '';
  const visit = (view, name) => {
    document.title = view === 'home' ? siteTitle : `${name} | WEE Lab`;
    if (!LAB.ga || view === seen) return;
    const first = !seen; seen = view;
    if (!first) return gtag('event', 'page_view', { page_title: document.title });
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', LAB.ga);
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + LAB.ga; document.head.append(s);
  };
  function render(focus) {
    const raw = location.hash.slice(1), topicArea = RESEARCH.find(r => r.topics.some(x => x.scene === raw)), h = topicArea ? topicArea.id : raw === 'people' ? 'professor' : raw, sub = RESEARCH.some(r => r.id === h), view = sub ? 'research' : V[h] ? h : 'home';
    if (h === 'main') return;
    stops.forEach(f => f()); stops = [];
    $('#nav').innerHTML = NAV.map(n => n === 'People' ? `<div class="drop"><button aria-expanded="false"${PEOPLE.some(p => p[0] === view) ? ' class="on"' : ''}>${tr('People')}</button><div>${PEOPLE.map(([id, t]) => `<a href="#${id}"${id === view ? ' aria-current="page"' : ''}>${tr(t)}</a>`).join('')}</div></div>` : `<a href="#${n.toLowerCase()}"${n.toLowerCase() === (view === 'patents' ? 'publications' : view) ? ' aria-current="page"' : ''}>${tr(n)}</a>`).join('');
    const l = $('#lang'); l.textContent = isKo ? 'English' : '한국어'; l.lang = isKo ? 'en' : 'ko'; l.href = `${location.pathname}${isKo ? '?lang=en' : '?lang=ko'}${location.hash}`;
    $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', false);
    $('#main').innerHTML = V[view](); visit(sub ? h : view, sub ? RESEARCH.find(r => r.id === h).name : view === 'patents' ? tr('Patents') : $('h1').textContent);
    document.querySelectorAll('main img').forEach(i => i.addEventListener('error', () => (i.closest('figure') || i).remove()));
    document.querySelectorAll('[data-scene]').forEach(c => stops.push(startScene(c, c.dataset.scene, c.nextElementSibling)));
    if (view === 'research') {
      // 고른 분야만 보여 줍니다.
      const on = sub ? h : RESEARCH[0].id;
      document.querySelectorAll('.area').forEach(s => { s.hidden = s.id !== on; });
      document.querySelectorAll('.jump a').forEach(t => { if (t.dataset.area === on) t.setAttribute('aria-current', 'true'); });
    }
    if (view === 'home') {
      // 각 분야를 5초씩 차례로 강조하고, 마우스를 올리거나 선택하면 그 분야를 보여 줍니다.
      const l = [...document.querySelectorAll('.areas a')], t0 = performance.now(), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let pick = -1, was;
      l.forEach((e, i) => { for (const n of ['pointerenter', 'focus']) e.addEventListener(n, () => { pick = i; }); for (const n of ['pointerleave', 'blur']) e.addEventListener(n, () => { pick = -1; }); });
      stops.push(startHome($('#system'), () => { const s = (performance.now() - t0) / 1000, i = pick >= 0 ? pick : still || s < 4 ? -1 : Math.floor((s - 4) / 5) % l.length; if (i !== was) { was = i; l.forEach((e, j) => e.classList.toggle('on', i === j)); } return i; }));
    }
    if (view !== 'news') newsType = '';
    document.querySelectorAll('.filter button').forEach(b => b.addEventListener('click', () => {
      newsType = b.dataset.type;
      document.querySelectorAll('.filter button').forEach(x => x.setAttribute('aria-pressed', x === b));
      $('#news-list').innerHTML = news(NEWS.filter(n => !newsType || n.type === newsType));
    }));
    if (view === 'publications') {
      $('#q').value = q; $('#since').checked = since; list();
      $('#q').addEventListener('input', e => { q = e.target.value; list(); });
      $('#since').addEventListener('change', e => { since = e.target.checked; list(); });
    }
    if (focus) { if (topicArea) $('#' + raw).scrollIntoView(); else if (sub) { const y = $('.jump').getBoundingClientRect().top; if (y < 84 || y > innerHeight * .6) $('.jump').scrollIntoView(); } else scrollTo(0, 0); $('#main').focus({ preventScroll: true }); }
  }
  $('#foot').innerHTML = `<div><b>WEE Lab</b><br>${esc(tr('Water Environment & Energy research group'))}<br>${tr('Pukyong National University')}</div><div>${esc(isKo ? LAB.addressKo : LAB.address)}<br>${LAB.email}<br>${LAB.tel}</div>${LAB.ga ? `<p class="ga">${tr('This site uses Google Analytics cookies to count visits.')}</p>` : ''}`;
  const logo = new Image(); logo.alt = 'WEE Lab, ' + tr('Water Environment & Energy research group'); logo.onerror = () => logo.replaceWith('WEE Lab'); logo.src = 'img/logo.png'; $('#logo').append(logo);

  document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('.drop')?.classList.remove('open'); $('.drop button')?.setAttribute('aria-expanded', false); } });
  addEventListener('hashchange', () => render(true));
  document.addEventListener('click', e => {
    if (e.target.closest('#menu')) $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
    const d = $('.drop'), hit = e.target.closest('.drop>button');
    if (d) d.firstElementChild.setAttribute('aria-expanded', d.classList.toggle('open', !!hit && !d.classList.contains('open')));
    const b = e.target.closest('[data-photo]');
    if (b && b.querySelector('img')) { $('#photo img').src = 'img/' + b.dataset.photo; $('#photo p').textContent = b.dataset.text; $('#photo').showModal(); }
    if (e.target.id === 'photo-close' || e.target.id === 'photo') $('#photo').close();
  });
  render(!!location.hash);
}
