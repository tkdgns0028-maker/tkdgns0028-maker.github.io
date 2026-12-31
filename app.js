// 화면이 열린 뒤의 움직임: 메뉴, 사진 크게 보기, 논문 검색, 소식 구분, 연구 그림, 방문 통계.
// 화면 내용은 views.js가 만들고, build.js가 그 내용을 각 주소의 HTML에 미리 적어 둡니다.
if (!window.moved) {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const { view, area } = document.body.dataset;

  // data.js만 고치고 build.js를 아직 돌리지 않았어도 최신 내용이 보이게 합니다.
  const fresh = document.createElement('template'); fresh.innerHTML = V[view](area);
  if (fresh.innerHTML !== $('#main').innerHTML) $('#main').replaceChildren(fresh.content);

  // 방문 통계(구글 애널리틱스). 화면마다 주소가 달라 구글 코드가 화면을 열 때 스스로 한 번씩 셉니다.
  if (LAB.ga) {
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
    // 예전 주소로 들어와 옮겨 온 경우에는 원래 어디서 왔는지 이어서 알려 줍니다.
    let from; try { from = sessionStorage.getItem('from'); sessionStorage.removeItem('from'); } catch {}
    gtag('js', new Date()); gtag('config', LAB.ga, from === null || from === undefined ? {} : { page_referrer: from });
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + LAB.ga; document.head.append(s);
  }

  // 사진 파일이 없으면 지워서 이름 머리글자가 보이게 합니다.
  for (const i of $$('main img')) { const drop = () => (i.closest('figure') || i).remove(); i.complete && i.currentSrc && !i.naturalWidth ? drop() : i.addEventListener('error', drop); }
  for (const c of $$('[data-scene]')) startScene(c, c.dataset.scene, c.nextElementSibling);

  if (view === 'home') {
    // 각 분야를 7초씩 차례로 강조하고, 마우스를 올리거나 선택하면 그 분야를 보여 줍니다.
    const l = $$('.areas a'), t0 = performance.now(), still = matchMedia('(prefers-reduced-motion: reduce)').matches; let pick = -1, was;
    l.forEach((e, i) => { for (const n of ['pointerenter', 'focus']) e.addEventListener(n, () => { pick = i; }); for (const n of ['pointerleave', 'blur']) e.addEventListener(n, () => { pick = -1; }); });
    startHome($('#system'), () => { const s = (performance.now() - t0) / 1000, i = pick >= 0 ? pick : still || s < 5.7 ? -1 : Math.floor((s - 5.7) / 7.1) % l.length; if (i !== was) { was = i; l.forEach((e, j) => e.classList.toggle('on', i === j)); } return i; });
  }
  if (view === 'news') for (const b of $$('.filter button')) b.addEventListener('click', () => {
    for (const x of $$('.filter button')) x.setAttribute('aria-pressed', x === b);
    $('#news-list').innerHTML = news(NEWS.filter(n => !b.dataset.type || n.type === b.dataset.type));
  });
  if (view === 'publications') {
    const list = () => {
      const k = $('#q').value.trim().toLowerCase();
      const l = PUBLICATIONS.filter(p => (!$('#since').checked || !p.before) && (!k || `${p.title} ${p.authors} ${p.journal} ${p.year}`.toLowerCase().includes(k)));
      $('#count').textContent = paperCount(l); $('#list').innerHTML = paperList(l);
    };
    $('#q').addEventListener('input', list); $('#since').addEventListener('change', list);
    if ($('#q').value || $('#since').checked) list(); // 뒤로 가기로 돌아와 검색어가 남아 있을 때
  }
  // 그림 크기가 정해진 뒤에 주소의 # 위치로 다시 맞춥니다.
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();

  document.addEventListener('keydown', e => { if (e.key === 'Escape') { $('.drop').classList.remove('open'); $('.drop button').setAttribute('aria-expanded', false); } });
  document.addEventListener('click', e => {
    if (e.target.closest('#menu')) $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
    const d = $('.drop'), hit = e.target.closest('.drop>button');
    d.firstElementChild.setAttribute('aria-expanded', d.classList.toggle('open', !!hit && !d.classList.contains('open')));
    const b = e.target.closest('[data-photo]');
    if (b && b.querySelector('img')) { $('#photo img').src = '/img/' + b.dataset.photo; $('#photo p').textContent = b.dataset.text; $('#photo').showModal(); }
    if (e.target.id === 'photo-close' || e.target.id === 'photo') $('#photo').close();
  });
}
