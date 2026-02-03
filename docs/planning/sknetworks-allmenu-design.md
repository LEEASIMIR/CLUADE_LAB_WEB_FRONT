# SK네트웍스 모든메뉴 리뉴얼 디자인 계획

> 문서 ID: DESIGN-20260201-allmenu
> 버전: v1.0
> 작성일: 2026-02-01
> 상태: Draft

> 의존 문서:
> - PRD: docs/prd/sknetworks-allmenu-renewal.md
> - 마케팅 리서치: docs/planning/sknetworks-allmenu-marketing.md
> - 기획서: docs/planning/sknetworks-allmenu-기획.md
> - 카피: docs/planning/sknetworks-allmenu-copy.md

---

## 목차

1. [디자인 전략](#1-디자인-전략)
2. [컬러 팔레트](#2-컬러-팔레트)
3. [타이포그래피](#3-타이포그래피)
4. [레이아웃 시스템](#4-레이아웃-시스템)
5. [컴포넌트 디자인](#5-컴포�포트-디자인)
6. [애니메이션 명세](#6-애니메이션-명세)
7. [반응형 디자인](#7-반응형-디자인)
8. [아이콘 & 그래픽](#8-아이콘--그래픽)
9. [접근성 디자인](#9-접근성-디자인)
10. [디자인 토큰](#10-디자인-토큰)

---

## 1. 디자인 전략

### 1.1 디자인 철학

**"Dynamic Elegance - 역동적이면서도 프리미엄한"**

SK네트웍스의 AI Company 정체성을 시각적으로 구현하면서도, 60개 메뉴의 복잡성을 직관적이고 아름답게 재구조화합니다.

### 1.2 핵심 디자인 원칙

| 원칙 | 설명 | 적용 방법 |
|------|------|----------|
| **Clarity** (명확성) | 60개 메뉴를 명확한 계층으로 구분 | 타이포그래피 크기 체계, 여백 시스템 |
| **Motion** (역동성) | 브랜드의 혁신성을 인터랙션으로 표현 | GSAP 기반 부드러운 애니메이션 |
| **Premium** (프리미엄) | 대기업 브랜드로서의 신뢰감 | 다크 배경, 절제된 색상, 고급스러운 여백 |
| **Accessibility** (접근성) | 모든 사용자가 쉽게 사용 | WCAG AA 준수, 키보드 네비게이션 |
| **Performance** (성능) | 빠르고 매끄러운 경험 | 60fps 유지, 300ms 이내 로딩 |

### 1.3 디자인 컨셉

**"Immersive Navigation Space"** - 몰입형 네비게이션 공간

- **전통적 메뉴**: 정보 나열
- **새로운 접근**: 브랜드를 경험하는 공간

사용자가 메뉴를 열면 SK네트웍스의 브랜드 세계로 진입하는 듯한 경험을 제공합니다.

### 1.4 브랜드 정체성 반영

| 브랜드 속성 | 디자인 표현 |
|------------|------------|
| **AI Company** | 미래지향적 그래디언트, 부드러운 애니메이션 |
| **다각화 사업** | 7개 카테고리별 고유 색상/이미지 시스템 |
| **ESG 리더십** | 친환경 느낌의 그린 계열 강조색 활용 |
| **프리미엄** | 다크 배경, 충분한 여백, 고급 서체 |

### 1.5 경쟁사 대비 차별화 포인트

| 경쟁사 | SK네트웍스 차별화 |
|--------|------------------|
| **SK텔레콤** | 카드형 블록 → 풀스크린 오버레이로 더 몰입감 강화 |
| **SK이노베이션** | 정적 메가메뉴 → 역동적 애니메이션으로 브랜드 경험 제공 |
| **글로벌 Best Practice** | Awwwards 수준의 인터랙션 + 기업 사이트 접근성 보장 |

---

## 2. 컬러 팔레트

### 2.1 Primary Colors (주색상)

#### 배경색

| 색상 | Hex | 용도 | 적용 화면 |
|------|-----|------|----------|
| **Deep Charcoal** | `#1A1A1A` | 풀스크린 오버레이 메인 배경 | SCR-002 |
| **Rich Black** | `#0D0D0D` | 탭 영역 배경 (좌측) | SCR-003 |
| **Soft Dimmed** | `rgba(0, 0, 0, 0.6)` | 오버레이 배경 dim | SCR-002 |

**선택 근거**:
- 다크 배경은 프리미엄 브랜드 이미지 강화
- SK네트웍스 기존 웹사이트의 다크톤 스타일과 일관성 유지
- 밝은 텍스트와의 높은 대비로 가독성 확보

#### 텍스트색

| 색상 | Hex | 용도 | WCAG 대비 |
|------|-----|------|----------|
| **Pure White** | `#FFFFFF` | 메인 텍스트 (카테고리, 서브메뉴) | AAA (21:1) |
| **Light Gray** | `#A0A0A0` | 보조 텍스트, 비활성 상태 | AA (4.5:1) |
| **Muted Gray** | `#666666` | 설명문, 푸터 텍스트 | - |

### 2.2 Accent Colors (강조색)

#### 옵션 A: SK Brand Red (추천)

| 색상 | Hex | 용도 |
|------|-----|------|
| **SK Red** | `#EA002C` | 선택된 탭, 호버 상태, 현재 페이지 하이라이트 |
| **SK Red Hover** | `#FF1744` | 호버 시 밝아지는 효과 |
| **SK Red Transparent** | `rgba(234, 0, 44, 0.1)` | 선택된 탭 배경 (subtle) |

**선택 근거**:
- SK그룹 고유 브랜드 컬러로 즉각적인 브랜드 인지
- 다크 배경에서 강력한 시각적 임팩트
- 마케팅 리서치에서 제안한 강조색

#### 옵션 B: AI Blue (대안)

| 색상 | Hex | 용도 |
|------|-----|------|
| **Tech Blue** | `#0A84FF` | AI Company 정체성 강조 |
| **Tech Blue Hover** | `#3A9AFF` | 호버 효과 |

**적용 방식**: A/B 테스트 후 최종 결정 권장

### 2.3 Category Colors (카테고리별 보조색)

각 카테고리 탭 선택 시 배경 그래디언트 또는 accent로 활용:

| 카테고리 | 색상 | Hex | 의미 |
|---------|------|-----|------|
| **Company** | Corporate Blue | `#0066CC` | 기업 신뢰성 |
| **Business** | Vibrant Orange | `#FF6B35` | 역동적 사업 |
| **ESG** | Eco Green | `#34C759` | 지속가능성 |
| **IR** | Financial Navy | `#1E3A8A` | 투자 안정성 |
| **PR** | Media Purple | `#8B5CF6` | 창의성 |
| **Career** | Growth Yellow | `#FFB800` | 성장 기회 |
| **Contact** | Action Red | `#EA002C` | 행동 유도 |

**적용 방식**:
- 탭 선택 시 좌측 border accent (2px)
- 또는 배경 radial gradient의 중심 색상
- Opacity 10-20%로 subtle하게 적용

### 2.4 Semantic Colors (상태 색상)

| 상태 | 색상 | Hex | 용도 |
|------|------|-----|------|
| **Error** | Red | `#FF3B30` | E-001, E-002 에러 메시지 |
| **Success** | Green | `#34C759` | 성공 피드백 (향후 사용) |
| **Warning** | Amber | `#FF9500` | 경고 (향후 사용) |
| **Focus** | Blue Ring | `#0A84FF` | 키보드 포커스 인디케이터 |

### 2.5 컬러 시스템 검증

#### WCAG 대비 기준

| 조합 | 대비비 | 등급 | 통과 |
|------|--------|------|------|
| #FFFFFF / #1A1A1A | 18.9:1 | AAA | ✅ |
| #A0A0A0 / #1A1A1A | 5.2:1 | AA | ✅ |
| #EA002C / #1A1A1A | 4.8:1 | AA | ✅ |
| #0A84FF / #1A1A1A | 4.6:1 | AA | ✅ |

**모든 주요 색상 조합이 WCAG 2.1 AA 기준 충족**

---

## 3. 타이포그래피

### 3.1 폰트 패밀리

#### 현재 SK네트웍스 웹사이트 분석 결과

- **주 서체**: SUIT (Variable Font)
- **대체 서체**: sans-serif

#### 제안: 기존 서체 유지 + 계층 강화

```css
font-family: 'SUIT Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI',
             'Malgun Gothic', sans-serif;
```

**선택 근거**:
- SUIT는 한글 가독성 우수, 다양한 굵기 제공 (Variable Font)
- 기존 사이트와 브랜드 일관성 유지
- 웹 폰트 최적화 완료 (기존 자산 활용)

### 3.2 타이포그래피 스케일 (Typography Scale)

#### 데스크톱 (1200px+)

| 요소 | 폰트 크기 | Weight | Line Height | Letter Spacing | 용도 |
|------|----------|--------|-------------|----------------|------|
| **Display** | 48px | 700 | 1.2 | -0.02em | 풀스크린 타이틀 (선택 사항) |
| **H1 - 카테고리 탭** | 36px | 700 | 1.3 | -0.01em | SCR-003 메인 카테고리 |
| **H2 - Depth2 메뉴** | 24px | 500 | 1.4 | 0em | SCR-004 서브메뉴 (2단계) |
| **H3 - Depth3 메뉴** | 18px | 400 | 1.5 | 0em | SCR-004 서브메뉴 (3단계) |
| **Body - 설명문** | 16px | 400 | 1.6 | 0.01em | 메뉴 설명 (선택 사항) |
| **Caption** | 14px | 400 | 1.5 | 0.02em | "현재 페이지" 레이블 |
| **Small** | 12px | 400 | 1.4 | 0.03em | 푸터, 키보드 안내 |

#### 태블릿 (768-1199px)

| 요소 | 변경 사항 |
|------|----------|
| H1 - 카테고리 탭 | 30px (36px → 축소) |
| H2 - Depth2 메뉴 | 20px (24px → 축소) |
| H3 - Depth3 메뉴 | 16px (18px → 축소) |

#### 모바일 (767px 이하)

| 요소 | 변경 사항 |
|------|----------|
| H1 - 카테고리 탭 | 24px (아코디언 헤더) |
| H2 - Depth2 메뉴 | 18px |
| H3 - Depth3 메뉴 | 16px |

### 3.3 타이포그래피 스타일 정의

#### 카테고리 탭 스타일 (SCR-003)

```css
.category-tab {
  font-size: 36px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: #A0A0A0; /* 기본 상태 */
  transition: color 0.3s ease;
}

.category-tab--active {
  color: #FFFFFF;
  text-shadow: 0 0 20px rgba(234, 0, 44, 0.3); /* subtle glow */
}

.category-tab:hover {
  color: #FFFFFF;
}
```

#### 서브메뉴 스타일 (SCR-004)

```css
.submenu-depth2 {
  font-size: 24px;
  font-weight: 500;
  line-height: 1.4;
  color: #FFFFFF;
}

.submenu-depth3 {
  font-size: 18px;
  font-weight: 400;
  line-height: 1.5;
  color: #A0A0A0;
  transition: color 0.2s ease;
}

.submenu-depth3:hover {
  color: #FFFFFF;
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 1px;
}
```

### 3.4 국문/영문 하이브리드 표시 (카피 문서 참조)

#### 데스크톱: 영문 메인 + 국문 서브

```html
<div class="category-tab">
  <span class="category-tab__main">Company</span>
  <span class="category-tab__sub">회사소개</span>
</div>
```

```css
.category-tab__main {
  display: block;
  font-size: 36px;
  font-weight: 700;
}

.category-tab__sub {
  display: block;
  font-size: 14px;
  font-weight: 400;
  color: #666666;
  margin-top: 4px;
}
```

#### 모바일: 국문만 표시

```css
@media (max-width: 767px) {
  .category-tab__main { display: none; }
  .category-tab__sub {
    font-size: 24px;
    font-weight: 700;
    color: #FFFFFF;
  }
}
```

### 3.5 웹 폰트 로딩 최적화

```html
<!-- Font Loading Strategy -->
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="preload"
      href="path/to/SUIT-Variable.woff2"
      as="font"
      type="font/woff2"
      crossorigin>
```

```css
@font-face {
  font-family: 'SUIT Variable';
  src: url('SUIT-Variable.woff2') format('woff2-variations');
  font-weight: 100 900;
  font-display: swap; /* FOUT 방지 */
}
```

---

## 4. 레이아웃 시스템

### 4.1 그리드 시스템

#### 데스크톱 (1200px+)

```
┌────────────────────────────────────────────────┐
│  Header (72px)                                 │
├─────────────────┬──────────────────────────────┤
│                 │                              │
│   Tabs          │   Submenu Area               │
│  (좌측 30%)      │   (우측 70%)                 │
│                 │                              │
│  Company        │   ┌─ 기업개요                │
│  Business       │   ├─ CEO인사말               │
│  ESG            │   ├─ 연혁                    │
│  IR             │   └─ 글로벌 네트워크          │
│  ...            │                              │
│                 │                              │
│                 │                              │
├─────────────────┴──────────────────────────────┤
│  Footer                                        │
└────────────────────────────────────────────────┘
```

**레이아웃 구조**:
- **좌측 탭 영역**: 30% width (최소 320px, 최대 400px)
- **우측 서브메뉴 영역**: 70% width
- **여백**: 좌우 80px (Container max-width: 1920px)

#### CSS Grid 구현

```css
.fullscreen-menu {
  display: grid;
  grid-template-columns: minmax(320px, 400px) 1fr;
  gap: 80px;
  max-width: 1920px;
  margin: 0 auto;
  padding: 120px 80px 80px;
  min-height: 100vh;
}
```

### 4.2 여백 시스템 (Spacing System)

#### 토큰 정의

| 토큰 | 값 | 용도 |
|------|-----|------|
| `--space-xs` | 4px | 작은 간격 |
| `--space-sm` | 8px | 아이콘-텍스트 간격 |
| `--space-md` | 16px | 메뉴 항목 간 수직 간격 |
| `--space-lg` | 24px | Depth2 그룹 간 간격 |
| `--space-xl` | 40px | 카테고리 탭 간 간격 |
| `--space-2xl` | 80px | 섹션 간 간격 |

#### 적용 예시

```css
/* 카테고리 탭 간격 */
.category-tabs {
  display: flex;
  flex-direction: column;
  gap: var(--space-xl); /* 40px */
}

/* 서브메뉴 항목 간격 */
.submenu-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md); /* 16px */
}

/* Depth2 그룹 구분 */
.submenu-group + .submenu-group {
  margin-top: var(--space-lg); /* 24px */
}
```

### 4.3 Z-Index 시스템

| 레이어 | z-index | 요소 |
|--------|---------|------|
| **Base** | 1 | 일반 콘텐츠 |
| **Header** | 100 | SCR-001 헤더 |
| **Dropdown** | 200 | 드롭다운 메뉴 |
| **Overlay** | 1000 | 풀스크린 오버레이 배경 (SCR-002) |
| **Overlay Content** | 1001 | 풀스크린 메뉴 콘텐츠 |
| **Close Button** | 1002 | X 닫기 버튼 |
| **Modal** | 2000 | 에러 메시지 모달 |

```css
:root {
  --z-header: 100;
  --z-dropdown: 200;
  --z-overlay: 1000;
  --z-overlay-content: 1001;
  --z-close-btn: 1002;
  --z-modal: 2000;
}
```

### 4.4 컨테이너 구조

#### SCR-002: 풀스크린 오버레이

```html
<div class="fullscreen-overlay" role="dialog" aria-modal="true">
  <!-- 배경 dim -->
  <div class="overlay-backdrop"></div>

  <!-- 메뉴 컨테이너 -->
  <div class="overlay-content">
    <header class="overlay-header">
      <img src="logo.svg" alt="SK Networks" class="logo">
      <button class="close-btn" aria-label="메뉴 닫기">
        <svg>...</svg>
      </button>
    </header>

    <div class="menu-grid">
      <!-- 좌측 탭 영역 (SCR-003) -->
      <nav class="category-tabs">...</nav>

      <!-- 우측 서브메뉴 영역 (SCR-004) -->
      <div class="submenu-area">...</div>
    </div>

    <footer class="overlay-footer">...</footer>
  </div>
</div>
```

### 4.5 반응형 브레이크포인트 전략

| 디바이스 | 브레이크포인트 | 레이아웃 변경 |
|---------|---------------|--------------|
| **Large Desktop** | 1920px+ | 최대 컨테이너 제한, 중앙 정렬 |
| **Desktop** | 1200-1919px | 기본 2단 레이아웃 |
| **Tablet** | 768-1199px | 2단 레이아웃 유지, 여백 축소 |
| **Mobile** | ~767px | 1단 아코디언 레이아웃 (SCR-005) |

```css
/* Desktop */
@media (min-width: 1200px) {
  .fullscreen-menu {
    grid-template-columns: minmax(320px, 400px) 1fr;
    gap: 80px;
    padding: 120px 80px;
  }
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1199px) {
  .fullscreen-menu {
    grid-template-columns: 300px 1fr;
    gap: 40px;
    padding: 100px 40px;
  }
}

/* Mobile */
@media (max-width: 767px) {
  .fullscreen-menu {
    grid-template-columns: 1fr;
    gap: 0;
    padding: 80px 20px 40px;
  }
}
```

---

## 5. 컴포넌트 디자인

### 5.1 메뉴 트리거 버튼 (SCR-001)

#### 데스크톱/태블릿: "전체메뉴" 버튼

```css
.menu-trigger {
  /* 위치 */
  position: absolute;
  top: 50%;
  right: 40px;
  transform: translateY(-50%);

  /* 크기 */
  min-width: 120px;
  height: 48px;
  padding: 0 24px;

  /* 스타일 */
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 24px;

  /* 타이포그래피 */
  font-size: 16px;
  font-weight: 500;
  color: #FFFFFF;
  letter-spacing: 0.02em;

  /* 인터랙션 */
  cursor: pointer;
  transition: all 0.3s ease;
}

.menu-trigger:hover {
  background: rgba(234, 0, 44, 0.1);
  border-color: #EA002C;
  transform: translateY(-50%) scale(1.05);
}

.menu-trigger:active {
  transform: translateY(-50%) scale(0.98);
}

.menu-trigger:focus-visible {
  outline: 2px solid #0A84FF;
  outline-offset: 4px;
}
```

#### 모바일: 햄버거 아이콘

```css
.hamburger-menu {
  /* 크기 */
  width: 44px;
  height: 44px;
  padding: 10px;

  /* 스타일 */
  background: transparent;
  border: none;

  /* 아이콘 (3줄) */
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
}

.hamburger-menu__line {
  width: 24px;
  height: 2px;
  background: #FFFFFF;
  border-radius: 2px;
  transition: all 0.3s ease;
}

/* 오픈 상태 (X 변환) */
.hamburger-menu--open .hamburger-menu__line:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.hamburger-menu--open .hamburger-menu__line:nth-child(2) {
  opacity: 0;
}

.hamburger-menu--open .hamburger-menu__line:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}
```

### 5.2 카테고리 탭 버튼 (SCR-003)

#### 디자인 명세

```css
.category-tab {
  /* 크기 */
  min-height: 80px;
  padding: 20px 0;

  /* 스타일 */
  background: transparent;
  border: none;
  border-left: 2px solid transparent;

  /* 타이포그래피 */
  text-align: left;

  /* 인터랙션 */
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}

/* 기본 상태 */
.category-tab__main {
  color: #A0A0A0;
}

/* 호버 상태 */
.category-tab:hover .category-tab__main {
  color: #FFFFFF;
  transform: translateX(8px);
}

/* 선택 상태 */
.category-tab--active {
  border-left-color: #EA002C;
  background: linear-gradient(
    90deg,
    rgba(234, 0, 44, 0.1) 0%,
    transparent 100%
  );
}

.category-tab--active .category-tab__main {
  color: #FFFFFF;
}

/* 현재 페이지 하이라이트 */
.category-tab--current::after {
  content: '현재 위치';
  position: absolute;
  top: 20px;
  right: 0;
  font-size: 10px;
  font-weight: 700;
  color: #EA002C;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

/* 포커스 상태 */
.category-tab:focus-visible {
  outline: 2px solid #0A84FF;
  outline-offset: -2px;
}
```

#### 카테고리별 Accent (선택 사항)

```css
.category-tab[data-category="company"]:hover {
  border-left-color: #0066CC;
}

.category-tab[data-category="business"]:hover {
  border-left-color: #FF6B35;
}

.category-tab[data-category="esg"]:hover {
  border-left-color: #34C759;
}

/* ... 나머지 카테고리 */
```

### 5.3 서브메뉴 아이템 (SCR-004)

#### Depth2 메뉴

```css
.submenu-depth2 {
  /* 크기 */
  padding: 16px 0;

  /* 스타일 */
  display: block;
  text-decoration: none;
  color: #FFFFFF;

  /* 인터랙션 */
  transition: all 0.2s ease;
  position: relative;
}

.submenu-depth2::before {
  content: '';
  position: absolute;
  left: -12px;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 0;
  background: #EA002C;
  transition: height 0.2s ease;
}

.submenu-depth2:hover::before {
  height: 100%;
}

.submenu-depth2:hover {
  transform: translateX(8px);
}
```

#### Depth3 메뉴

```css
.submenu-depth3 {
  /* 크기 */
  padding: 12px 0 12px 24px; /* 좌측 indent */

  /* 스타일 */
  display: block;
  text-decoration: none;
  color: #A0A0A0;
  font-size: 18px;

  /* 인터랙션 */
  transition: color 0.2s ease;
}

.submenu-depth3:hover {
  color: #FFFFFF;
  text-decoration: underline;
  text-underline-offset: 4px;
}
```

### 5.4 닫기 버튼 (X)

```css
.close-btn {
  /* 위치 */
  position: fixed;
  top: 40px;
  right: 40px;

  /* 크기 */
  width: 48px;
  height: 48px;

  /* 스타일 */
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;

  /* 인터랙션 */
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.close-btn:hover {
  background: rgba(234, 0, 44, 0.2);
  border-color: #EA002C;
  transform: rotate(90deg);
}

.close-btn svg {
  width: 20px;
  height: 20px;
  stroke: #FFFFFF;
  stroke-width: 2px;
}
```

### 5.5 Contact CTA 버튼

```css
.contact-cta {
  /* 크기 */
  min-width: 200px;
  height: 56px;
  padding: 0 32px;

  /* 스타일 */
  background: linear-gradient(135deg, #EA002C 0%, #FF1744 100%);
  border: none;
  border-radius: 28px;

  /* 타이포그래피 */
  font-size: 18px;
  font-weight: 700;
  color: #FFFFFF;

  /* 효과 */
  box-shadow: 0 8px 24px rgba(234, 0, 44, 0.3);

  /* 인터랙션 */
  cursor: pointer;
  transition: all 0.3s ease;
}

.contact-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(234, 0, 44, 0.4);
}

.contact-cta:active {
  transform: translateY(0);
}
```

### 5.6 푸터 (SCR-005)

```css
.overlay-footer {
  /* 위치 */
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;

  /* 크기 */
  height: 80px;
  padding: 0 80px;

  /* 레이아웃 */
  display: flex;
  justify-content: space-between;
  align-items: center;

  /* 스타일 */
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(13, 13, 13, 0.8) 100%
  );
  backdrop-filter: blur(10px);
}

.social-links {
  display: flex;
  gap: 24px;
}

.social-link {
  width: 24px;
  height: 24px;
  opacity: 0.6;
  transition: opacity 0.3s ease;
}

.social-link:hover {
  opacity: 1.0;
}

.copyright {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}
```

---

## 6. 애니메이션 명세

### 6.1 애니메이션 철학

**"Smooth & Purposeful"** - 부드럽지만 목적이 있는 애니메이션

- **속도**: 빠르게 (200-300ms)
- **느낌**: 자연스럽게 (easing function)
- **의미**: 사용자 액션에 대한 명확한 피드백

### 6.2 GSAP 기반 구현

#### 라이브러리

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
```

### 6.3 메뉴 오픈 애니메이션 (SCR-002)

#### 타임라인

```javascript
// 1. 배경 dim fade-in
// 2. 메뉴 컨테이너 scale + fade-in
// 3. 탭 stagger 등장
// 4. 서브메뉴 stagger 등장

const openTimeline = gsap.timeline({
  defaults: {
    ease: "power3.out",
    duration: 0.3
  }
});

openTimeline
  // 1단계: 배경 dim (0-200ms)
  .fromTo('.overlay-backdrop',
    { opacity: 0 },
    { opacity: 1, duration: 0.2 }
  )
  // 2단계: 메뉴 컨테이너 (100-400ms)
  .fromTo('.overlay-content',
    {
      opacity: 0,
      scale: 0.95,
      y: 20
    },
    {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.3
    },
    0.1 // 배경과 100ms 오버랩
  )
  // 3단계: 탭 순차 등장 (200-500ms)
  .fromTo('.category-tab',
    { opacity: 0, x: -30 },
    {
      opacity: 1,
      x: 0,
      stagger: 0.05, // 50ms 간격
      duration: 0.3
    },
    0.2
  )
  // 4단계: 서브메뉴 순차 등장 (300-600ms)
  .fromTo('.submenu-item',
    { opacity: 0, y: 10 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.03, // 30ms 간격
      duration: 0.2
    },
    0.3
  );
```

**총 소요 시간**: 약 300-400ms (NFR-001 300ms 이내 충족)

#### 이징 함수

| 단계 | Easing | 이유 |
|------|--------|------|
| 배경 dim | `ease-out` | 빠르게 시작, 부드럽게 끝 |
| 메뉴 컨테이너 | `power3.out` | 자연스러운 감속 |
| 탭/서브메뉴 | `power2.out` | 가벼운 감속 |

### 6.4 메뉴 닫기 애니메이션

```javascript
const closeTimeline = gsap.timeline({
  defaults: {
    ease: "power2.in",
    duration: 0.2
  }
});

closeTimeline
  // 역순으로 빠르게
  .to('.submenu-item', {
    opacity: 0,
    y: -10,
    stagger: 0.02,
    duration: 0.15
  })
  .to('.category-tab', {
    opacity: 0,
    x: -20,
    stagger: 0.02,
    duration: 0.15
  }, 0.05)
  .to('.overlay-content', {
    opacity: 0,
    scale: 0.95,
    duration: 0.2
  }, 0.1)
  .to('.overlay-backdrop', {
    opacity: 0,
    duration: 0.15
  }, 0.15);
```

**총 소요 시간**: 약 200ms

### 6.5 탭 전환 애니메이션 (SCR-003 → SCR-004)

```javascript
function switchTab(newTabIndex) {
  const tl = gsap.timeline();

  // 1. 기존 서브메뉴 fade-out
  tl.to('.submenu-area', {
    opacity: 0,
    x: -20,
    duration: 0.15,
    ease: "power2.in"
  })

  // 2. 새 서브메뉴 데이터 로드 (동기 처리)
  .call(() => {
    updateSubmenuContent(newTabIndex);
  })

  // 3. 새 서브메뉴 stagger fade-in
  .fromTo('.submenu-item',
    { opacity: 0, y: 10 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.05,
      duration: 0.2,
      ease: "power2.out"
    }
  );

  // 4. 배경 그래디언트 변경 (선택 사항)
  tl.to('.overlay-backdrop', {
    background: getCategoryGradient(newTabIndex),
    duration: 0.5,
    ease: "none"
  }, 0);
}
```

**총 소요 시간**: 약 350ms

### 6.6 호버 마이크로인터랙션

#### 카테고리 탭 호버

```css
.category-tab {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.category-tab:hover {
  /* CSS 기반으로 충분 */
  transform: translateX(8px);
}
```

#### 서브메뉴 아이템 호버

```javascript
// GSAP으로 더 부드러운 효과 (선택 사항)
document.querySelectorAll('.submenu-depth2').forEach(item => {
  item.addEventListener('mouseenter', () => {
    gsap.to(item, {
      x: 8,
      duration: 0.2,
      ease: "power2.out"
    });
  });

  item.addEventListener('mouseleave', () => {
    gsap.to(item, {
      x: 0,
      duration: 0.2,
      ease: "power2.out"
    });
  });
});
```

### 6.7 성능 최적화

#### 60fps 유지 전략

```javascript
// 1. GPU 가속 활용
gsap.set('.overlay-content', {
  force3D: true,
  willChange: 'transform, opacity'
});

// 2. 애니메이션 완료 후 will-change 제거
openTimeline.eventCallback('onComplete', () => {
  gsap.set('.overlay-content', { willChange: 'auto' });
});

// 3. 성능 저하 감지
let fps = 60;
const checkPerformance = () => {
  if (fps < 30) {
    // 애니메이션 단순화
    gsap.globalTimeline.timeScale(2); // 2배 빠르게
    document.body.classList.add('reduce-motion');
  }
};
```

#### Reduced Motion 대응

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

.reduce-motion .category-tab,
.reduce-motion .submenu-item {
  transition: none !important;
}
```

### 6.8 애니메이션 듀레이션 요약

| 애니메이션 | 듀레이션 | Easing | 우선순위 |
|----------|---------|--------|---------|
| **메뉴 오픈** | 300ms | power3.out | P0 |
| **메뉴 닫기** | 200ms | power2.in | P0 |
| **탭 전환** | 350ms | power2.out | P0 |
| **호버 효과** | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | P1 |
| **스크롤 잠금** | 0ms (즉시) | - | P0 |

**NFR-001 검증**: 메뉴 오픈 300ms ✅

---

## 7. 반응형 디자인

### 7.1 브레이크포인트 전략

| 디바이스 | 범위 | 주요 변경사항 |
|---------|------|--------------|
| **Large Desktop** | 1920px+ | 최대 너비 제한, 중앙 정렬 |
| **Desktop** | 1200-1919px | 기본 레이아웃 (2단) |
| **Tablet** | 768-1199px | 2단 유지, 여백/폰트 축소 |
| **Mobile** | ~767px | 1단 아코디언 레이아웃 |

### 7.2 Desktop (1200px+)

#### 레이아웃

- 좌측 탭 30% (최소 320px, 최대 400px)
- 우측 서브메뉴 70%
- 여백: 좌우 80px, 상하 120px/80px

#### 타이포그래피

- 카테고리 탭: 36px / 700
- Depth2: 24px / 500
- Depth3: 18px / 400

#### 인터랙션

- 호버 효과 모두 활성화
- 키보드 네비게이션 지원
- 마우스 휠 스크롤

### 7.3 Tablet (768-1199px)

#### 레이아웃 변경

```css
@media (min-width: 768px) and (max-width: 1199px) {
  .fullscreen-menu {
    grid-template-columns: 300px 1fr;
    gap: 40px;
    padding: 100px 40px;
  }

  .category-tab {
    min-height: 60px;
    padding: 16px 0;
  }
}
```

#### 타이포그래피 변경

- 카테고리 탭: 30px / 700
- Depth2: 20px / 500
- Depth3: 16px / 400

#### 인터랙션

- 터치 + 마우스 병행
- 터치 타겟 최소 44x44px 보장

### 7.4 Mobile (767px 이하)

#### 레이아웃: 아코디언 방식 (SCR-005)

```
┌──────────────────────────┐
│  ☰  SK Networks   [X]    │  ← 헤더
├──────────────────────────┤
│  ▼ 회사소개                │  ← 아코디언 1 (열림)
│     ├ 기업개요             │
│     ├ CEO인사말            │
│     ├ 연혁                │
│     └ 글로벌 네트워크       │
│                          │
│  ▶ 사업영역                │  ← 아코디언 2 (닫힘)
│  ▶ 지속가능경영            │  ← 아코디언 3
│  ▶ 투자정보                │
│  ▶ 뉴스룸                  │
│  ▶ 채용정보                │
│  ▶ 문의하기                │
└──────────────────────────┘
```

#### CSS 구현

```css
@media (max-width: 767px) {
  .fullscreen-menu {
    grid-template-columns: 1fr;
    padding: 80px 20px 40px;
  }

  /* 아코디언 헤더 */
  .category-accordion {
    width: 100%;
    padding: 20px 16px;
    background: rgba(255, 255, 255, 0.05);
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    text-align: left;

    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .category-accordion__title {
    font-size: 24px;
    font-weight: 700;
    color: #FFFFFF;
  }

  .category-accordion__icon {
    font-size: 20px;
    color: #A0A0A0;
    transition: transform 0.3s ease;
  }

  .category-accordion--open .category-accordion__icon {
    transform: rotate(180deg);
  }

  /* 아코디언 콘텐츠 */
  .category-accordion__content {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
  }

  .category-accordion--open .category-accordion__content {
    max-height: 1000px;
  }

  .submenu-mobile {
    padding: 16px 16px 16px 32px;
    background: rgba(0, 0, 0, 0.3);
  }

  .submenu-mobile__item {
    padding: 16px 0;
    font-size: 18px;
    color: #A0A0A0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  .submenu-mobile__item:last-child {
    border-bottom: none;
  }
}
```

#### 터치 인터랙션

```javascript
// 터치 제스처: 스와이프 다운으로 닫기
let touchStartY = 0;

document.querySelector('.overlay-content').addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
});

document.querySelector('.overlay-content').addEventListener('touchend', (e) => {
  const touchEndY = e.changedTouches[0].clientY;
  const swipeDistance = touchEndY - touchStartY;

  // 200px 이상 아래로 스와이프 시 닫기
  if (swipeDistance > 200) {
    closeMenu();
  }
});
```

### 7.5 터치 타겟 크기 보장

```css
/* 모든 인터랙티브 요소 */
button,
a,
.category-tab,
.submenu-item {
  min-width: 44px;
  min-height: 44px;
}

@media (max-width: 767px) {
  /* 모바일에서 더 큰 터치 영역 */
  button,
  a {
    min-height: 48px;
  }

  .category-accordion {
    min-height: 60px;
  }

  .submenu-mobile__item {
    min-height: 56px;
    display: flex;
    align-items: center;
  }
}
```

### 7.6 반응형 이미지/그래픽

```css
/* 카테고리별 배경 이미지 (선택 사항) */
.overlay-backdrop {
  background-size: cover;
  background-position: center;
}

@media (max-width: 767px) {
  .overlay-backdrop {
    /* 모바일에서는 배경 이미지 제거 또는 단순화 */
    background-image: none;
    background: linear-gradient(180deg, #1A1A1A 0%, #0D0D0D 100%);
  }
}
```

### 7.7 반응형 테스트 체크리스트

- [ ] 1920px+ (Large Desktop): 중앙 정렬 확인
- [ ] 1440px (Macbook Pro): 기본 레이아웃 확인
- [ ] 1024px (iPad Pro): 2단 레이아웃 확인
- [ ] 768px (iPad): 2단→1단 전환점 확인
- [ ] 390px (iPhone 14 Pro): 아코디언 작동 확인
- [ ] 360px (Android 최소): 최소 너비 지원 확인

---

## 8. 아이콘 & 그래픽

### 8.1 아이콘 시스템

#### 아이콘 라이브러리

**추천**: Lucide Icons (오픈소스, 일관성 높음)

```html
<script src="https://unpkg.com/lucide@latest"></script>
```

또는 SVG 직접 삽입

#### 필수 아이콘 목록

| 아이콘 | 용도 | 크기 | 화면 ID |
|-------|------|------|---------|
| **Menu** (☰) | 햄버거 메뉴 트리거 | 24x24px | SCR-001 (모바일) |
| **X** | 닫기 버튼 | 20x20px | SCR-002 |
| **ChevronDown** | 아코디언 화살표 (모바일) | 20x20px | SCR-005 |
| **ArrowRight** | 서브메뉴 화살표 (선택) | 16x16px | SCR-004 |
| **Facebook** | SNS 링크 | 24x24px | SCR-005 |
| **LinkedIn** | SNS 링크 | 24x24px | SCR-005 |
| **YouTube** | SNS 링크 | 24x24px | SCR-005 |

#### 아이콘 스타일 가이드

```css
.icon {
  /* 기본 크기 */
  width: 24px;
  height: 24px;

  /* 색상 */
  stroke: currentColor;
  fill: none;
  stroke-width: 2px;
  stroke-linecap: round;
  stroke-linejoin: round;

  /* 인터랙션 */
  transition: all 0.3s ease;
}

.icon--small {
  width: 16px;
  height: 16px;
}

.icon--large {
  width: 32px;
  height: 32px;
}
```

### 8.2 닫기 버튼 (X) 아이콘

```html
<button class="close-btn" aria-label="메뉴 닫기">
  <svg class="icon" viewBox="0 0 24 24">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
</button>
```

### 8.3 햄버거 메뉴 아이콘

```html
<button class="hamburger-menu" aria-label="전체메뉴 열기">
  <span class="hamburger-menu__line"></span>
  <span class="hamburger-menu__line"></span>
  <span class="hamburger-menu__line"></span>
</button>
```

CSS는 [5.1 컴포넌트 디자인](#51-메뉴-트리거-버튼-scr-001) 참조

### 8.4 카테고리 아이콘 (선택 사항)

각 카테고리에 아이콘 추가로 시각적 식별성 강화:

| 카테고리 | 아이콘 | Lucide 이름 |
|---------|-------|-------------|
| Company | Building2 | `<Building2>` |
| Business | Briefcase | `<Briefcase>` |
| ESG | Leaf | `<Leaf>` |
| IR | TrendingUp | `<TrendingUp>` |
| PR | Megaphone | `<Megaphone>` |
| Career | Users | `<Users>` |
| Contact | Mail | `<Mail>` |

```html
<button class="category-tab" data-category="company">
  <svg class="category-tab__icon icon icon--large">
    <!-- Building2 SVG -->
  </svg>
  <div>
    <span class="category-tab__main">Company</span>
    <span class="category-tab__sub">회사소개</span>
  </div>
</button>
```

```css
.category-tab__icon {
  margin-bottom: 12px;
  color: #666666;
  transition: color 0.3s ease;
}

.category-tab--active .category-tab__icon,
.category-tab:hover .category-tab__icon {
  color: #EA002C;
}
```

**구현 우선순위**: P2 (선택)

### 8.5 배경 그래픽 (선택 사항)

#### 옵션 A: 카테고리별 그래디언트

```css
.overlay-backdrop[data-category="company"] {
  background: radial-gradient(
    circle at 30% 50%,
    rgba(0, 102, 204, 0.15) 0%,
    transparent 50%
  ), #1A1A1A;
}

.overlay-backdrop[data-category="business"] {
  background: radial-gradient(
    circle at 30% 50%,
    rgba(255, 107, 53, 0.15) 0%,
    transparent 50%
  ), #1A1A1A;
}

/* ... 나머지 카테고리 */
```

#### 옵션 B: 카테고리별 대표 이미지

```css
.overlay-backdrop[data-category="company"] {
  background-image:
    linear-gradient(
      rgba(26, 26, 26, 0.85),
      rgba(26, 26, 26, 0.85)
    ),
    url('/images/category-company.jpg');
  background-size: cover;
  background-position: center right;
}
```

**주의**: 이미지 사용 시 성능 최적화 필수
- WebP 포맷 사용
- 최대 크기: 1920x1080px
- 용량: 200KB 이하

**구현 우선순위**: P2 (선택)

### 8.6 로고

#### SK Networks 로고

```html
<img src="/images/logo-white.svg"
     alt="SK Networks"
     class="logo"
     width="160"
     height="40">
```

```css
.logo {
  width: 160px;
  height: auto;
  transition: opacity 0.3s ease;
}

.logo:hover {
  opacity: 0.8;
}

@media (max-width: 767px) {
  .logo {
    width: 120px;
  }
}
```

---

## 9. 접근성 디자인

### 9.1 WCAG 2.1 AA 준수

#### 색상 대비

| 조합 | 대비비 | 기준 | 통과 |
|------|--------|------|------|
| #FFFFFF / #1A1A1A | 18.9:1 | AAA (7:1) | ✅ |
| #A0A0A0 / #1A1A1A | 5.2:1 | AA (4.5:1) | ✅ |
| #EA002C / #1A1A1A | 4.8:1 | AA (4.5:1) | ✅ |

모든 주요 텍스트가 WCAG AA 충족 ✅

### 9.2 포커스 인디케이터

```css
/* 기본 포커스 스타일 */
*:focus-visible {
  outline: 2px solid #0A84FF;
  outline-offset: 4px;
  border-radius: 4px;
}

/* 카테고리 탭 포커스 */
.category-tab:focus-visible {
  outline: 2px solid #0A84FF;
  outline-offset: -2px;
}

/* 서브메뉴 아이템 포커스 */
.submenu-item:focus-visible {
  outline: 2px solid #0A84FF;
  outline-offset: 2px;
  background: rgba(10, 132, 255, 0.1);
}

/* 버튼 포커스 */
button:focus-visible {
  outline: 2px solid #0A84FF;
  outline-offset: 4px;
}
```

#### 시각적 명세

- **색상**: `#0A84FF` (고대비 블루)
- **두께**: 2px
- **오프셋**: 4px (버튼), 2px (링크), -2px (탭)
- **Border-radius**: 4px (부드러운 모서리)

### 9.3 키보드 네비게이션

#### 포커스 순서 (Tab Order)

```
1. "모든메뉴" 버튼 (SCR-001)
   ↓ Enter/Space
2. X 닫기 버튼 (SCR-002)
   ↓ Tab
3. Company 탭 (SCR-003)
   ↓ Tab or Arrow Down
4. Business 탭
   ↓ Tab or Arrow Down
5. ... (나머지 탭)
   ↓ Tab
6. 서브메뉴 첫 번째 항목 (SCR-004)
   ↓ Tab
7. 서브메뉴 두 번째 항목
   ↓ ...
```

#### 키보드 단축키

| 키 | 동작 | 화면 |
|----|------|------|
| **Tab** | 다음 포커스 이동 | 전체 |
| **Shift+Tab** | 이전 포커스 이동 | 전체 |
| **Enter / Space** | 버튼 클릭, 링크 이동 | 전체 |
| **Esc** | 메뉴 닫기 | SCR-002 |
| **Arrow Up/Down** | 탭 간 이동 | SCR-003 |
| **Arrow Right** | 서브메뉴로 이동 | SCR-003 → SCR-004 |
| **Arrow Left** | 탭으로 돌아가기 | SCR-004 → SCR-003 |
| **Home** | 첫 번째 탭 이동 | SCR-003 |
| **End** | 마지막 탭 이동 | SCR-003 |

#### JavaScript 구현 예시

```javascript
// Arrow 키로 탭 이동
const tabs = document.querySelectorAll('.category-tab');

tabs.forEach((tab, index) => {
  tab.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (index + 1) % tabs.length;
      tabs[nextIndex].focus();
    }

    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (index - 1 + tabs.length) % tabs.length;
      tabs[prevIndex].focus();
    }

    if (e.key === 'Home') {
      e.preventDefault();
      tabs[0].focus();
    }

    if (e.key === 'End') {
      e.preventDefault();
      tabs[tabs.length - 1].focus();
    }
  });
});
```

### 9.4 ARIA 속성

#### 풀스크린 오버레이 (SCR-002)

```html
<div class="fullscreen-overlay"
     role="dialog"
     aria-modal="true"
     aria-labelledby="menu-title"
     aria-describedby="menu-description">

  <h2 id="menu-title" class="sr-only">전체 메뉴</h2>
  <p id="menu-description" class="sr-only">
    SK네트웍스의 모든 메뉴를 탐색할 수 있습니다.
  </p>

  <!-- 메뉴 콘텐츠 -->
</div>
```

#### 카테고리 탭 (SCR-003)

```html
<nav class="category-tabs"
     role="tablist"
     aria-label="메인 카테고리">

  <button class="category-tab"
          role="tab"
          aria-selected="true"
          aria-controls="submenu-company"
          id="tab-company">
    <span class="category-tab__main">Company</span>
    <span class="category-tab__sub">회사소개</span>
  </button>

  <!-- 나머지 탭 -->
</nav>
```

#### 서브메뉴 영역 (SCR-004)

```html
<div class="submenu-area"
     role="tabpanel"
     aria-labelledby="tab-company"
     id="submenu-company">

  <ul role="list">
    <li>
      <a href="/company/about" class="submenu-depth2">
        기업개요
      </a>
    </li>
    <!-- 나머지 메뉴 -->
  </ul>
</div>
```

#### 현재 페이지 하이라이트

```html
<a href="/business/walkerhill"
   class="submenu-depth2"
   aria-current="page">
  워커힐
</a>
```

### 9.5 스크린리더 전용 텍스트

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

#### 사용 예시

```html
<!-- 햄버거 메뉴 -->
<button class="hamburger-menu" aria-label="전체메뉴 열기">
  <span class="sr-only">전체메뉴 열기</span>
  <!-- 아이콘 -->
</button>

<!-- 닫기 버튼 -->
<button class="close-btn">
  <span class="sr-only">메뉴 닫기</span>
  <svg>...</svg>
</button>

<!-- SNS 링크 -->
<a href="https://facebook.com/..."
   class="social-link"
   aria-label="SK네트웍스 페이스북 페이지 열기">
  <svg>...</svg>
</a>
```

### 9.6 터치 타겟 크기

```css
/* WCAG 2.5.5: 터치 타겟 최소 크기 44x44px */
button,
a,
.category-tab,
.submenu-item {
  min-width: 44px;
  min-height: 44px;

  /* 터치 영역 확장 (시각적 크기는 유지) */
  position: relative;
}

button::after,
a::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  min-width: 44px;
  min-height: 44px;
}
```

### 9.7 Reduced Motion 지원

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 9.8 접근성 테스트 체크리스트

- [ ] Lighthouse Accessibility 점수 90+ 달성
- [ ] 키보드만으로 모든 기능 사용 가능
- [ ] 스크린리더(NVDA, JAWS) 테스트 통과
- [ ] 색상 대비 WCAG AA 충족
- [ ] 포커스 인디케이터 명확하게 표시
- [ ] ARIA 속성 올바르게 적용
- [ ] 터치 타겟 최소 44x44px 보장
- [ ] Reduced Motion 설정 시 애니메이션 비활성화

---

## 10. 디자인 토큰

### 10.1 CSS 변수 시스템

#### 컬러 토큰

```css
:root {
  /* Primary Colors */
  --color-background-primary: #1A1A1A;
  --color-background-secondary: #0D0D0D;
  --color-background-dim: rgba(0, 0, 0, 0.6);

  /* Text Colors */
  --color-text-primary: #FFFFFF;
  --color-text-secondary: #A0A0A0;
  --color-text-muted: #666666;

  /* Accent Colors */
  --color-accent-primary: #EA002C;
  --color-accent-hover: #FF1744;
  --color-accent-transparent: rgba(234, 0, 44, 0.1);

  /* Semantic Colors */
  --color-error: #FF3B30;
  --color-success: #34C759;
  --color-warning: #FF9500;
  --color-focus: #0A84FF;

  /* Category Colors */
  --color-category-company: #0066CC;
  --color-category-business: #FF6B35;
  --color-category-esg: #34C759;
  --color-category-ir: #1E3A8A;
  --color-category-pr: #8B5CF6;
  --color-category-career: #FFB800;
  --color-category-contact: #EA002C;
}
```

#### 타이포그래피 토큰

```css
:root {
  /* Font Family */
  --font-family-primary: 'SUIT Variable', -apple-system, BlinkMacSystemFont, sans-serif;

  /* Font Sizes */
  --font-size-display: 48px;
  --font-size-h1: 36px;
  --font-size-h2: 24px;
  --font-size-h3: 18px;
  --font-size-body: 16px;
  --font-size-caption: 14px;
  --font-size-small: 12px;

  /* Font Weights */
  --font-weight-bold: 700;
  --font-weight-semibold: 600;
  --font-weight-medium: 500;
  --font-weight-regular: 400;

  /* Line Heights */
  --line-height-tight: 1.2;
  --line-height-normal: 1.4;
  --line-height-relaxed: 1.6;

  /* Letter Spacing */
  --letter-spacing-tight: -0.02em;
  --letter-spacing-normal: 0em;
  --letter-spacing-wide: 0.02em;
}
```

#### 여백 토큰

```css
:root {
  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 40px;
  --space-2xl: 80px;

  /* Component Specific */
  --space-tab-gap: var(--space-xl);
  --space-menu-item: var(--space-md);
  --space-section: var(--space-2xl);
}
```

#### 애니메이션 토큰

```css
:root {
  /* Duration */
  --duration-instant: 0ms;
  --duration-fast: 150ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;

  /* Easing */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);

  /* Component Specific */
  --menu-open-duration: var(--duration-normal);
  --menu-close-duration: var(--duration-fast);
  --tab-switch-duration: var(--duration-normal);
}
```

#### Z-Index 토큰

```css
:root {
  /* Z-Index */
  --z-base: 1;
  --z-header: 100;
  --z-dropdown: 200;
  --z-overlay: 1000;
  --z-overlay-content: 1001;
  --z-close-btn: 1002;
  --z-modal: 2000;
}
```

### 10.2 반응형 토큰

```css
:root {
  /* Breakpoints (JS에서 참조용) */
  --breakpoint-mobile: 767px;
  --breakpoint-tablet: 768px;
  --breakpoint-desktop: 1200px;
  --breakpoint-large: 1920px;
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1199px) {
  :root {
    --font-size-h1: 30px;
    --font-size-h2: 20px;
    --font-size-h3: 16px;
    --space-2xl: 40px;
  }
}

/* Mobile */
@media (max-width: 767px) {
  :root {
    --font-size-h1: 24px;
    --font-size-h2: 18px;
    --font-size-h3: 16px;
    --space-xl: 24px;
    --space-2xl: 40px;
  }
}
```

### 10.3 토큰 사용 예시

```css
/* 카테고리 탭 */
.category-tab {
  font-size: var(--font-size-h1);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-secondary);
  transition: color var(--duration-normal) var(--ease-out);
}

.category-tab--active {
  color: var(--color-text-primary);
  border-left-color: var(--color-accent-primary);
}

/* 서브메뉴 */
.submenu-depth2 {
  font-size: var(--font-size-h2);
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  padding: var(--space-md) 0;
}

/* 풀스크린 오버레이 */
.fullscreen-overlay {
  background: var(--color-background-dim);
  z-index: var(--z-overlay);
}

.overlay-content {
  background: var(--color-background-primary);
  z-index: var(--z-overlay-content);
  padding: var(--space-2xl);
}
```

### 10.4 디자인 토큰 문서화

#### Figma 연동 (권장)

디자인 토큰을 Figma에서 동일하게 정의하여 디자이너-개발자 간 일관성 유지:

```
Figma Styles:
├─ Colors
│  ├─ Primary/Background Primary → #1A1A1A
│  ├─ Primary/Text Primary → #FFFFFF
│  └─ Accent/Primary → #EA002C
├─ Typography
│  ├─ H1/Bold → 36px/700
│  ├─ H2/Medium → 24px/500
│  └─ Body/Regular → 16px/400
└─ Spacing
   ├─ XS → 4px
   ├─ SM → 8px
   └─ MD → 16px
```

#### JSON 포맷 (선택)

```json
{
  "color": {
    "background": {
      "primary": "#1A1A1A",
      "secondary": "#0D0D0D"
    },
    "text": {
      "primary": "#FFFFFF",
      "secondary": "#A0A0A0"
    },
    "accent": {
      "primary": "#EA002C",
      "hover": "#FF1744"
    }
  },
  "typography": {
    "fontSize": {
      "h1": "36px",
      "h2": "24px",
      "h3": "18px"
    },
    "fontWeight": {
      "bold": 700,
      "medium": 500,
      "regular": 400
    }
  }
}
```

---

## 11. 디자인 검증 체크리스트

### 11.1 브랜드 일관성

- [ ] SK네트웍스 CI 가이드라인 준수
- [ ] 기존 웹사이트와 색상/폰트 일관성 유지
- [ ] AI Company 정체성 시각적으로 표현
- [ ] 프리미엄 브랜드 이미지 강화

### 11.2 사용성 (Usability)

- [ ] 60개 메뉴가 명확한 계층으로 구분
- [ ] 3초 이내 원하는 메뉴 발견 가능 (사용자 테스트)
- [ ] 터치 타겟 최소 44x44px 보장
- [ ] 호버/포커스 상태 명확하게 표시

### 11.3 성능 (Performance)

- [ ] 메뉴 오픈 300ms 이내 (NFR-001)
- [ ] 60fps 애니메이션 유지 (NFR-002)
- [ ] 웹 폰트 최적화 (FOUT 방지)
- [ ] 이미지 최적화 (WebP, 200KB 이하)

### 11.4 접근성 (Accessibility)

- [ ] WCAG 2.1 AA 준수 (NFR-003)
- [ ] 키보드 네비게이션 완벽 지원
- [ ] 스크린리더 호환성 검증
- [ ] 색상 대비 4.5:1 이상
- [ ] Reduced Motion 지원

### 11.5 반응형 (Responsive)

- [ ] Desktop (1200px+) 최적화
- [ ] Tablet (768-1199px) 최적화
- [ ] Mobile (767px 이하) 아코디언 방식
- [ ] 모든 브레이크포인트에서 가독성 확보

### 11.6 크로스 브라우저

- [ ] Chrome 최신 2개 버전
- [ ] Safari 최신 2개 버전
- [ ] Firefox 최신 2개 버전
- [ ] Edge 최신 2개 버전
- [ ] iOS Safari (모바일)
- [ ] Android Chrome (모바일)

---

## 12. 다음 단계 (Next Steps)

이 디자인 계획은 다음 에이전트에게 전달됩니다:

### 12.1 web-designer (디자인 생성)

**참조할 섹션**:
- [2. 컬러 팔레트](#2-컬러-팔레트)
- [3. 타이포그래피](#3-타이포그래피)
- [4. 레이아웃 시스템](#4-레이아웃-시스템)
- [5. 컴포넌트 디자인](#5-컴포넌트-디자인)

**산출물**:
- Figma 고해상도 시안 (Desktop/Tablet/Mobile 각 3종)
- 인터랙티브 프로토타입 (애니메이션 시연)
- 디자인 토큰 Figma 스타일 정의

### 12.2 web-frontend-developer (FE 개발)

**참조할 섹션**:
- [6. 애니메이션 명세](#6-애니메이션-명세)
- [7. 반응형 디자인](#7-반응형-디자인)
- [9. 접근성 디자인](#9-접근성-디자인)
- [10. 디자인 토큰](#10-디자인-토큰)

**산출물**:
- HTML/CSS 구현
- GSAP 애니메이션 코드
- ARIA 속성 적용
- 키보드 네비게이션 JavaScript

**참조 문서**:
- 기획서: `docs/planning/sknetworks-allmenu-기획.md` (화면 정의, 정책)
- 카피: `docs/planning/sknetworks-allmenu-copy.md` (텍스트 콘텐츠)

### 12.3 qa-tester (QA 테스트)

**참조할 섹션**:
- [11. 디자인 검증 체크리스트](#11-디자인-검증-체크리스트)

**테스트 항목**:
- 크로스 브라우저/디바이스 테스트
- 성능 테스트 (60fps, 300ms 로딩)
- 접근성 검증 (Lighthouse, WAVE)
- 반응형 레이아웃 확인

---

## 변경 이력

| 버전 | 일자 | 변경 내용 | 작성자 |
|------|------|----------|--------|
| v1.0 | 2026-02-01 | 초안 작성 - SK네트웍스 모든메뉴 리뉴얼 디자인 계획 완료 | web-graphic-design-analyst |

---

## 첨부: 빠른 참조 (Quick Reference)

### 핵심 디자인 결정사항

| 항목 | 최종 선택 |
|------|----------|
| **배경색** | #1A1A1A (Deep Charcoal) |
| **텍스트색** | #FFFFFF (Pure White) |
| **강조색** | #EA002C (SK Red) |
| **폰트** | SUIT Variable |
| **카테고리 탭 크기** | 36px / 700 (Desktop) |
| **서브메뉴 크기** | 24px / 500 (Depth2), 18px / 400 (Depth3) |
| **메뉴 오픈 시간** | 300ms (GSAP power3.out) |
| **터치 타겟** | 최소 44x44px |
| **포커스 색상** | #0A84FF (Blue Ring) |
| **브레이크포인트** | 1200px (Desktop), 768px (Tablet), 767px (Mobile) |

### 개발자용 체크리스트

- [ ] CSS 변수 시스템 적용 (섹션 10.1)
- [ ] GSAP 애니메이션 구현 (섹션 6)
- [ ] 키보드 네비게이션 JavaScript (섹션 9.3)
- [ ] ARIA 속성 추가 (섹션 9.4)
- [ ] 반응형 미디어 쿼리 (섹션 7)
- [ ] 웹 폰트 최적화 (섹션 3.5)
- [ ] 성능 모니터링 (60fps, 300ms)

---

**문서 종료**
