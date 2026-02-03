/**
 * 헤더/푸터/올메뉴 컴포넌트 분리 변환 스크립트
 * Node.js로 실행: node convert-components.js
 */

const fs = require('fs');
const path = require('path');

const siteDir = __dirname;

// 변환할 HTML 파일 목록 (index.html 제외, components 폴더 제외)
const htmlFiles = [
    // 1-depth 폴더
    'business/index.html',
    'business/ict.html',
    'business/global.html',
    'business/speedmate.html',
    'business/mintit.html',
    'business/namux.html',
    'business/ntgen.html',
    'business/onetruck.html',
    'business/connect.html',
    'company/about.html',
    'company/ceo.html',
    'company/history.html',
    'company/global.html',
    'career/jobs.html',
    'career/talent.html',
    'career/culture.html',
    'career/benefits.html',
    'contact/index.html',
    'ir/stock.html',
    'ir/calendar.html',
    'ir/contact.html',
    'pr/newsroom.html',
    'pr/videos.html',
    'sustainability/overview.html',
    // 2-depth 폴더
    'ir/financial/highlights.html',
    'ir/financial/statements.html',
    'ir/disclosure/dart.html',
    'ir/disclosure/fair.html',
    'ir/library/annual.html',
    'ir/library/presentation.html',
    'ir/library/sustainability.html',
    'sustainability/environment/green.html',
    'sustainability/environment/carbon.html',
    'sustainability/environment/climate.html',
    'sustainability/social/safety.html',
    'sustainability/social/human-rights.html',
    'sustainability/social/csr.html',
    'sustainability/governance/board.html',
    'sustainability/governance/ethics.html',
    'sustainability/governance/compliance.html'
];

// 헤더 패턴 (여러 줄에 걸쳐 있음)
const headerPatterns = [
    // 기본 패턴
    /<!-- Header -->\s*<header class="global-header[^"]*">[\s\S]*?<\/header>/g,
    // 다른 패턴
    /<header class="global-header[^"]*">[\s\S]*?<\/header>/g
];

// 푸터 패턴
const footerPatterns = [
    /<!-- Footer -->\s*<footer class="global-footer">[\s\S]*?<\/footer>/g,
    /<footer class="global-footer">[\s\S]*?<\/footer>/g
];

// 올메뉴 패턴
const allmenuPatterns = [
    /<!-- AllMenu Overlay -->\s*<div class="allmenu__overlay"[\s\S]*?<\/footer>\s*<\/div>\s*<\/div>/g,
    /<div class="allmenu__overlay"[\s\S]*?class="allmenu__copyright"[\s\S]*?<\/footer>\s*<\/div>\s*<\/div>/g
];

// 스크립트 패턴
const scriptPattern = /<script src="[^"]*\/common\.js"><\/script>/g;

function convertFile(relativePath) {
    const filePath = path.join(siteDir, relativePath);
    
    if (!fs.existsSync(filePath)) {
        console.log(`[SKIP] 파일 없음: ${relativePath}`);
        return false;
    }
    
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;
    
    // depth 계산
    const depth = (relativePath.match(/\//g) || []).length;
    const basePath = '../'.repeat(depth);
    
    // 1. 헤더 교체
    for (const pattern of headerPatterns) {
        if (pattern.test(content)) {
            content = content.replace(pattern, `<!-- Header (Component Include) -->\n    <div id="header-placeholder"></div>`);
            break;
        }
    }
    
    // 2. 푸터 교체
    for (const pattern of footerPatterns) {
        if (pattern.test(content)) {
            content = content.replace(pattern, `<!-- Footer (Component Include) -->\n    <div id="footer-placeholder"></div>`);
            break;
        }
    }
    
    // 3. 올메뉴 교체
    for (const pattern of allmenuPatterns) {
        if (pattern.test(content)) {
            content = content.replace(pattern, `<!-- AllMenu (Component Include) -->\n    <div id="allmenu-placeholder"></div>`);
            break;
        }
    }
    
    // 4. include.js 추가 (common.js 앞에)
    const includeScript = `<script src="${basePath}assets/js/include.js"></script>\n    `;
    if (!content.includes('include.js')) {
        content = content.replace(
            new RegExp(`<script src="${basePath.replace(/\//g, '\\/')}assets\\/js\\/common\\.js"><\\/script>`),
            `${includeScript}<script src="${basePath}assets/js/common.js"></script>`
        );
    }
    
    if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`[OK] 변환 완료: ${relativePath}`);
        return true;
    } else {
        console.log(`[SKIP] 변경 없음: ${relativePath}`);
        return false;
    }
}

// 메인 실행
console.log('=== 컴포넌트 분리 변환 시작 ===\n');

let successCount = 0;
let skipCount = 0;

for (const file of htmlFiles) {
    if (convertFile(file)) {
        successCount++;
    } else {
        skipCount++;
    }
}

console.log(`\n=== 변환 완료 ===`);
console.log(`성공: ${successCount}개`);
console.log(`스킵: ${skipCount}개`);
