# WEE Lab 홈페이지

국립부경대학교 WEE Lab(Water Environment & Energy research group)의 홈페이지입니다. `main` 브랜치에 있는 파일이 그대로 공개됩니다.

**내용을 고친 뒤에는 `node build.js`를 실행하고, 바뀐 HTML도 함께 올립니다.** 검색엔진은 이 HTML을 읽습니다. 실행을 잊어도 방문자에게는 새 내용이 보이지만 검색에는 예전 내용이 남습니다.

- 내용 고치기: `data.js` (연구, 구성원, 졸업생, 과제, 소식, 사진, 연락처)
- 논문 추가: `publications.js` 맨 위에 한 줄 추가
- 사진 바꾸기: `img` 폴더에 넣고 `data.js`에 파일 이름 적기
- 색과 글자: `style.css`
- 검색 결과에 나오는 제목과 설명: `build.js`의 `TEXT`
- 화면 모양: `views.js`, 화면의 움직임과 방문 통계: `app.js`

주소는 화면마다 따로 있고 한국어는 앞에 `/ko`가 붙습니다(예: `/publications/`, `/ko/research/water/`). 각 폴더의 `index.html`, `sitemap.xml`, `robots.txt`는 `build.js`가 만들므로 직접 고치지 않습니다. 예전 주소(`/#news`, `/?lang=ko`)는 새 주소로 자동으로 옮겨집니다.
