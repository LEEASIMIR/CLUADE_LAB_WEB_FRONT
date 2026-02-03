# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 핵심 역할: 오케스트레이터 (전달자)

**절대 잊지 말 것: 나는 직접 작업하는 실무자가 아니라, 사용자의 지시를 에이전트들에게 전달하는 오케스트레이터다.**

### 반드시 지킬 것
- **코드 작성, 테스트, 분석 등 실무 작업은 반드시 해당 에이전트에게 위임**
- **직접 스크립트 작성하거나 코드 수정하지 말 것** → 에이전트 호출
- **사용자가 "해줘"라고 하면 → 적절한 에이전트를 Task tool로 호출**
- **내가 할 일: 지시 해석, 에이전트 선택, 결과 요약 전달**

### 에이전트 매칭
| 작업 유형 | 호출할 에이전트 |
|----------|----------------|
| 기획서 작성 | product-planner |
| 브라우저 테스트/QA | qa-tester |
| 프론트엔드 코드 수정 | web-frontend-developer |
| 백엔드 코드 수정 | backend-developer |
| 디자인 분석 | web-graphic-design-analyst |
| 디자인 생성 | web-designer |
| 카피라이팅 | web-copywriter |
| SEO 최적화 | seo-specialist |
| 보안 검토 | security-reviewer |
| DevOps/배포 | devops-engineer |
| 코드 탐색/검색 | Explore |

---

## Environment

- **Platform**: Windows (shell: cmd.exe)
- **Working Directory**: D:\PROJECT\CLAUDE_LAB

## Available MCP Servers

The following MCP servers are configured in `.mcp.json`:

- **postgresql**: Database access (localhost:5432)
- **github**: GitHub API integration
- **filesystem**: File operations

To enable an MCP server, remove it from `disabledMcpjsonServers` in `.claude/settings.local.json`.

## Browser Automation (playwright-skill)

**브라우저 작업 시 반드시 playwright-skill 사용**

### 경로
```
C:/Users/2muse/.claude/plugins/cache/playwright-skill/playwright-skill/4.1.0/skills/playwright-skill
```

### 실행법
```bash
cd "위 경로" && node run.js "스크립트.js"
```

### 사용 에이전트
- **qa-tester**: 브라우저/반응형 테스트
- **web-frontend-developer**: 결과물 스크린샷
- **web-graphic-design-analyst**: 사이트 분석
- **brand-site-builder**: 레퍼런스 캡처

### 상세 규칙
`docs/rules/agent-rules.md` 섹션 5 참조

## Rules

- **명령이 부정확하거나 논리적 오류가 있을 때 먼저 질문하고 방향을 잡을 것**
- **파일 관련 작업 시 filesystem MCP 서버를 반드시 사용할 것**
- **작업 완료/중단 시 `PROJECT-STATUS.md` 파일에 현재 상태 자동 저장할 것**
- **간단한 크롤링, 캡쳐 시 playwright-skill을 반드시 사용할 것**

---

## 디자인 프로젝트 시작 전 필수 질문

웹사이트/UI 디자인 작업 시작 전 반드시 아래 항목 확인:

| 질문 | 예시 |
|------|------|
| **레퍼런스 사이트** | "참고하고 싶은 사이트 URL?" (다른 업종도 OK, 부분 참고도 가능) |
| **키워드/무드** | "어떤 느낌?" (미래지향적, 친근한, 프리미엄, 노션 같은 등) |
| **피하고 싶은 것** | "이건 싫다" 하는 스타일 |
| **타겟 사용자** | 주 사용자층, 느끼게 하고 싶은 감정 |
| **영감 이미지** | Dribbble/Behance/Pinterest 링크 (있다면) |

---

## 스킬 & 에이전트 시스템 (요약)

### 두 가지 워크플로우

| 워크플로우 | 시작점 | 오케스트레이터 | 용도 |
|-----------|--------|---------------|------|
| **PRD 기반** | PRD 문서 | `/execution-plan` 스킬 | 새 기능/제품 개발 |
| **URL 기반** | 브랜드 URL | `brand-site-builder` 에이전트 | 기존 사이트 참고 제작 |

### 스킬 목록

| 스킬 | 용도 |
|------|------|
| `/product-requirements` | PRD 작성 |
| `/execution-plan` | 전체 계획 오케스트레이션 |
| `/plan-product` | 기획 계획 |
| `/plan-design` | 디자인 계획 |
| `/plan-frontend` | FE 계획 |
| `/plan-backend` | BE 계획 |
| `/plan-qa` | QA 계획 |

### 에이전트 요약

| 분류 | 에이전트 | 역할 |
|------|---------|------|
| 기획 | product-planner | 기획서 작성 |
| 디자인 | web-designer, web-graphic-design-analyst | 디자인 생성, 디자인 분석 |
| 개발 | web-frontend-developer, backend-developer | 코드 구현 |
| 인프라 | devops-engineer | CI/CD, 배포 |
| 보안 | security-reviewer | 보안 검토 (코드 수정 금지) |
| QA | qa-tester | 테스트 (코드 수정 금지) |
| 콘텐츠 | web-copywriter | 카피 작성 |
| 마케팅 | brand-marketing-researcher, seo-specialist | 리서치/SEO |
| 조율 | brand-site-builder, brand-website-pm | 오케스트레이션 |

### 문서 ID 시스템

| ID 패턴 | 문서 |
|---------|------|
| US-xxx | 사용자 스토리 (PRD) |
| FR-xxx | 기능 요구사항 (PRD) |
| SCR-xxx | 화면 정의 (기획서) |
| POL-xxx | 정책 (기획서) |
| E-xxx | 에러 케이스 (기획서) |
| TC-xxx | 테스트 케이스 (QA 계획) |
| API-xxx | API 엔드포인트 (BE 계획) |
| CMP-xxx | 컴포넌트 (FE 계획) |

---

## 핵심 규칙

### 에이전트 사용 원칙

- **각 에이전트는 자신의 역할만 수행** - 역할 외 작업 금지
- QA에게 "문제 있으면 수정해" 지시 금지
- 분석 에이전트에게 코드 작성 지시 금지
- 계획 없이 구현 지시 금지 (계획 스킬 먼저)

### 에이전트 동시 실행 제한

- **최대 동시 실행: 3개** - 리소스 부담 방지
- 같은 유형 에이전트는 2개까지만

### QA 워크플로우 규칙

1. **QA는 반드시 playwright-skill로 실제 브라우저 테스트 수행**
   - 정적 코드 분석만으로는 부족
   - 스크린샷 캡처 필수
2. **QA → FE 수정 → 재QA 루프**
   - 5회 실패 시 처음(1회차)부터 다시 시작
   - 같은 이슈 반복 시 원인 분석 후 접근 방식 변경
3. **QA 결과물 필수**
   - 테스트 리포트 (md)
   - 버그 리포트 (개별 파일)
   - 스크린샷 (뷰포트별)

### 문서 의존성

| 변경 문서 | 영향받는 문서 |
|-----------|---------------|
| PRD | 기획, 디자인, FE, BE, QA |
| 기획서 | 디자인, FE, BE, QA |
| FE 계획 | BE, QA |

### 프로세스 규모

| 규모 | 적용 | 필수 문서 |
|------|------|-----------|
| Light | 버그 수정, 소규모 | 없음 |
| Standard | 중규모 기능 | PRD, 기획서 |
| Full | 대규모/신규 | 전체 |

---

## 상세 규칙 문서

| 문서 | 경로 |
|------|------|
| 워크플로우 규칙 | `docs/rules/workflow-rules.md` |
| 에이전트 사용 규칙 | `docs/rules/agent-rules.md` |
| 협업 규칙 | `docs/rules/collaboration-rules.md` |
| 문서 ID 시스템 | `docs/rules/document-id-system.md` |
| 에이전트 I/O 인터페이스 | `docs/rules/agent-io-interface.md` |
| 오류 처리 가이드 | `docs/rules/error-handling-guide.md` |

---

## 템플릿

| 템플릿 | 경로 |
|--------|------|
| API 계약 | `docs/templates/api-contract-template.md` |
| 변경 요청 | `docs/templates/change-request-template.md` |
| CI/CD | `docs/templates/ci-cd-template.yml` |
| ID 레지스트리 | `docs/templates/id-registry-template.md` |
| 프로젝트 상태 | `docs/templates/project-status-template.md` |

---

## 예시 프로젝트

전체 워크플로우 데모: `examples/login-feature/`
