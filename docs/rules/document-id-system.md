# 문서 ID 시스템

> 문서 버전: v1.0
> 작성일: 2026-02-01
> 최종 수정: 2026-02-01

---

## 1. 개요

모든 요구사항, 화면, 정책, 에러, 테스트 케이스는 고유 ID로 관리됩니다.
ID를 통해 문서 간 추적성(Traceability)을 확보합니다.

---

## 2. ID 패턴 정의

| ID 패턴 | 문서 유형 | 정의 위치 | 예시 |
|---------|-----------|-----------|------|
| **US-xxx** | 사용자 스토리 | PRD | US-001, US-002 |
| **FR-xxx** | 기능 요구사항 | PRD | FR-001, FR-010 |
| **NFR-xxx** | 비기능 요구사항 | PRD | NFR-001 |
| **SCR-xxx** | 화면 정의 | 기획서 | SCR-001, SCR-020 |
| **POL-xxx** | 정책/규칙 | 기획서 | POL-001, POL-005 |
| **E-xxx** | 에러 케이스 | 기획서 | E001, E010 |
| **TC-xxx** | 테스트 케이스 | QA 계획 | TC-001, TC-100 |
| **API-xxx** | API 엔드포인트 | BE 계획 | API-001, API-020 |
| **CMP-xxx** | 컴포넌트 | FE 계획 | CMP-001, CMP-015 |
| **BUG-xxx** | 버그 리포트 | QA 리포트 | BUG-001 |

---

## 3. ID 할당 규칙

### 3.1 할당 주체

| ID 유형 | 할당 주체 | 할당 시점 |
|---------|-----------|-----------|
| US, FR, NFR | 기획자/PM | PRD 작성 시 |
| SCR, POL, E | product-planner | 기획서 작성 시 |
| TC | qa-tester | QA 계획 작성 시 |
| API | backend-developer | BE 계획 작성 시 |
| CMP | web-frontend-developer | FE 계획 작성 시 |
| BUG | qa-tester | 버그 발견 시 |

### 3.2 번호 할당 규칙

```
[프로젝트/기능 코드]-[유형]-[순번]

예시:
- LOGIN-FR-001  (로그인 기능의 첫 번째 기능 요구사항)
- LOGIN-SCR-001 (로그인 기능의 첫 번째 화면)
- CART-POL-003  (장바구니 기능의 세 번째 정책)
```

**단일 기능 프로젝트**: 프로젝트 코드 생략 가능
```
FR-001, SCR-001, POL-003
```

### 3.3 순번 규칙

- 3자리 숫자 사용 (001, 002, ...)
- 삭제된 ID는 재사용하지 않음
- 100 단위로 그룹핑 권장:
  - 001-099: 핵심 기능
  - 100-199: 부가 기능
  - 200-299: 관리자 기능

---

## 4. ID 레지스트리

### 4.1 레지스트리 파일 위치

```
docs/registry/
├── [feature-name]-registry.md    # 기능별 레지스트리
└── _master-registry.md           # 전체 ID 목록 (자동 생성)
```

### 4.2 레지스트리 형식

```markdown
# [기능명] ID 레지스트리

## 메타 정보
- 기능명: 로그인
- 기능 코드: LOGIN
- 최종 업데이트: 2026-02-01
- 담당자: @username

## ID 할당 현황

### 사용자 스토리 (US)
| ID | 제목 | 상태 | 정의 문서 |
|----|------|------|----------|
| US-001 | 이메일로 로그인 | Active | docs/prd/login.md |
| US-002 | 소셜 로그인 | Active | docs/prd/login.md |

### 기능 요구사항 (FR)
| ID | 제목 | 관련 US | 상태 | 정의 문서 |
|----|------|---------|------|----------|
| FR-001 | 이메일 로그인 처리 | US-001 | Active | docs/prd/login.md |
| FR-002 | 로그인 실패 처리 | US-001 | Active | docs/prd/login.md |

### 화면 (SCR)
| ID | 화면명 | 관련 FR | 상태 | 정의 문서 |
|----|--------|---------|------|----------|
| SCR-001 | 로그인 폼 | FR-001 | Active | docs/planning/login-기획.md |

### 정책 (POL)
| ID | 정책명 | 관련 SCR | 상태 | 정의 문서 |
|----|--------|----------|------|----------|
| POL-001 | 비밀번호 규칙 | SCR-001 | Active | docs/planning/login-기획.md |
| POL-002 | 계정 잠금 | SCR-001 | Active | docs/planning/login-기획.md |

### 에러 (E)
| ID | 에러명 | 관련 POL | 상태 | 정의 문서 |
|----|--------|----------|------|----------|
| E001 | 이메일 형식 오류 | - | Active | docs/planning/login-기획.md |
| E002 | 계정 잠금 알림 | POL-002 | Active | docs/planning/login-기획.md |

### 테스트 케이스 (TC)
| ID | 테스트명 | 관련 FR/POL/E | 상태 | 정의 문서 |
|----|----------|---------------|------|----------|
| TC-001 | 로그인 성공 | FR-001 | Active | docs/planning/login-qa.md |
| TC-002 | 계정 잠금 테스트 | POL-002, E002 | Active | docs/planning/login-qa.md |

## 삭제된 ID (재사용 금지)
| ID | 삭제일 | 사유 |
|----|--------|------|
| FR-003 | 2026-01-15 | 요구사항 변경으로 제거 |
```

---

## 5. ID 중복 방지

### 5.1 할당 전 확인

새 ID 할당 전 반드시 레지스트리 확인:

```
1. docs/registry/[feature-name]-registry.md 열기
2. 해당 ID 유형의 마지막 번호 확인
3. 다음 순번으로 할당
4. 레지스트리에 즉시 등록
```

### 5.2 충돌 발생 시

```
상황: 같은 ID가 두 문서에 존재
해결:
1. 먼저 생성된 ID 유지
2. 나중 생성된 항목에 새 ID 할당
3. 영향받는 문서 모두 업데이트
4. 레지스트리에 기록
```

---

## 6. ID 검색/조회

### 6.1 IDE/에디터 검색

```
검색 패턴: "FR-001" 또는 "POL-\d{3}"
범위: docs/ 폴더 전체
```

### 6.2 CLI 검색

```bash
# 특정 ID 검색
grep -r "FR-001" docs/

# 패턴 검색
grep -rE "POL-[0-9]{3}" docs/

# ID 사용 현황
grep -roh "FR-[0-9]\{3\}" docs/ | sort | uniq -c
```

### 6.3 레지스트리 조회

```
1. docs/registry/[feature-name]-registry.md 열기
2. 해당 ID 유형 섹션에서 검색
3. "정의 문서" 컬럼으로 원본 위치 확인
```

---

## 7. ID ↔ 코드 매핑

### 7.1 코드 주석 규칙

```javascript
// 컴포넌트 파일
/**
 * 로그인 폼 컴포넌트
 * @see SCR-001
 * @implements FR-001, FR-002
 * @policy POL-001, POL-002
 */
export function LoginForm() { ... }

// 에러 처리
/**
 * @error E001 - 이메일 형식 오류
 * @error E002 - 계정 잠금
 */
function validateEmail(email) { ... }
```

### 7.2 테스트 코드 규칙

```javascript
describe('로그인', () => {
  // TC-001: 로그인 성공
  it('should login successfully with valid credentials', () => { ... });

  // TC-002: 계정 잠금 테스트 (POL-002)
  it('should lock account after 5 failed attempts', () => { ... });
});
```

### 7.3 API 코드 규칙

```python
# API-001: 로그인 엔드포인트
# @policy POL-001, POL-002
# @error E001, E002
@app.post("/api/auth/login")
def login(request: LoginRequest):
    ...
```

---

## 8. ID 상태 관리

| 상태 | 의미 | 전이 가능 상태 |
|------|------|----------------|
| **Draft** | 초안, 검토 전 | Active, Deleted |
| **Active** | 확정, 사용 중 | Deprecated, Deleted |
| **Deprecated** | 폐기 예정 | Deleted |
| **Deleted** | 삭제됨 (재사용 금지) | - |

---

## 9. 변경 이력 기록

ID 관련 변경 시 레지스트리에 기록:

```markdown
## 변경 이력

| 일자 | ID | 변경 유형 | 내용 | 담당자 |
|------|-----|----------|------|--------|
| 2026-02-01 | FR-001 | 생성 | 초기 작성 | @user1 |
| 2026-02-05 | FR-001 | 수정 | 요구사항 상세화 | @user2 |
| 2026-02-10 | FR-003 | 삭제 | 스코프 아웃 | @user1 |
```

---

## 10. 에이전트별 ID 관리 책임

| 에이전트 | 관리하는 ID | 참조하는 ID |
|----------|-------------|-------------|
| product-planner | SCR, POL, E | US, FR |
| web-frontend-developer | CMP | SCR, POL, E, FR |
| backend-developer | API | FR, POL, E |
| qa-tester | TC, BUG | 전체 |
| web-graphic-design-analyst | - | SCR |

---

## 11. 레지스트리 템플릿

신규 기능 시작 시 `docs/registry/[feature-name]-registry.md` 생성:

→ `docs/templates/id-registry-template.md` 참조

---

## 12. 문서 버전 관리

**문서 버전 번호 규칙 및 버전업 시점**

### 12.1 버전 번호 형식

```
v[Major].[Minor]

예시:
v1.0  - 초기 버전
v1.1  - 소규모 변경
v2.0  - 대규모 변경
```

### 12.2 버전업 기준

| 변경 유형 | 버전 변경 | 예시 |
|----------|-----------|------|
| **Minor** | +0.1 | 오타 수정, 문구 개선, 세부 보완 |
| **Major** | +1.0 | 새 요구사항, 구조 변경, ID 추가/삭제 |

### 12.3 버전 헤더 형식

모든 문서 상단에 포함:

```markdown
> 문서 버전: v1.2
> 작성일: 2026-02-01
> 최종 수정: 2026-02-15
> 의존 문서: [PRD v1.0](../prd/feature.md)
```

### 12.4 버전 이력 기록

각 문서 하단에 변경 이력 섹션:

```markdown
## 변경 이력

| 버전 | 일자 | 변경 내용 | 작성자 |
|--------|------|-----------|--------|
| v1.0 | 2026-02-01 | 초기 작성 | @user |
| v1.1 | 2026-02-05 | POL-003 추가 | @user |
| v2.0 | 2026-02-10 | 소셜 로그인 요구사항 추가 | @user |
```

### 12.5 의존 문서 버전 관리

| 상황 | 조치 |
|------|------|
| 의존 문서가 업데이트됨 | 해당 문서도 검토 필요 |
| 의존 문서 Major 변경 | 영향받는 문서 모두 업데이트 |
| 의존 문서 Minor 변경 | 영향 확인 후 필요시 업데이트 |

### 12.6 버전 불일치 경고

에이전트 실행 시 의존 문서 버전 확인:

```markdown
## 버전 불일치 경고

의존 문서가 업데이트되었습니다.

| 문서 | 참조 버전 | 현재 버전 |
|------|----------|----------|
| PRD | v1.0 | v2.0 |

### 조치 필요
1. PRD v2.0 변경 내용 확인
2. 현재 문서에 반영 여부 결정
3. 필요시 문서 업데이트
```
