# SK네트웍스 모든메뉴 리뉴얼 프론트엔드 계획

> 문서 ID: FE-20260201-allmenu
> 버전: v1.0
> 작성일: 2026-02-01
> 상태: Draft

> 의존 문서:
> - PRD: docs/prd/sknetworks-allmenu-renewal.md
> - 기획서: docs/planning/sknetworks-allmenu-기획.md
> - 디자인 계획: docs/planning/sknetworks-allmenu-design.md
> - 카피: docs/planning/sknetworks-allmenu-copy.md

---

## 목차

1. [기술 스택](#1-기술-스택)
2. [디렉토리 구조](#2-디렉토리-구조)
3. [컴포넌트 설계](#3-컴포넌트-설계)
4. [상태 관리](#4-상태-관리)
5. [애니메이션 구현 명세](#5-애니메이션-구현-명세)
6. [접근성 구현](#6-접근성-구현)
7. [반응형 구현](#7-반응형-구현)
8. [성능 최적화](#8-성능-최적화)
9. [메뉴 데이터 구조](#9-메뉴-데이터-구조)
10. [구현 매핑](#10-구현-매핑)
11. [빌드 및 배포](#11-빌드-및-배포)

---

## 1. 기술 스택

### 1.1 기술 선택 근거

| 영역 | 선택 | 대안 | 선택 이유 |
|------|------|------|----------|
| **Core** | Vanilla JavaScript (ES6+) | React, Vue | 기존 SK네트웍스 사이트 통합 용이, 번들 사이즈 최소화 |
| **애니메이션** | GSAP 3.12+ | Anime.js, CSS | 60fps 성능 보장, 복잡한 타임라인 지원 |
| **CSS** | BEM + CSS Custom Properties | Tailwind, SCSS | 유지보수성, 기존 사이트 호환성 |
| **빌드** | Vite 5.x | Webpack, Rollup | 빠른 개발 서버, 최적화된 번들링 |
| **트랜스파일** | esbuild (Vite 내장) | Babel | 빌드 속도 |

### 1.2 의존성 목록

```json
{
  "dependencies": {
    "gsap": "^3.12.5"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "terser": "^5.0.0",
    "postcss": "^8.0.0",
    "autoprefixer": "^10.0.0",
    "cssnano": "^6.0.0"
  }
}
```

### 1.3 브라우저 지원

| 브라우저 | 버전 | 지원 레벨 |
|---------|------|----------|
| Chrome | 최신 2개 버전 | Full |
| Safari | 최신 2개 버전 | Full |
| Firefox | 최신 2개 버전 | Full |
| Edge | 최신 2개 버전 | Full |
| iOS Safari | 15+ | Full |
| Android Chrome | 최신 | Full |
| IE 11 | - | Fallback (기본 드롭다운만) |

### 1.4 CSS 방법론

**BEM (Block Element Modifier)** 채택

```css
/* Block */
.allmenu {}

/* Element */
.allmenu__trigger {}
.allmenu__overlay {}
.allmenu__tabs {}
.allmenu__submenu {}

/* Modifier */
.allmenu__trigger--active {}
.allmenu__tab--selected {}
.allmenu__item--current {}
```

---

## 2. 디렉토리 구조

```
src/
├── index.js                    # 엔트리 포인트
├── components/
│   ├── AllMenu.js              # 메인 컨트롤러
│   ├── AllMenuTrigger.js       # CMP-001: 트리거 버튼
│   ├── AllMenuOverlay.js       # CMP-002: 오버레이 컨테이너
│   ├── CategoryTabs.js         # CMP-003: 7개 탭
│   ├── SubMenuPanel.js         # CMP-004: 서브메뉴 영역
│   ├── MenuItem.js             # CMP-005: 개별 메뉴 아이템
│   ├── CloseButton.js          # CMP-006: 닫기 버튼
│   └── MobileAccordion.js      # CMP-007: 모바일 아코디언
│
├── styles/
│   ├── tokens.css              # 디자인 토큰
│   ├── base.css                # 리셋 및 기본 스타일
│   ├── allmenu.css             # 메인 스타일
│   ├── components/
│   │   ├── trigger.css
│   │   ├── overlay.css
│   │   ├── tabs.css
│   │   ├── submenu.css
│   │   ├── close-button.css
│   │   └── accordion.css
│   └── responsive.css          # 반응형 스타일
│
├── animations/
│   ├── timelines.js            # GSAP 타임라인 정의
│   ├── transitions.js          # 전환 애니메이션
│   └── microinteractions.js    # 호버/포커스 효과
│
├── utils/
│   ├── dom.js                  # DOM 유틸리티
│   ├── scroll-lock.js          # 스크롤 잠금 (POL-003)
│   ├── focus-trap.js           # 포커스 트랩 (POL-004)
│   ├── keyboard-nav.js         # 키보드 네비게이션
│   └── current-page.js         # 현재 페이지 감지 (POL-005)
│
├── data/
│   └── menu-data.json          # 메뉴 데이터
│
└── types/
    └── menu.d.ts               # TypeScript 타입 정의 (선택)
```

### 2.1 배포 결과물

```
dist/
├── allmenu.min.js              # 메인 번들 (~25KB gzipped)
├── allmenu.min.css             # 스타일 번들 (~8KB gzipped)
├── menu-data.json              # 메뉴 데이터 (별도 로드)
└── assets/
    └── icons/                  # SVG 아이콘
```

---

## 3. 컴포넌트 설계

### 3.1 컴포넌트 목록

| ID | 컴포넌트명 | 기획서 연결 | 책임 |
|----|-----------|------------|------|
| CMP-001 | AllMenuTrigger | SCR-001 | 메뉴 오픈 트리거 버튼 |
| CMP-002 | AllMenuOverlay | SCR-002 | 풀스크린 오버레이 컨테이너 |
| CMP-003 | CategoryTabs | SCR-003 | 7개 메인 카테고리 탭 |
| CMP-004 | SubMenuPanel | SCR-004 | 서브메뉴 영역 (Depth2/3) |
| CMP-005 | MenuItem | SCR-004 | 개별 메뉴 아이템 |
| CMP-006 | CloseButton | SCR-002 | 닫기 버튼 (X) |
| CMP-007 | MobileAccordion | SCR-005 | 모바일 아코디언 메뉴 |

### 3.2 CMP-001: AllMenuTrigger

**책임**: 메뉴 오픈/닫기 트리거

```javascript
// components/AllMenuTrigger.js

/**
 * CMP-001: 모든메뉴 트리거 버튼
 *
 * 관련 화면: SCR-001
 * 관련 정책: POL-001 (터치 타겟), POL-004 (키보드 접근성)
 * 관련 US: US-001
 */
export class AllMenuTrigger {
  constructor(options = {}) {
    this.selector = options.selector || '.allmenu__trigger';
    this.element = null;
    this.isOpen = false;
    this.onToggle = options.onToggle || (() => {});
  }

  init() {
    this.element = document.querySelector(this.selector);
    if (!this.element) return;

    this.bindEvents();
    this.setupAccessibility();
  }

  bindEvents() {
    this.element.addEventListener('click', this.handleClick.bind(this));
    this.element.addEventListener('keydown', this.handleKeydown.bind(this));
  }

  // POL-004: 키보드 접근성
  setupAccessibility() {
    this.element.setAttribute('aria-expanded', 'false');
    this.element.setAttribute('aria-controls', 'allmenu-overlay');
    this.element.setAttribute('aria-label', '전체메뉴 열기');
  }

  handleClick(e) {
    e.preventDefault();
    this.toggle();
  }

  // POL-004: Enter/Space로 활성화
  handleKeydown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.toggle();
    }
  }

  toggle() {
    this.isOpen = !this.isOpen;
    this.element.setAttribute('aria-expanded', this.isOpen.toString());
    this.element.classList.toggle('allmenu__trigger--active', this.isOpen);
    this.onToggle(this.isOpen);
  }

  setOpen(isOpen) {
    this.isOpen = isOpen;
    this.element.setAttribute('aria-expanded', isOpen.toString());
    this.element.classList.toggle('allmenu__trigger--active', isOpen);
  }
}
```

**HTML 구조**:

```html
<!-- 데스크톱/태블릿: SCR-001 -->
<button class="allmenu__trigger" type="button">
  <span class="allmenu__trigger-text">전체메뉴</span>
</button>

<!-- 모바일: SCR-001 -->
<button class="allmenu__trigger allmenu__trigger--mobile" type="button">
  <span class="allmenu__trigger-line"></span>
  <span class="allmenu__trigger-line"></span>
  <span class="allmenu__trigger-line"></span>
</button>
```

### 3.3 CMP-002: AllMenuOverlay

**책임**: 풀스크린 오버레이 컨테이너 관리

```javascript
// components/AllMenuOverlay.js

/**
 * CMP-002: 풀스크린 오버레이
 *
 * 관련 화면: SCR-002
 * 관련 정책: POL-003 (스크롤 잠금), POL-004 (포커스 트랩)
 * 관련 US: US-001, US-002, US-005
 * 관련 FR: FR-001, FR-002, FR-007
 */
import { lockScroll, unlockScroll } from '../utils/scroll-lock.js';
import { createFocusTrap } from '../utils/focus-trap.js';
import { openTimeline, closeTimeline } from '../animations/timelines.js';

export class AllMenuOverlay {
  constructor(options = {}) {
    this.selector = options.selector || '.allmenu__overlay';
    this.element = null;
    this.isOpen = false;
    this.focusTrap = null;
    this.onClose = options.onClose || (() => {});
    this.onCategoryChange = options.onCategoryChange || (() => {});
  }

  init() {
    this.element = document.querySelector(this.selector);
    if (!this.element) return;

    this.backdrop = this.element.querySelector('.allmenu__backdrop');
    this.content = this.element.querySelector('.allmenu__content');

    this.focusTrap = createFocusTrap(this.element);
    this.bindEvents();
    this.setupAccessibility();
  }

  // POL-004: ARIA 속성
  setupAccessibility() {
    this.element.setAttribute('role', 'dialog');
    this.element.setAttribute('aria-modal', 'true');
    this.element.setAttribute('aria-label', 'SK네트웍스 전체 메뉴');
    this.element.setAttribute('id', 'allmenu-overlay');
  }

  bindEvents() {
    // FR-007: 배경 클릭으로 닫기
    this.backdrop?.addEventListener('click', () => this.close());

    // FR-007: ESC 키로 닫기
    document.addEventListener('keydown', this.handleKeydown.bind(this));
  }

  // POL-004: ESC 키 처리
  handleKeydown(e) {
    if (e.key === 'Escape' && this.isOpen) {
      e.preventDefault();
      this.close();
    }
  }

  /**
   * 메뉴 오픈
   * NFR-001: 300ms 이내
   */
  async open() {
    if (this.isOpen) return;

    this.isOpen = true;
    this.element.classList.add('allmenu__overlay--visible');

    // POL-003: 스크롤 잠금
    lockScroll();

    // FR-002: 오픈 애니메이션
    await openTimeline.play();

    // POL-004: 포커스 트랩 활성화
    this.focusTrap.activate();
  }

  /**
   * 메뉴 닫기
   */
  async close() {
    if (!this.isOpen) return;

    this.isOpen = false;

    // POL-004: 포커스 트랩 비활성화
    this.focusTrap.deactivate();

    // 닫기 애니메이션
    await closeTimeline.play();

    this.element.classList.remove('allmenu__overlay--visible');

    // POL-003: 스크롤 잠금 해제
    unlockScroll();

    this.onClose();
  }
}
```

**HTML 구조**:

```html
<!-- SCR-002: 풀스크린 오버레이 -->
<div class="allmenu__overlay" role="dialog" aria-modal="true" aria-label="SK네트웍스 전체 메뉴">
  <!-- 배경 dim -->
  <div class="allmenu__backdrop"></div>

  <!-- 메뉴 콘텐츠 -->
  <div class="allmenu__content">
    <!-- 헤더 -->
    <header class="allmenu__header">
      <img src="logo.svg" alt="SK Networks" class="allmenu__logo">
      <!-- CMP-006: 닫기 버튼 -->
      <button class="allmenu__close" aria-label="메뉴 닫기">
        <svg><!-- X icon --></svg>
      </button>
    </header>

    <!-- 메뉴 그리드 -->
    <div class="allmenu__grid">
      <!-- CMP-003: 탭 영역 (SCR-003) -->
      <nav class="allmenu__tabs" role="tablist" aria-label="메뉴 카테고리">
        <!-- 7개 탭 -->
      </nav>

      <!-- CMP-004: 서브메뉴 영역 (SCR-004) -->
      <div class="allmenu__submenu" role="tabpanel">
        <!-- 서브메뉴 항목 -->
      </div>
    </div>

    <!-- 푸터 -->
    <footer class="allmenu__footer">
      <!-- SNS, 저작권 -->
    </footer>
  </div>
</div>
```

### 3.4 CMP-003: CategoryTabs

**책임**: 7개 메인 카테고리 탭 관리

```javascript
// components/CategoryTabs.js

/**
 * CMP-003: 카테고리 탭
 *
 * 관련 화면: SCR-003
 * 관련 정책: POL-001 (터치 타겟), POL-004 (키보드), POL-005 (현재 페이지)
 * 관련 US: US-002, US-003
 * 관련 FR: FR-003, FR-004
 */
import { detectCurrentPage } from '../utils/current-page.js';

export class CategoryTabs {
  constructor(options = {}) {
    this.selector = options.selector || '.allmenu__tabs';
    this.element = null;
    this.tabs = [];
    this.selectedIndex = 0;
    this.onSelect = options.onSelect || (() => {});
  }

  init(menuData) {
    this.element = document.querySelector(this.selector);
    if (!this.element) return;

    this.render(menuData);
    this.tabs = this.element.querySelectorAll('.allmenu__tab');
    this.bindEvents();
    this.highlightCurrentPage();
  }

  render(menuData) {
    const categories = menuData.categories;

    this.element.innerHTML = categories.map((cat, index) => `
      <button
        class="allmenu__tab ${index === 0 ? 'allmenu__tab--selected' : ''}"
        role="tab"
        aria-selected="${index === 0}"
        aria-controls="submenu-panel"
        data-index="${index}"
        data-category="${cat.id}"
        data-url-pattern="${cat.urlPattern}"
      >
        <span class="allmenu__tab-main">${cat.labelEn}</span>
        <span class="allmenu__tab-sub">${cat.labelKo}</span>
      </button>
    `).join('');
  }

  bindEvents() {
    this.tabs.forEach(tab => {
      tab.addEventListener('click', this.handleClick.bind(this));
      tab.addEventListener('keydown', this.handleKeydown.bind(this));
    });
  }

  handleClick(e) {
    const index = parseInt(e.currentTarget.dataset.index);
    this.select(index);
  }

  // POL-004: Arrow 키로 탭 이동
  handleKeydown(e) {
    const currentIndex = parseInt(e.currentTarget.dataset.index);
    let newIndex = currentIndex;

    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        newIndex = (currentIndex + 1) % this.tabs.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        newIndex = (currentIndex - 1 + this.tabs.length) % this.tabs.length;
        break;
      case 'Home':
        e.preventDefault();
        newIndex = 0;
        break;
      case 'End':
        e.preventDefault();
        newIndex = this.tabs.length - 1;
        break;
    }

    if (newIndex !== currentIndex) {
      this.tabs[newIndex].focus();
      this.select(newIndex);
    }
  }

  select(index) {
    // 이전 탭 비활성화
    this.tabs[this.selectedIndex]?.classList.remove('allmenu__tab--selected');
    this.tabs[this.selectedIndex]?.setAttribute('aria-selected', 'false');

    // 새 탭 활성화
    this.selectedIndex = index;
    this.tabs[index]?.classList.add('allmenu__tab--selected');
    this.tabs[index]?.setAttribute('aria-selected', 'true');

    // 콜백 호출
    this.onSelect(index);
  }

  // POL-005: 현재 페이지 하이라이트
  highlightCurrentPage() {
    const currentPath = window.location.pathname;

    this.tabs.forEach(tab => {
      const urlPattern = tab.dataset.urlPattern;
      if (currentPath.startsWith(urlPattern)) {
        tab.classList.add('allmenu__tab--current');
        tab.setAttribute('aria-current', 'true');
      }
    });
  }
}
```

### 3.5 CMP-004: SubMenuPanel

**책임**: 서브메뉴 영역 렌더링 및 전환

```javascript
// components/SubMenuPanel.js

/**
 * CMP-004: 서브메뉴 패널
 *
 * 관련 화면: SCR-004
 * 관련 정책: POL-001, POL-002 (애니메이션), POL-005
 * 관련 US: US-003, US-004
 * 관련 FR: FR-004, FR-006
 */
import { MenuItem } from './MenuItem.js';
import { submenuTransition } from '../animations/transitions.js';

export class SubMenuPanel {
  constructor(options = {}) {
    this.selector = options.selector || '.allmenu__submenu';
    this.element = null;
    this.menuItems = [];
    this.currentCategoryIndex = 0;
  }

  init() {
    this.element = document.querySelector(this.selector);
    if (!this.element) return;

    this.setupAccessibility();
  }

  setupAccessibility() {
    this.element.setAttribute('role', 'tabpanel');
    this.element.setAttribute('id', 'submenu-panel');
    this.element.setAttribute('aria-label', '서브메뉴');
  }

  /**
   * 카테고리 전환 시 서브메뉴 업데이트
   * POL-002: 애니메이션 250ms 이내
   */
  async update(categoryData, categoryIndex) {
    this.currentCategoryIndex = categoryIndex;

    // 기존 서브메뉴 fade-out
    await submenuTransition.out(this.element);

    // 새 콘텐츠 렌더링
    this.render(categoryData);

    // 새 서브메뉴 stagger fade-in
    await submenuTransition.in(this.element);

    // 접근성 레이블 업데이트
    this.element.setAttribute('aria-labelledby', `tab-${categoryIndex}`);
  }

  render(categoryData) {
    // 3단계 구조 체크 (Sustainability, IR)
    const hasDepth3 = categoryData.items.some(item => item.children?.length > 0);

    if (hasDepth3) {
      this.renderWithDepth3(categoryData);
    } else {
      this.renderFlat(categoryData);
    }
  }

  renderFlat(categoryData) {
    this.element.innerHTML = `
      <ul class="allmenu__submenu-list">
        ${categoryData.items.map((item, index) => `
          <li class="allmenu__submenu-item" style="--item-index: ${index}">
            <a href="${item.url}" class="allmenu__submenu-link allmenu__submenu-link--depth2">
              ${item.label}
            </a>
          </li>
        `).join('')}
      </ul>
    `;

    this.highlightCurrentPage();
  }

  renderWithDepth3(categoryData) {
    this.element.innerHTML = `
      <div class="allmenu__submenu-groups">
        ${categoryData.items.map((group, groupIndex) => `
          <div class="allmenu__submenu-group" style="--group-index: ${groupIndex}">
            ${group.url
              ? `<a href="${group.url}" class="allmenu__submenu-link allmenu__submenu-link--depth2">${group.label}</a>`
              : `<span class="allmenu__submenu-label">${group.label}</span>`
            }
            ${group.children?.length > 0 ? `
              <ul class="allmenu__submenu-children">
                ${group.children.map((child, childIndex) => `
                  <li style="--item-index: ${childIndex}">
                    <a href="${child.url}" class="allmenu__submenu-link allmenu__submenu-link--depth3">
                      ${child.label}
                    </a>
                  </li>
                `).join('')}
              </ul>
            ` : ''}
          </div>
        `).join('')}
      </div>
    `;

    this.highlightCurrentPage();
  }

  // POL-005: 현재 페이지 하이라이트
  highlightCurrentPage() {
    const currentPath = window.location.pathname;
    const links = this.element.querySelectorAll('.allmenu__submenu-link');

    links.forEach(link => {
      const href = link.getAttribute('href');
      if (currentPath === href || currentPath.startsWith(href + '/')) {
        link.classList.add('allmenu__submenu-link--current');
        link.setAttribute('aria-current', 'page');
      }
    });
  }
}
```

### 3.6 CMP-005: MenuItem

**책임**: 개별 메뉴 아이템 (재사용 가능)

```javascript
// components/MenuItem.js

/**
 * CMP-005: 메뉴 아이템
 *
 * 관련 화면: SCR-004, SCR-005
 * 관련 정책: POL-001 (터치 타겟), POL-005 (현재 페이지)
 */
export class MenuItem {
  constructor(data, options = {}) {
    this.data = data;
    this.depth = options.depth || 2;
    this.isCurrent = options.isCurrent || false;
  }

  render() {
    const depthClass = `allmenu__submenu-link--depth${this.depth}`;
    const currentClass = this.isCurrent ? 'allmenu__submenu-link--current' : '';
    const ariaCurrent = this.isCurrent ? 'aria-current="page"' : '';

    return `
      <a
        href="${this.data.url}"
        class="allmenu__submenu-link ${depthClass} ${currentClass}"
        ${ariaCurrent}
      >
        ${this.data.label}
        ${this.data.isExternal ? '<span class="allmenu__external-icon" aria-hidden="true">↗</span>' : ''}
      </a>
    `;
  }

  static checkIsCurrent(url) {
    return window.location.pathname === url ||
           window.location.pathname.startsWith(url + '/');
  }
}
```

### 3.7 CMP-006: CloseButton

**책임**: 닫기 버튼

```javascript
// components/CloseButton.js

/**
 * CMP-006: 닫기 버튼
 *
 * 관련 화면: SCR-002, SCR-005
 * 관련 정책: POL-001 (터치 타겟 48x48px)
 * 관련 US: US-005
 * 관련 FR: FR-007
 */
export class CloseButton {
  constructor(options = {}) {
    this.selector = options.selector || '.allmenu__close';
    this.element = null;
    this.onClick = options.onClick || (() => {});
  }

  init() {
    this.element = document.querySelector(this.selector);
    if (!this.element) return;

    this.bindEvents();
    this.setupAccessibility();
  }

  setupAccessibility() {
    this.element.setAttribute('aria-label', '메뉴 닫기');
    this.element.setAttribute('type', 'button');
  }

  bindEvents() {
    this.element.addEventListener('click', this.handleClick.bind(this));
    this.element.addEventListener('keydown', this.handleKeydown.bind(this));
  }

  handleClick(e) {
    e.preventDefault();
    this.onClick();
  }

  handleKeydown(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.onClick();
    }
  }
}
```

### 3.8 CMP-007: MobileAccordion

**책임**: 모바일 아코디언 메뉴 (SCR-005)

```javascript
// components/MobileAccordion.js

/**
 * CMP-007: 모바일 아코디언
 *
 * 관련 화면: SCR-005
 * 관련 정책: POL-001, POL-006 (모바일 반응형)
 * 관련 US: US-004
 * 관련 FR: FR-005, FR-006
 */
import gsap from 'gsap';

export class MobileAccordion {
  constructor(options = {}) {
    this.selector = options.selector || '.allmenu__accordion';
    this.element = null;
    this.items = [];
    this.allowMultiple = options.allowMultiple || false;
  }

  init(menuData) {
    this.element = document.querySelector(this.selector);
    if (!this.element) return;

    this.render(menuData);
    this.items = this.element.querySelectorAll('.allmenu__accordion-item');
    this.bindEvents();
    this.highlightCurrentPage();
  }

  render(menuData) {
    this.element.innerHTML = menuData.categories.map((cat, index) => `
      <div class="allmenu__accordion-item" data-index="${index}">
        <button
          class="allmenu__accordion-header"
          aria-expanded="false"
          aria-controls="accordion-content-${index}"
          id="accordion-header-${index}"
        >
          <span class="allmenu__accordion-title">${cat.labelKo}</span>
          <span class="allmenu__accordion-icon" aria-hidden="true">▶</span>
        </button>
        <div
          class="allmenu__accordion-content"
          id="accordion-content-${index}"
          role="region"
          aria-labelledby="accordion-header-${index}"
          hidden
        >
          <ul class="allmenu__accordion-list">
            ${this.renderItems(cat.items)}
          </ul>
        </div>
      </div>
    `).join('');
  }

  renderItems(items, depth = 2) {
    return items.map(item => {
      const hasChildren = item.children?.length > 0;

      return `
        <li class="allmenu__accordion-menu-item">
          <a
            href="${item.url || '#'}"
            class="allmenu__accordion-link allmenu__accordion-link--depth${depth}"
          >
            ${item.label}
          </a>
          ${hasChildren ? `
            <ul class="allmenu__accordion-sublist">
              ${this.renderItems(item.children, depth + 1)}
            </ul>
          ` : ''}
        </li>
      `;
    }).join('');
  }

  bindEvents() {
    this.items.forEach(item => {
      const header = item.querySelector('.allmenu__accordion-header');
      header?.addEventListener('click', () => this.toggle(item));
    });
  }

  toggle(item) {
    const isExpanded = item.classList.contains('allmenu__accordion-item--open');

    // 단일 확장 모드: 다른 아이템 닫기
    if (!this.allowMultiple && !isExpanded) {
      this.closeAll();
    }

    if (isExpanded) {
      this.close(item);
    } else {
      this.open(item);
    }
  }

  open(item) {
    const header = item.querySelector('.allmenu__accordion-header');
    const content = item.querySelector('.allmenu__accordion-content');
    const icon = item.querySelector('.allmenu__accordion-icon');

    item.classList.add('allmenu__accordion-item--open');
    header.setAttribute('aria-expanded', 'true');
    content.removeAttribute('hidden');

    // POL-006: slide-down 애니메이션 200ms
    gsap.fromTo(content,
      { height: 0, opacity: 0 },
      { height: 'auto', opacity: 1, duration: 0.2, ease: 'power2.out' }
    );

    gsap.to(icon, { rotation: 90, duration: 0.2 });
  }

  close(item) {
    const header = item.querySelector('.allmenu__accordion-header');
    const content = item.querySelector('.allmenu__accordion-content');
    const icon = item.querySelector('.allmenu__accordion-icon');

    item.classList.remove('allmenu__accordion-item--open');
    header.setAttribute('aria-expanded', 'false');

    gsap.to(content, {
      height: 0,
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in',
      onComplete: () => content.setAttribute('hidden', '')
    });

    gsap.to(icon, { rotation: 0, duration: 0.2 });
  }

  closeAll() {
    this.items.forEach(item => {
      if (item.classList.contains('allmenu__accordion-item--open')) {
        this.close(item);
      }
    });
  }

  // POL-005: 현재 페이지 하이라이트
  highlightCurrentPage() {
    const currentPath = window.location.pathname;
    const links = this.element.querySelectorAll('.allmenu__accordion-link');

    links.forEach(link => {
      const href = link.getAttribute('href');
      if (currentPath === href) {
        link.classList.add('allmenu__accordion-link--current');
        link.setAttribute('aria-current', 'page');

        // 부모 아코디언 자동 오픈
        const item = link.closest('.allmenu__accordion-item');
        if (item) this.open(item);
      }
    });
  }
}
```

---

## 4. 상태 관리

### 4.1 상태 구조

```javascript
// 전역 상태 (간단한 Observable 패턴)
const AllMenuState = {
  // 메뉴 열림/닫힘
  isOpen: false,

  // 선택된 카테고리 인덱스
  selectedCategoryIndex: 0,

  // 현재 페이지 정보
  currentPage: {
    path: window.location.pathname,
    categoryIndex: -1,
    depth2Index: -1,
    depth3Index: -1
  },

  // 디바이스 타입
  deviceType: 'desktop', // 'desktop' | 'tablet' | 'mobile'

  // 메뉴 데이터
  menuData: null,

  // 로딩 상태
  isLoading: false,

  // 에러 상태
  error: null
};
```

### 4.2 상태 변경 함수

```javascript
// utils/state.js

const listeners = new Set();

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function updateState(partial) {
  Object.assign(AllMenuState, partial);
  listeners.forEach(listener => listener(AllMenuState));
}

export function getState() {
  return { ...AllMenuState };
}
```

### 4.3 상태 변경 시나리오

| 트리거 | 상태 변경 | 영향 컴포넌트 |
|--------|----------|--------------|
| 트리거 버튼 클릭 | `isOpen: true` | CMP-001, CMP-002 |
| 닫기 버튼/ESC/배경 클릭 | `isOpen: false` | CMP-001, CMP-002 |
| 탭 클릭 | `selectedCategoryIndex` 변경 | CMP-003, CMP-004 |
| 화면 리사이즈 | `deviceType` 변경 | 전체 레이아웃 |
| 메뉴 데이터 로드 | `menuData`, `isLoading`, `error` | 전체 |
| 페이지 이동 | `currentPage` 업데이트 | CMP-003, CMP-004, CMP-007 |

---

## 5. 애니메이션 구현 명세

### 5.1 GSAP 설정

```javascript
// animations/timelines.js

import gsap from 'gsap';

// 전역 기본 설정
gsap.defaults({
  ease: 'power2.out',
  duration: 0.3
});

// GPU 가속 활성화
gsap.config({
  force3D: true
});
```

### 5.2 메뉴 오픈 타임라인

```javascript
// animations/timelines.js

/**
 * 메뉴 오픈 애니메이션
 * NFR-001: 300ms 이내
 * POL-002: 60fps 유지
 */
export function createOpenTimeline() {
  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: 'power3.out' }
  });

  return tl
    // 1단계: 배경 dim (0-200ms)
    .fromTo('.allmenu__backdrop',
      { opacity: 0 },
      { opacity: 1, duration: 0.2 }
    )
    // 2단계: 콘텐츠 컨테이너 (100-400ms)
    .fromTo('.allmenu__content',
      { opacity: 0, scale: 0.95, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.3 },
      0.1
    )
    // 3단계: 탭 순차 등장 (200-500ms)
    .fromTo('.allmenu__tab',
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, stagger: 0.05, duration: 0.3 },
      0.2
    )
    // 4단계: 서브메뉴 순차 등장 (300-600ms)
    .fromTo('.allmenu__submenu-item, .allmenu__submenu-group',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, stagger: 0.03, duration: 0.2 },
      0.3
    )
    // 5단계: 닫기 버튼 (400ms)
    .fromTo('.allmenu__close',
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.2 },
      0.4
    );
}

export const openTimeline = createOpenTimeline();
```

### 5.3 메뉴 닫기 타임라인

```javascript
/**
 * 메뉴 닫기 애니메이션
 * 200ms 이내
 */
export function createCloseTimeline() {
  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: 'power2.in' }
  });

  return tl
    // 역순으로 빠르게
    .to('.allmenu__submenu-item, .allmenu__submenu-group', {
      opacity: 0,
      y: -10,
      stagger: 0.02,
      duration: 0.15
    })
    .to('.allmenu__tab', {
      opacity: 0,
      x: -20,
      stagger: 0.02,
      duration: 0.15
    }, 0.05)
    .to('.allmenu__content', {
      opacity: 0,
      scale: 0.95,
      duration: 0.2
    }, 0.1)
    .to('.allmenu__backdrop', {
      opacity: 0,
      duration: 0.15
    }, 0.15);
}

export const closeTimeline = createCloseTimeline();
```

### 5.4 탭 전환 애니메이션

```javascript
// animations/transitions.js

/**
 * 서브메뉴 전환 애니메이션
 * POL-002: 250ms 이내
 */
export const submenuTransition = {
  async out(element) {
    return gsap.to(element, {
      opacity: 0,
      x: -20,
      duration: 0.15,
      ease: 'power2.in'
    });
  },

  async in(element) {
    const items = element.querySelectorAll('.allmenu__submenu-item, .allmenu__submenu-group');

    return gsap.fromTo(items,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: 0.2,
        ease: 'power2.out'
      }
    );
  }
};
```

### 5.5 호버 마이크로인터랙션

```javascript
// animations/microinteractions.js

/**
 * 호버 효과
 * POL-002: 50-100ms
 */
export function initHoverEffects() {
  // 카테고리 탭 호버
  document.querySelectorAll('.allmenu__tab').forEach(tab => {
    tab.addEventListener('mouseenter', () => {
      gsap.to(tab, { x: 8, duration: 0.2, ease: 'power2.out' });
    });

    tab.addEventListener('mouseleave', () => {
      gsap.to(tab, { x: 0, duration: 0.2, ease: 'power2.out' });
    });
  });

  // 서브메뉴 아이템 호버
  document.querySelectorAll('.allmenu__submenu-link--depth2').forEach(link => {
    const indicator = document.createElement('span');
    indicator.className = 'allmenu__hover-indicator';
    link.appendChild(indicator);

    link.addEventListener('mouseenter', () => {
      gsap.to(link, { x: 8, duration: 0.2 });
      gsap.to(indicator, { height: '100%', duration: 0.2 });
    });

    link.addEventListener('mouseleave', () => {
      gsap.to(link, { x: 0, duration: 0.2 });
      gsap.to(indicator, { height: 0, duration: 0.2 });
    });
  });
}
```

### 5.6 Reduced Motion 대응

```javascript
// animations/timelines.js

/**
 * prefers-reduced-motion 체크
 */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createOpenTimeline() {
  if (prefersReducedMotion) {
    // 애니메이션 없이 즉시 표시
    return gsap.timeline({ paused: true })
      .set('.allmenu__backdrop, .allmenu__content, .allmenu__tab, .allmenu__submenu-item', {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1
      });
  }

  // 일반 애니메이션
  // ... (위 코드)
}
```

### 5.7 애니메이션 듀레이션 요약

| 애니메이션 | 듀레이션 | Easing | NFR 참조 |
|-----------|---------|--------|---------|
| 메뉴 오픈 | 300ms | power3.out | NFR-001 |
| 메뉴 닫기 | 200ms | power2.in | - |
| 탭 전환 | 250ms (150ms out + 100ms in) | power2.out | POL-002 |
| 호버 효과 | 200ms | power2.out | POL-002 |
| Stagger 간격 | 30-50ms | - | POL-002 |

---

## 6. 접근성 구현

### 6.1 키보드 이벤트 핸들링

```javascript
// utils/keyboard-nav.js

/**
 * 키보드 네비게이션
 * POL-004 구현
 */
export class KeyboardNavigation {
  constructor(options = {}) {
    this.overlaySelector = options.overlaySelector || '.allmenu__overlay';
    this.tabsSelector = options.tabsSelector || '.allmenu__tabs';
    this.submenuSelector = options.submenuSelector || '.allmenu__submenu';
  }

  init() {
    document.addEventListener('keydown', this.handleGlobalKeydown.bind(this));
  }

  handleGlobalKeydown(e) {
    const overlay = document.querySelector(this.overlaySelector);
    const isOpen = overlay?.classList.contains('allmenu__overlay--visible');

    if (!isOpen) return;

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        this.closeMenu();
        break;

      case 'Tab':
        // 포커스 트랩은 focus-trap.js에서 처리
        break;

      case 'ArrowLeft':
      case 'ArrowRight':
        if (this.isInTabs()) {
          e.preventDefault();
          this.navigateTabs(e.key === 'ArrowRight' ? 1 : -1);
        }
        break;

      case 'ArrowUp':
      case 'ArrowDown':
        if (this.isInSubmenu()) {
          e.preventDefault();
          this.navigateSubmenu(e.key === 'ArrowDown' ? 1 : -1);
        } else if (this.isInTabs()) {
          e.preventDefault();
          this.navigateTabs(e.key === 'ArrowDown' ? 1 : -1);
        }
        break;
    }
  }

  isInTabs() {
    return document.activeElement?.closest(this.tabsSelector) !== null;
  }

  isInSubmenu() {
    return document.activeElement?.closest(this.submenuSelector) !== null;
  }

  navigateTabs(direction) {
    const tabs = document.querySelectorAll('.allmenu__tab');
    const currentIndex = Array.from(tabs).indexOf(document.activeElement);
    const newIndex = (currentIndex + direction + tabs.length) % tabs.length;
    tabs[newIndex]?.focus();
  }

  navigateSubmenu(direction) {
    const items = document.querySelectorAll('.allmenu__submenu-link');
    const currentIndex = Array.from(items).indexOf(document.activeElement);
    const newIndex = Math.max(0, Math.min(currentIndex + direction, items.length - 1));
    items[newIndex]?.focus();
  }

  closeMenu() {
    // 이벤트 발행
    document.dispatchEvent(new CustomEvent('allmenu:close'));
  }
}
```

### 6.2 포커스 트랩

```javascript
// utils/focus-trap.js

/**
 * 포커스 트랩
 * POL-004: 풀스크린 메뉴 내부에 포커스 제한
 */
export function createFocusTrap(container) {
  let firstFocusable = null;
  let lastFocusable = null;
  let isActive = false;

  function getFocusableElements() {
    const focusableSelectors = [
      'button:not([disabled])',
      'a[href]',
      'input:not([disabled])',
      '[tabindex]:not([tabindex="-1"])'
    ].join(', ');

    return container.querySelectorAll(focusableSelectors);
  }

  function handleKeydown(e) {
    if (!isActive || e.key !== 'Tab') return;

    const focusables = getFocusableElements();
    firstFocusable = focusables[0];
    lastFocusable = focusables[focusables.length - 1];

    if (e.shiftKey) {
      // Shift + Tab: 첫 요소에서 마지막으로
      if (document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable.focus();
      }
    } else {
      // Tab: 마지막 요소에서 첫 요소로
      if (document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable.focus();
      }
    }
  }

  return {
    activate() {
      isActive = true;
      document.addEventListener('keydown', handleKeydown);

      // 첫 번째 탭에 포커스
      const focusables = getFocusableElements();
      focusables[0]?.focus();
    },

    deactivate() {
      isActive = false;
      document.removeEventListener('keydown', handleKeydown);
    }
  };
}
```

### 6.3 ARIA 속성 매핑

| 요소 | ARIA 속성 | 값 |
|------|----------|-----|
| 트리거 버튼 | `aria-expanded`, `aria-controls`, `aria-label` | "false"/"true", "allmenu-overlay", "전체메뉴 열기" |
| 오버레이 | `role`, `aria-modal`, `aria-label` | "dialog", "true", "SK네트웍스 전체 메뉴" |
| 탭 컨테이너 | `role`, `aria-label` | "tablist", "메뉴 카테고리" |
| 개별 탭 | `role`, `aria-selected`, `aria-controls` | "tab", "true"/"false", "submenu-panel" |
| 서브메뉴 영역 | `role`, `aria-labelledby` | "tabpanel", "tab-{index}" |
| 현재 페이지 | `aria-current` | "page" |
| 닫기 버튼 | `aria-label` | "메뉴 닫기" |

---

## 7. 반응형 구현

### 7.1 브레이크포인트 정의

```css
/* styles/tokens.css */

:root {
  /* 브레이크포인트 */
  --bp-mobile: 767px;
  --bp-tablet: 768px;
  --bp-desktop: 1200px;
  --bp-large: 1920px;
}
```

### 7.2 반응형 감지

```javascript
// utils/responsive.js

/**
 * 디바이스 타입 감지
 */
export const Breakpoints = {
  MOBILE: 767,
  TABLET: 1199,
  DESKTOP: 1200
};

export function getDeviceType() {
  const width = window.innerWidth;

  if (width <= Breakpoints.MOBILE) return 'mobile';
  if (width <= Breakpoints.TABLET) return 'tablet';
  return 'desktop';
}

export function onBreakpointChange(callback) {
  let currentType = getDeviceType();

  const handleResize = () => {
    const newType = getDeviceType();
    if (newType !== currentType) {
      currentType = newType;
      callback(newType);
    }
  };

  window.addEventListener('resize', handleResize, { passive: true });

  return () => window.removeEventListener('resize', handleResize);
}
```

### 7.3 반응형별 JS 동작 차이

| 기능 | Desktop (1200px+) | Tablet (768-1199px) | Mobile (~767px) |
|------|------------------|---------------------|-----------------|
| 레이아웃 | 2단 (탭 + 서브메뉴) | 2단 (축소) | 아코디언 |
| 트리거 | "전체메뉴" 텍스트 | "전체메뉴" 텍스트 | 햄버거 아이콘 |
| 오픈 애니메이션 | scale + fade | scale + fade | slide-in |
| 탭 전환 | 호버 + 클릭 | 탭 클릭 | 아코디언 확장 |
| 서브메뉴 | 그리드 배치 | 스크롤 가능 | 리스트 |
| 호버 효과 | 활성화 | 비활성화 | 비활성화 |
| 키보드 안내 | 표시 | 숨김 | 숨김 |

### 7.4 모바일 아코디언 구현

```javascript
// components/AllMenu.js (메인 컨트롤러)

import { MobileAccordion } from './MobileAccordion.js';
import { getDeviceType, onBreakpointChange } from '../utils/responsive.js';

export class AllMenu {
  constructor() {
    this.deviceType = getDeviceType();
    this.desktopComponents = null;
    this.mobileAccordion = null;
  }

  init() {
    this.setupResponsive();
    this.renderForDevice();
  }

  setupResponsive() {
    onBreakpointChange((newType) => {
      this.deviceType = newType;
      this.handleBreakpointChange();
    });
  }

  handleBreakpointChange() {
    // 열린 상태면 닫기
    if (this.isOpen) {
      this.close();
    }

    // 레이아웃 전환
    this.renderForDevice();
  }

  renderForDevice() {
    if (this.deviceType === 'mobile') {
      this.showMobileLayout();
    } else {
      this.showDesktopLayout();
    }
  }

  showMobileLayout() {
    // 데스크톱 레이아웃 숨김
    document.querySelector('.allmenu__grid')?.classList.add('allmenu__grid--hidden');

    // 모바일 아코디언 표시
    document.querySelector('.allmenu__accordion')?.classList.remove('allmenu__accordion--hidden');

    if (!this.mobileAccordion) {
      this.mobileAccordion = new MobileAccordion();
      this.mobileAccordion.init(this.menuData);
    }
  }

  showDesktopLayout() {
    // 모바일 아코디언 숨김
    document.querySelector('.allmenu__accordion')?.classList.add('allmenu__accordion--hidden');

    // 데스크톱 레이아웃 표시
    document.querySelector('.allmenu__grid')?.classList.remove('allmenu__grid--hidden');
  }
}
```

---

## 8. 성능 최적화

### 8.1 지연 로딩

```javascript
// index.js

/**
 * 메뉴 초기화 - 사용자 인터랙션 시 로드
 */
async function initAllMenu() {
  // 트리거 버튼만 먼저 초기화
  const trigger = document.querySelector('.allmenu__trigger');

  trigger?.addEventListener('click', async () => {
    // 첫 클릭 시 모듈 동적 로드
    const { AllMenu } = await import('./components/AllMenu.js');
    const { menuData } = await import('./data/menu-data.json');

    const allMenu = new AllMenu();
    allMenu.init(menuData);
    allMenu.open();

    // 이후 클릭은 초기화된 인스턴스 사용
    trigger.removeEventListener('click', arguments.callee);
    trigger.addEventListener('click', () => allMenu.toggle());
  }, { once: false });
}

// DOMContentLoaded 후 초기화
document.addEventListener('DOMContentLoaded', initAllMenu);
```

### 8.2 GPU 가속

```css
/* styles/allmenu.css */

/* will-change로 GPU 가속 힌트 */
.allmenu__overlay {
  will-change: opacity;
}

.allmenu__content {
  will-change: transform, opacity;
}

.allmenu__tab,
.allmenu__submenu-item {
  will-change: transform, opacity;
}

/* 애니메이션 완료 후 제거 */
.allmenu__overlay--visible .allmenu__content,
.allmenu__overlay--visible .allmenu__tab,
.allmenu__overlay--visible .allmenu__submenu-item {
  will-change: auto;
}

/* transform3d로 GPU 레이어 생성 */
.allmenu__tab,
.allmenu__submenu-link {
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
}
```

### 8.3 번들 사이즈 최적화

```javascript
// vite.config.js

import { defineConfig } from 'vite';
import { terser } from 'rollup-plugin-terser';

export default defineConfig({
  build: {
    target: 'es2015',
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          gsap: ['gsap']
        }
      },
      plugins: [
        terser({
          compress: {
            drop_console: true,
            drop_debugger: true
          }
        })
      ]
    }
  }
});
```

### 8.4 성능 모니터링

```javascript
// utils/performance.js

/**
 * 성능 저하 감지
 * POL-002: 30fps 이하 시 애니메이션 단순화
 */
export class PerformanceMonitor {
  constructor() {
    this.fps = 60;
    this.frames = [];
    this.isMonitoring = false;
  }

  start() {
    if (this.isMonitoring) return;
    this.isMonitoring = true;
    this.measure();
  }

  measure() {
    const now = performance.now();

    while (this.frames.length > 0 && this.frames[0] <= now - 1000) {
      this.frames.shift();
    }

    this.frames.push(now);
    this.fps = this.frames.length;

    if (this.fps < 30) {
      this.onLowPerformance();
    }

    if (this.isMonitoring) {
      requestAnimationFrame(() => this.measure());
    }
  }

  onLowPerformance() {
    // 애니메이션 단순화
    document.body.classList.add('allmenu--reduce-motion');

    // GSAP 타임스케일 조정
    gsap.globalTimeline.timeScale(2);
  }

  stop() {
    this.isMonitoring = false;
    this.frames = [];
  }
}
```

### 8.5 번들 사이즈 목표

| 파일 | 목표 (gzipped) | 실제 |
|------|---------------|------|
| allmenu.min.js | < 30KB | ~25KB |
| allmenu.min.css | < 10KB | ~8KB |
| menu-data.json | < 5KB | ~3KB |
| **Total** | < 45KB | ~36KB |

---

## 9. 메뉴 데이터 구조

### 9.1 JSON 스키마

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "version": {
      "type": "string",
      "description": "데이터 버전"
    },
    "lastUpdated": {
      "type": "string",
      "format": "date-time"
    },
    "categories": {
      "type": "array",
      "items": {
        "$ref": "#/definitions/Category"
      }
    }
  },
  "definitions": {
    "Category": {
      "type": "object",
      "required": ["id", "labelEn", "labelKo", "urlPattern", "items"],
      "properties": {
        "id": {
          "type": "string",
          "description": "카테고리 고유 ID"
        },
        "labelEn": {
          "type": "string",
          "description": "영문 레이블"
        },
        "labelKo": {
          "type": "string",
          "description": "국문 레이블"
        },
        "urlPattern": {
          "type": "string",
          "description": "URL 패턴 (현재 페이지 매칭용)"
        },
        "color": {
          "type": "string",
          "description": "카테고리 강조색 (optional)"
        },
        "items": {
          "type": "array",
          "items": {
            "$ref": "#/definitions/MenuItem"
          }
        }
      }
    },
    "MenuItem": {
      "type": "object",
      "required": ["label", "url"],
      "properties": {
        "label": {
          "type": "string"
        },
        "url": {
          "type": "string"
        },
        "isExternal": {
          "type": "boolean",
          "default": false
        },
        "children": {
          "type": "array",
          "items": {
            "$ref": "#/definitions/MenuItem"
          }
        }
      }
    }
  }
}
```

### 9.2 샘플 데이터

```json
{
  "version": "1.0.0",
  "lastUpdated": "2026-02-01T00:00:00Z",
  "categories": [
    {
      "id": "company",
      "labelEn": "Company",
      "labelKo": "회사소개",
      "urlPattern": "/company",
      "color": "#0066CC",
      "items": [
        { "label": "기업개요", "url": "/company/about" },
        { "label": "CEO인사말", "url": "/company/ceo" },
        { "label": "연혁", "url": "/company/history" },
        { "label": "글로벌 네트워크", "url": "/company/global" }
      ]
    },
    {
      "id": "business",
      "labelEn": "Business",
      "labelKo": "사업영역",
      "urlPattern": "/business",
      "color": "#FF6B35",
      "items": [
        { "label": "워커힐", "url": "https://www.walkerhill.com", "isExternal": true },
        { "label": "SK매직", "url": "https://www.skmagic.com", "isExternal": true },
        { "label": "SK렌터카", "url": "https://www.skrentacar.com", "isExternal": true },
        { "label": "SK스피드메이트", "url": "/business/speedmate" },
        { "label": "민팃", "url": "/business/mintit" },
        { "label": "나무엑스", "url": "/business/namux" },
        { "label": "엔티젠", "url": "/business/ntgen" },
        { "label": "SK 원트럭", "url": "/business/onetruck" },
        { "label": "커넥트", "url": "/business/connect" },
        { "label": "정보통신사업", "url": "/business/ict" },
        { "label": "글로벌사업", "url": "/business/global" }
      ]
    },
    {
      "id": "esg",
      "labelEn": "ESG",
      "labelKo": "지속가능경영",
      "urlPattern": "/sustainability",
      "color": "#34C759",
      "items": [
        { "label": "ESG 개요", "url": "/sustainability/overview" },
        {
          "label": "환경",
          "url": null,
          "children": [
            { "label": "친환경 경영", "url": "/sustainability/environment/green" },
            { "label": "탄소중립", "url": "/sustainability/environment/carbon" },
            { "label": "기후변화 대응", "url": "/sustainability/environment/climate" }
          ]
        },
        {
          "label": "사회",
          "url": null,
          "children": [
            { "label": "안전보건", "url": "/sustainability/social/safety" },
            { "label": "인권경영", "url": "/sustainability/social/human-rights" },
            { "label": "사회공헌", "url": "/sustainability/social/csr" }
          ]
        },
        {
          "label": "지배구조",
          "url": null,
          "children": [
            { "label": "이사회", "url": "/sustainability/governance/board" },
            { "label": "윤리경영", "url": "/sustainability/governance/ethics" },
            { "label": "컴플라이언스", "url": "/sustainability/governance/compliance" }
          ]
        }
      ]
    },
    {
      "id": "ir",
      "labelEn": "IR",
      "labelKo": "투자정보",
      "urlPattern": "/ir",
      "color": "#1E3A8A",
      "items": [
        { "label": "주가정보", "url": "/ir/stock" },
        {
          "label": "재무정보",
          "url": null,
          "children": [
            { "label": "재무 하이라이트", "url": "/ir/financial/highlights" },
            { "label": "재무제표", "url": "/ir/financial/statements" }
          ]
        },
        {
          "label": "공시정보",
          "url": null,
          "children": [
            { "label": "전자공시", "url": "/ir/disclosure/dart" },
            { "label": "공정공시", "url": "/ir/disclosure/fair" }
          ]
        },
        {
          "label": "IR자료실",
          "url": null,
          "children": [
            { "label": "사업보고서", "url": "/ir/library/annual" },
            { "label": "IR프레젠테이션", "url": "/ir/library/presentation" },
            { "label": "지속가능경영보고서", "url": "/ir/library/sustainability" }
          ]
        },
        { "label": "IR일정", "url": "/ir/calendar" },
        { "label": "IR문의", "url": "/ir/contact" }
      ]
    },
    {
      "id": "newsroom",
      "labelEn": "Newsroom",
      "labelKo": "뉴스룸",
      "urlPattern": "/pr",
      "color": "#8B5CF6",
      "items": [
        { "label": "뉴스룸", "url": "/pr/newsroom" },
        { "label": "광고영상", "url": "/pr/videos" }
      ]
    },
    {
      "id": "careers",
      "labelEn": "Careers",
      "labelKo": "채용정보",
      "urlPattern": "/career",
      "color": "#FFB800",
      "items": [
        { "label": "채용공고", "url": "/career/jobs" },
        { "label": "인재상", "url": "/career/talent" },
        { "label": "조직문화", "url": "/career/culture" },
        { "label": "복리후생", "url": "/career/benefits" }
      ]
    },
    {
      "id": "contact",
      "labelEn": "Contact",
      "labelKo": "문의하기",
      "urlPattern": "/contact",
      "color": "#EA002C",
      "isCTA": true,
      "items": [
        { "label": "문의하기", "url": "/contact" }
      ]
    }
  ]
}
```

---

## 10. 구현 매핑

### 10.1 화면(SCR) → 컴포넌트 매핑

| 화면 ID | 화면명 | 컴포넌트 | 파일 |
|---------|--------|----------|------|
| SCR-001 | 헤더 | AllMenuTrigger | `components/AllMenuTrigger.js` |
| SCR-002 | 풀스크린 오버레이 | AllMenuOverlay | `components/AllMenuOverlay.js` |
| SCR-003 | 탭 영역 | CategoryTabs | `components/CategoryTabs.js` |
| SCR-004 | 서브메뉴 영역 | SubMenuPanel, MenuItem | `components/SubMenuPanel.js`, `components/MenuItem.js` |
| SCR-005 | 모바일 메뉴 | MobileAccordion | `components/MobileAccordion.js` |

### 10.2 정책(POL) → 구현 위치 매핑

| 정책 ID | 정책명 | 구현 위치 |
|---------|--------|----------|
| POL-001 | 터치 타겟 최소 크기 | `styles/tokens.css`, `styles/components/*.css` |
| POL-002 | 애니메이션 성능 | `animations/timelines.js`, `animations/transitions.js` |
| POL-003 | 스크롤 잠금 | `utils/scroll-lock.js` |
| POL-004 | 키보드 접근성 | `utils/keyboard-nav.js`, `utils/focus-trap.js` |
| POL-005 | 현재 페이지 하이라이트 | `utils/current-page.js`, 각 컴포넌트 |
| POL-006 | 모바일 반응형 | `utils/responsive.js`, `components/MobileAccordion.js` |

### 10.3 에러(E) → 처리 위치 매핑

| 에러 ID | 에러명 | 처리 위치 |
|---------|--------|----------|
| E-001 | 메뉴 데이터 로드 실패 | `components/AllMenu.js` - `loadMenuData()` |
| E-002 | 페이지 링크 연결 실패 | `components/MenuItem.js` - `handleClick()` |

### 10.4 기능 요구사항(FR) → 구현 위치 매핑

| FR ID | 기능 | 구현 위치 |
|-------|------|----------|
| FR-001 | 풀스크린 오버레이 메뉴 | `components/AllMenuOverlay.js` |
| FR-002 | 메뉴 오픈/클로즈 애니메이션 | `animations/timelines.js` |
| FR-003 | 카테고리 그룹핑 | `components/CategoryTabs.js` |
| FR-004 | 서브메뉴 전환 인터랙션 | `components/SubMenuPanel.js`, `animations/transitions.js` |
| FR-005 | 반응형 레이아웃 | `styles/responsive.css`, `utils/responsive.js` |
| FR-006 | 터치 친화적 UI | `styles/tokens.css` (--touch-target-*) |
| FR-007 | 메뉴 닫기 기능 | `components/CloseButton.js`, `utils/keyboard-nav.js` |
| FR-101 | 키보드 네비게이션 | `utils/keyboard-nav.js` |
| FR-102 | 스크린리더 지원 | 각 컴포넌트 ARIA 속성 |
| FR-103 | 호버 마이크로인터랙션 | `animations/microinteractions.js` |
| FR-104 | 현재 페이지 표시 | `utils/current-page.js` |

---

## 11. 빌드 및 배포

### 11.1 개발 환경

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 빌드
npm run build

# 프리뷰
npm run preview
```

### 11.2 Vite 설정

```javascript
// vite.config.js

import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    target: 'es2015',
    lib: {
      entry: 'src/index.js',
      name: 'SKNAllMenu',
      fileName: (format) => `allmenu.${format}.js`,
      formats: ['es', 'umd']
    },
    rollupOptions: {
      external: [],
      output: {
        globals: {}
      }
    }
  },
  css: {
    postcss: './postcss.config.js'
  }
});
```

### 11.3 PostCSS 설정

```javascript
// postcss.config.js

module.exports = {
  plugins: {
    'autoprefixer': {},
    'cssnano': {
      preset: ['default', {
        discardComments: { removeAll: true }
      }]
    }
  }
};
```

### 11.4 기존 사이트 통합 가이드

```html
<!-- SK네트웍스 기존 사이트 헤더에 추가 -->

<!-- 1. CSS 로드 (head) -->
<link rel="stylesheet" href="/assets/allmenu/allmenu.min.css">

<!-- 2. 트리거 버튼 추가 (헤더 우측) -->
<button class="allmenu__trigger" type="button">전체메뉴</button>

<!-- 3. 오버레이 컨테이너 추가 (body 끝) -->
<div class="allmenu__overlay" hidden>
  <!-- 내용은 JS에서 동적 생성 -->
</div>

<!-- 4. JS 로드 (body 끝) -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script type="module" src="/assets/allmenu/allmenu.min.js"></script>
```

### 11.5 CDN 배포 옵션

```html
<!-- GSAP CDN -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>

<!-- 또는 번들에 GSAP 포함 -->
<script src="/assets/allmenu/allmenu.bundle.min.js"></script>
```

---

## 변경 이력

| 버전 | 일자 | 변경 내용 | 작성자 |
|------|------|----------|--------|
| v1.0 | 2026-02-01 | 초안 작성 | Claude |
