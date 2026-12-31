// 홈페이지 내용은 이 파일과 publications.js만 고치면 됩니다.
// 사진은 img 폴더에 넣고 파일 이름을 적습니다. 파일이 없으면 이름 머리글자가 나옵니다.
const LAB = {
  ga: 'G-R1Z66Y0K3F', // 구글 애널리틱스 측정 ID(G-로 시작). 비워 두면 방문 통계를 모으지 않습니다.
  tel: '+82-51-629-6527',
  email: 'park@pknu.ac.kr',
  address: 'Room 217, Chungmu Hall, Pukyong National University, 45 Yongso-ro, Nam-gu, Busan 48513, Republic of Korea',
  addressKo: '부산광역시 남구 용소로 45 국립부경대학교 대연캠퍼스 충무관 217호 (48513)',
  subway: "Busan Metro Line 2, Kyungsung Univ.·Pukyong Nat'l Univ. Station, Exit 3",
  naverMap: 'https://map.naver.com/p/entry/place/16852147?c=16.35,0,0,0,dh',
  scholar: 'https://scholar.google.com/citations?user=tO4_US4AAAAJ&hl=ko',
  map: 'https://www.google.com/maps/search/?api=1&query=35.134997,129.1024',
  mascot: 'https://www.instagram.com/jjoggolog/',
};

// topics의 focus: 지금 집중하는 주제에만 적는 한 줄 설명. 적으면 Research 맨 위 Current focus에 나오고 표시가 붙습니다.
const RESEARCH_LEAD = "Clean water takes energy, and making energy leaves carbon behind. We study water, energy and carbon as one problem, and use AI to connect them.";
const RESEARCH = [
  { id: 'water', name: 'Water treatment', img: 'research-water.jpg', ratio: '1920/2212',
    line: 'Making seawater and source water clean with less energy.',
    why: "About 2.1 billion people still lack safely managed drinking water, and climate change is making rivers and reservoirs less dependable. The sea is a source that does not run dry, but seawater desalination takes about 3.5 to 4.5 kWh of electricity for every cubic meter of water, and fouling pushes that cost up further.",
    how: "We lower the energy that clean water needs. We combine membranes with electrochemical processes, use sunlight directly as heat, and find out what fouls a membrane so that it can be prevented.",
    src: [["WHO/UNICEF, 2025", "https://www.who.int/news/item/26-08-2025-1-in-4-people-globally-still-lack-access-to-safe-drinking-water---who--unicef"], ["Desalination energy review, 2020", "https://www.frontiersin.org/journals/sustainable-cities/articles/10.3389/frsc.2020.00009/full"]],
    topics: [
      { name: 'Desalination', scene: 'desalination', items: [
        'Seawater desalination based on membrane filtration (RO, NF, etc.)',
        'Developing a low-energy desalination system (SWB-NF hybrid process)'] },
      { name: 'Photothermal desalination', scene: 'photothermal', focus: 'Solar evaporation of seawater, resolved by CFD simulation', items: [
        'Computational fluid dynamics (CFD) of solar evaporation: coupled heat transfer, water supply and vapor flow',
        'Comparing evaporator designs and operating conditions by simulation'] },
      { name: 'Electrochemical water treatment', scene: 'electrochemical', items: [
        'Developing a system for seawater desalination and water purification using SWB/(M)CDI',
        'Developing an ion-selective water treatment process for resource recovery'] },
      { name: 'Fouling characterization', scene: 'fouling', items: [
        'Characterizing the effect of NOMs on water treatment systems',
        'Investigating membrane fouling driven by natural organic matter (NOM) and algae'] }],
    papers: ['The impact of nanoplastics', 'Characterization of algal organic matter', 'Influence of organic matter on seawater battery'] },
  { id: 'ai', name: 'Environmental AI', img: 'research-ai.jpg', ratio: '1920/1220',
    line: 'Predicting how treatment systems behave, and letting them run themselves.',
    why: "Source water changes with the season, the weather and algal blooms, yet many plants still depend on fixed settings and the experience of operators. When the response comes late, energy and chemicals are wasted and water quality is put at risk.",
    how: "We build models that learn from operating data and simulations, see changes coming, and choose the best design or operating condition. We also look at why a model gives its answer, so that people can trust it in the field.",
    src: [],
    topics: [
      { name: 'AI-assisted evaporator design', scene: 'cfdai', focus: 'CFD results turned into fast AI predictions for better designs', items: [
        'AI surrogate models trained on CFD results to predict solar evaporator performance quickly',
        'Using the trained models to search for better designs'] },
      { name: 'Prediction by AI', scene: 'prediction', items: [
        'Time-series prediction of the performance of water treatment systems using deep learning and numerical models',
        'Predicting water quality parameters (e.g., oxidant exposures and micropollutant abatement in water)'] },
      { name: 'Optimization by AI', scene: 'optimization', items: [
        'AI-based system optimization for low-energy operation',
        'Optimizing operating conditions of water treatment systems for minimum energy consumption'] },
      { name: 'Automation by AI', scene: 'automation', items: [
        'Automation of electrochemical water treatment systems by reinforcement learning',
        'Automation of drinking water treatment systems by deep learning'] }],
    papers: ['A trend-aware machine learning', 'A Physically Interpretable Transfer', 'Automation of membrane capacitive'] },
  { id: 'energy', name: 'Energy harvesting', img: '',
    line: 'Drawing and storing electricity from seawater and salinity.',
    why: "Solar and wind power rise and fall with the weather, so clean electricity has to be stored. Today's batteries rely on lithium, which is found in limited places, while sodium is everywhere in the sea. The difference in salinity between seawater and fresh water is also an energy source that is still largely unused.",
    how: "We store electricity in the sodium of seawater and draw power from salinity and evaporation. Joined with desalination, the same seawater can give both water and energy.",
    src: [],
    topics: [
      { name: 'Seawater energy', scene: 'seawater', items: [
        'Energy harvesting and storage using seawater batteries (converting sodium ions to metallic form in the battery)',
        'High-density energy storage using hypersaline water'] },
      { name: 'Salinity energy', scene: 'salinity', items: [
        'Transpiration-driven electrokinetic power generator (TEPG), to be announced',
        'Salinity gradient energy generation, to be announced'] }],
    papers: ['Continuous desalination and high-density', 'Energy storage capability of seawater', 'Simultaneous energy storage'] },
  { id: 'carbon', name: 'Carbon capture', img: '',
    line: 'Capturing the carbon dissolved in rivers and other waters.',
    why: "Net zero needs carbon removal as well as deep emission cuts, because some sectors cannot stop emitting completely. Natural water is part of the picture: rivers and streams release about 1.8 billion tonnes of carbon to the air every year.",
    how: "We assess how much carbon could be captured from water, and study how the substances dissolved in the water affect that capture.",
    src: [["IPCC AR6 factsheet", "https://www.ipcc.ch/report/ar6/wg3/downloads/outreach/IPCC_AR6_WGIII_Factsheet_CDR.pdf"], ["Raymond et al., Nature, 2013", "https://pubs.usgs.gov/publication/70171523"]],
    topics: [
      { name: 'Electrochemical carbon capture', scene: 'phswing', focus: 'Dissolved carbon turned into CO₂ gas or solid CaCO₃', items: [
        'Turning dissolved inorganic carbon (DIC) into CO₂ gas or solid CaCO₃ by an electrochemical pH swing',
        'Linking water quality to capture capacity and energy use'] },
      { name: 'Carbon reduction potential mapping', scene: 'carbonmap', focus: 'How organic matter relates to capture potential, shown on a map', items: [
        'Surveying DIC, organic matter and water quality along rivers through the seasons',
        'Interpreting how organic matter relates to carbon capture potential, and showing the result on a map'] }],
    papers: [] },
];

// *별표*로 감싼 부분은 굵게 나옵니다.
const PROFESSOR = {
  name: 'Sanghun Park, Ph.D.', role: 'Assistant Professor', img: 'professor.jpg', focus: '50% 43%', // focus: 원 안에서 사진 위치 (뒤 숫자가 클수록 얼굴이 위로 올라감)
  dept: ['Division of Earth Environmental System Science (Major in Environmental Engineering)', 'Pukyong National University, Busan 48513, Republic of Korea'],
  education: [
    ['2016 – 2021', 'Dept. Environmental Science and Engineering, *UNIST*, Ph.D.'],
    ['2012 – 2016', 'Dept. Environmental Science and Engineering, *UNIST*, B.S.']],
  experiences: [
    ['2023 – present', 'Assistant Professor', 'Department of Environmental Engineering, *Pukyong National University*'],
    ['2022 – 2023', 'Postdoctoral Fellow', 'Korea Institute of Science and Technology (KIST)'],
    ['2021 – 2022', 'Postdoctoral Fellow', 'Ulsan National Institute of Science and Technology (UNIST)']],
  interests: [
    ['Carbon capture', 'Assessing how much carbon can be captured from water / Effects of dissolved substances on capture'],
    ['Photothermal desalination', 'CFD simulation of solar evaporation / AI-assisted evaporator design'],
    ['Water treatment', 'Drinking water production / Membrane filtration / Electrochemical water treatment'],
    ['Electrochemical desalination', 'Developing a system for seawater desalination and water purification using SWB/CDI'],
    ['Deep learning', 'Developing an intelligent model for a water treatment system / Optimizing water treatment process'],
    ['Water quality monitoring and experiment', 'Micropollutant abatement / Harmful algae monitoring and quantification'],
    ['Natural organic matter characterization', 'Characterizing the physicochemical properties of NOMs in natural water'],
    ['Membrane fouling characterization', 'Identifying the membrane fouling using in-situ and ex-situ monitoring systems']],
};

const PKNU_ENV = 'Major in Environmental Engineering, *Pukyong National University (PKNU)*';
const RESEARCHERS = [
  { name: 'Daeun Yun, Ph.D.', role: 'Postdoctoral fellow', joined: '2026.05', img: 'member-yun.jpg',
    education: [
      ['2018.03 – 2024.09', 'Dept. Environmental Science and Engineering, *UNIST*, Ph.D. (Advisor: Prof. Kyung Hwa Cho)'],
      ['2012.03 – 2018.02', 'Dept. Environmental Science and Engineering, *UNIST*, B.S.']],
    experiences: [
      ['2026.05 – present', 'Postdoctoral fellow', PKNU_ENV],
      ['2025.03 – 2026.05', 'Postdoctoral fellow', 'Major in Environmental Engineering, *Yeungnam University (YU)*']],
    interests: [['Environmental AI', 'Developing an environmental model for time-series prediction using deep learning']] },
];
const STUDENTS = [
  { name: 'Soomin Kwon', role: 'M.S. course', joined: '2023.08', img: 'member-kwon.jpg',
    education: [['2025.03 – present', PKNU_ENV], ['2020.03 – 2025.02', 'B.S. ' + PKNU_ENV]],
    interests: [['Environmental AI', 'Time series prediction for water treatment system using deep learning (based on LSTM, XGBoost, Transformer, etc.)']] },
  { name: 'Huisang Park', role: 'M.S. course', joined: '2023.12', img: 'member-park.jpg',
    education: [['2025.09 – present', PKNU_ENV], ['2020.03 – 2025.08', 'B.S. ' + PKNU_ENV]],
    interests: [['Water treatment', 'Water treatment using a membrane and traditional water treatment process'], ['Membrane fouling', 'Characterization of natural organic matter in drinking water resources']] },
  { name: 'Boogyu Hwang', role: 'M.S. course', joined: '2024.01', img: 'member-hwang.jpg',
    education: [['2025.09 – present', PKNU_ENV], ['2020.03 – 2025.08', 'B.S. ' + PKNU_ENV]],
    interests: [['Water treatment', 'Electrochemical water treatment based on (M)CDI'], ['Nano & microplastics', 'Evaluating the effect of NPs & MPs on the water treatment system']] },
  { name: 'Eunseo Lee', role: 'M.S. course', joined: '2025.01', img: 'member-lee.jpg',
    education: [['2026.09 – present', PKNU_ENV], ['2023.03 – 2026.08', 'B.S. ' + PKNU_ENV]],
    interests: [['Carbon dioxide capture', 'Environmental carbon dioxide capture from natural water resources']] },
  { name: 'Sunghoo Heo', role: 'B.S. course', joined: '2025.07', img: 'member-heo.jpg',
    education: [['2024.03 – present', PKNU_ENV]],
    interests: [['Desalination', 'Investigation of the impacts of jellyfish intrusion on desalination processes']] },
  { name: 'Soohyun Ahn', role: 'B.S. course', joined: '2026.07', img: 'member-ahn.jpg',
    education: [['2023.03 – present', 'Major in Oceanography, *Pukyong National University (PKNU)*']],
    interests: [['Desalination', 'Investigation of the impacts of contaminant release from coastal sediments on desalination processes']] },
];
const ALUMNI = [
  { name: 'Jiho Jeong, Ph.D.', period: 'Postdoc, 2025.03 – 2025.08', now: 'Postdoctoral fellow, KICT', field: 'Groundwater level prediction using AI', img: '' },
  { name: 'Joohui Jin, M.S.', period: 'M.S., 2023.09 – 2025.08', now: 'Senior researcher, KOMERI', field: 'Membrane fouling in RO', img: 'alumni-jin.jpg' },
  { name: 'Youngjo Jo, B.S.', period: 'B.S., 2025.01 – 2026.10', now: 'M.S.–Ph.D. course, POSTECH', field: 'Electrochemical system with AI', img: 'alumni-jo.jpg' },
];
// 논문 저자에서 밑줄로 표시할 연구실 구성원
const LAB_AUTHORS = [PROFESSOR, ...RESEARCHERS, ...STUDENTS, ...ALUMNI].map(p => p.name.split(',')[0]);

const PROJECTS = [
  { title: '멀티스케일 소재·구조 인지 AI 기반 광열 담수화 시스템 원천기술 개발', funder: '한국연구재단(AI기반미래기후기술개발원천연구사업)', from: '2026-04-01', to: '2030-12-31', role: '위탁연구책임' },
  { title: '국립부경대학교 G-램프(LAMP) 사업단', funder: '한국연구재단(G-LAMP사업)', from: '2023-10-01', to: '2028-08-31', role: '공동연구' },
  { title: '경남형 물관리 및 물산업 발전 기술 조사 연구', funder: '경남녹색환경지원센터', from: '2024-03-01', to: '2024-11-30', role: '연구책임' },
];

// 소식. 새 소식은 날짜가 최근인 것부터 위에 적습니다.
// type: '학회' | '논문' | '연구실' | '교류' | 'MT'   place(장소), people(참여 학생), first(제1저자), note(둘째 줄)는 없으면 빼도 됩니다.
// 졸업 소식은 type을 '연구실'로 두고 grad: true를 붙입니다(구분 표시가 파란 배경에 흰 글자로 나옴).
// type마다 소식 화면에 고르는 버튼이 자동으로 생깁니다.
// 첫 화면에는 논문을 뺀 최근 소식 3개가 나옵니다(논문은 Recent papers에 따로 있음).
// 학회는 시작일만, 논문은 학술지에 실린 호의 연월을 적습니다.
const NEWS = [
  { type: '논문', date: '2026.12', title: 'Desalination 논문 게재', first: '권수민', note: 'A trend-aware machine learning framework for robust prediction of MCDI performance under data instability' },
  { type: '논문', date: '2026.11', title: 'Desalination 논문 게재', first: '황부규', note: 'The impact of nanoplastics (NPs) on the performance of membrane capacitive deionization (MCDI) systems' },
  { type: '논문', date: '2026.11', title: 'Desalination 논문 게재', first: '진주희', note: 'Characterization of algal organic matter released by shear during ultrafiltration and its effects on reverse osmosis membrane' },
  { type: '논문', date: '2026.10', title: 'Water Research 논문 게재', first: '정지호', note: 'A Physically Interpretable Transfer Learning Framework for Improved Generalization of Data-driven Groundwater Level Prediction' },
  { type: '교류', date: '2026.09.28', title: 'Georgia Tech 김한웅 박사, 연구실 방문', note: '연구 교류: 전기화학적 탄소 포집' },
  { type: '학회', date: '2026.09.06', title: 'ISPT 2026 참가', place: 'Sitges, Spain', people: ['권수민', '박희상', '황부규', '이은서', '조영조', '허성후'] },
  { type: '연구실', date: '2026.07', title: '학부 인턴 안수현 합류' },
  { type: '연구실', date: '2026.05', title: '윤다은 박사 박사후연구원 합류' },
  { type: '학회', date: '2025.11.16', title: 'DESAL 2025 참가', place: 'Florida, USA', people: ['박희상', '권수민', '황부규', '조영조', '이은서'] },
  { type: '연구실', date: '2025.08', title: '진주희 석사 졸업', grad: true },
  { type: '연구실', date: '2025.07', title: '학부 인턴 허성후 합류' },
  { type: '연구실', date: '2025.01', title: '학부 인턴 이은서, 조영조 합류' },
  { type: '학회', date: '2024.10.06', title: 'PRiME 2024 참가', place: 'Honolulu, Hawaii, USA', people: ['진주희', '권수민', '박희상', '황부규'] },
  { type: '연구실', date: '2024.01', title: '학부 인턴 황부규 합류' },
  { type: '연구실', date: '2023.12', title: '학부 인턴 박희상 합류' },
  { type: '연구실', date: '2023.09', title: '석사과정 진주희 합류' },
  { type: '연구실', date: '2023.08', title: '학부 인턴 권수민 합류' },
];
// 순서대로 나옵니다. big: true면 크게 나옵니다.
const GALLERY = [
  { img: 'g24.jpg', text: "Dinner after Boogyu and Soomin's thesis presentations, 2026" },
  { img: 'g25.jpg', text: "Vibe Coding & AI Workshop, 2026" },
  { img: 'g26.jpg', text: "Jeju water environment conference and AI workshop, 2026" },
  { img: 'g27.jpg', text: "Jeju water environment conference and AI workshop 2, 2026" },
  { img: 'g28.jpg', text: "Invited seminar by Dr. Hanwoong Kim, Georgia Tech, 2026" },
  { img: 'g29.jpg', text: "Lab visit by Dr. Hanwoong Kim, Georgia Tech, 2026" },
  { img: 'g30.jpg', text: "The 2nd Random Bibimbap Day" },
  { img: 'g31.jpg', text: "The 1st Random Bingsu Day" },
  { img: 'g03.jpg', text: "ISPT 2026", big: true },
  { img: 'g02.jpg', text: 'WEELAB in Barcelona' },
  { img: 'g01.jpg', text: 'WEELAB in Barcelona 2' },
  { img: 'g04.jpg', text: "Eunseo's undergraduate graduation, 2026" },
  { img: 'g07.jpg', text: "PNU & PKNU seminar, 2026" },
  { img: 'g12.jpg', text: "Boogyu Hwang, oral presentation, 2026" },
  { img: 'g13.jpg', text: "Huisang Park, oral presentation, 2026" },
  { img: 'g14.jpg', text: "Soomin Kwon, oral presentation, 2026" },
  { img: 'g16.jpg', text: "DESAL 2025", big: true },
  { img: 'g15.jpg', text: 'WEELAB in Florida' },
  { img: 'g17.jpg', text: "PRiME 2024", big: true },
  { img: 'g18.jpg', text: "In Hawaii (PRiME 2024)" },
  { img: 'g08.jpg', text: "Lab dinner at Haidilao, 2026" },
  { img: 'g09.jpg', text: "Professor's birthday party, 2026" },
  { img: 'g10.jpg', text: "Teachers' Day, 2026" },
  { img: 'g11.jpg', text: "Pink Campus, 2026" },
];
const MASCOT = [
  { img: 'g22.jpg', text: "JJoggo's daily life 2" }, { img: 'g19.jpg', text: "JJoggo's daily life 5" }, { img: 'g20.jpg', text: "JJoggo's daily life 4" },
  { img: 'g21.jpg', text: "JJoggo's daily life 3" }, { img: 'g23.jpg', text: "JJoggo's daily life 1" }, { img: 'g06.jpg', text: "JJoggo's daily life 6" }, { img: 'g05.jpg', text: "JJoggo getting some love" },
];

// Contact 화면의 안내 칸. subject는 메일 제목으로 미리 들어갑니다.
const CONTACT_LEAD = 'Questions about our research, joining the lab or working together are always welcome.';
const CONTACT = [
  { title: 'Join the lab', text: 'Interested in water, energy, carbon capture or AI? We welcome inquiries from prospective graduate students, undergraduate interns and postdocs.',
    list: ['Your CV and transcript', 'The research topic that interests you', 'When you would like to start'], button: 'Email about joining', subject: '[WEE Lab] Joining the lab' },
  { title: 'Work with us', text: 'We welcome joint research and technical discussions with universities, institutes and companies.',
    list: ['The problem or idea you have in mind', 'Your organization', 'Your expected schedule'], button: 'Email about collaboration', subject: '[WEE Lab] Research collaboration' },
];

// 등록특허. 새 특허는 맨 위에 한 줄 추가하면 됩니다. 등록이 유지되는 특허만 적습니다.
const PATENTS = [
  { date: '2026.12.01', no: '10-3058230', by: '한국과학기술연구원', title: '인공지능 기반 해수전지 에너지 효율 예측 및 제어 장치와 그 방법' },
  { date: '2025.08.27', no: '10-2853139', by: '한국과학기술연구원', title: '자가충전이 가능한 해수전지 시스템' },
  { date: '2025.04.01', no: '10-2791774', by: '울산과학기술원', title: '실시간 입자성 물질 모니터링을 이용한 심층 강화학습 기반의 정수처리 자율운전 장치 및 그 방법' },
  { date: '2025.03.31', no: '10-2791103', by: '울산과학기술원', title: '딥 러닝을 통한 조류 대응 수처리 공정의 최적화 방법' },
  { date: '2022.03.28', no: '10-2381081', by: '한국수자원공사, 울산과학기술원', title: '광간섭 단층촬영 장치를 이용한 전극 표면 모니터링을 통해 공정 자동화한 축전식 탈염 시스템' },
  { date: '2018.11.15', no: '10-1920811', by: '울산과학기술원', title: '영상데이터의 딥러닝 처리에 기반하는 수처리 시스템 및 동작 방법' },
  { date: '2018.10.15', no: '10-1909931', by: '울산과학기술원', title: '영상데이터에 기반하는 수처리 시스템 및 동작 방법' },
  { date: '2018.08.21', no: '10-1892261', by: '울산과학기술원', title: '광간섭 단층촬영이 가능한 역삼투 나권형 모듈, 이를 포함하는 해수담수화 장치 및 역삼투 나권형 모듈 모니터링 방법' },
];
