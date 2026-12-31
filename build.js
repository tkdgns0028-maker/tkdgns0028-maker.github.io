// 각 주소의 HTML과 sitemap.xml, robots.txt를 만듭니다. 내용을 고친 뒤에 실행합니다: node build.js
// 검색엔진은 이 HTML을 읽습니다. 만들어진 HTML은 직접 고치지 않습니다.
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = 'https://park.pknu.ac.kr';
// 검색엔진의 사이트 소유 확인 코드. 첫 화면에 들어가며, 지우면 등록이 풀립니다.
const VERIFY = { 'google-site-verification': '0qSJuSxp6c620_6Hj0gZjArJAyLYTRTySB-qc6ztW14', 'naver-site-verification': 'fc27824d12449ca4e180543755f45c2636dcc728' };

// 언어마다 내용 파일을 새로 읽어 화면을 만듭니다.
function load(lang) {
  const c = vm.createContext({ document: { documentElement: { lang } } });
  for (const f of ['data.js', 'ko.js', 'publications.js', 'scenes.js', 'views.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, f), 'utf8'), c, { filename: f });
  return vm.runInContext('({ V, url, menu, foot, langLink, tr, LAB, RESEARCH, PROFESSOR })', c);
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
// 파일 내용이 바뀌면 주소도 바뀌게 해서, 방문자의 브라우저가 저장해 둔 예전 파일을 쓰지 않게 합니다.
const ver = f => `/${f}?v=${require('crypto').createHash('md5').update(fs.readFileSync(path.join(__dirname, f))).digest('hex').slice(0, 8)}`;
const abs = u => SITE + u.split('#')[0];

// 검색 결과에 나오는 제목과 설명. [영어 제목, 영어 설명, 한국어 제목, 한국어 설명]
const TEXT = {
  home: ['WEE Lab | Prof. Sanghun Park, Pukyong National University', 'WEE Lab (Water Environment & Energy research group), led by Prof. Sanghun Park at Pukyong National University, Busan, Korea. Desalination and water treatment, environmental AI, energy harvesting and carbon capture.',
    '부경대 박상훈 교수 연구실 | WEE Lab 물환경·에너지 연구실', '국립부경대학교(부경대) 환경공학과 박상훈 교수의 물환경·에너지 연구실(WEE Lab)입니다. 해수담수화와 수처리, 환경 AI, 에너지 추출, 탄소포집을 연구합니다.'],
  professor: ['Prof. Sanghun Park', 'Sanghun Park, Ph.D., Assistant Professor of Environmental Engineering at Pukyong National University. Education, experience and research interests.',
    '박상훈 교수', '국립부경대학교(부경대) 환경공학과 박상훈 교수의 학력, 경력, 관심 연구와 연락처입니다.'],
  'lab-members': ['Lab members', 'Researchers and students of WEE Lab at Pukyong National University and what they work on.',
    '연구원·학생', '국립부경대학교(부경대) 물환경·에너지 연구실(WEE Lab)의 연구원과 학생, 각자의 연구 주제를 소개합니다.'],
  alumni: ['Alumni', 'Alumni of WEE Lab at Pukyong National University, their research fields and current positions.',
    '졸업생', '국립부경대학교(부경대) 물환경·에너지 연구실(WEE Lab) 졸업생의 연구 분야와 현재 소속입니다.'],
  publications: ['Publications', 'Journal articles by WEE Lab and Prof. Sanghun Park on desalination, capacitive deionization, membrane fouling, seawater batteries and AI for water treatment.',
    '논문', '국립부경대학교(부경대) 박상훈 교수와 WEE Lab의 학술지 논문 목록입니다. 해수담수화, 축전식 탈염, 막오염, 해수전지, 수처리 AI를 다룹니다.'],
  patents: ['Patents', 'Registered Korean patents by Prof. Sanghun Park of WEE Lab on water treatment, desalination and seawater batteries.',
    '특허', '국립부경대학교(부경대) 박상훈 교수가 발명자로 참여한 수처리, 해수담수화, 해수전지 분야 등록특허입니다.'],
  projects: ['Projects', 'Research projects of WEE Lab at Pukyong National University.',
    '연구 과제', '국립부경대학교(부경대) 물환경·에너지 연구실(WEE Lab)이 수행하는 연구 과제입니다.'],
  gallery: ['Gallery', 'Photos of life at WEE Lab, Pukyong National University: conferences, seminars and lab events.',
    '갤러리', '국립부경대학교(부경대) 물환경·에너지 연구실(WEE Lab)의 학회, 세미나, 연구실 생활 사진입니다.'],
  news: ['News', 'News from WEE Lab at Pukyong National University: papers, conferences, visits and new members.',
    '소식', '국립부경대학교(부경대) 물환경·에너지 연구실(WEE Lab)의 논문, 학회, 교류, 구성원 소식입니다.'],
  contact: ['Contact and joining the lab', 'Join WEE Lab at Pukyong National University as a graduate student, undergraduate intern or postdoc, or work with us. Email, phone, address and directions.',
    '문의·연구실 합류', '국립부경대학교(부경대) 물환경·에너지 연구실(WEE Lab)의 대학원생, 학부연구생, 박사후연구원 모집과 공동연구 문의, 오시는 길입니다.'],
};

// 검색엔진에 연구실과 교수를 알려 주는 정보(schema.org)
function schema(d, ko, view) {
  const lab = SITE + '/#lab', prof = SITE + '/#professor';
  const univ = { '@type': 'CollegeOrUniversity', name: ko ? '국립부경대학교' : 'Pukyong National University', alternateName: ['PKNU', '부경대', '부경대학교'], url: 'https://www.pknu.ac.kr' };
  const org = { '@type': 'ResearchOrganization', '@id': lab, name: 'WEE Lab', alternateName: ['Water Environment & Energy research group', '물환경·에너지 연구실', '부경대 WEE Lab', '부경대 박상훈 교수 연구실'], url: SITE + '/', logo: SITE + '/img/logo.png', image: SITE + '/img/share.png',
    description: TEXT.home[ko ? 3 : 1], email: d.LAB.email, telephone: d.LAB.tel, parentOrganization: univ,
    address: { '@type': 'PostalAddress', streetAddress: ko ? '용소로 45 충무관 217호' : 'Room 217, Chungmu Hall, 45 Yongso-ro, Nam-gu', addressLocality: ko ? '부산광역시 남구' : 'Busan', postalCode: '48513', addressCountry: 'KR' },
    knowsAbout: d.RESEARCH.flatMap(r => [r.name, ...r.topics.map(t => t.name)]) };
  const person = { '@type': 'Person', '@id': prof, name: ko ? '박상훈' : 'Sanghun Park', alternateName: ko ? 'Sanghun Park' : '박상훈', honorificSuffix: 'Ph.D.', jobTitle: d.PROFESSOR.role, url: abs(d.url('professor')), image: SITE + '/img/' + d.PROFESSOR.img, email: d.LAB.email,
    worksFor: univ, affiliation: { '@id': lab }, alumniOf: { '@type': 'CollegeOrUniversity', name: ko ? '울산과학기술원(UNIST)' : 'Ulsan National Institute of Science and Technology (UNIST)' }, knowsAbout: d.PROFESSOR.interests.map(i => i[0]), sameAs: [d.LAB.scholar] };
  if (view === 'home') return [{ '@type': 'WebSite', '@id': SITE + '/#site', name: 'WEE Lab', alternateName: ['부경대 WEE Lab', '부경대 박상훈 교수 연구실', '물환경·에너지 연구실'], url: SITE + '/', inLanguage: ['en', 'ko'], publisher: { '@id': lab } }, { ...org, employee: { '@id': prof } }, person];
  if (view === 'professor') return [{ '@type': 'ProfilePage', url: abs(d.url('professor')), inLanguage: ko ? 'ko' : 'en', mainEntity: { '@id': prof } }, person, org];
}

const out = {}, sitemap = [];
const VIEWS = Object.keys(TEXT);
for (const lang of ['en', 'ko']) {
  const ko = lang === 'ko', d = load(lang), { tr } = d;
  const page = (file, view, area) => {
    const id = area || view, r = area && d.RESEARCH.find(r => r.id === area);
    let [title, desc] = r ? [ko ? `${r.name} 연구` : `${r.name} research`, `${r.line} ${r.topics.map(t => t.name).join(', ')}. ${ko ? '국립부경대학교(부경대) 물환경·에너지 연구실(WEE Lab)' : 'WEE Lab, Pukyong National University.'}`] : TEXT[view].slice(ko ? 2 : 0);
    if (view !== 'home') title += ko ? ' | 부경대 물환경·에너지 연구실 WEE Lab' : ' | WEE Lab, Pukyong National University';
    const here = abs(d.url(id)), en = abs(d.url(id, false)), kr = abs(d.url(id, true)), graph = schema(d, ko, view);
    // 예전 주소(/?lang=ko, /#news 등)를 새 주소로 옮깁니다. 첫 화면에만 넣습니다.
    const old = view !== 'home' ? '' : `
<script>
{ const p = new URLSearchParams(location.search), h = location.hash.slice(1), lang = p.get('lang'), ko = lang ? lang === 'ko' : ${ko};
  const to = ${JSON.stringify(Object.fromEntries([...VIEWS.filter(v => v !== 'home').map(v => [v, d.url(v, false)]), ['people', d.url('professor', false)], ['research', d.url(d.RESEARCH[0].id, false).split('#')[0]], ...d.RESEARCH.flatMap(r => [r.id, ...r.topics.map(t => t.scene)]).map(x => [x, d.url(x, false)])]))};
  if (lang || Object.hasOwn(to, h)) { p.delete('lang'); const [a, b] = (Object.hasOwn(to, h) ? to[h] : '/').split('#'); window.moved = true; try { sessionStorage.setItem('from', document.referrer); } catch {} location.replace((ko ? '/ko' : '') + a + (p.size ? '?' + p : '') + (b ? '#' + b : '')); } }
</script>`;
    out[file] = `<!DOCTYPE html>
<!-- build.js가 만든 파일입니다. 직접 고치지 말고 data.js 등을 고친 뒤 node build.js를 실행하세요. -->
<html lang="${lang}">
<head>
<meta charset="utf-8">${old}
<title>${esc(title)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(desc)}">${view === 'home' ? Object.entries(VERIFY).map(([n, c]) => `\n<meta name="${n}" content="${c}">`).join('') : ''}
<link rel="canonical" href="${here}">
<link rel="alternate" hreflang="en" href="${en}">
<link rel="alternate" hreflang="ko" href="${kr}">
<link rel="alternate" hreflang="x-default" href="${en}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="WEE Lab">
<meta property="og:locale" content="${ko ? 'ko_KR' : 'en_US'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${here}">
<meta property="og:image" content="${SITE}/img/share.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/img/icon.png">
<link rel="apple-touch-icon" href="/img/icon-touch.png">
<link rel="preload" href="/fonts/Pretendard-Medium.subset.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${ver('style.css')}">${graph ? `\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body data-view="${view}"${area ? ` data-area="${area}"` : ''}>
<a class="skip" href="#main">${tr('Skip to content')}</a>
<header>
  <a class="logo" href="${d.url('home')}" aria-label="${tr('WEE Lab home')}"><img src="/img/logo.png" alt="WEE Lab, ${esc(tr('Water Environment & Energy research group'))}"></a>
  ${d.langLink(id)}
  <button id="menu" aria-expanded="false" aria-controls="nav">${tr('Menu')}</button>
  <nav id="nav">${d.menu(view)}</nav>
</header>
<main id="main" tabindex="-1">${d.V[view](area)}</main>
<footer id="foot">${d.foot()}</footer>
<dialog id="photo"></dialog>
${['data', 'ko', 'publications', 'scenes', 'views', 'app', 'photo'].map(f => `<script src="${ver(f + '.js')}"></script>`).join('\n')}
</body>
</html>
`;
    return `  <url><loc>${here}</loc><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="ko" href="${kr}"/></url>`;
  };
  const at = u => u.split('#')[0].slice(1) + 'index.html';
  for (const v of VIEWS) sitemap.push(page(at(d.url(v)), v));
  for (const r of d.RESEARCH) sitemap.push(page(at(d.url(r.id)), 'research', r.id));
  page(at(d.url('research')), 'research', d.RESEARCH[0].id); // /research/ 는 첫 번째 분야와 같은 화면
}
out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.join('\n')}
</urlset>
`;
out['robots.txt'] = `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;

for (const f in out) { const p = path.join(__dirname, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, out[f]); }
console.log(`${Object.keys(out).length}개 파일을 만들었습니다.`);
