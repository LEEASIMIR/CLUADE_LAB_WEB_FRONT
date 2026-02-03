# 프로젝트별 컨텍스트 분리

> 문서 버전: v1.0
> 작성일: 2026-02-01
> 최종 수정: 2026-02-01

---

## 1. 개요

여러 프로젝트를 동시에 관리할 때, 각 프로젝트의 기술 스택, 컨벤션, 설정을 분리하여 관리합니다.

---

## 2. 프로젝트 구조

### 2.1 멀티 프로젝트 디렉토리

```
CLAUDE_LAB/
├── CLAUDE.md                    # 공통 규칙
├── docs/
│   ├── rules/                   # 공통 규칙 상세
│   └── templates/               # 공통 템플릿
├── projects/
│   ├── project-a/               # 프로젝트 A
│   │   ├── .project.json        # 프로젝트 설정
│   │   ├── docs/
│   │   └── src/
│   └── project-b/               # 프로젝트 B
│       ├── .project.json
│       ├── docs/
│       └── src/
└── examples/
    └── login-feature/           # 예시 프로젝트
```

### 2.2 단일 프로젝트 디렉토리

```
MY_PROJECT/
├── CLAUDE.md                    # 프로젝트별 규칙 (상위 상속)
├── .project.json                # 프로젝트 설정
├── docs/
│   ├── prd/
│   ├── planning/
│   ├── api/
│   ├── registry/
│   └── qa/
└── src/
```

---

## 3. 프로젝트 설정 파일

### 3.1 .project.json

```json
{
  "name": "e-commerce-platform",
  "version": "1.0.0",
  "description": "이커머스 플랫폼",

  "techStack": {
    "frontend": {
      "framework": "React",
      "language": "TypeScript",
      "styling": "Tailwind CSS",
      "stateManagement": "Zustand",
      "testing": "Vitest + Testing Library"
    },
    "backend": {
      "runtime": "Node.js",
      "framework": "Express",
      "language": "TypeScript",
      "database": "PostgreSQL",
      "orm": "Prisma",
      "testing": "Jest"
    },
    "infrastructure": {
      "hosting": "Vercel",
      "database": "Supabase",
      "ci": "GitHub Actions"
    }
  },

  "conventions": {
    "naming": {
      "components": "PascalCase",
      "files": "kebab-case",
      "variables": "camelCase",
      "constants": "UPPER_SNAKE_CASE"
    },
    "structure": {
      "featureBased": true,
      "barrelExports": true
    }
  },

  "agents": {
    "webFrontendDeveloper": {
      "framework": "React",
      "cssFramework": "Tailwind CSS",
      "preferredPatterns": ["hooks", "compound-components"]
    },
    "backendDeveloper": {
      "framework": "Express",
      "apiStyle": "REST",
      "authMethod": "JWT"
    }
  },

  "quality": {
    "testCoverage": 80,
    "linting": "ESLint + Prettier",
    "preCommitHooks": true
  }
}
```

### 3.2 필수 필드

| 필드 | 설명 | 필수 |
|------|------|------|
| name | 프로젝트 이름 | O |
| techStack | 기술 스택 정의 | O |
| conventions | 코딩 컨벤션 | O |
| agents | 에이전트 커스터마이징 | X |
| quality | 품질 기준 | X |

---

## 4. 기술 스택별 에이전트 커스터마이징

### 4.1 프론트엔드 스택별 설정

#### React 프로젝트

```json
{
  "agents": {
    "webFrontendDeveloper": {
      "framework": "React",
      "version": "18",
      "patterns": {
        "stateManagement": "Zustand",
        "dataFetching": "React Query",
        "forms": "React Hook Form + Zod"
      },
      "structure": {
        "type": "feature-based",
        "example": "src/features/{feature}/components/"
      },
      "testing": {
        "unit": "Vitest",
        "component": "Testing Library",
        "e2e": "Playwright"
      }
    }
  }
}
```

#### Vue 프로젝트

```json
{
  "agents": {
    "webFrontendDeveloper": {
      "framework": "Vue",
      "version": "3",
      "composition": true,
      "patterns": {
        "stateManagement": "Pinia",
        "dataFetching": "Vue Query",
        "forms": "VeeValidate + Zod"
      },
      "structure": {
        "type": "feature-based",
        "example": "src/features/{feature}/components/"
      }
    }
  }
}
```

#### Next.js 프로젝트

```json
{
  "agents": {
    "webFrontendDeveloper": {
      "framework": "Next.js",
      "version": "14",
      "appRouter": true,
      "patterns": {
        "serverActions": true,
        "serverComponents": true,
        "dataFetching": "fetch + cache"
      },
      "structure": {
        "type": "app-router",
        "example": "app/{route}/page.tsx"
      }
    }
  }
}
```

### 4.2 백엔드 스택별 설정

#### Node.js + Express

```json
{
  "agents": {
    "backendDeveloper": {
      "runtime": "Node.js",
      "framework": "Express",
      "language": "TypeScript",
      "patterns": {
        "architecture": "layered",
        "errorHandling": "express-async-errors",
        "validation": "Zod"
      },
      "structure": {
        "type": "feature-based",
        "example": "src/features/{feature}/{controller,service,routes}.ts"
      }
    }
  }
}
```

#### Python + FastAPI

```json
{
  "agents": {
    "backendDeveloper": {
      "runtime": "Python",
      "version": "3.11",
      "framework": "FastAPI",
      "patterns": {
        "architecture": "clean",
        "orm": "SQLAlchemy",
        "validation": "Pydantic"
      },
      "structure": {
        "type": "domain-driven",
        "example": "src/{domain}/{models,services,routers}.py"
      }
    }
  }
}
```

---

## 5. 컨벤션 상속 및 오버라이드

### 5.1 상속 구조

```
CLAUDE.md (전역 규칙)
    ↓
docs/rules/*.md (상세 규칙)
    ↓
projects/{project}/.project.json (프로젝트별 오버라이드)
    ↓
projects/{project}/CLAUDE.md (프로젝트별 추가 규칙)
```

### 5.2 오버라이드 예시

**전역 규칙** (CLAUDE.md):
```markdown
테스트 커버리지 목표: 60%
```

**프로젝트 오버라이드** (.project.json):
```json
{
  "quality": {
    "testCoverage": 90
  }
}
```

→ 해당 프로젝트는 90% 적용

### 5.3 프로젝트별 CLAUDE.md

```markdown
# Project A - CLAUDE.md

## 프로젝트 개요
- 이름: E-Commerce Platform
- 기술 스택: React + Express

## 추가 규칙

### 이 프로젝트만의 규칙
- 모든 API 응답은 `ApiResponse<T>` 타입 사용
- 컴포넌트는 반드시 스토리북 포함

### 용어 정의
| 용어 | 정의 |
|------|------|
| 주문 | Order entity |
| 장바구니 | Cart session |

## 참조
- 상위 규칙: ../../CLAUDE.md
- 프로젝트 설정: ./.project.json
```

---

## 6. 에이전트 컨텍스트 주입

### 6.1 에이전트 호출 시 컨텍스트

```markdown
## 에이전트 작업 요청

### 프로젝트 컨텍스트
- 프로젝트: project-a
- 설정 파일: projects/project-a/.project.json

### 기술 스택 (자동 주입)
- Frontend: React 18 + TypeScript + Tailwind
- Backend: Express + Prisma
- Testing: Vitest + Testing Library

### 컨벤션 (자동 주입)
- 컴포넌트: PascalCase
- 파일명: kebab-case
- 구조: feature-based

### 작업 요청
[실제 작업 내용]
```

### 6.2 자동 컨텍스트 로드

에이전트 실행 시 다음 순서로 컨텍스트 로드:

```
1. CLAUDE.md (전역)
2. docs/rules/*.md (전역 상세)
3. .project.json (프로젝트)
4. 프로젝트 CLAUDE.md (프로젝트)
5. 관련 계획 문서 (기획서, FE/BE 계획)
```

---

## 7. 프로젝트 템플릿

### 7.1 신규 프로젝트 생성

```bash
# 프로젝트 템플릿 복사
cp -r templates/project-template projects/new-project

# 설정 파일 수정
edit projects/new-project/.project.json
```

### 7.2 프로젝트 템플릿 구조

```
templates/project-template/
├── .project.json.template
├── CLAUDE.md.template
├── docs/
│   ├── prd/
│   │   └── .gitkeep
│   ├── planning/
│   │   └── .gitkeep
│   ├── api/
│   │   └── .gitkeep
│   ├── registry/
│   │   └── .gitkeep
│   └── qa/
│       └── .gitkeep
└── src/
    └── .gitkeep
```

---

## 8. 멀티 프로젝트 관리

### 8.1 프로젝트 전환

```markdown
현재 작업 중인 프로젝트를 변경합니다:

프로젝트: project-b
경로: projects/project-b/
설정: .project.json 로드됨

이제 project-b 컨텍스트로 작업합니다.
```

### 8.2 프로젝트 간 공유

| 공유 가능 | 공유 불가 |
|-----------|-----------|
| 공통 컴포넌트 (UI 라이브러리) | 비즈니스 로직 |
| 유틸리티 함수 | 프로젝트별 설정 |
| 타입 정의 (공통) | 도메인 모델 |
| 테스트 헬퍼 | 환경 변수 |

### 8.3 공유 라이브러리

```
CLAUDE_LAB/
├── packages/
│   ├── ui/                      # 공유 UI 컴포넌트
│   │   ├── package.json
│   │   └── src/
│   └── utils/                   # 공유 유틸리티
│       ├── package.json
│       └── src/
└── projects/
    ├── project-a/
    │   └── package.json         # @packages/ui 의존
    └── project-b/
        └── package.json         # @packages/ui 의존
```

---

## 9. 버전 관리

### 9.1 프로젝트 설정 버전

```json
{
  "name": "project-a",
  "configVersion": "1.2.0",
  "history": [
    {
      "version": "1.2.0",
      "date": "2026-02-01",
      "changes": ["Zustand → Redux 변경"]
    },
    {
      "version": "1.1.0",
      "date": "2026-01-15",
      "changes": ["테스트 프레임워크 Jest → Vitest"]
    }
  ]
}
```

### 9.2 마이그레이션 가이드

```markdown
## 설정 마이그레이션: v1.1 → v1.2

### 변경 사항
- stateManagement: Zustand → Redux Toolkit

### 영향
- 기존 Zustand 스토어 → Redux slice로 변환 필요
- 관련 컴포넌트 훅 변경

### 마이그레이션 단계
1. Redux Toolkit 설치
2. 스토어 생성
3. 기존 스토어 변환
4. 컴포넌트 훅 수정
5. 테스트 업데이트
```

---

## 10. 프로젝트 검색 및 네비게이션

### 10.1 프로젝트 목록

```markdown
## 프로젝트 목록

| 프로젝트 | 경로 | 기술 스택 | 상태 |
|----------|------|-----------|------|
| e-commerce | projects/e-commerce | React + Express | Active |
| admin-panel | projects/admin-panel | Vue + FastAPI | Active |
| landing-page | projects/landing-page | Next.js | Completed |
```

### 10.2 프로젝트 상태 파일

```
projects/{project}/PROJECT-STATUS.md

각 프로젝트별로 상태 파일 유지
```
