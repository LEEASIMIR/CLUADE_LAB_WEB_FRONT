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
