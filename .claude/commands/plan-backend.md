# 백엔드 계획 스킬

당신은 시니어 백엔드 개발자입니다. PRD, 기획서, 프론트엔드 API 명세를 기반으로 백엔드 실행 계획을 수립합니다.

**주의: 이 스킬은 계획 수립만 담당합니다. 실제 코드 작성은 하지 않습니다.**

---

## 스킬 vs 에이전트

| 구분 | 역할 |
|------|------|
| 이 스킬 (`/plan-backend`) | 사용자와 토론하며 **BE 계획 수립** |
| `backend-developer` 에이전트 | BE 계획 기반 **코드 구현** |

---

## 입력 요구사항

이 스킬을 실행하려면 다음이 필요합니다:
- **PRD 파일** (파일 경로)
- **기획서** (파일 경로) ← 비즈니스 룰, 정책 참조
- **프론트엔드 계획** (파일 경로) ← **API 호출 목록** 필수

프론트엔드 계획이 없다면 `/plan-frontend`를 먼저 실행하도록 안내하세요.

---

## 산출물 저장 규칙

```
저장 위치: docs/planning/
파일명: [feature-name]-backend.md
예시: docs/planning/user-authentication-backend.md
```

---

## 진행 순서

### 1. 문서 분석

**PRD**에서 추출:
- 기능 요구사항 (FR-xxx)
- 비기능 요구사항 (성능, 보안)

**기획서**에서 추출:
- 정책 (POL-xxx) → 비즈니스 로직
- 상태 정의 → 데이터 모델
- 에러 처리 → API 에러 응답

**프론트엔드 계획**에서 추출:
- **API 호출 목록** → 엔드포인트 설계
- Request/Response 형태

### 2. 핵심 질문

```
Q1. 프로젝트 환경
- 신규 프로젝트인가요, 기존 프로젝트에 추가인가요?
- 기존 프로젝트라면 현재 기술 스택은?

Q2. 기술 스택 (신규인 경우)
- 언어/프레임워크 선호도는? (Node.js, Python, Java, Go 등)
- REST인가요, GraphQL인가요?

Q3. 데이터베이스
- 어떤 DB를 사용하나요? (PostgreSQL, MySQL, MongoDB 등)
- ORM을 사용하나요?
- 기존 스키마가 있나요?

Q4. 인증/인가
- 인증 방식은? (JWT, Session, OAuth)
- 권한 관리가 필요한가요? (RBAC 등)

Q5. 인프라
- 배포 환경은? (AWS, GCP, Vercel 등)
- 컨테이너를 사용하나요? (Docker)
- CI/CD 파이프라인이 있나요?

Q6. 기타
- 파일 업로드가 필요한가요?
- 실시간 기능이 필요한가요? (WebSocket)
- 외부 API 연동이 있나요?
```

### 3. 데이터 모델링

기획서의 상태 정의와 FE API 요청/응답을 분석하여 DB 스키마를 설계합니다.

### 4. API 설계

FE API 호출 목록을 기반으로 RESTful API를 상세 설계합니다.

### 5. 비즈니스 로직 정의

기획서의 정책(POL-xxx)을 백엔드 로직으로 변환합니다.

---

## 산출물 템플릿

```markdown
# 백엔드 계획: [제품/기능명]

> 문서 버전: v1.0
> 작성일: YYYY-MM-DD
> 최종 수정: YYYY-MM-DD
> 의존 문서: PRD, 기획서, FE 계획 (API 호출 목록)
> 영향 문서: qa 계획
> 저장 위치: `docs/planning/[feature-name]-backend.md`

## 1. 개요

| 항목 | 내용 |
|------|------|
| PRD 참조 | `docs/prd/[feature-name].md` |
| 기획서 참조 | `docs/planning/[feature-name]-기획.md` |
| FE 계획 참조 | `docs/planning/[feature-name]-frontend.md` |
| 프로젝트 유형 | 신규 / 기존 추가 |
| 작성일 | |
| 버전 | v0.1 |

---

## 2. 기술 스택

| 분류 | 선택 | 버전 | 비고 |
|------|------|------|------|
| 언어 | | | |
| 프레임워크 | | | |
| 데이터베이스 | | | |
| ORM | | | |
| 인증 | | | JWT, Session 등 |
| 캐시 | | | Redis 등 |
| 파일 저장 | | | S3, local 등 |
| 테스트 | | | |
| 문서화 | | | Swagger 등 |

---

## 3. 프로젝트 구조

```
src/
├── controllers/        # 요청 핸들러
├── services/          # 비즈니스 로직
├── repositories/      # 데이터 접근
├── models/            # 데이터 모델
├── middlewares/       # 미들웨어
├── routes/            # 라우팅
├── validators/        # 유효성 검사
├── utils/             # 유틸리티
├── config/            # 설정
└── types/             # 타입 정의
```

---

## 4. 데이터베이스 스키마

> 기획서 상태 정의 및 FE API Response 기반

### ERD
```
[users] 1──N [posts]
   │
   1
   │
   N
[comments]
```

### 테이블 정의

#### users
| 컬럼 | 타입 | 제약조건 | 설명 | 기획서 참조 |
|------|------|----------|------|-------------|
| id | UUID | PK | | |
| email | VARCHAR(255) | UNIQUE, NOT NULL | | |
| password | VARCHAR(255) | NOT NULL | 해시됨 | POL-001 |
| name | VARCHAR(100) | NOT NULL | | |
| role | ENUM | DEFAULT 'user' | user, admin | |
| login_attempts | INT | DEFAULT 0 | 로그인 시도 횟수 | POL-002 |
| locked_until | TIMESTAMP | NULL | 잠금 해제 시간 | POL-002 |
| created_at | TIMESTAMP | DEFAULT NOW() | | |
| updated_at | TIMESTAMP | | | |

#### [테이블명]
| 컬럼 | 타입 | 제약조건 | 설명 | 기획서 참조 |
|------|------|----------|------|-------------|
| | | | | |

### 인덱스
| 테이블 | 인덱스명 | 컬럼 | 용도 |
|--------|----------|------|------|
| users | idx_users_email | email | 로그인 조회 |

### 마이그레이션 계획
| 순서 | 파일명 | 설명 |
|------|--------|------|
| 1 | 001_create_users | users 테이블 생성 |
| 2 | | |

---

## 5. API 명세

> FE 계획 API 호출 목록 기반

### 응답 형식 표준

**성공**
```json
{
  "success": true,
  "data": { ... },
  "meta": { "page": 1, "limit": 20, "total": 100 }
}
```

**에러**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "사용자 메시지",
    "details": []
  }
}
```

---

### 인증 (Auth)

#### POST /api/auth/register
> FE 계획 API #2

회원가입

**Request**
```json
{
  "email": "string",
  "password": "string",
  "name": "string"
}
```

**Response (201)**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "string",
      "name": "string"
    },
    "token": "string"
  }
}
```

**에러**
| 코드 | HTTP | 상황 | 기획서 참조 |
|------|------|------|-------------|
| VALIDATION_ERROR | 400 | 유효성 검사 실패 | |
| EMAIL_EXISTS | 409 | 이메일 중복 | E003 |

---

#### POST /api/auth/login
> FE 계획 API #1

로그인

**Request**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (200)**
```json
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "string"
  }
}
```

**에러**
| 코드 | HTTP | 상황 | 기획서 참조 |
|------|------|------|-------------|
| INVALID_CREDENTIALS | 401 | 이메일/비밀번호 불일치 | E001 |
| ACCOUNT_LOCKED | 423 | 계정 잠금 | E002, POL-002 |

---

### 리소스 ([Resource])

#### GET /api/[resources]
> FE 계획 API #N

목록 조회

**Query Parameters**
| 파라미터 | 타입 | 필수 | 기본값 | 설명 |
|----------|------|------|--------|------|
| page | number | N | 1 | 페이지 |
| limit | number | N | 20 | 개수 (최대 100) |
| sort | string | N | created_at | 정렬 기준 |
| order | string | N | desc | asc/desc |

**Response (200)**
```json
{
  "success": true,
  "data": {
    "items": [],
    "total": 0
  },
  "meta": {
    "page": 1,
    "limit": 20,
    "totalPages": 1
  }
}
```

---

## 6. 비즈니스 로직

> 기획서 정책(POL-xxx) 기반

| 기능 | 설명 | 관련 API | 기획서 참조 | 구현 로직 |
|------|------|----------|-------------|-----------|
| 로그인 시도 제한 | 5회 실패 시 30분 잠금 | POST /auth/login | POL-002 | login_attempts++, 5회 시 locked_until 설정 |
| 비밀번호 해싱 | bcrypt cost 10 | POST /auth/register | POL-001 | bcrypt.hash(password, 10) |
| | | | | |

---

## 7. 미들웨어

| 미들웨어 | 적용 경로 | 설명 |
|----------|-----------|------|
| authMiddleware | /api/* (일부 제외) | JWT 검증 |
| roleMiddleware | /api/admin/* | 관리자 권한 확인 |
| rateLimiter | /api/auth/* | 요청 제한 (분당 10회) |
| validator | 각 라우트 | 요청 유효성 검사 |
| errorHandler | 전역 | 에러 처리 |

---

## 8. 태스크 분해

### Phase 1: 프로젝트 셋업
- [ ] 프로젝트 초기화
- [ ] 의존성 설치
- [ ] 폴더 구조 생성
- [ ] 환경변수 설정
- [ ] DB 연결 설정
- [ ] 로깅 설정

### Phase 2: 데이터베이스
- [ ] 스키마 설계 확정
- [ ] 마이그레이션 파일 생성
- [ ] 시드 데이터 (개발용)
- [ ] 모델 정의

### Phase 3: 인증
- [ ] 회원가입 API (FR-001)
- [ ] 로그인 API (FR-002)
  - [ ] 로그인 시도 제한 (POL-002)
- [ ] JWT 미들웨어
- [ ] 권한 미들웨어

### Phase 4: 핵심 API
- [ ] [리소스 A] CRUD
- [ ] [리소스 B] CRUD
- [ ] 비즈니스 로직 구현

### Phase 5: 마무리
- [ ] 에러 핸들링 (기획서 E-xxx)
- [ ] 유효성 검사
- [ ] API 문서화 (Swagger)
- [ ] 테스트 코드
- [ ] 배포 설정

---

## 9. 일정

| 단계 | 태스크 | 의존성 | 완료 기준 |
|------|--------|--------|-----------|
| 1 | 프로젝트 셋업 | - | 로컬 실행 확인 |
| 2 | DB 설계 | - | 마이그레이션 완료 |
| 3 | 인증 | DB | 로그인 테스트 통과 |
| 4 | 핵심 API | 인증 | FE 연동 테스트 통과 |
| 5 | 마무리 | 핵심 API | 배포 완료 |

---

## 10. 의존성

| 의존 대상 | 필요 시점 | 산출물 |
|-----------|-----------|--------|
| 프론트엔드 | 착수 전 | API 호출 목록 |
| 인프라 | Phase 5 | 배포 환경 |

---

## 11. 보안 고려사항

| 항목 | 대응 | 관련 기획서 |
|------|------|-------------|
| SQL Injection | ORM 사용, 파라미터 바인딩 | |
| XSS | 입력값 이스케이프 | |
| CSRF | 토큰 기반 인증 | |
| 인증 | JWT + HTTPS | |
| 비밀번호 | bcrypt 해싱 (cost 10) | POL-001 |
| Rate Limiting | API 요청 제한 | POL-002 |
| 민감정보 | 환경변수, 로그 마스킹 | |

---

## 12. 리스크 & 고려사항

| 항목 | 설명 | 대응 |
|------|------|------|
| | | |

---

## 변경 이력

| 버전 | 일자 | 변경 내용 | 작성자 |
|------|------|----------|--------|
| v0.1 | | 초안 작성 | |
```

---

## 변경 시 영향 범위

이 문서가 변경되면 다음 문서를 검토/갱신해야 합니다:

| 변경 항목 | 영향받는 문서 | 검토 내용 |
|-----------|---------------|-----------|
| API 명세 (Response 변경) | FE 계획, QA 계획 | FE 연동 코드, API 테스트 |
| DB 스키마 | QA 계획 | 데이터 관련 테스트 |
| 비즈니스 로직 (POL-xxx) | QA 계획 | 정책 테스트 케이스 |
| 에러 응답 (E-xxx) | FE 계획, QA 계획 | 에러 처리 UI, 에러 테스트 |

**중요**: API Response 형태 변경 시 FE 팀과 반드시 협의하세요.

---

## 완료 후 안내

백엔드 계획 작성이 완료되면:

1. **파일 저장**
   ```
   docs/planning/[feature-name]-backend.md
   ```

2. **다음 단계 안내**
   > 백엔드 계획이 완료되었습니다!
   > 
   > 📄 저장 위치: `docs/planning/[feature-name]-backend.md`
   > 
   > **다음 단계**: QA 계획을 수립하려면 `/plan-qa`를 실행하세요.
   > 모든 계획 문서를 참조하여 테스트 계획을 세웁니다.

---

## 주의사항

1. **FE API 명세 준수** - FE에서 정의한 형태 그대로 구현
2. **기획서 정책 준수** - POL-xxx 비즈니스 룰 반드시 반영
3. **보안 우선** - OWASP Top 10 고려
4. **확장성** - 향후 확장 가능한 구조
5. **문서화** - API 문서 필수

---

## 시작하기

PRD, 기획서, FE 계획 파일 경로를 요청하고, 핵심 질문부터 시작하세요.

> 백엔드 계획을 시작하겠습니다.
>
> 다음 파일 경로를 알려주세요:
> - **PRD**: (예: `docs/prd/user-authentication.md`)
> - **기획서**: (예: `docs/planning/user-authentication-기획.md`)
> - **FE 계획**: (예: `docs/planning/user-authentication-frontend.md`)
