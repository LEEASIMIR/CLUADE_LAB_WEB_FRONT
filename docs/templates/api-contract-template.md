# API 계약서: [기능명]

> 문서 버전: v1.0
> 작성일: YYYY-MM-DD
> 최종 수정: YYYY-MM-DD
> FE 담당: 
> BE 담당: 
> 관련 기획서: `docs/planning/[feature]-기획.md`

---

## 1. 개요

| 항목 | 내용 |
|------|------|
| 기능명 | |
| FE 계획 참조 | `docs/planning/[feature]-frontend.md` |
| 합의일 | |
| 상태 | Draft / Agreed / Implemented |

---

## 2. 공통 사항

### Base URL
```
개발: https://dev-api.example.com
스테이징: https://staging-api.example.com
프로덕션: https://api.example.com
```

### 인증
```
Authorization: Bearer {token}
```

### 공통 응답 형식

**성공**
```json
{
  "success": true,
  "data": { ... },
  "meta": { ... }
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

### 공통 에러 코드

| 코드 | HTTP | 설명 |
|------|------|------|
| UNAUTHORIZED | 401 | 인증 필요 |
| FORBIDDEN | 403 | 권한 없음 |
| NOT_FOUND | 404 | 리소스 없음 |
| VALIDATION_ERROR | 400 | 유효성 검사 실패 |
| INTERNAL_ERROR | 500 | 서버 에러 |

---

## 3. API 목록

| # | 메서드 | 경로 | 설명 | 상태 |
|---|--------|------|------|------|
| 1 | POST | /api/auth/login | 로그인 | 합의됨 |
| 2 | GET | /api/users/me | 내 정보 조회 | 합의됨 |
| 3 | | | | |

---

## 4. API 상세

### API #1: 로그인

**기본 정보**
| 항목 | 내용 |
|------|------|
| 메서드 | POST |
| 경로 | /api/auth/login |
| 인증 | 불필요 |
| 관련 화면 | SCR-001 |
| 관련 정책 | POL-001, POL-002 |

**Request**
```json
{
  "email": "string (required, email format)",
  "password": "string (required, min 8)"
}
```

**Response (200 OK)**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "string (uuid)",
      "email": "string",
      "name": "string",
      "role": "string (user|admin)"
    },
    "token": "string (JWT)"
  }
}
```

**에러 응답**
| 상황 | HTTP | 에러 코드 | 메시지 | 기획서 참조 |
|------|------|-----------|--------|-------------|
| 이메일/비밀번호 불일치 | 401 | INVALID_CREDENTIALS | "이메일 또는 비밀번호가 올바르지 않습니다" | E001 |
| 계정 잠금 | 423 | ACCOUNT_LOCKED | "30분 후 다시 시도해주세요" | E002, POL-002 |
| 유효성 실패 | 400 | VALIDATION_ERROR | 필드별 메시지 | - |

**FE Mock 데이터**
```json
// 성공 케이스
{
  "success": true,
  "data": {
    "user": {
      "id": "test-user-id",
      "email": "test@example.com",
      "name": "테스트 사용자",
      "role": "user"
    },
    "token": "mock-jwt-token"
  }
}
```

---

### API #2: [API명]

**기본 정보**
| 항목 | 내용 |
|------|------|
| 메서드 | |
| 경로 | |
| 인증 | 필요 / 불필요 |
| 관련 화면 | SCR-xxx |
| 관련 정책 | POL-xxx |

**Request**
```json
{
}
```

**Response (200 OK)**
```json
{
}
```

**에러 응답**
| 상황 | HTTP | 에러 코드 | 메시지 | 기획서 참조 |
|------|------|-----------|--------|-------------|
| | | | | |

---

## 5. 변경 이력

| 버전 | 일자 | 변경 내용 | FE 확인 | BE 확인 |
|------|------|----------|---------|---------|
| v1.0 | | 초안 작성 | - | - |

---

## 6. 합의 서명

- [ ] FE 확인: _____________ (날짜: )
- [ ] BE 확인: _____________ (날짜: )
