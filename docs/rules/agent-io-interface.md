# 에이전트 I/O 인터페이스 명세

> 문서 버전: v1.0
> 작성일: 2026-02-01
> 최종 수정: 2026-02-01

---

## 1. 개요

에이전트 간 협업을 위한 입출력 인터페이스를 정의합니다.
각 에이전트는 정해진 형식으로 데이터를 주고받아야 합니다.

---

## 2. 에이전트 의존성 그래프

```
[PRD 문서]
     │
     ▼
[brand-marketing-researcher] ──(선택)
     │
     ▼
[product-planner]
     │
     ├────────────────────────────┬────────────────────┐
     ▼                            ▼                    ▼
[web-copywriter] ──(선택)    [web-designer]    [web-graphic-design-analyst]
     │                            │                    │
     └────────────┬───────────────┴────────────────────┘
                  ▼
     ┌────────────┴────────────┐
     ▼                         ▼
[web-frontend-developer]  [backend-developer]
     │                         │
     └────────────┬────────────┘
                  ▼
          [seo-specialist] ──(선택)
                  │
                  ▼
            [qa-tester]
                  │
                  ▼
         [devops-engineer]
```

---

## 3. 에이전트별 I/O 명세

### 3.1 product-planner

| 항목 | 상세 |
|------|------|
| **역할** | 기획 문서 작성 |
| **Input** | PRD 문서 |
| **Output** | 기획서 |
| **코드 작성** | 불가 |

#### Input 형식

```yaml
required:
  - prd_path: "docs/prd/[feature].md"
    contains:
      - 사용자 스토리 (US-xxx)
      - 기능 요구사항 (FR-xxx)
      - 비기능 요구사항 (NFR-xxx)

optional:
  - marketing_research: "docs/planning/[feature]-marketing.md"
```

#### Output 형식

```yaml
output_path: "docs/planning/[feature]-기획.md"

required_sections:
  - 용어 정의
  - 유저 플로우
  - 화면 정의 (SCR-xxx)
  - 정책 (POL-xxx)
  - 에러 케이스 (E-xxx)
  - 관련 FR 매핑

output_format: |
  # [기능명] 기획서

  > 문서 버전: v1.0
  > 의존 문서: [PRD 경로]
  > 생성 ID: SCR-xxx, POL-xxx, E-xxx

  ## 1. 용어 정의
  | 용어 | 정의 |
  |------|------|

  ## 2. 유저 플로우
  ```mermaid
  flowchart TD
  ```

  ## 3. 화면 정의
  ### SCR-001: [화면명]
  - 관련 FR: FR-xxx
  - 화면 설명: ...
  - 구성 요소: ...

  ## 4. 정책
  ### POL-001: [정책명]
  - 적용 화면: SCR-xxx
  - 규칙: ...

  ## 5. 에러 케이스
  ### E001: [에러명]
  - 트리거: ...
  - 메시지: ...
  - 복구 방법: ...
```

#### 핸드오프 체크리스트

```markdown
□ PRD의 모든 FR이 SCR에 매핑되었는가?
□ 각 SCR에 관련 POL이 정의되었는가?
□ 모든 에러 상황에 E-xxx가 할당되었는가?
□ ID 레지스트리가 업데이트되었는가?
```

---

### 3.2 web-graphic-design-analyst

| 항목 | 상세 |
|------|------|
| **역할** | 디자인 분석 및 피드백 |
| **Input** | PRD, 기획서 |
| **Output** | 디자인 계획 |
| **코드 작성** | 불가 |

#### Input 형식

```yaml
required:
  - prd_path: "docs/prd/[feature].md"
  - planning_path: "docs/planning/[feature]-기획.md"
    must_contain:
      - 화면 정의 (SCR-xxx)
      - 유저 플로우

optional:
  - copy_content: "docs/planning/[feature]-copy.md"
  - reference_urls: ["https://..."]
```

#### Output 형식

```yaml
output_path: "docs/planning/[feature]-design.md"

required_sections:
  - 화면 목록 (시각 관점)
  - 컴포넌트 정의
  - 디자인 토큰
  - 반응형 브레이크포인트
  - SCR-xxx 연결

output_format: |
  # [기능명] 디자인 계획

  > 의존 문서: [기획서 경로]
  > 참조 SCR: SCR-001, SCR-002, ...

  ## 1. 화면 목록
  | SCR ID | 화면명 | 레이아웃 유형 | 주요 컴포넌트 |
  |--------|--------|--------------|---------------|

  ## 2. 컴포넌트 정의
  ### [컴포넌트명]
  - 용도: ...
  - 상태: default, hover, active, disabled
  - 사용 화면: SCR-xxx

  ## 3. 디자인 토큰
  ### 색상
  | 토큰명 | 값 | 용도 |
  |--------|-----|------|

  ### 타이포그래피
  | 토큰명 | 폰트 | 크기 | 무게 |
  |--------|------|------|------|

  ### 간격
  | 토큰명 | 값 | 용도 |
  |--------|-----|------|

  ## 4. 반응형
  | 브레이크포인트 | 너비 | 레이아웃 변경 |
  |----------------|------|---------------|
```

---

### 3.3 web-designer

| 항목 | 상세 |
|------|------|
| **역할** | 새 웹 디자인 생성, UI/UX 디자인, 비주얼 컨셉 |
| **Input** | PRD, 기획서, 레퍼런스/무드 |
| **Output** | 디자인 명세 |
| **코드 작성** | 불가 |

#### Input 형식

```yaml
required:
  - prd_path: "docs/prd/[feature].md"
  - planning_path: "docs/planning/[feature]-기획.md"
    must_contain:
      - 화면 정의 (SCR-xxx)
      - 유저 플로우

optional:
  - reference_urls: ["https://..."]  # 레퍼런스 사이트
  - mood_keywords: ["미래지향적", "친근한", ...]  # 무드 키워드
  - avoid_styles: ["어두운", ...]  # 피하고 싶은 스타일
  - target_users: "주 사용자층 설명"
  - inspiration_links: ["Dribbble/Behance/Pinterest 링크"]
```

#### Output 형식

```yaml
output_path: "docs/planning/[feature]-design-spec.md"

required_sections:
  - 디자인 컨셉
  - 색상 팔레트
  - 타이포그래피
  - 레이아웃 가이드
  - 컴포넌트 스타일
  - 반응형 규칙
  - SCR-xxx 연결

output_format: |
  # [기능명] 디자인 명세

  > 의존 문서: [기획서 경로]
  > 참조 SCR: SCR-001, SCR-002, ...
  > 레퍼런스: [참고 URL 목록]

  ## 1. 디자인 컨셉
  - 무드: ...
  - 키워드: ...
  - 컨셉 설명: ...

  ## 2. 색상 팔레트
  | 용도 | 색상 | HEX | 사용처 |
  |------|------|-----|--------|
  | Primary | ... | #... | 버튼, CTA |
  | Secondary | ... | #... | 보조 액션 |
  | Background | ... | #... | 배경 |
  | Text | ... | #... | 본문 |

  ## 3. 타이포그래피
  | 요소 | 폰트 | 크기 | 무게 | 행간 |
  |------|------|------|------|------|
  | H1 | ... | ... | ... | ... |
  | Body | ... | ... | ... | ... |

  ## 4. 레이아웃 가이드
  - 그리드 시스템: ...
  - 여백 규칙: ...
  - 최대 너비: ...

  ## 5. 컴포넌트 스타일
  ### 버튼
  - 스타일: ...
  - 상태: default, hover, active, disabled

  ### 입력 필드
  - 스타일: ...
  - 상태: default, focus, error

  ## 6. 반응형 규칙
  | 브레이크포인트 | 너비 | 레이아웃 변경 |
  |----------------|------|---------------|
  | Desktop | 1200px+ | ... |
  | Tablet | 768px-1199px | ... |
  | Mobile | -767px | ... |
```

#### web-designer vs web-graphic-design-analyst 차이

| 구분 | web-designer | web-graphic-design-analyst |
|------|-------------|---------------------------|
| 역할 | 새 디자인 **생성** | 기존 디자인 **분석/평가** |
| 산출물 | 디자인 명세, 비주얼 컨셉 | 분석 리포트, 피드백 |
| 사용 시점 | 새 UI/UX 필요 시 | 리뷰/개선점 도출 시 |

---

### 3.4 web-frontend-developer

| 항목 | 상세 |
|------|------|
| **역할** | FE 코드 구현 |
| **Input** | 기획서, 디자인 계획 |
| **Output** | FE 코드, FE 계획 |
| **코드 작성** | 가능 |

#### Input 형식

```yaml
required:
  - planning_path: "docs/planning/[feature]-기획.md"
    must_contain:
      - 화면 정의 (SCR-xxx)
      - 정책 (POL-xxx)
      - 에러 케이스 (E-xxx)
  - design_path: "docs/planning/[feature]-design.md"
    must_contain:
      - 컴포넌트 정의
      - 디자인 토큰

optional:
  - existing_codebase: "src/"
  - api_contract: "docs/api/[feature]-api-contract.md"
```

#### Output 형식 (계획)

```yaml
output_path: "docs/planning/[feature]-frontend.md"

required_sections:
  - 기술 스택
  - 디렉토리 구조
  - 컴포넌트 목록 (CMP-xxx)
  - API 호출 목록
  - 상태 관리
  - SCR/POL/E 구현 매핑

output_format: |
  # [기능명] FE 계획

  > 의존 문서: [기획서], [디자인 계획]
  > 참조 ID: SCR-xxx, POL-xxx, E-xxx
  > 생성 ID: CMP-xxx

  ## 1. 기술 스택
  - 프레임워크: React/Vue/...
  - 상태 관리: ...
  - 스타일: ...

  ## 2. 디렉토리 구조
  ```
  src/
  ├── components/
  ├── pages/
  └── ...
  ```

  ## 3. 컴포넌트 목록
  | CMP ID | 컴포넌트 | 관련 SCR | 파일 경로 |
  |--------|----------|----------|-----------|

  ## 4. API 호출 목록
  | 화면 | API | 메서드 | 용도 |
  |------|-----|--------|------|

  ## 5. 구현 매핑
  | ID | 유형 | 구현 위치 | 상태 |
  |----|------|----------|------|
  | SCR-001 | 화면 | src/pages/Login.tsx | 예정 |
  | POL-001 | 정책 | src/utils/validation.ts | 예정 |
  | E001 | 에러 | src/components/ErrorMessage.tsx | 예정 |
```

#### Output 형식 (코드)

```yaml
code_output:
  location: "src/features/[feature]/"

  required_comments: |
    /**
     * @implements SCR-xxx
     * @policy POL-xxx
     * @error E-xxx
     */
```

---

### 3.5 backend-developer

| 항목 | 상세 |
|------|------|
| **역할** | BE 코드 구현 |
| **Input** | 기획서, FE API 호출 목록 |
| **Output** | BE 코드, BE 계획 |
| **코드 작성** | 가능 |

#### Input 형식

```yaml
required:
  - planning_path: "docs/planning/[feature]-기획.md"
    must_contain:
      - 정책 (POL-xxx)
      - 에러 케이스 (E-xxx)
  - frontend_plan: "docs/planning/[feature]-frontend.md"
    must_contain:
      - API 호출 목록

optional:
  - api_contract: "docs/api/[feature]-api-contract.md"
  - existing_codebase: "server/"
```

#### Output 형식 (계획)

```yaml
output_path: "docs/planning/[feature]-backend.md"

required_sections:
  - 기술 스택
  - API 명세 (API-xxx)
  - DB 스키마
  - 비즈니스 로직
  - POL/E 구현 매핑

output_format: |
  # [기능명] BE 계획

  > 의존 문서: [기획서], [FE 계획]
  > 참조 ID: FR-xxx, POL-xxx, E-xxx
  > 생성 ID: API-xxx

  ## 1. 기술 스택
  - 언어: Node.js/Python/...
  - 프레임워크: Express/FastAPI/...
  - DB: PostgreSQL/...

  ## 2. API 명세
  | API ID | 메서드 | 경로 | 관련 FR | 관련 FE API |
  |--------|--------|------|---------|-------------|

  ## 3. DB 스키마
  ### [테이블명]
  | 컬럼 | 타입 | 제약 | 설명 |
  |------|------|------|------|

  ## 4. 구현 매핑
  | ID | 유형 | 구현 위치 | 상태 |
  |----|------|----------|------|
  | POL-001 | 정책 | server/validators/... | 예정 |
  | E001 | 에러 | server/errors/... | 예정 |
```

---

### 3.6 qa-tester

| 항목 | 상세 |
|------|------|
| **역할** | 테스트 수행 |
| **Input** | 전체 계획 문서 |
| **Output** | QA 계획, 테스트 리포트 |
| **코드 작성** | 불가 |

#### Input 형식

```yaml
required:
  - prd_path: "docs/prd/[feature].md"
  - planning_path: "docs/planning/[feature]-기획.md"
  - frontend_plan: "docs/planning/[feature]-frontend.md"
  - backend_plan: "docs/planning/[feature]-backend.md"

optional:
  - design_plan: "docs/planning/[feature]-design.md"
  - seo_plan: "docs/planning/[feature]-seo.md"
```

#### Output 형식 (계획)

```yaml
output_path: "docs/planning/[feature]-qa.md"

required_sections:
  - 테스트 범위
  - 테스트 케이스 (TC-xxx)
  - ID 커버리지 매트릭스

output_format: |
  # [기능명] QA 계획

  > 의존 문서: [전체 계획 문서 목록]
  > 테스트 대상 ID: FR-xxx, SCR-xxx, POL-xxx, E-xxx
  > 생성 ID: TC-xxx

  ## 1. 테스트 범위
  - 포함: ...
  - 제외: ...

  ## 2. 테스트 케이스
  | TC ID | 테스트명 | 유형 | 관련 ID | 우선순위 |
  |-------|----------|------|---------|----------|

  ## 3. ID 커버리지
  | ID | TC 매핑 | 커버리지 |
  |----|---------|----------|
  | FR-001 | TC-001, TC-002 | 100% |
  | POL-001 | TC-003 | 100% |
```

#### Output 형식 (버그 리포트)

```yaml
output_path: "docs/qa/[feature]-bugs.md"

bug_format: |
  ## BUG-xxx: [제목]

  - 관련 TC: TC-xxx
  - 관련 ID: FR-xxx / POL-xxx / E-xxx
  - 심각도: Critical / High / Medium / Low
  - 재현 단계: ...
  - 예상 결과: ...
  - 실제 결과: ...
  - 담당 에이전트: web-frontend-developer / backend-developer
```

---

## 4. 핸드오프 검증 규칙

### 4.1 필수 검증 항목

에이전트 실행 전 반드시 확인:

```yaml
handoff_validation:
  - name: "Input 문서 존재 확인"
    check: "required input 파일이 모두 존재하는가?"
    on_fail: "누락 문서 생성 요청"

  - name: "필수 섹션 확인"
    check: "input 문서에 must_contain 항목이 모두 있는가?"
    on_fail: "이전 에이전트에 보완 요청"

  - name: "ID 유효성 확인"
    check: "참조된 ID가 레지스트리에 존재하는가?"
    on_fail: "레지스트리 업데이트 요청"

  - name: "버전 일치 확인"
    check: "의존 문서의 버전이 최신인가?"
    on_fail: "문서 동기화 필요 알림"
```

### 4.2 검증 실패 시 처리

```
1. 에이전트가 문제 발견
2. 문제 유형 분류:
   - 문서 누락 → 이전 단계 에이전트 재호출
   - 내용 부족 → 이전 단계 에이전트에 보완 요청
   - ID 불일치 → 레지스트리 동기화
3. 문제 해결 후 재시작
```

---

## 5. 산출물 위치 규칙

### 5.1 디렉토리 구조 (강제)

```
docs/
├── prd/
│   └── [feature].md                    # PRD
├── planning/
│   ├── [feature]-marketing.md          # (선택) 마케팅 리서치
│   ├── [feature]-기획.md               # 기획서 (필수)
│   ├── [feature]-copy.md               # (선택) 카피
│   ├── [feature]-design.md             # 디자인 계획 (필수)
│   ├── [feature]-frontend.md           # FE 계획 (필수)
│   ├── [feature]-backend.md            # BE 계획 (필수)
│   ├── [feature]-seo.md                # (선택) SEO
│   └── [feature]-qa.md                 # QA 계획 (필수)
├── api/
│   └── [feature]-api-contract.md       # API 계약 (FE-BE 병렬 시)
├── qa/
│   ├── [feature]-test-report.md        # 테스트 리포트
│   └── [feature]-bugs.md               # 버그 목록
├── registry/
│   └── [feature]-registry.md           # ID 레지스트리
└── execution-plan/
    └── [feature].md                    # 통합 실행 계획서
```

### 5.2 파일명 규칙

```
[feature-name]-[document-type].md

feature-name:
- 소문자
- 단어 구분: 하이픈 (-)
- 예: login, user-profile, shopping-cart

document-type:
- 기획, design, frontend, backend, qa, marketing, copy, seo
```

---

## 6. 에이전트 간 통신 프로토콜

### 6.1 작업 요청 형식

```markdown
## 에이전트 작업 요청

### 요청 정보
- 요청 에이전트: [요청자]
- 대상 에이전트: [수신자]
- 요청 유형: 신규 작업 / 수정 요청 / 보완 요청

### 컨텍스트
- 기능명: [feature-name]
- 관련 문서: [경로 목록]

### 요청 내용
[상세 내용]

### 기대 산출물
- 경로: [예상 output 경로]
- 포함 항목: [필수 섹션 목록]
```

### 6.2 작업 완료 형식

```markdown
## 에이전트 작업 완료

### 완료 정보
- 에이전트: [에이전트명]
- 작업 유형: [신규/수정/보완]

### 산출물
- 경로: [실제 output 경로]
- 생성 ID: [새로 생성된 ID 목록]
- 참조 ID: [사용된 ID 목록]

### 다음 단계
- 권장 에이전트: [다음 에이전트명]
- 전달 사항: [특이사항, 주의점]

### 핸드오프 체크리스트
- [ ] 필수 섹션 모두 작성
- [ ] ID 레지스트리 업데이트
- [ ] 의존 문서 버전 명시
```

---

## 7. 에러 상황별 대응

| 상황 | 대응 방법 |
|------|-----------|
| Input 문서 없음 | 이전 단계로 롤백, 해당 에이전트 호출 |
| 필수 섹션 누락 | 이전 에이전트에 보완 요청 |
| ID 충돌 | 레지스트리 확인 후 조정 |
| 요구사항 모호 | 사용자에게 AskUserQuestion으로 확인 |
| 외부 의존성 불가 | Mock 데이터로 진행, 이슈 기록 |
