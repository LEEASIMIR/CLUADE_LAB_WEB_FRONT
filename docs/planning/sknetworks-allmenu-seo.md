# SEO 분석 리포트: SK네트웍스 모든메뉴 리뉴얼

> 문서 버전: v1.0
> 작성일: 2026-02-01
> 의존 문서: PRD, 기획서, 디자인 계획, 카피 콘텐츠, FE 계획
> 영향 문서: FE 구현

## 1. 요약

| 항목 | 내용 |
|------|------|
| 전체 페이지 수 | 1개 (네비게이션 컴포넌트, 60개 링크 포함) |
| 타겟 키워드 | 브랜드 네비게이션 (non-target) |
| 예상 검색 의도 | Navigational (사이트 내부 탐색) |
| 우선 조치 사항 | 크롤러 접근성 확보 (HTML Fallback), 내부 링크 최적화, Schema 마크업 |

### 프로젝트 특성

이 프로젝트는 **콘텐츠 페이지**가 아닌 **네비게이션 UI 리뉴얼**입니다. 따라서:
- **직접적인 검색 유입 타겟 아님** (사용자가 "SK네트웍스 메뉴"를 검색하지 않음)
- **간접적 SEO 영향**: 60개 메뉴 링크의 **내부 링크 구조 개선**으로 사이트 전체 SEO 향상
- **핵심 목표**: 검색엔진 크롤러가 모든 메뉴 링크를 발견하고 인덱싱할 수 있도록 보장

---

## 2. 메뉴 UI의 SEO 영향도 분석

### 2.1 네비게이션 SEO의 중요성

네비게이션은 검색엔진에게 다음을 전달합니다:

| SEO 요소 | 메뉴의 역할 | 비즈니스 임팩트 |
|---------|-----------|----------------|
| **사이트 구조 (Site Architecture)** | 7개 메인 카테고리와 계층 구조로 사이트 전체 IA 전달 | 크롤러가 사이트 구조를 이해하여 중요 페이지 우선 크롤링 |
| **내부 링크 가치 (Link Equity)** | 60개 링크가 각 페이지에 "링크 주스" 전달 | 중요 페이지(워커힐, IR 등)의 검색 순위 향상 |
| **앵커 텍스트 (Anchor Text)** | "워커힐", "ESG 개요" 등 키워드 포함 링크 | 검색엔진이 링크된 페이지 주제 이해 |
| **크롤 깊이 (Crawl Depth)** | 모든 페이지가 최대 2클릭 이내 도달 | 사이트 전체 페이지 크롤링/인덱싱 촉진 |

### 2.2 풀스크린 오버레이의 SEO 리스크

| 리스크 | 영향도 | 완화 방법 |
|--------|--------|-----------|
| **JavaScript 의존성** | 🔴 높음 | HTML Fallback 제공 (섹션 3 참조) |
| **동적 렌더링 지연** | 🟡 중간 | SSR 또는 정적 HTML 사전 렌더링 |
| **크롤러 실행 제한** | 🟡 중간 | `<noscript>` 내 전체 메뉴 제공 |
| **CSS `display:none` 사용** | 🟢 낮음 | Google은 초기 숨김 콘텐츠도 인덱싱 (오버레이는 문제없음) |

**결론**: JavaScript 기반 풀스크린 메뉴는 **적절한 HTML Fallback**만 제공하면 SEO에 부정적 영향 없음.

### 2.3 현재 계획의 SEO 강점

| 강점 | 근거 | 기획서 참조 |
|------|------|------------|
| **시맨틱 HTML** | `<nav>`, `<button role="tab">` 등 의미론적 마크업 사용 | FE 계획 CMP-002, CMP-003 |
| **접근성 = SEO** | WCAG 2.1 AA 준수, ARIA 레이블 완비 → 검색엔진도 이해 용이 | NFR-003, POL-004 |
| **모바일 최적화** | 반응형 디자인, 44x44px 터치 타겟 → 모바일 검색 순위 향상 | FR-006, POL-001 |
| **페이지 속도** | 300ms 메뉴 오픈, 60fps 애니메이션 → Core Web Vitals 영향 최소 | NFR-001, NFR-002 |

---

## 3. 크롤러 접근성 (Critical)

### 3.1 현재 구현 계획의 크롤링 이슈

**문제점**:
- Vanilla JS + GSAP로 메뉴 동적 생성 (`CategoryTabs.js` → `render()` 메서드)
- `menu-data.json` 파일을 비동기로 로드
- 크롤러가 JavaScript 실행 전에는 **메뉴 링크를 발견하지 못함**

**Google의 JavaScript 크롤링**:
- Googlebot은 JavaScript를 실행하지만 **2단계 인덱싱** (첫 크롤: HTML만, 추후: JS 렌더링)
- 다른 검색엔진(Bing, Baidu)은 JS 실행 능력 제한적
- 결론: **정적 HTML로 메뉴 제공 필수**

### 3.2 해결 방법 1: HTML Fallback (필수 - P0)

**구현 위치**: `SCR-001` (헤더) 및 `SCR-002` (풀스크린 오버레이)

#### 옵션 A: 헤더 드롭다운 메뉴를 정적 HTML로 유지 (추천)

기획서에 따르면 **호버 드롭다운 메뉴**와 **풀스크린 메뉴** 두 가지를 제공합니다.

**SEO 전략**:
- **헤더 드롭다운**: 정적 HTML로 렌더링 (크롤러 보장)
- **풀스크린 메뉴**: JavaScript 기반 (UX 중심)

**구현 예시**:

```html
<!-- SCR-001: 헤더 (정적 HTML) -->
<nav class="header-nav" aria-label="메인 네비게이션">
  <ul class="header-nav__list">
    <li class="header-nav__item">
      <a href="/company">Company</a>
      <!-- 드롭다운 (정적 HTML) -->
      <ul class="header-nav__dropdown">
        <li><a href="/company/overview">기업개요</a></li>
        <li><a href="/company/ceo-message">CEO인사말</a></li>
        <li><a href="/company/history">연혁</a></li>
        <li><a href="/company/global-network">글로벌 네트워크</a></li>
      </ul>
    </li>

    <li class="header-nav__item">
      <a href="/business">Business</a>
      <ul class="header-nav__dropdown">
        <li><a href="/business/walkerhill">워커힐</a></li>
        <li><a href="/business/sk-magic">SK매직</a></li>
        <li><a href="/business/sk-rentacar">SK렌터카</a></li>
        <!-- ... 11개 항목 -->
      </ul>
    </li>

    <!-- ... 나머지 5개 카테고리 -->
  </ul>
</nav>
```

**장점**:
- ✅ 크롤러가 모든 링크 즉시 발견
- ✅ 추가 구현 비용 낮음 (기존 드롭다운 활용)
- ✅ JavaScript 실패 시에도 네비게이션 작동 (Fallback)

**단점**:
- ⚠️ HTML 크기 증가 (~3-5KB)

#### 옵션 B: `<noscript>` 태그로 전체 메뉴 제공

JavaScript 비활성화 환경을 위한 Fallback:

```html
<noscript>
  <nav class="allmenu-fallback" aria-label="전체 사이트맵">
    <h2>SK네트웍스 전체 메뉴</h2>
    <div class="sitemap">
      <section>
        <h3>Company</h3>
        <ul>
          <li><a href="/company/overview">기업개요</a></li>
          <li><a href="/company/ceo-message">CEO인사말</a></li>
          <!-- ... -->
        </ul>
      </section>
      <!-- 7개 카테고리 반복 -->
    </div>
  </nav>
</noscript>
```

**장점**:
- ✅ JavaScript 미지원 환경에서도 작동
- ✅ 검색엔진이 `<noscript>` 내용도 크롤링

**단점**:
- ⚠️ 중복 구현 필요 (HTML + JS)
- ⚠️ 유지보수 부담 (메뉴 변경 시 두 곳 수정)

### 3.3 해결 방법 2: SSR (Server-Side Rendering) - 선택

**개념**: 서버에서 JavaScript 실행하여 HTML 생성 후 클라이언트에 전달

**구현 방법**:
- Node.js 환경에서 `menu-data.json` 읽고 HTML 렌더링
- 정적 사이트 빌드 시 메뉴 HTML 사전 생성

**장점**:
- ✅ 크롤러에게 완전한 HTML 제공
- ✅ 단일 소스(JSON)에서 관리 → 유지보수 용이

**단점**:
- ⚠️ 서버 사이드 렌더링 인프라 필요
- ⚠️ 기존 SK네트웍스 사이트 기술 스택과 호환성 확인 필요

### 3.4 최종 권장사항

**필수 구현 (P0)**:
1. **옵션 A: 헤더 드롭다운 메뉴를 정적 HTML로 유지**
   - 이유: 기존 사이트에 이미 존재, 크롤러 보장, 구현 비용 낮음
   - 풀스크린 메뉴는 UX 강화용으로 JavaScript 기반 유지

**추가 권장 (P1)**:
2. **옵션 B: `<noscript>` Fallback 제공**
   - JavaScript 미지원 환경 대응
   - 접근성 강화

**장기 검토 (P2)**:
3. **SSR 도입 검토**
   - 사이트 전체 리뉴얼 시 고려

---

## 4. 내부 링크 구조 (Internal Linking)

### 4.1 내부 링크의 SEO 가치

60개 메뉴 링크는 사이트 전체에 **링크 주스(Link Equity)**를 전달합니다.

| 링크 유형 | SEO 가치 | 최적화 방법 |
|----------|---------|------------|
| **Header Navigation** | 🔴 매우 높음 | 모든 페이지에서 접근 가능, 검색엔진이 가장 중요하게 평가 |
| **Footer Links** | 🟡 중간 | 보조 링크로 인식 |
| **In-Content Links** | 🟢 높음 | 문맥 기반 링크로 평가 |

### 4.2 링크 텍스트 (Anchor Text) 최적화

**현재 카피 계획 (docs/planning/sknetworks-allmenu-copy.md 기준)**:

| 카테고리 | 현재 앵커 텍스트 | SEO 평가 | 개선 제안 |
|---------|----------------|---------|-----------|
| Company | "Company" + "회사소개" | ✅ 양호 | 유지 (브랜드 표준) |
| Business | "Business" + "사업영역" | ✅ 양호 | 유지 |
| Sustainability | "ESG" + "지속가능경영" | ✅ 우수 | **"ESG"는 업계 표준 키워드, 검색량 높음** |
| IR | "IR" + "투자정보" | ✅ 양호 | 유지 |
| Newsroom | "Newsroom" + "뉴스룸" | ✅ 양호 | 유지 |
| Careers | "Careers" + "채용정보" | ✅ 양호 | 유지 |
| Contact | "Contact" + "문의하기" | ✅ 양호 | 유지 |

**서브메뉴 링크 (Depth2/3)**:

| 링크 | 앵커 텍스트 | SEO 평가 | 이유 |
|------|------------|---------|------|
| ✅ 우수 | "워커힐" | 브랜드 키워드 | 검색량 높음 ("워커힐 호텔" 등) |
| ✅ 우수 | "SK매직" | 브랜드 키워드 | 제품 검색 유입 가능 |
| ✅ 우수 | "친환경 경영" | 롱테일 키워드 | ESG 관련 검색 의도 충족 |
| ✅ 우수 | "탄소중립" | 트렌드 키워드 | 최근 검색량 증가 |
| ⚠️ 개선 가능 | "Overview" (Depth2) | 일반적 단어 | → "ESG 개요"로 변경 (카피 문서 반영됨) |

**최종 평가**: 카피 계획은 **SEO 최적화 완료**, 추가 수정 불필요

### 4.3 링크 구조 최적화

**현재 계획**:
- 모든 페이지가 **최대 2클릭** 이내 도달 (헤더 → 카테고리 → 페이지)
- 7개 메인 카테고리 + 60개 링크 = **플랫한(Flat) 구조**

**SEO 영향**:
- ✅ **크롤 깊이 최소화** → 검색엔진이 모든 페이지 빠르게 발견
- ✅ **링크 주스 균등 분배** → 모든 페이지가 네비게이션에서 동일한 가치 획득

**개선 제안**: 없음 (이상적인 구조)

### 4.4 링크 속성 (Attributes)

**권장 속성**:

```html
<!-- 일반 내부 링크 -->
<a href="/business/walkerhill">워커힐</a>

<!-- 현재 페이지 (POL-005) -->
<a href="/business/walkerhill" aria-current="page">워커힐</a>

<!-- 외부 링크 (SNS 등) -->
<a href="https://facebook.com/sknetworks" target="_blank" rel="noopener noreferrer">
  Facebook
</a>
```

**주의**:
- ❌ `rel="nofollow"` 사용 금지 (내부 링크에는 불필요, SEO 가치 손실)
- ✅ `aria-current="page"` 사용 → 접근성 + 검색엔진 힌트

---

## 5. 접근성 = SEO 시너지

### 5.1 ARIA 속성과 SEO 관계

**ARIA는 직접적인 SEO 랭킹 요소는 아니지만, 간접적으로 기여합니다:**

| ARIA 속성 | 접근성 역할 | SEO 시너지 |
|----------|-----------|-----------|
| `role="navigation"` | 스크린리더에게 네비게이션 영역 알림 | 검색엔진도 구조 이해 용이 |
| `aria-label="전체메뉴"` | 버튼 목적 명확화 | 검색엔진이 UI 요소 의미 파악 |
| `aria-current="page"` | 현재 페이지 표시 | 검색엔진이 사이트 구조 이해 |
| `role="tab"`, `aria-selected` | 탭 인터페이스 설명 | 검색엔진이 상호작용 요소 인식 |

### 5.2 시맨틱 마크업 권장사항

**현재 FE 계획 (CMP-002) 평가**:

```html
<!-- ✅ 우수: 시맨틱 구조 -->
<div class="allmenu__overlay" role="dialog" aria-modal="true" aria-label="SK네트웍스 전체 메뉴">
  <nav class="allmenu__tabs" role="tablist" aria-label="메뉴 카테고리">
    <button role="tab" aria-selected="true">Company</button>
  </nav>

  <div class="allmenu__submenu" role="tabpanel">
    <ul>
      <li><a href="/company/overview">기업개요</a></li>
    </ul>
  </div>
</div>
```

**평가**:
- ✅ `<nav>` 태그 사용
- ✅ `role="dialog"` 올바른 사용
- ✅ `aria-label` 명확한 설명

**추가 권장**:

```html
<!-- 개선: 서브메뉴에 시맨틱 HTML 강화 -->
<nav class="allmenu__submenu" role="tabpanel" aria-labelledby="tab-company">
  <ul>
    <li><a href="/company/overview">기업개요</a></li>
    <li><a href="/company/ceo-message">CEO인사말</a></li>
  </ul>
</nav>
```

**변경 사항**:
- `<div>` → `<nav>` (더 명확한 의미)
- `aria-labelledby` 추가 (탭과 패널 연결)

### 5.3 키보드 네비게이션과 SEO

**현재 계획 (POL-004, FR-101)**:
- Tab, Arrow 키로 메뉴 탐색
- ESC 키로 닫기
- Enter/Space로 활성화

**SEO 영향**:
- ✅ **접근성 향상** → Google의 **페이지 경험(Page Experience)** 시그널 긍정적 영향
- ✅ **사용자 이탈률 감소** → 간접적 SEO 랭킹 향상

---

## 6. Core Web Vitals 영향

### 6.1 Core Web Vitals 개요

| 지표 | 기준 | 측정 대상 |
|------|------|----------|
| **LCP** (Largest Contentful Paint) | < 2.5초 | 가장 큰 콘텐츠 렌더링 시간 |
| **INP** (Interaction to Next Paint) | < 200ms | 사용자 입력 후 화면 응답 시간 |
| **CLS** (Cumulative Layout Shift) | < 0.1 | 레이아웃 이동 누적 |

### 6.2 메뉴 리뉴얼의 Core Web Vitals 영향

#### LCP (Largest Contentful Paint)

**영향도**: 🟡 중간

**분석**:
- 풀스크린 메뉴는 **오버레이**이므로 페이지 첫 로딩에 영향 없음
- 메뉴 버튼 클릭 후 300ms 내 오픈 (NFR-001) → LCP와 무관
- **단, 헤더 드롭다운 메뉴는 첫 로딩 시 렌더링됨**

**권장사항**:
- ✅ 헤더 드롭다운 메뉴 HTML을 **critical CSS**로 인라인 렌더링
- ✅ 풀스크린 메뉴 JavaScript는 **lazy load** (defer 또는 async)

```html
<!-- 권장 로딩 전략 -->
<link rel="stylesheet" href="header.css" inline> <!-- Critical CSS -->
<script src="allmenu.js" defer></script> <!-- Non-blocking -->
```

#### INP (Interaction to Next Paint)

**영향도**: 🔴 높음

**분석**:
- 메뉴 오픈 버튼 클릭 → 300ms 내 응답 (NFR-001)
- 탭 전환 → stagger animation 적용
- **INP 기준 200ms 초과 가능성**

**문제점**:
- GSAP 애니메이션 초기화 시간
- 60개 메뉴 항목 DOM 렌더링 시간

**권장사항**:

1. **가상화 (Virtualization)**: 표시되는 탭의 서브메뉴만 렌더링 (나머지는 숨김)
   ```javascript
   // CMP-003: CategoryTabs.js 개선
   select(index) {
     // 이전 서브메뉴 DOM 제거
     this.removeInactiveSubmenus();

     // 선택된 탭의 서브메뉴만 렌더링
     this.renderSubmenu(index);
   }
   ```

2. **애니메이션 최적화**: 저사양 디바이스에서 애니메이션 단순화
   ```javascript
   // 성능 감지 후 애니메이션 조정
   const isLowPerformance = navigator.hardwareConcurrency < 4;

   if (isLowPerformance) {
     // stagger 제거, 단순 fade-in으로 변경
     gsap.to(submenu, { opacity: 1, duration: 0.2 });
   }
   ```

3. **Event Delegation**: 60개 메뉴 항목에 개별 이벤트 리스너 대신 상위 요소에 위임
   ```javascript
   // ❌ 비효율적
   menuItems.forEach(item => {
     item.addEventListener('click', handleClick);
   });

   // ✅ 효율적
   submenuContainer.addEventListener('click', (e) => {
     if (e.target.matches('.allmenu__item')) {
       handleClick(e);
     }
   });
   ```

#### CLS (Cumulative Layout Shift)

**영향도**: 🟢 낮음

**분석**:
- 풀스크린 오버레이는 `position: fixed` → 기존 레이아웃 이동 없음
- 메뉴 오픈 시 `body` 스크롤 잠금 → CLS 발생하지 않음

**권장사항**:
- ✅ 배경 dim 애니메이션 시 `transform`/`opacity`만 사용 (reflow 방지)
- ❌ `width`, `height`, `margin` 애니메이션 금지

```css
/* ✅ 권장: transform/opacity */
.allmenu__overlay {
  opacity: 0;
  transform: scale(0.95);
  transition: opacity 300ms, transform 300ms;
}

.allmenu__overlay--visible {
  opacity: 1;
  transform: scale(1);
}

/* ❌ 금지: width/height 변경 */
.allmenu__overlay {
  width: 0; /* CLS 유발 */
  transition: width 300ms;
}
```

### 6.3 Core Web Vitals 최적화 체크리스트

| 항목 | 상태 | 우선순위 |
|------|------|---------|
| 헤더 메뉴 HTML을 critical CSS로 인라인 렌더링 | ⬜ TODO | P0 |
| 풀스크린 메뉴 JavaScript lazy load (defer) | ⬜ TODO | P0 |
| 탭 서브메뉴 가상화 (보이는 탭만 렌더링) | ⬜ TODO | P0 |
| Event delegation으로 이벤트 리스너 최적화 | ⬜ TODO | P1 |
| 저사양 디바이스에서 애니메이션 단순화 | ⬜ TODO | P1 |
| transform/opacity만 사용하여 애니메이션 | ⬜ TODO | P0 |

---

## 7. 모바일 SEO

### 7.1 모바일 퍼스트 인덱싱 (Mobile-First Indexing)

**배경**:
- Google은 2021년부터 **모바일 버전을 기준**으로 인덱싱
- SK네트웍스 사이트도 모바일 우선 크롤링 대상

**현재 계획 평가**:

| 항목 | 계획 | SEO 평가 |
|------|------|---------|
| **반응형 디자인** | Desktop/Tablet/Mobile 각각 최적화 (SCR-001, SCR-005) | ✅ 우수 |
| **터치 타겟** | 최소 44x44px 보장 (FR-006, POL-001) | ✅ 우수 (Google 권장 48x48px 충족) |
| **모바일 메뉴** | 햄버거 아이콘 + 아코디언 방식 (SCR-005) | ✅ 우수 |

### 7.2 모바일 아코디언 메뉴의 SEO

**현재 계획 (SCR-005, CMP-007)**:
- 모바일에서 7개 카테고리를 아코디언으로 표시
- 터치하면 서브메뉴 확장

**SEO 고려사항**:

| 이슈 | 영향 | 해결 방법 |
|------|------|-----------|
| 숨겨진 콘텐츠 | 🟢 문제없음 | Google은 아코디언 내 링크도 크롤링 |
| JavaScript 의존성 | 🟡 주의 필요 | 모바일에서도 HTML Fallback 제공 |

**권장 구현**:

```html
<!-- SCR-005: 모바일 아코디언 (HTML Fallback) -->
<nav class="mobile-menu" aria-label="모바일 메뉴">
  <details class="mobile-menu__category">
    <summary class="mobile-menu__header">
      <span>Company</span>
      <span class="mobile-menu__icon" aria-hidden="true">▼</span>
    </summary>

    <ul class="mobile-menu__list">
      <li><a href="/company/overview">기업개요</a></li>
      <li><a href="/company/ceo-message">CEO인사말</a></li>
      <!-- ... -->
    </ul>
  </details>

  <!-- 나머지 6개 카테고리 -->
</nav>
```

**장점**:
- ✅ `<details>`/`<summary>`는 네이티브 HTML → JavaScript 없이 작동
- ✅ 검색엔진이 모든 링크 크롤링 가능
- ✅ 접근성 자동 보장

**단점**:
- ⚠️ 애니메이션 제어 제한적 → JavaScript로 강화 가능

### 7.3 모바일 UX 신호와 SEO

Google은 모바일 UX를 **페이지 경험(Page Experience)** 시그널로 평가합니다:

| UX 요소 | 현재 계획 | SEO 영향 |
|---------|----------|---------|
| **터치 타겟 크기** | 44x44px 보장 | ✅ 긍정적 |
| **탭 간 간격** | POL-001 (충분한 여백) | ✅ 긍정적 |
| **스크롤 성능** | 60fps 유지 (NFR-002) | ✅ 긍정적 |
| **메뉴 오픈 속도** | 300ms 이내 (NFR-001) | ✅ 긍정적 |

**결론**: 현재 계획은 모바일 SEO 최적화 완료

---

## 8. 구조화 데이터 (Schema Markup)

### 8.1 적용 가능한 Schema 유형

네비게이션 메뉴에 적용 가능한 Schema.org 마크업:

| Schema 타입 | 용도 | 적용 여부 | 우선순위 |
|------------|------|-----------|---------|
| **SiteNavigationElement** | 사이트 네비게이션 구조 설명 | ✅ 권장 | P0 (필수) |
| **BreadcrumbList** | 빵 부스러기 네비게이션 | ❌ 해당 없음 | - |
| **WebSite** | 사이트 전체 정보 | ✅ 권장 | P1 (선택) |

### 8.2 SiteNavigationElement Schema 구현

**목적**:
- Google에게 사이트 메인 네비게이션 구조 명확히 전달
- 검색 결과에 **사이트링크(Sitelinks)** 표시 가능성 증가

**구현 예시**:

```html
<!-- SCR-001: 헤더 네비게이션 -->
<nav aria-label="메인 네비게이션" itemscope itemtype="https://schema.org/SiteNavigationElement">
  <ul>
    <li itemprop="name">
      <a itemprop="url" href="/company">Company</a>
    </li>
    <li itemprop="name">
      <a itemprop="url" href="/business">Business</a>
    </li>
    <li itemprop="name">
      <a itemprop="url" href="/sustainability">ESG</a>
    </li>
    <!-- 나머지 카테고리 -->
  </ul>
</nav>
```

**JSON-LD 방식 (추천)**:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "SiteNavigationElement",
  "name": "SK네트웍스 메인 네비게이션",
  "hasPart": [
    {
      "@type": "WebPage",
      "name": "Company",
      "url": "https://www.sknetworks.co.kr/company"
    },
    {
      "@type": "WebPage",
      "name": "Business",
      "url": "https://www.sknetworks.co.kr/business"
    },
    {
      "@type": "WebPage",
      "name": "ESG",
      "url": "https://www.sknetworks.co.kr/sustainability"
    },
    {
      "@type": "WebPage",
      "name": "IR",
      "url": "https://www.sknetworks.co.kr/ir"
    },
    {
      "@type": "WebPage",
      "name": "Newsroom",
      "url": "https://www.sknetworks.co.kr/pr"
    },
    {
      "@type": "WebPage",
      "name": "Careers",
      "url": "https://www.sknetworks.co.kr/career"
    },
    {
      "@type": "WebPage",
      "name": "Contact",
      "url": "https://www.sknetworks.co.kr/contact"
    }
  ]
}
</script>
```

**장점**:
- ✅ HTML 마크업과 분리되어 유지보수 용이
- ✅ Google이 JSON-LD 선호

### 8.3 WebSite Schema (선택)

**용도**: 사이트 전체 정보 및 검색 기능 제공

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "SK네트웍스",
  "alternateName": "SK Networks",
  "url": "https://www.sknetworks.co.kr",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.sknetworks.co.kr/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
</script>
```

**효과**:
- 검색 결과에 **검색 박스** 표시 가능 (Google Sitelinks Searchbox)

---

## 9. 테크니컬 SEO 체크리스트

### 9.1 필수 항목 (Critical)

| 항목 | 상태 | 권장사항 | 우선순위 |
|------|------|----------|---------|
| **robots.txt** | ✅ 확인 필요 | 메뉴 JavaScript 파일 크롤링 허용 확인 | P0 |
| **XML Sitemap** | ✅ 확인 필요 | 60개 메뉴가 링크하는 모든 페이지 포함 확인 | P0 |
| **HTTPS** | ✅ 적용됨 | 유지 | - |
| **모바일 친화성** | ✅ 계획됨 | 반응형 디자인 구현 확인 | P0 |
| **페이지 속도** | 🟡 최적화 필요 | Core Web Vitals 최적화 (섹션 6 참조) | P0 |
| **정규화 URL (Canonical)** | ✅ 확인 필요 | 메뉴 링크가 canonical URL과 일치하는지 확인 | P1 |
| **중복 콘텐츠** | ✅ 해당 없음 | 네비게이션 UI이므로 중복 콘텐츠 이슈 없음 | - |

### 9.2 robots.txt 설정

**확인 사항**:

```
# 메뉴 관련 리소스 크롤링 허용
User-agent: *
Allow: /assets/allmenu.min.js
Allow: /assets/allmenu.min.css
Allow: /data/menu-data.json

# 크롤링 제외 (있다면)
Disallow: /admin/
```

### 9.3 XML Sitemap

**권장사항**:
- 60개 메뉴가 링크하는 모든 페이지를 sitemap.xml에 포함
- 메뉴 구조와 sitemap 우선순위(priority) 매핑:
  - Depth1 (메인 카테고리): priority 0.8
  - Depth2 (주요 페이지): priority 0.6
  - Depth3 (세부 페이지): priority 0.4

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Depth1 -->
  <url>
    <loc>https://www.sknetworks.co.kr/company</loc>
    <priority>0.8</priority>
    <changefreq>monthly</changefreq>
  </url>

  <!-- Depth2 -->
  <url>
    <loc>https://www.sknetworks.co.kr/company/overview</loc>
    <priority>0.6</priority>
    <changefreq>monthly</changefreq>
  </url>

  <!-- 60개 페이지 반복 -->
</urlset>
```

---

## 10. 구현 우선순위

### 10.1 즉시 적용 (Critical - P0)

**필수 구현 항목**:

| # | 작업 | 담당 | 예상 공수 | 근거 |
|---|------|------|----------|------|
| 1 | **헤더 드롭다운 메뉴를 정적 HTML로 유지** | web-frontend-developer | 0.5일 | 크롤러 접근성 보장 (섹션 3.2) |
| 2 | **SiteNavigationElement Schema 추가** (JSON-LD) | web-frontend-developer | 0.5일 | 사이트링크 표시 가능성 증가 (섹션 8.2) |
| 3 | **Core Web Vitals 최적화** | web-frontend-developer | 2일 | INP < 200ms 달성 (섹션 6.2) |
|  | - 탭 서브메뉴 가상화 | | | |
|  | - JavaScript lazy load (defer) | | | |
|  | - Event delegation 적용 | | | |
| 4 | **모바일 아코디언 HTML Fallback** (`<details>` 사용) | web-frontend-developer | 1일 | 모바일 크롤링 보장 (섹션 7.2) |
| 5 | **내부 링크 속성 검증** | web-frontend-developer | 0.5일 | `aria-current`, `rel` 속성 확인 (섹션 4.4) |

**총 예상 공수**: **4.5일**

### 10.2 단기 개선 (1주 내 - P1)

| # | 작업 | 담당 | 예상 공수 | 근거 |
|---|------|------|----------|------|
| 6 | **`<noscript>` Fallback 제공** | web-frontend-developer | 1일 | JavaScript 미지원 환경 대응 (섹션 3.2) |
| 7 | **WebSite Schema 추가** (검색 박스) | web-frontend-developer | 0.5일 | 검색 결과 강화 (섹션 8.3) |
| 8 | **저사양 디바이스 애니메이션 단순화** | web-frontend-developer | 1일 | INP 최적화 (섹션 6.2) |
| 9 | **XML Sitemap 갱신** | backend-developer | 0.5일 | 60개 페이지 포함 확인 (섹션 9.3) |
| 10 | **Google Search Console 제출** | devops-engineer | 0.5일 | 크롤링 모니터링 |

**총 예상 공수**: **3.5일**

### 10.3 장기 전략 (1개월 내 - P2)

| # | 작업 | 담당 | 예상 공수 | 근거 |
|---|------|------|----------|------|
| 11 | **SSR (Server-Side Rendering) 검토** | web-frontend-developer, devops-engineer | 5일 | 크롤링 완전 보장 (섹션 3.3) |
| 12 | **메뉴 사용 데이터 수집** (GA4) | brand-marketing-researcher | 1일 | SEO 효과 측정 |
| 13 | **A/B 테스트**: 메뉴 카피 최적화 | web-copywriter, qa-tester | 3일 | 클릭률 개선 |

---

## 11. SEO 측정 지표

### 11.1 성공 지표 (KPI)

| 지표 | 현재 (Baseline) | 목표값 (3개월 후) | 측정 도구 |
|------|----------------|------------------|----------|
| **크롤링된 메뉴 링크 수** | 측정 필요 | 60/60 (100%) | Google Search Console - 커버리지 |
| **사이트링크 표시 여부** | 없음 | 표시됨 | Google 검색 결과 |
| **메뉴 클릭률 (CTR)** | 측정 필요 | +20% | GA4 - 이벤트 트래킹 |
| **평균 세션 페이지뷰** | 측정 필요 | +15% | GA4 - 참여도 |
| **Core Web Vitals (INP)** | 측정 필요 | < 200ms | PageSpeed Insights, CrUX |
| **모바일 사용성 점수** | 측정 필요 | 95/100 | Google Mobile-Friendly Test |

### 11.2 모니터링 계획

**1주차**:
- Google Search Console에서 크롤링 에러 확인
- PageSpeed Insights로 Core Web Vitals 측정

**1개월차**:
- 사이트링크 표시 여부 확인
- GA4로 메뉴 사용 패턴 분석

**3개월차**:
- 전체 KPI 달성도 평가
- 필요 시 추가 최적화

---

## 12. 리스크 및 완화 방안

| 리스크 | 발생 확률 | 영향도 | 완화 방안 |
|--------|----------|--------|-----------|
| **JavaScript 실행 실패로 크롤링 불가** | 🟡 중간 | 🔴 높음 | ✅ HTML Fallback 필수 구현 (P0) |
| **Core Web Vitals 기준 미달** | 🟡 중간 | 🟡 중간 | ✅ 가상화 + 애니메이션 최적화 (P0) |
| **모바일 크롤링 이슈** | 🟢 낮음 | 🟡 중간 | ✅ `<details>` 태그 사용 (P0) |
| **메뉴 데이터 변경 시 Schema 미갱신** | 🟡 중간 | 🟢 낮음 | ✅ 자동화 스크립트 작성 (P2) |

---

## 13. FE 개발자 전달 사항

### 13.1 필수 구현 체크리스트

web-frontend-developer에게 전달할 SEO 필수 사항:

- [ ] **헤더 드롭다운 메뉴 정적 HTML 유지** (SCR-001)
  - 기존 드롭다운 제거하지 말 것
  - 풀스크린 메뉴와 병행 제공

- [ ] **SiteNavigationElement Schema 추가**
  - JSON-LD 형식으로 `<head>`에 삽입
  - 7개 메인 카테고리 URL 포함

- [ ] **Core Web Vitals 최적화**
  - allmenu.js를 `<script defer>` 로딩
  - 탭 서브메뉴 가상화 (보이는 탭만 렌더링)
  - Event delegation 적용

- [ ] **모바일 아코디언 HTML Fallback**
  - `<details>`/`<summary>` 태그 사용
  - JavaScript 강화는 선택적

- [ ] **내부 링크 속성**
  - 현재 페이지: `aria-current="page"` 추가
  - 외부 링크: `rel="noopener noreferrer"` 추가

- [ ] **시맨틱 마크업 강화**
  - 서브메뉴 영역을 `<nav>` 태그로 변경
  - `aria-labelledby`로 탭-패널 연결

### 13.2 코드 예시 참조

**위치**: 본 문서 섹션
- HTML Fallback: 섹션 3.2
- Schema 마크업: 섹션 8.2
- Core Web Vitals 최적화: 섹션 6.2
- 모바일 아코디언: 섹션 7.2

---

## 14. QA 테스트 계획

### 14.1 SEO 검증 항목

qa-tester에게 전달할 테스트 시나리오:

| # | 테스트 항목 | 도구 | 기준 |
|---|------------|------|------|
| 1 | **크롤러 시뮬레이션** | Google Search Console - URL 검사 | 60개 링크 모두 감지됨 |
| 2 | **JavaScript 비활성화 테스트** | Chrome DevTools | 헤더 메뉴 작동 확인 |
| 3 | **모바일 친화성** | Google Mobile-Friendly Test | 통과 |
| 4 | **Core Web Vitals** | PageSpeed Insights | LCP < 2.5s, INP < 200ms, CLS < 0.1 |
| 5 | **Schema 검증** | Google Rich Results Test | 에러 없음 |
| 6 | **접근성** | axe DevTools | WCAG 2.1 AA 준수 |

### 14.2 크롤링 시뮬레이션 절차

```
1. Google Search Console 접속
2. URL 검사 도구 선택
3. https://www.sknetworks.co.kr/ 입력
4. "크롤링된 페이지" 탭 확인
5. "더 보기" 클릭하여 감지된 링크 확인
6. 60개 메뉴 링크가 모두 목록에 있는지 검증
```

---

## 15. 참고 자료

### 15.1 Google 공식 가이드

- [JavaScript SEO 가이드](https://developers.google.com/search/docs/advanced/javascript/javascript-seo-basics)
- [Mobile-First Indexing](https://developers.google.com/search/mobile-sites/mobile-first-indexing)
- [Core Web Vitals](https://web.dev/vitals/)
- [Schema.org - SiteNavigationElement](https://schema.org/SiteNavigationElement)

### 15.2 도구

- **크롤링 테스트**: [Google Search Console](https://search.google.com/search-console)
- **Schema 검증**: [Google Rich Results Test](https://search.google.com/test/rich-results)
- **모바일 테스트**: [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- **속도 측정**: [PageSpeed Insights](https://pagespeed.web.dev/)
- **접근성**: [axe DevTools](https://www.deque.com/axe/devtools/)

---

## 변경 이력

| 버전 | 일자 | 변경 내용 | 작성자 |
|------|------|----------|--------|
| v1.0 | 2026-02-01 | 초안 작성 - SK네트웍스 모든메뉴 리뉴얼 SEO 분석 완료 | seo-specialist |

---

**문서 종료**
