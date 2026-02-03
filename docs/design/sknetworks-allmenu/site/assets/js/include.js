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
