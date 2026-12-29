// 한국어 화면(?lang=ko)의 번역. 왼쪽은 data.js, scenes.js, app.js에 있는 영어 문장 그대로, 오른쪽은 한국어입니다.
// 영어 문장을 고치면 왼쪽도 똑같이 고쳐야 합니다. 여기에 없는 문장은 영어로 나옵니다.
// 대표 문구와 번역이 어색한 용어(Clean water for nature, Current focus 등)는 일부러 영어로 둡니다.
const KO = {
  // 메뉴와 공통
  'Research': '연구', 'People': '구성원', 'Publications': '논문·특허', 'Projects': '과제', 'Gallery': '갤러리', 'News': '소식', 'Contact': '문의',
  'Professor': '지도교수', 'Lab members': '연구원·학생', 'Alumni': '졸업생', 'Menu': '메뉴', 'Close': '닫기', 'Skip to content': '본문으로 바로가기', 'WEE Lab home': 'WEE Lab 첫 화면',
  'WEE Lab | Water Environment & Energy research group, PKNU': 'WEE Lab | 국립부경대학교 물환경·에너지 연구실',
  'WEE Lab (Water Environment & Energy research group) at Pukyong National University. Desalination and water treatment, environmental AI and energy harvesting.': '국립부경대학교 물환경·에너지 연구실(WEE Lab). 해수담수화와 수처리, 환경 AI, 에너지 추출, 탄소포집을 연구합니다.',
  'Water Environment & Energy research group': '물환경·에너지 연구실', 'Pukyong National University': '국립부경대학교',

  // 첫 화면

  'We link water treatment, energy, carbon capture and AI into one system for a clean water environment. With us, since 2023 at PKNU.': '수처리, 에너지, 탄소포집, AI를 하나의 시스템으로 연결해 깨끗한 물 환경을 만듭니다. 2023년부터 국립부경대학교에서 연구하고 있습니다.',
  'How our research fits together': '연구가 하나로 이어지는 모습',
  'Seawater passes a seawater battery, nanofiltration and capacitive deionization to become clean water, while an AI model controls the process and the battery supplies electricity.': '바닷물이 해수전지, 나노여과, 축전식 탈염을 거쳐 깨끗한 물이 되고, AI 모델이 공정을 제어하며 전지가 전기를 공급하는 그림',
  'Recent papers': '최근 논문', 'See all publications': '논문 모두 보기', 'See all news': '소식 모두 보기', 'Life at the lab': '연구실 생활', 'See all photos': '사진 모두 보기',

  // 연구
'Research areas': '연구 분야', 'See the detailed figures': '자세한 그림 보기', 'Enlarge figure': '그림 크게 보기', 'Related papers': '관련 논문', 'Animation': '애니메이션',
  'Water treatment': '수처리', 'Making seawater and source water clean with less energy.': '바닷물과 원수를 더 적은 에너지로 깨끗하게 만듭니다.',
  'Desalination': '해수담수화',
  'Seawater desalination based on membrane filtration (RO, NF, etc.)': '막여과(RO, NF 등) 기반 해수담수화',
  'Developing a low-energy desalination system (SWB-NF hybrid process)': '저에너지 담수화 시스템 개발 (해수전지-나노여과 결합 공정)',
  'Photothermal desalination': '광열 담수화', 'Solar evaporation of seawater, resolved by CFD simulation': '햇빛으로 바닷물을 증발시키는 과정을 CFD로 해석',
  'Computational fluid dynamics (CFD) of solar evaporation: coupled heat transfer, water supply and vapor flow': '태양광 증발의 전산유체역학(CFD) 해석: 열전달, 물 공급, 수증기 흐름의 연계',
  'Comparing evaporator designs and operating conditions by simulation': '시뮬레이션을 통한 증발기 설계와 운전 조건 비교',
  'Electrochemical water treatment': '전기화학적 수처리',
  'Developing a system for seawater desalination and water purification using SWB/(M)CDI': '해수전지/(막)축전식 탈염을 이용한 해수담수화 및 정수 시스템 개발',
  'Developing an ion-selective water treatment process for resource recovery': '자원 회수를 위한 이온 선택적 수처리 공정 개발',
  'Fouling characterization': '막오염 특성 분석',
  'Characterizing the effect of NOMs on water treatment systems': '자연유기물(NOM)이 수처리 시스템에 미치는 영향 분석',
  'Investigating membrane fouling driven by natural organic matter (NOM) and algae': '자연유기물(NOM)과 조류에 의한 막오염 연구',
'Environmental AI': '환경 AI', 'Predicting how treatment systems behave, and letting them run themselves.': '수처리 시스템의 거동을 예측하고 스스로 운전하게 합니다.',
  'AI-assisted evaporator design': 'AI 기반 증발기 설계', 'CFD results turned into fast AI predictions for better designs': 'CFD 결과를 학습한 AI의 빠른 예측으로 더 나은 설계 탐색',
  'AI surrogate models trained on CFD results to predict solar evaporator performance quickly': 'CFD 결과를 학습해 태양광 증발기의 성능을 빠르게 예측하는 AI surrogate model',
  'Using the trained models to search for better designs': '학습한 모델을 이용한 더 나은 설계 탐색',
  'Prediction by AI': 'AI 예측',
  'Time-series prediction of the performance of water treatment systems using deep learning and numerical models': '딥러닝과 수치 모델을 이용한 수처리 시스템 성능의 시계열 예측',
  'Predicting water quality parameters (e.g., oxidant exposures and micropollutant abatement in water)': '수질 인자 예측 (예: 산화제 노출량, 수중 미량오염물질 저감)',
  'Optimization by AI': 'AI 최적화', 'AI-based system optimization for low-energy operation': '저에너지 운전을 위한 AI 기반 시스템 최적화',
  'Optimizing operating conditions of water treatment systems for minimum energy consumption': '에너지 소비를 최소화하는 수처리 시스템 운전 조건 최적화',
  'Automation by AI': 'AI 자율운전', 'Automation of electrochemical water treatment systems by reinforcement learning': '강화학습을 이용한 전기화학적 수처리 시스템 자율운전',
  'Automation of drinking water treatment systems by deep learning': '딥러닝을 이용한 정수처리 시스템 자율운전',
'Energy harvesting': '에너지 추출', 'Drawing and storing electricity from seawater and salinity.': '바닷물과 염분 차이에서 전기를 얻고 저장합니다.',
  'Seawater energy': '해수 에너지',
  'Energy harvesting and storage using seawater batteries (converting sodium ions to metallic form in the battery)': '해수전지를 이용한 에너지 추출 및 저장 (전지 안에서 나트륨 이온을 금속으로 전환)',
  'High-density energy storage using hypersaline water': '고염수를 이용한 고밀도 에너지 저장',
  'Salinity energy': '염분차 에너지', 'Transpiration-driven electrokinetic power generator (TEPG), to be announced': 'Transpiration-driven electrokinetic power generator (TEPG), 추후 공개', 'Salinity gradient energy generation, to be announced': '염분차 발전, 추후 공개',
  'Carbon capture': '탄소포집', 'Capturing the carbon dissolved in rivers and other waters.': '하천 등 물에 녹아 있는 탄소를 포집합니다.',
  'Electrochemical carbon capture': '전기화학적 탄소포집', 'Dissolved carbon turned into CO₂ gas or solid CaCO₃': '물에 녹은 탄소를 CO₂ 기체나 CaCO₃ 고체로 전환',
  'Turning dissolved inorganic carbon (DIC) into CO₂ gas or solid CaCO₃ by an electrochemical pH swing': '전기화학적 pH swing으로 용존무기탄소(DIC)를 CO₂ 기체나 CaCO₃ 고체로 전환',
  'Linking water quality to capture capacity and energy use': '수질과 포집 용량, 에너지 사용량의 관계 규명',
  'Carbon reduction potential mapping': '탄소저감 잠재지도', 'Finding where capture gives a net carbon reduction': '포집으로 탄소가 실제로 줄어드는 곳 찾기',
  'Surveying DIC and water quality along rivers through the seasons': '계절에 따른 하천의 용존무기탄소(DIC)와 수질 조사',
  'Mapping where capture gives a net carbon reduction after the electricity it uses': '사용한 전력을 고려해도 탄소가 순감축되는 곳을 지도로 표시',

  // 연구 그림 속 글자
  'Seawater in': '바닷물 유입', 'Sodium stored': '나트륨 저장', 'Organics and salts held back': '유기물과 염 제거', 'Seawater battery': '해수전지', 'Nanofiltration': '나노여과', 'Sodium metal': '금속 나트륨', 'Fresh water': '담수',
  'Sunlight heats the surface': '햇빛이 표면을 가열', 'Water rises and evaporates': '물이 올라와 증발', 'CFD resolves heat and flow': 'CFD로 열과 흐름 해석', 'Solar evaporator': '태양광 증발기', 'CFD model': 'CFD 모델', 'Cool': '저온', 'Hot': '고온',
  'CFD results for many designs': '여러 설계의 CFD 결과', 'AI learns from them': 'AI가 결과를 학습', 'The model points to a better design': '더 나은 설계를 제시', 'Best design': '최적 설계', 'CFD results': 'CFD 결과', 'AI model': 'AI 모델', 'Design': '설계', 'Performance': '성능',
  'Adsorption: ions held on the electrodes': '흡착: 이온이 전극에 붙음', 'Desorption: ions released as brine': '탈착: 이온이 농축수로 배출', 'Salt at outlet': '유출수 염 농도',
  'Filtration': '여과', 'Fouling builds up': '막오염 축적', 'Cleaning': '세정', 'Membrane': '분리막', 'Water flux': '투과 유량',
  'Measured': '측정값', 'Predicted by AI': 'AI 예측', 'Now': '현재', 'Time': '시간',
  'Try operating conditions': '운전 조건 시도', 'Compare energy use': '에너지 사용량 비교', 'Settle at the minimum': '최소 지점 도달', 'Energy use': '에너지', 'Flow rate': '유량', 'Voltage': '전압',
  'State: read the sensors': 'State: 센서 값 읽기', 'Action: set voltage and flow': 'Action: 전압과 유량 조절', 'Reward: less energy, cleaner water': 'Reward: 더 적은 에너지, 더 깨끗한 물', 'Treatment system': '수처리 시스템', 
  'Charge: sodium ions become metal': '충전: 나트륨 이온이 금속으로', 'Store': '저장', 'Discharge: electricity returns': '방전: 전기로 회수', 'Seawater': '바닷물', 'Stored energy': '저장된 에너지',
  'Water climbs the material': '물이 소재를 타고 올라감', 'Water evaporates': '물이 증발', 'Current flows': '전류가 흐름', 'Porous material': '다공성 소재', 'Water': '물',
  'Electrodes shift the pH': '전극이 pH를 바꿈', 'Acid side: CO₂ gas': '산성 쪽: CO₂ 기체', 'Base side: solid CaCO₃': '염기성 쪽: CaCO₃ 고체', 'CO₂ gas': 'CO₂ 기체', 'Acid side': '산성 쪽', 'Base side': '염기성 쪽',
  'Sample along the river': '하천을 따라 채수', 'Measure capture capacity': '포집 용량 측정', 'Map the reduction potential': '저감 잠재량을 지도로', 'Low': '낮음', 'High': '높음',
  'Capacitive deionization': '축전식 탈염', 'Clean water': '깨끗한 물', 'Stored electricity': '저장된 전기',

  // 구성원
  'Education': '학력', 'Experiences': '경력', 'Research interests': '관심 연구', 'Researchers': '연구원', 'Student members': '학생', 'Current position': '현재 소속', 'Research field': '연구 분야', 'Tel': '전화', 'Email': '이메일',
  'Sanghun Park, Ph.D.': '박상훈', 'Daeun Yun, Ph.D.': '윤다은 박사', 'Soomin Kwon': '권수민', 'Huisang Park': '박희상', 'Boogyu Hwang': '황부규', 'Eunseo Lee': '이은서', 'Sunghoo Heo': '허성후', 'Jiho Jeong, Ph.D.': '정지호 박사', 'Joohui Jin, M.S.': '진주희 석사', 'Youngjo Jo, B.S.': '조영조 학사',
  'Assistant Professor': '조교수', 'Postdoctoral Fellow': '박사후연구원', 'Postdoctoral fellow': '박사후연구원', 'M.S. course': '석사과정', 'B.S. course': '학사과정',
  'Division of Earth Environmental System Science (Major in Environmental Engineering)': '지구환경시스템과학부 (환경공학전공)', 'Pukyong National University, Busan 48513, Republic of Korea': '국립부경대학교 (부산광역시 48513)',
  'Dept. Environmental Science and Engineering, *UNIST*, Ph.D.': '*UNIST* 환경과학공학과, 박사', 'Dept. Environmental Science and Engineering, *UNIST*, B.S.': '*UNIST* 환경과학공학과, 학사',
  'Dept. Environmental Science and Engineering, *UNIST*, Ph.D. (Advisor: Prof. Kyung Hwa Cho)': '*UNIST* 환경과학공학과, 박사 (지도교수: 조경화)',
  'Department of Environmental Engineering, *Pukyong National University*': '*국립부경대학교* 환경공학과', 'Korea Institute of Science and Technology (KIST)': '한국과학기술연구원(KIST)', 'Ulsan National Institute of Science and Technology (UNIST)': '울산과학기술원(UNIST)',
  'Major in Environmental Engineering, *Pukyong National University (PKNU)*': '*국립부경대학교* 환경공학전공', 'B.S. Major in Environmental Engineering, *Pukyong National University (PKNU)*': '*국립부경대학교* 환경공학전공, 학사',
  'Major in Oceanography, *Pukyong National University (PKNU)*': '*국립부경대학교* 해양학전공', 'Major in Environmental Engineering, *Yeungnam University (YU)*': '*영남대학교* 환경공학전공',
  'Drinking water production / Membrane filtration / Electrochemical water treatment': '정수 생산 / 막여과 / 전기화학적 수처리',
  'Electrochemical desalination': '전기화학적 담수화', 'Developing a system for seawater desalination and water purification using SWB/CDI': '해수전지/축전식 탈염을 이용한 해수담수화 및 정수 시스템 개발',
  'Deep learning': '딥러닝', 'Developing an intelligent model for a water treatment system / Optimizing water treatment process': '수처리 시스템의 지능형 모델 개발 / 수처리 공정 최적화',
  'Water quality monitoring and experiment': '수질 모니터링 및 실험', 'Micropollutant abatement / Harmful algae monitoring and quantification': '미량오염물질 저감 / 유해조류 모니터링 및 정량화',
  'Natural organic matter characterization': '자연유기물 특성 분석', 'Characterizing the physicochemical properties of NOMs in natural water': '자연수에 있는 자연유기물(NOM)의 물리화학적 특성 분석',
  'Membrane fouling characterization': '막오염 특성 분석', 'Identifying the membrane fouling using in-situ and ex-situ monitoring systems': 'In-situ 및 ex-situ 모니터링 시스템을 이용한 막오염 규명',
  'Developing an environmental model for time-series prediction using deep learning': '딥러닝을 이용한 시계열 예측 환경 모델 개발',
  'Time series prediction for water treatment system using deep learning (based on LSTM, XGBoost, Transformer, etc.)': '딥러닝을 이용한 수처리 시스템 시계열 예측 (LSTM, XGBoost, Transformer 등)',
  'Water treatment using a membrane and traditional water treatment process': '분리막과 전통적인 정수처리 공정을 이용한 수처리', 'Membrane fouling': '막오염', 'Characterization of natural organic matter in drinking water resources': '상수원의 자연유기물 특성 분석',
  'Electrochemical water treatment based on (M)CDI': '(막)축전식 탈염 기반 전기화학적 수처리', 'Nano & microplastics': '나노·미세플라스틱', 'Evaluating the effect of NPs & MPs on the water treatment system': '나노·미세플라스틱이 수처리 시스템에 미치는 영향 평가',
  'Carbon dioxide capture': '이산화탄소 포집', 'Environmental carbon dioxide capture from natural water resources': '자연 수자원에서의 이산화탄소 포집',
  'Investigation of the impacts of jellyfish intrusion on desalination processes': '해파리 유입이 담수화 공정에 미치는 영향 연구', 'Investigation of the impacts of contaminant release from coastal sediments on desalination processes': '연안 퇴적물의 오염물질 용출이 담수화 공정에 미치는 영향 연구',
  'Postdoc, 2025.03 – 2025.08': '박사후연구원, 2025.03 – 2025.08', 'M.S., 2024.09 – 2026.08': '석사, 2024.09 – 2026.08', 'B.S., 2025.01 – 2026.10': '학사, 2025.01 – 2026.10',
  'Postdoctoral fellow, KICT': '한국건설기술연구원(KICT) 박사후연구원', 'Senior researcher, KOMERI': '한국조선해양기자재연구원(KOMERI) 선임연구원', 'M.S.–Ph.D. course, POSTECH': '포항공과대학교(POSTECH) 석박사통합과정',
  'Groundwater level prediction using AI': 'AI를 이용한 지하수위 예측', 'Membrane fouling in RO': '역삼투(RO) 막오염', 'Electrochemical system with AI': 'AI를 적용한 전기화학 시스템',

  // 논문·특허
  'Publication types': '논문·특허 구분', 'Journal articles': '학술지 논문', 'Patents': '특허', 'Journal articles (SCIE)': '학술지 논문 (SCIE)', 'Underlined authors are WEE Lab members': '밑줄은 연구실 구성원입니다', 'Last updated': '마지막 갱신',
  'Search publications': '논문 검색', 'Search title, author or journal': '제목, 저자, 학술지로 검색 (영문)', 'Only since joining PKNU': '부경대 부임 이후만 보기', 'No papers match. Try a shorter search.': '찾는 논문이 없습니다. 더 짧게 검색해 보세요.',
  'Registered patents, Republic of Korea': '대한민국 등록특허', 'Prof. Sanghun Park is an inventor on each patent': '모든 특허에 박상훈 교수가 발명자로 참여했습니다',

  // 갤러리
  'WEELAB in Barcelona': '바르셀로나에서', 'WEELAB in Barcelona 2': '바르셀로나에서 2', "Eunseo's undergraduate graduation, 2026": '이은서 학부 졸업, 2026', 'PNU & PKNU seminar, 2026': '부산대·부경대 세미나, 2026',
  'Boogyu Hwang, oral presentation, 2026': '황부규 구두 발표, 2026', 'Huisang Park, oral presentation, 2026': '박희상 구두 발표, 2026', 'Soomin Kwon, oral presentation, 2026': '권수민 구두 발표, 2026',
  'WEELAB in Florida': '플로리다에서', 'In Hawaii (PRiME 2024)': '하와이에서 (PRiME 2024)', 'Lab dinner at Haidilao, 2026': '하이디라오 회식, 2026', "Professor's birthday party, 2026": '교수님 생신 파티, 2026', "Teachers' Day, 2026": '스승의 날, 2026', 
  'JJoggo, the mascot of WEE Lab': 'WEE Lab 마스코트 JJoggo', 'JJoggolog on Instagram': '인스타그램 JJoggolog', "JJoggo's daily life 1": 'JJoggo의 일상 1', "JJoggo's daily life 2": 'JJoggo의 일상 2', "JJoggo's daily life 3": 'JJoggo의 일상 3', "JJoggo's daily life 4": 'JJoggo의 일상 4', "JJoggo's daily life 5": 'JJoggo의 일상 5', "JJoggo's daily life 6": 'JJoggo의 일상 6', 'JJoggo getting some love': '사랑받는 JJoggo',

  // 문의
  'Questions about our research, joining the lab or working together are always welcome.': '연구에 대한 질문, 연구실 합류, 공동연구 문의를 언제든 환영합니다.',
  'Join the lab': '연구실 합류', 'Interested in water, energy, carbon capture or AI? We welcome inquiries from prospective graduate students, undergraduate interns and postdocs.': '물, 에너지, 탄소포집, AI에 관심이 있나요? 대학원 진학 희망자, 학부연구생, 박사후연구원의 문의를 환영합니다.',
  'Your CV and transcript': '이력서와 성적증명서', 'The research topic that interests you': '관심 있는 연구 주제', 'When you would like to start': '희망하는 시작 시기', 'Email about joining': '합류 문의 메일 쓰기', '[WEE Lab] Joining the lab': '[WEE Lab] 연구실 합류 문의',
  'Work with us': '공동연구', 'We welcome joint research and technical discussions with universities, institutes and companies.': '대학, 연구기관, 기업과의 공동연구와 기술 논의를 환영합니다.',
  'The problem or idea you have in mind': '생각하고 있는 문제나 아이디어', 'Your organization': '소속 기관', 'Your expected schedule': '예상 일정', 'Email about collaboration': '공동연구 문의 메일 쓰기', '[WEE Lab] Research collaboration': '[WEE Lab] 공동연구 문의',
  'Please include': '메일에 함께 적어 주세요', 'Address': '주소', 'Getting here': '오시는 길', "Busan Metro Line 2, Kyungsung Univ.·Pukyong Nat'l Univ. Station, Exit 3": '부산 도시철도 2호선 경성대·부경대역 3번 출구', 'Open in Google Maps': '구글 지도에서 열기', 'Open in Naver Map': '네이버 지도에서 열기',
};
const isKo = new URLSearchParams(location.search).get('lang') === 'ko';
const tr = s => (isKo && Object.hasOwn(KO, s) ? KO[s] : s);
