# PROJECT-STATUS.md

## 현재 프로젝트: SK Networks 웹사이트 (41페이지)

### 마지막 업데이트: 2026-02-02

---

## 완료된 작업

### 1. 공통 컴포넌트 분리 (완료)
- Header, Footer, AllMenu를 JS include 방식으로 분리
- `assets/js/include.js` - 컴포넌트 로드 스크립트
- `components/header.html` - 공통 헤더
- `components/footer.html` - 공통 푸터
- `components/allmenu.html` - 전체메뉴

### 2. GSAP 애니메이션 충돌 수정 (완료)
- `allmenu.js`에서 CSS `--visible` 클래스가 GSAP 애니메이션보다 먼저 적용되어 충돌
- onComplete 콜백에서 클래스 추가하도록 수정

### 3. 인라인 컴포넌트 → Placeholder 교체 (완료)

총 17개 페이지 수정:
- contact/index.html (헤더/푸터/올메뉴)
- pr/newsroom.html (헤더/푸터/올메뉴, main-content 클래스 제거)
- pr/videos.html (올메뉴)
- sustainability/overview.html (올메뉴)
- sustainability/environment/green.html (올메뉴)
- sustainability/environment/carbon.html (올메뉴)
- sustainability/environment/climate.html (올메뉴)
- sustainability/governance/board.html (올메뉴)
- sustainability/governance/compliance.html (올메뉴)
- sustainability/governance/ethics.html (올메뉴)
- sustainability/social/safety.html (올메뉴)
- business/global.html (올메뉴)
- business/ict.html (올메뉴)
- career/benefits.html (인라인 올메뉴 제거 + placeholder 추가)
- career/culture.html (인라인 올메뉴 제거 + placeholder 추가)
- career/jobs.html (인라인 올메뉴 제거 + placeholder 추가)
- career/talent.html (인라인 올메뉴 제거 + placeholder 추가)

### 4. 레이아웃 수정 (완료)
- contact/index.html: max-width 1280px → 1400px, padding 24px → 60px
- pr/newsroom.html: max-width 1440px → 1400px, main-content 클래스 제거
- pr/videos.html: margin-top 인라인 스타일 → CSS로 이동

---

## 완료된 작업 (최근)

### 5. 모바일 전체메뉴 버튼 문제 해결 (완료 - 2026-02-02)
**문제:**
- 모바일에서 전체메뉴 버튼 클릭 시 콘텐츠가 화면 밖에 표시됨

**원인:**
- CSS는 모바일에서 `translateX(100%)` → `translateX(0)` 슬라이드 애니메이션 사용
- GSAP는 `y: 20` → `y: 0` 만 처리하여 CSS의 x 변환을 덮어씀

**수정 내용 (`allmenu.js`):**
- open() 함수: 모바일일 때 `x: '100%'` → `x: 0` 애니메이션 추가
- close() 함수: 모바일일 때 `x: 0` → `x: '100%'` 애니메이션 추가

---

## 다음에 해야 할 작업

(현재 없음 - 추가 요청 대기)

---

## 파일 구조

```
site/
├── assets/
│   ├── css/
│   │   ├── common.css
│   │   └── allmenu.css
│   └── js/
│       ├── include.js
│       ├── common.js
│       └── allmenu.js
├── components/
│   ├── header.html
│   ├── footer.html
│   └── allmenu.html
├── company/
├── business/
├── sustainability/
├── ir/
├── career/
├── pr/
├── contact/
└── index.html
```

---

## 참고사항

- `.main-content` 클래스는 사이드바가 있는 페이지용 (max-width: 800px)
- hero-content 표준: max-width: 1400px, padding: 0 60px
- 인라인 컴포넌트 → placeholder 교체 완료 (2026-02-02)
- 에이전트 시스템 버그 발생: `classifyHandoffIfNeeded is not defined` (Claude Code 재시작 필요)
