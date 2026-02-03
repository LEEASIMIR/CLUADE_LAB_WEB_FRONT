# 에이전트 사용 규칙

> 문서 버전: v1.0
> 작성일: 2026-02-01
> 참조: CLAUDE.md

---

## 핵심 원칙

**각 에이전트는 자신의 역할만 수행한다. 역할 외 작업을 지시하지 말 것.**

---

## 1. 에이전트 분류

### 1.1 기획/분석 에이전트 (문서 작성, 코드 금지)

| 에이전트 | 역할 | 참조 ID |
|---------|------|---------|
| **product-planner** | 기획 문서 작성, 유저 플로우, 정책 정의 | SCR-xxx, POL-xxx, E-xxx |
| **brand-marketing-researcher** | 브랜드/마케팅 리서치, 시장 분석 | - |
| **web-graphic-design-analyst** | 디자인 분석, UI/UX 평가, 피드백 | SCR-xxx |
| **web-designer** | 새 웹 디자인 생성, UI/UX 디자인, 랜딩페이지/대시보드 디자인 | SCR-xxx |
| **seo-specialist** | SEO 분석, 키워드 리서치, 메타태그 제안 | - |

### 1.2 콘텐츠 에이전트 (텍스트만)

| 에이전트 | 역할 | 금지 사항 |
|---------|------|----------|
| **web-copywriter** | 헤드라인, CTA, 제품 설명 등 카피 작성 | HTML/CSS/JS 코드 작성 금지 |

### 1.3 개발 에이전트 (코드 작성 가능)

| 에이전트 | 역할 | 참조 ID |
|---------|------|---------|
| **web-frontend-developer** | HTML, CSS, JS, Node.js 코드 작성/수정 | SCR-xxx, POL-xxx, E-xxx |
| **backend-developer** | API, DB, 서버 로직 구현 | POL-xxx, E-xxx, FR-xxx |
| **devops-engineer** | CI/CD, Docker, 배포, 인프라 구성 | - |

### 1.4 보안 에이전트 (분석/권고만)

| 에이전트 | 역할 | 참조 ID |
|---------|------|---------|
| **security-reviewer** | 보안 검토, 취약점 분석, OWASP 점검 | POL-xxx, E-xxx |

**security-reviewer는 코드 수정하지 않음 - 취약점 분석 및 권고만 수행**

### 1.5 QA 에이전트 (테스트만)

| 에이전트 | 역할 | 참조 ID |
|---------|------|---------|
| **qa-tester** | 테스트 수행, 버그 리포트 작성 | TC-xxx, FR-xxx, POL-xxx, E-xxx |

**qa-tester는 코드 수정 절대 금지**

### 1.6 오케스트레이터 에이전트 (조율만)

| 에이전트 | 역할 | 언제 사용 |
|---------|------|----------|
| **brand-site-builder** | URL 기반 사이트 구축 조율 | 브랜드 URL 제공 시 |
| **brand-website-pm** | 실행 단계 프로젝트 관리 | 팀 간 조율, 우선순위, 리스크 관리 |

---

## 2. 스킬 목록 (계획 수립용)

| 스킬 | 용도 | 대응 에이전트 |
|------|------|---------------|
| `/product-requirements` | PRD 작성 | - |
| `/execution-plan` | 전체 계획 오케스트레이션 | - |
| `/plan-product` | 기획 계획 | `product-planner` |
| `/plan-design` | 디자인 계획 | `web-graphic-design-analyst` |
| `/plan-frontend` | FE 계획 | `web-frontend-developer` |
| `/plan-backend` | BE 계획 | `backend-developer` |
| `/plan-qa` | QA 계획 | `qa-tester` |

---

## 3. 금지 패턴

- ❌ 한 에이전트에게 여러 역할 떠넘기기
- ❌ QA에게 "문제 있으면 수정해" 지시
- ❌ 분석 에이전트에게 코드 작성 지시
- ❌ 계획 없이 에이전트에게 바로 구현 지시 (계획 스킬 먼저)
- ❌ 문서 ID 없이 요구사항 전달 (ID로 추적 가능하게)

---

## 4. 에이전트별 ID 관리 책임

| 에이전트 | 관리하는 ID | 참조하는 ID |
|----------|-------------|-------------|
| product-planner | SCR, POL, E | US, FR |
| web-frontend-developer | CMP | SCR, POL, E, FR |
| backend-developer | API | FR, POL, E |
| qa-tester | TC, BUG | 전체 |
| web-graphic-design-analyst | - | SCR |

---

## 5. 브라우저 자동화 (playwright-skill)

**브라우저 작업 시 반드시 `playwright-skill` 사용**

### 5.1 사용해야 하는 에이전트

| 에이전트 | 용도 |
|----------|------|
| **qa-tester** | 브라우저 테스트, 반응형 테스트, 기능 테스트, 스크린샷 비교 |
| **web-frontend-developer** | 결과물 스크린샷, 디버깅, 렌더링 확인 |
| **web-graphic-design-analyst** | 레퍼런스 사이트 분석용 스크린샷 |
| **brand-site-builder** | 레퍼런스 사이트 캡처, 분석 |

### 5.2 사용법

```bash
# 스킬 디렉토리
SKILL_DIR="C:/Users/2muse/.claude/plugins/cache/playwright-skill/playwright-skill/4.1.0/skills/playwright-skill"

# 스크립트 실행
cd $SKILL_DIR && node run.js "스크립트경로.js"
```

### 5.3 스크립트 작성 규칙

```javascript
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto('URL', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(3000); // 애니메이션 대기

  await page.screenshot({ path: '경로.png', fullPage: true });

  await browser.close();
})();
```

### 5.4 주의사항

- `waitUntil: 'networkidle'` 대신 `'load'` 사용 (타임아웃 방지)
- 스크린샷 전 `waitForTimeout(3000)` 추가 (동적 콘텐츠 대기)
- Windows 경로는 `\\` 또는 `/` 사용

---

## 6. 에이전트 I/O 인터페이스

상세 내용: `docs/rules/agent-io-interface.md` 참조

### 요약

| 에이전트 | Input | Output |
|----------|-------|--------|
| product-planner | PRD | 기획서 (SCR, POL, E) |
| web-designer | PRD, 기획서, 레퍼런스/무드 | 디자인 명세 |
| web-graphic-design-analyst | 기획서 | 디자인 분석 리포트 |
| web-frontend-developer | 기획서, 디자인 명세/계획 | FE 계획, 코드 |
| backend-developer | 기획서, FE API 목록 | BE 계획, 코드 |
| qa-tester | 전체 계획 | QA 계획, 테스트 리포트 |

---

## 7. 기획 외 요청 대응

**에이전트가 기획 문서(PRD, 기획서)에 정의되지 않은 요청을 직접 받았을 때의 대응 규칙**

### 7.1 규모별 대응

| 요청 규모 | 판단 기준 | 대응 |
|----------|----------|------|
| **Light** | 버그 수정, 오타 수정, 단순 스타일 변경 (색상, 텍스트 등) | ✅ 수행 후 관련 문서에 기록 |
| **Standard** | 새 기능, UI 변경, 로직 수정 | ⏸️ 거부 → 기획 프로세스 요청 |
| **Full** | 대규모 기능, 신규 화면 | ⏸️ 거부 → PRD부터 시작 요청 |

### 7.2 에이전트 응답 템플릿

#### Light 수행 시
```
요청하신 [작업 내용]을 수행했습니다.
※ 해당 내용은 기획서에 없었으므로, [문서명]에 기록을 추가해주세요.
```

#### Standard 이상 거부 시
```
해당 요구사항이 기획 문서에 정의되어 있지 않습니다.

다음 중 하나를 진행해주세요:
1. 기존 PRD/기획서에 요구사항 추가 후 재요청
2. /plan-xxx 스킬로 계획 수립 먼저 진행
3. Light 프로세스로 진행할지 확인 (소규모인 경우)
```

### 7.3 판단이 애매한 경우

에이전트는 사용자에게 먼저 확인:

```
이 요청의 규모를 확인하고 싶습니다:

- Light (바로 수행 가능): 단순 수정, 영향 범위 작음
- Standard (기획 필요): 새 기능, 여러 파일 수정
- Full (PRD 필요): 대규모 변경, 신규 화면/기능

어느 규모로 진행할까요?
```

### 7.4 예외 상황

| 상황 | 대응 |
|------|------|
| 긴급 버그 수정 (프로덕션 장애) | Light로 즉시 수행, 사후 문서화 |
| 사용자가 "Light로 해줘" 명시 | 수행 (사용자 책임) |
| 보안 취약점 발견 | 즉시 수정, security-reviewer에 리포트 |

---

## 8. 스킬 vs 에이전트 사용 기준

**스킬 = 계획, 에이전트 = 실행**

### 8.1 사용 기준

| 상황 | 사용 | 예시 |
|------|------|------|
| 계획/문서 수립이 필요할 때 | **스킬** (`/plan-xxx`) | "/plan-frontend로 FE 계획 수립" |
| 계획 기반 코드 구현할 때 | **에이전트** | "web-frontend-developer로 코드 작성" |
| 분석/리서치할 때 | **에이전트** | "brand-marketing-researcher로 분석" |
| 통합 계획이 필요할 때 | **스킬** (`/execution-plan`) | "전체 실행 계획 수립" |

### 8.2 스킬 → 에이전트 매핑

| 스킬 | 역할 | 대응 에이전트 | 에이전트 역할 |
|------|------|----------------|---------------|
| `/product-requirements` | PRD 작성 | - | - |
| `/plan-product` | 기획 계획 | `product-planner` | 기획서 작성 |
| `/plan-design` | 디자인 계획 | `web-graphic-design-analyst` | 디자인 분석 |
| | | `web-designer` | 디자인 생성 |
| `/plan-frontend` | FE 계획 | `web-frontend-developer` | FE 코드 구현 |
| `/plan-backend` | BE 계획 | `backend-developer` | BE 코드 구현 |
| `/plan-qa` | QA 계획 | `qa-tester` | 테스트 수행 |

### 8.3 올바른 흐름

```
✅ 올바른 흐름:
/plan-frontend → FE 계획 문서 생성 → web-frontend-developer → 코드 구현

❌ 잘못된 흐름:
web-frontend-developer → 코드 구현 (계획 없이)
```

### 8.4 예외 상황

| 상황 | 허용 여부 |
|------|----------|
| Light 프로세스 (버그 수정 등) | 스킬 없이 에이전트 직접 호출 가능 |
| 긴급 장애 대응 | 스킬 없이 에이전트 직접 호출 가능 |
| 리서치/분석 작업 | 스킬 없이 에이전트 직접 호출 가능 |

---

## 9. 에이전트 우선순위 및 권한

**충돌 시 에이전트 간 우선순위**

### 9.1 우선순위 계층

```
1. security-reviewer (보안) - 최우선
2. qa-tester (품질)
3. product-planner (기획)
4. backend-developer (BE)
5. web-frontend-developer (FE)
6. web-copywriter (카피)
7. seo-specialist (SEO) - 최하위
```

### 9.2 충돌 해결 규칙

| 충돌 상황 | 해결 방법 |
|----------|----------|
| **보안 vs 기능** | 보안 우선, 기능은 보안 요건 충족 후 구현 |
| **QA vs 개발** | QA 발견 이슈는 개발이 수정, QA는 코드 수정 금지 |
| **기획 vs 개발** | 기획 문서 기준, 개발은 기획 변경 요청 가능 |
| **FE vs BE** | API 계약 문서 기준, 없으면 BE 스펙 우선 |
| **카피 vs 기획** | 기획 정책 우선, 카피는 정책 범위 내 작성 |

### 9.3 예시

```markdown
## 예시: security-reviewer vs web-frontend-developer

security-reviewer: "inline eval() 사용 금지"
web-frontend-developer: "이 기능에 eval() 필요"

→ 해결: security-reviewer 우선
→ 조치: FE는 eval() 없이 대안 방법 찾기
```

### 9.4 에스컨레이션

합의 불가 시 사용자에게 결정 요청:

```markdown
## 에이전트 간 충돌 - 사용자 결정 필요

### 충돌 내용
- security-reviewer: [security 의견]
- web-frontend-developer: [FE 의견]

### 옵션
1. 보안 우선 (권장)
2. 기능 우선 (보안 리스크 감수)
3. 다른 접근법 제안

어떻게 진행할까요?
```

---

## 10. 스크린샷 저장 규칙

**playwright-skill로 생성된 결과물 관리**

### 10.1 저장 위치

```
docs/screenshots/
├── reference/           # 레퍼런스 사이트 측측
├── design-review/       # 디자인 리뷰용
├── qa-test/             # QA 테스트 결과
└── dev-debug/           # 개발 디버깅용
```

### 10.2 파일명 규칙

```
[feature]-[type]-[viewport]-[YYYYMMDD-HHMMSS].png

예시:
login-reference-desktop-20260201-143022.png
login-qa-mobile-20260201-143055.png
homepage-design-tablet-20260201-144000.png
```

### 10.3 뷰포트 기준

| 이름 | 너비 | 용도 |
|------|------|------|
| desktop | 1920px | 데스크톱 테스트 |
| laptop | 1366px | 노트북 테스트 |
| tablet | 768px | 타블릿 테스트 |
| mobile | 375px | 모바일 테스트 |

### 10.4 에이전트별 저장 위치

| 에이전트 | 저장 폴더 |
|----------|------------|
| brand-site-builder | `reference/` |
| web-graphic-design-analyst | `reference/`, `design-review/` |
| qa-tester | `qa-test/` |
| web-frontend-developer | `dev-debug/` |
