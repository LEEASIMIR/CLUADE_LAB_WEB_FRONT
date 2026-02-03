/**
 * SK Networks - Component Include System
 * 헤더, 푸터, 올메뉴 공통 컴포넌트 로드
 */
(function() {
    'use strict';

    // 현재 페이지의 depth 계산 (site 폴더 기준)
    function getBasePath() {
        const path = window.location.pathname;
        // site 폴더 이후의 경로에서 슬래시 개수 계산
        const siteIndex = path.indexOf('/site/');
        if (siteIndex === -1) {
            // 로컬 파일 시스템이나 다른 경로인 경우
            const segments = path.split('/').filter(s => s && !s.includes('.html'));
            // HTML 파일이 있는 폴더까지의 depth
            const htmlFile = path.split('/').pop();
            const depth = segments.length - (htmlFile && htmlFile.includes('.html') ? 0 : 0);

            // 간단한 방식: 현재 파일 위치 기준
            if (path.includes('/ir/financial/') ||
                path.includes('/ir/library/') ||
                path.includes('/ir/disclosure/') ||
                path.includes('/sustainability/environment/') ||
                path.includes('/sustainability/social/') ||
                path.includes('/sustainability/governance/')) {
                return '../../';
            } else if (path.includes('/business/') ||
                       path.includes('/company/') ||
                       path.includes('/career/') ||
                       path.includes('/contact/') ||
                       path.includes('/ir/') ||
                       path.includes('/pr/') ||
                       path.includes('/sustainability/')) {
                return '../';
            }
            return '';
        }

        const afterSite = path.substring(siteIndex + 6); // '/site/' 이후
        const slashCount = (afterSite.match(/\//g) || []).length;
        return '../'.repeat(slashCount);
    }

    const basePath = getBasePath();

    // 링크 경로 업데이트
    function updateLinks(container) {
        const links = container.querySelectorAll('[data-link]');
        links.forEach(link => {
            const dataLink = link.getAttribute('data-link');
            if (dataLink === 'index') {
                link.href = basePath + 'index.html';
            } else {
                link.href = basePath + dataLink + '.html';
            }
        });
    }

    // 컴포넌트 로드 함수
    function loadComponent(elementId, componentPath, callback) {
        const element = document.getElementById(elementId);
        if (!element) return Promise.resolve();

        // 절대 경로 사용 (외부 접속 호환)
        const fullPath = '/' + componentPath;
        return fetch(fullPath)
            .then(response => {
                if (!response.ok) throw new Error('Component not found: ' + componentPath);
                return response.text();
            })
            .then(html => {
                element.innerHTML = html;
                updateLinks(element);
                if (callback) callback(element);
            })
            .catch(error => {
                console.error('Failed to load component:', error);
            });
    }

    // 헤더 초기화
    function initHeader(container) {
        const header = container.querySelector('.global-header');
        if (!header) return;

        // 다크 모드 클래스가 있는지 확인 (data 속성으로 전달)
        const placeholder = document.getElementById('header-placeholder');
        if (placeholder && placeholder.dataset.dark === 'true') {
            header.classList.add('header--dark');
        }

        // 스크롤 이벤트는 각 페이지에서 별도 처리
    }

    // DOMContentLoaded 시 컴포넌트 로드
    document.addEventListener('DOMContentLoaded', function() {
        const headerPromise = document.getElementById('header-placeholder')
            ? loadComponent('header-placeholder', 'components/header.html', initHeader)
            : Promise.resolve();

        const footerPromise = document.getElementById('footer-placeholder')
            ? loadComponent('footer-placeholder', 'components/footer.html')
            : Promise.resolve();

        const allmenuPromise = document.getElementById('allmenu-placeholder')
            ? loadComponent('allmenu-placeholder', 'components/allmenu.html')
            : Promise.resolve();

        // 모든 컴포넌트 로드 완료 후 allmenu 초기화
        Promise.all([headerPromise, footerPromise, allmenuPromise]).then(function() {
            // innerHTML 완료 후 약간의 지연을 두고 초기화
            setTimeout(function() {
                if (typeof window.initAllMenuSystem === 'function') {
                    window.initAllMenuSystem();
                }
                document.dispatchEvent(new CustomEvent('componentsLoaded'));
            }, 100);
        });
    });

    // 전역 함수로 basePath 노출 (다른 스크립트에서 사용 가능)
    window.getComponentBasePath = getBasePath;
})();
/**
 * SK Networks - Common JavaScript
 * 
 * 공통 기능 (헤더 스크롤, 현재 페이지 하이라이트 등)
 */

// Header scroll effect
function initHeaderScroll() {
    const header = document.querySelector('.global-header');
    if (!header) return;
    
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// Highlight current page in navigation
function highlightCurrentPage() {
    const currentPath = window.location.pathname;
    
    // Main nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href && currentPath.startsWith(href) && href !== '/') {
            link.classList.add('active');
        } else if (href === '/' && currentPath === '/') {
            link.classList.add('active');
        }
    });
    
    // Side nav links
    document.querySelectorAll('.side-nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (href && currentPath.endsWith(href.replace('.html', '')))) {
            link.classList.add('active');
        }
    });
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Initialize all common functionality
document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    highlightCurrentPage();
    initSmoothScroll();
});
/**
 * SK Networks AllMenu - Integrated JavaScript
 * 
 * 풀스크린 전체 메뉴 기능
 * GSAP 애니메이션 포함
 */

// Menu Data
const menuData = {
    version: "1.0.0",
    categories: [
        {
            id: "company",
            labelEn: "Company",
            labelKo: "회사소개",
            urlPattern: "/company",
            color: "#0066CC",
            items: [
                { label: "기업개요", url: "company/about.html" },
                { label: "CEO인사말", url: "company/ceo.html" },
                { label: "연혁", url: "company/history.html" },
                { label: "글로벌 네트워크", url: "company/global.html" }
            ]
        },
        {
            id: "business",
            labelEn: "Business",
            labelKo: "사업영역",
            urlPattern: "/business",
            color: "#FF6B35",
            items: [
                { label: "워커힐", url: "https://www.walkerhill.com", isExternal: true },
                { label: "SK매직", url: "https://www.skmagic.com", isExternal: true },
                { label: "SK렌터카", url: "https://www.skrentacar.com", isExternal: true },
                { label: "SK스피드메이트", url: "business/speedmate.html" },
                { label: "민팃", url: "business/mintit.html" },
                { label: "나무엑스", url: "business/namux.html" },
                { label: "엔티젠", url: "business/ntgen.html" },
                { label: "SK 원트럭", url: "business/onetruck.html" },
                { label: "커넥트", url: "business/connect.html" },
                { label: "정보통신사업", url: "business/ict.html" },
                { label: "글로벌사업", url: "business/global.html" }
            ]
        },
        {
            id: "esg",
            labelEn: "ESG",
            labelKo: "지속가능경영",
            urlPattern: "/sustainability",
            color: "#34C759",
            items: [
                { label: "ESG 개요", url: "sustainability/overview.html" },
                {
                    label: "환경",
                    url: null,
                    children: [
                        { label: "친환경 경영", url: "sustainability/environment/green.html" },
                        { label: "탄소중립", url: "sustainability/environment/carbon.html" },
                        { label: "기후변화 대응", url: "sustainability/environment/climate.html" }
                    ]
                },
                {
                    label: "사회",
                    url: null,
                    children: [
                        { label: "안전보건", url: "sustainability/social/safety.html" },
                        { label: "인권경영", url: "sustainability/social/human-rights.html" },
                        { label: "사회공헌", url: "sustainability/social/csr.html" }
                    ]
                },
                {
                    label: "지배구조",
                    url: null,
                    children: [
                        { label: "이사회", url: "sustainability/governance/board.html" },
                        { label: "윤리경영", url: "sustainability/governance/ethics.html" },
                        { label: "컴플라이언스", url: "sustainability/governance/compliance.html" }
                    ]
                }
            ]
        },
        {
            id: "ir",
            labelEn: "IR",
            labelKo: "투자정보",
            urlPattern: "/ir",
            color: "#1E3A8A",
            items: [
                { label: "주가정보", url: "ir/stock.html" },
                {
                    label: "재무정보",
                    url: null,
                    children: [
                        { label: "재무 하이라이트", url: "ir/financial/highlights.html" },
                        { label: "재무제표", url: "ir/financial/statements.html" }
                    ]
                },
                {
                    label: "공시정보",
                    url: null,
                    children: [
                        { label: "전자공시", url: "ir/disclosure/dart.html" },
                        { label: "공정공시", url: "ir/disclosure/fair.html" }
                    ]
                },
                {
                    label: "IR자료실",
                    url: null,
                    children: [
                        { label: "사업보고서", url: "ir/library/annual.html" },
                        { label: "IR프레젠테이션", url: "ir/library/presentation.html" },
                        { label: "지속가능경영보고서", url: "ir/library/sustainability.html" }
                    ]
                },
                { label: "IR일정", url: "ir/calendar.html" },
                { label: "IR문의", url: "ir/contact.html" }
            ]
        },
        {
            id: "newsroom",
            labelEn: "Newsroom",
            labelKo: "뉴스룸",
            urlPattern: "/pr",
            color: "#8B5CF6",
            items: [
                { label: "뉴스룸", url: "pr/newsroom.html" },
                { label: "광고영상", url: "pr/videos.html" }
            ]
        },
        {
            id: "careers",
            labelEn: "Careers",
            labelKo: "채용정보",
            urlPattern: "/career",
            color: "#FFB800",
            items: [
                { label: "채용공고", url: "career/jobs.html" },
                { label: "인재상", url: "career/talent.html" },
                { label: "조직문화", url: "career/culture.html" },
                { label: "복리후생", url: "career/benefits.html" }
            ]
        },
        {
            id: "contact",
            labelEn: "Contact",
            labelKo: "문의하기",
            urlPattern: "/contact",
            color: "#EA002C",
            isCTA: true,
            items: [
                { label: "문의하기", url: "contact/index.html" }
            ]
        }
    ]
};

/**
 * AllMenu Class
 */
class AllMenu {
    constructor() {
        this.overlay = document.querySelector('.allmenu__overlay');
        this.trigger = document.querySelector('.allmenu-trigger');
        this.closeBtn = document.querySelector('.allmenu__close');
        this.backdrop = document.querySelector('.allmenu__backdrop');
        this.tabs = document.querySelector('.allmenu__tabs');
        this.submenu = document.querySelector('.allmenu__submenu');
        this.accordion = document.querySelector('.allmenu__accordion');
        
        this.isOpen = false;
        this.selectedIndex = 0;
        this.isMobile = window.innerWidth <= 767;
        this.basePath = this.getBasePath();
        
        this.init();
    }
    
    getBasePath() {
        // include.js와 동일한 로직 사용
        if (typeof window.getComponentBasePath === 'function') {
            return window.getComponentBasePath();
        }

        // Fallback: 직접 계산
        const path = window.location.pathname;

        // 2-depth 폴더 (ir/financial, ir/library, ir/disclosure, sustainability/environment 등)
        if (path.includes('/ir/financial/') ||
            path.includes('/ir/library/') ||
            path.includes('/ir/disclosure/') ||
            path.includes('/sustainability/environment/') ||
            path.includes('/sustainability/social/') ||
            path.includes('/sustainability/governance/')) {
            return '../../';
        }

        // 1-depth 폴더
        if (path.includes('/company/') || path.includes('/business/') ||
            path.includes('/pr/') || path.includes('/contact/') ||
            path.includes('/sustainability/') || path.includes('/ir/') ||
            path.includes('/career/')) {
            return '../';
        }

        return '';
    }
    
    init() {
        if (!this.overlay) return;
        
        this.renderTabs();
        this.renderSubmenu(menuData.categories[0]);
        this.renderAccordion();
        this.bindEvents();
        this.updateLayout();
        this.highlightCurrentPage();
    }
    
    renderTabs() {
        if (!this.tabs) return;
        
        this.tabs.innerHTML = menuData.categories.map((cat, index) => `
            <button
                class="allmenu__tab ${index === 0 ? 'allmenu__tab--selected' : ''}"
                role="tab"
                aria-selected="${index === 0}"
                data-index="${index}"
                style="--category-color: ${cat.color}"
            >
                <span class="allmenu__tab-main">${cat.labelEn}</span>
                <span class="allmenu__tab-sub">${cat.labelKo}</span>
                ${cat.isCTA ? '<span class="allmenu__tab-cta-indicator"></span>' : ''}
            </button>
        `).join('');
    }
    
    renderSubmenu(category) {
        if (!this.submenu) return;
        
        const hasDepth3 = category.items.some(item => item.children?.length > 0);
        
        if (hasDepth3) {
            this.submenu.innerHTML = `
                <div class="allmenu__submenu-groups">
                    ${category.items.map((group, i) => `
                        <div class="allmenu__submenu-group" style="--group-index: ${i}">
                            ${group.url 
                                ? `<a href="${this.basePath}${group.url}" class="allmenu__submenu-link allmenu__submenu-link--depth2" ${group.isExternal ? 'target="_blank" rel="noopener"' : ''}>${group.label}${group.isExternal ? ' <span class="allmenu__external-icon">&#8599;</span>' : ''}</a>`
                                : `<span class="allmenu__submenu-label">${group.label}</span>`
                            }
                            ${group.children ? `
                                <ul class="allmenu__submenu-children">
                                    ${group.children.map((child, j) => `
                                        <li style="--item-index: ${j}">
                                            <a href="${this.basePath}${child.url}" class="allmenu__submenu-link allmenu__submenu-link--depth3">${child.label}</a>
                                        </li>
                                    `).join('')}
                                </ul>
                            ` : ''}
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            this.submenu.innerHTML = `
                <ul class="allmenu__submenu-list">
                    ${category.items.map((item, i) => `
                        <li class="allmenu__submenu-item" style="--item-index: ${i}">
                            <a href="${this.basePath}${item.url}" class="allmenu__submenu-link allmenu__submenu-link--depth2" ${item.isExternal ? 'target="_blank" rel="noopener"' : ''}>
                                ${item.label}${item.isExternal ? ' <span class="allmenu__external-icon">&#8599;</span>' : ''}
                            </a>
                        </li>
                    `).join('')}
                </ul>
            `;
        }
    }
    
    renderAccordion() {
        if (!this.accordion) return;
        
        this.accordion.innerHTML = menuData.categories.map((cat, index) => `
            <div class="allmenu__accordion-item" data-index="${index}">
                <button class="allmenu__accordion-header" aria-expanded="false">
                    <span class="allmenu__accordion-title">
                        <span class="allmenu__accordion-title-en">${cat.labelEn}</span>
                        <span class="allmenu__accordion-title-ko">${cat.labelKo}</span>
                    </span>
                    <span class="allmenu__accordion-icon">
                        <svg viewBox="0 0 24 24" width="16" height="16">
                            <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" fill="none"/>
                        </svg>
                    </span>
                </button>
                <div class="allmenu__accordion-content" hidden>
                    <ul class="allmenu__accordion-list">
                        ${this.renderAccordionItems(cat.items)}
                    </ul>
                </div>
            </div>
        `).join('');
    }
    
    renderAccordionItems(items, depth = 2) {
        return items.map(item => `
            <li class="allmenu__accordion-menu-item">
                ${item.url 
                    ? `<a href="${this.basePath}${item.url}" class="allmenu__accordion-link allmenu__accordion-link--depth${depth}" ${item.isExternal ? 'target="_blank" rel="noopener"' : ''}>
                        ${item.label}${item.isExternal ? ' <span class="allmenu__external-icon">&#8599;</span>' : ''}
                    </a>`
                    : `<span class="allmenu__accordion-label">${item.label}</span>`
                }
                ${item.children ? `
                    <ul class="allmenu__accordion-sublist">
                        ${this.renderAccordionItems(item.children, depth + 1)}
                    </ul>
                ` : ''}
            </li>
        `).join('');
    }
    
    highlightCurrentPage() {
        const currentPath = window.location.pathname;
        
        // Find and highlight current category tab
        menuData.categories.forEach((cat, index) => {
            if (currentPath.includes(cat.urlPattern)) {
                const tab = this.tabs?.querySelectorAll('.allmenu__tab')[index];
                if (tab) {
                    tab.classList.add('allmenu__tab--current');
                }
            }
        });
        
        // Highlight current submenu link
        this.overlay?.querySelectorAll('.allmenu__submenu-link, .allmenu__accordion-link').forEach(link => {
            const href = link.getAttribute('href');
            if (href && currentPath.includes(href.replace('.html', '').replace('../', ''))) {
                link.classList.add('allmenu__submenu-link--current', 'allmenu__accordion-link--current');
            }
        });
    }
    
    bindEvents() {
        // Trigger click - use event delegation on document for dynamically loaded components
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('.allmenu-trigger');
            if (trigger && !this.isOpen) {
                e.preventDefault();
                e.stopPropagation();
                this.trigger = trigger;
                this.open();
            }
        });

        // Close button - use event delegation for reliability
        // This ensures the close button works even if DOM is modified
        document.addEventListener('click', (e) => {
            const closeBtn = e.target.closest('.allmenu__close');
            if (closeBtn && this.isOpen) {
                e.preventDefault();
                e.stopPropagation();
                this.close();
            }
        });

        // Backdrop click - use event delegation
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('allmenu__backdrop') && this.isOpen) {
                this.close();
            }
        });

        // ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
        
        // Tab click
        this.tabs?.addEventListener('click', (e) => {
            const tab = e.target.closest('.allmenu__tab');
            if (tab) {
                const index = parseInt(tab.dataset.index);
                this.selectTab(index);
            }
        });
        
        // Accordion click
        this.accordion?.addEventListener('click', (e) => {
            const header = e.target.closest('.allmenu__accordion-header');
            if (header) {
                const item = header.closest('.allmenu__accordion-item');
                this.toggleAccordion(item);
            }
        });
        
        // Resize
        window.addEventListener('resize', () => {
            const wasMobile = this.isMobile;
            this.isMobile = window.innerWidth <= 767;
            
            if (wasMobile !== this.isMobile) {
                this.updateLayout();
            }
        });
    }
    
    updateLayout() {
        const grid = document.querySelector('.allmenu__grid');
        
        if (this.isMobile) {
            grid?.classList.add('allmenu__grid--hidden');
            this.accordion?.classList.remove('allmenu__accordion--hidden');
        } else {
            grid?.classList.remove('allmenu__grid--hidden');
            this.accordion?.classList.add('allmenu__accordion--hidden');
        }
    }
    
    selectTab(index) {
        const tabs = this.tabs?.querySelectorAll('.allmenu__tab');
        if (!tabs) return;
        
        // Deselect previous tab
        tabs[this.selectedIndex]?.classList.remove('allmenu__tab--selected');
        tabs[this.selectedIndex]?.setAttribute('aria-selected', 'false');
        
        // Select new tab
        this.selectedIndex = index;
        tabs[index]?.classList.add('allmenu__tab--selected');
        tabs[index]?.setAttribute('aria-selected', 'true');
        
        // Update submenu with animation
        if (typeof gsap !== 'undefined') {
            gsap.to(this.submenu, {
                opacity: 0,
                x: -20,
                duration: 0.15,
                onComplete: () => {
                    this.renderSubmenu(menuData.categories[index]);
                    this.highlightCurrentPage();
                    gsap.fromTo(this.submenu.children,
                        { opacity: 0, y: 10 },
                        { opacity: 1, y: 0, stagger: 0.03, duration: 0.2 }
                    );
                    gsap.to(this.submenu, { opacity: 1, x: 0, duration: 0.01 });
                }
            });
        } else {
            this.renderSubmenu(menuData.categories[index]);
            this.highlightCurrentPage();
        }
    }
    
    toggleAccordion(item) {
        if (!item) return;
        
        const isOpen = item.classList.contains('allmenu__accordion-item--open');
        const content = item.querySelector('.allmenu__accordion-content');
        const icon = item.querySelector('.allmenu__accordion-icon');
        const header = item.querySelector('.allmenu__accordion-header');
        
        if (isOpen) {
            item.classList.remove('allmenu__accordion-item--open');
            header?.setAttribute('aria-expanded', 'false');
            
            if (typeof gsap !== 'undefined') {
                gsap.to(content, {
                    height: 0,
                    opacity: 0,
                    duration: 0.2,
                    onComplete: () => content.hidden = true
                });
                gsap.to(icon, { rotation: 0, duration: 0.2 });
            } else {
                content.hidden = true;
            }
        } else {
            // Close other items
            this.accordion?.querySelectorAll('.allmenu__accordion-item--open').forEach(openItem => {
                if (openItem !== item) {
                    const openContent = openItem.querySelector('.allmenu__accordion-content');
                    const openIcon = openItem.querySelector('.allmenu__accordion-icon');
                    const openHeader = openItem.querySelector('.allmenu__accordion-header');
                    openItem.classList.remove('allmenu__accordion-item--open');
                    openHeader?.setAttribute('aria-expanded', 'false');
                    
                    if (typeof gsap !== 'undefined') {
                        gsap.to(openContent, { height: 0, opacity: 0, duration: 0.2, onComplete: () => openContent.hidden = true });
                        gsap.to(openIcon, { rotation: 0, duration: 0.2 });
                    } else {
                        openContent.hidden = true;
                    }
                }
            });
            
            item.classList.add('allmenu__accordion-item--open');
            header?.setAttribute('aria-expanded', 'true');
            content.hidden = false;
            
            if (typeof gsap !== 'undefined') {
                gsap.fromTo(content, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.2 });
                gsap.to(icon, { rotation: 90, duration: 0.2 });
            }
        }
    }
    
    open() {
        if (this.isOpen || !this.overlay) {
            return;
        }
        this.isOpen = true;

        // Lock scroll
        document.body.classList.add('allmenu-scroll-locked');

        // Show overlay - 먼저 visibility만 활성화 (CSS 애니메이션 방지)
        this.overlay.hidden = false;
        // pointer-events만 활성화, opacity/transform은 GSAP가 제어
        this.overlay.style.visibility = 'visible';
        this.overlay.style.pointerEvents = 'auto';

        this.trigger?.classList.add('active');
        this.trigger?.setAttribute('aria-expanded', 'true');

        // Animation - GSAP가 모든 애니메이션 제어
        if (typeof gsap !== 'undefined') {
            // overlay 내부 요소들을 직접 참조
            const backdrop = this.overlay.querySelector('.allmenu__backdrop');
            const content = this.overlay.querySelector('.allmenu__content');
            const tabs = this.overlay.querySelectorAll('.allmenu__tab');
            const submenuItems = this.overlay.querySelectorAll('.allmenu__submenu-item, .allmenu__submenu-group');
            const closeBtn = this.overlay.querySelector('.allmenu__close');

            const tl = gsap.timeline({
                onComplete: () => {
                    // 애니메이션 완료 후 CSS 클래스 추가 (최종 상태 보장)
                    this.overlay.classList.add('allmenu__overlay--visible');
                }
            });

            // overlay 자체도 애니메이션
            tl.fromTo(this.overlay, { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0);

            if (backdrop) {
                tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0);
            }
            if (content) {
                // 모바일: x 슬라이드 애니메이션 (CSS translateX와 일치)
                // 데스크톱: scale + y 애니메이션
                if (this.isMobile) {
                    tl.fromTo(content, { opacity: 0, x: '100%' }, { opacity: 1, x: 0, duration: 0.3 }, 0.1);
                } else {
                    tl.fromTo(content, { opacity: 0, scale: 0.95, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 0.3 }, 0.1);
                }
            }
            if (tabs.length > 0) {
                tl.fromTo(tabs, { opacity: 0, x: -30 }, { opacity: 1, x: 0, stagger: 0.05, duration: 0.3 }, 0.2);
            }
            if (submenuItems.length > 0) {
                tl.fromTo(submenuItems, { opacity: 0, y: 10 }, { opacity: 1, y: 0, stagger: 0.03, duration: 0.2 }, 0.3);
            }
            if (closeBtn) {
                tl.fromTo(closeBtn, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.2 }, 0.4);
            }
        } else {
            // gsap 없으면 즉시 표시 (CSS fallback)
            this.overlay.classList.add('allmenu__overlay--visible');
        }

        // Focus management
        setTimeout(() => {
            this.tabs?.querySelector('.allmenu__tab')?.focus();
        }, 400);
    }
    
    close() {
        if (!this.isOpen || !this.overlay) return;
        this.isOpen = false;

        const cleanup = () => {
            this.overlay.classList.remove('allmenu__overlay--visible');
            this.overlay.style.visibility = '';
            this.overlay.style.pointerEvents = '';
            this.overlay.style.opacity = '';
            this.overlay.hidden = true;
            document.body.classList.remove('allmenu-scroll-locked');
        };

        // Animation - GSAP가 모든 애니메이션 제어
        if (typeof gsap !== 'undefined') {
            const backdrop = this.overlay.querySelector('.allmenu__backdrop');
            const content = this.overlay.querySelector('.allmenu__content');
            const tabs = this.overlay.querySelectorAll('.allmenu__tab');
            const submenuItems = this.overlay.querySelectorAll('.allmenu__submenu-item, .allmenu__submenu-group');

            const tl = gsap.timeline({ onComplete: cleanup });

            if (submenuItems.length > 0) {
                tl.to(submenuItems, { opacity: 0, y: -10, stagger: 0.02, duration: 0.15 }, 0);
            }
            if (tabs.length > 0) {
                tl.to(tabs, { opacity: 0, x: -20, stagger: 0.02, duration: 0.15 }, 0.05);
            }
            if (content) {
                // 모바일: x 슬라이드 아웃 애니메이션
                // 데스크톱: scale 애니메이션
                if (this.isMobile) {
                    tl.to(content, { opacity: 0, x: '100%', duration: 0.2 }, 0.1);
                } else {
                    tl.to(content, { opacity: 0, scale: 0.95, duration: 0.2 }, 0.1);
                }
            }
            if (backdrop) {
                tl.to(backdrop, { opacity: 0, duration: 0.15 }, 0.15);
            }
            tl.to(this.overlay, { opacity: 0, duration: 0.1 }, 0.2);
        } else {
            cleanup();
        }

        this.trigger?.classList.remove('active');
        this.trigger?.setAttribute('aria-expanded', 'false');
        this.trigger?.focus();
    }
}

// AllMenu 초기화 함수 (컴포넌트 로드 후 호출 가능)
function initAllMenuSystem() {
    if (window.allMenu) {
        // 이미 초기화됨
        return;
    }

    // trigger가 DOM에 있는지 확인
    const trigger = document.querySelector('.allmenu-trigger');
    const overlay = document.querySelector('.allmenu__overlay');

    if (!trigger || !overlay) {
        // 동적 로드 대기 후 재시도
        setTimeout(initAllMenuSystem, 100);
        return;
    }

    window.allMenu = new AllMenu();
}

// 전역으로 노출
window.initAllMenuSystem = initAllMenuSystem;
