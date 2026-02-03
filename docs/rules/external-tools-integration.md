# 외부 도구 연동 가이드

> 문서 버전: v1.0
> 작성일: 2026-02-01
> 최종 수정: 2026-02-01

---

## 1. 개요

외부 도구와의 연동 방법을 정의하여 워크플로우의 확장성을 확보합니다.

---

## 2. 지원 도구 목록

| 도구 | 용도 | 연동 방식 | 상태 |
|------|------|-----------|------|
| Figma | 디자인 시안 | URL, API | 계획됨 |
| GitHub Issues | 버그 추적 | gh CLI | 사용 가능 |
| GitHub PR | 코드 리뷰 | gh CLI | 사용 가능 |
| Jira | 프로젝트 관리 | API | 계획됨 |
| Slack | 알림 | Webhook | 계획됨 |
| Notion | 문서 협업 | API | 계획됨 |

---

## 3. GitHub 연동

### 3.1 GitHub Issues

#### 버그 리포트 생성

```bash
# qa-tester가 버그 발견 시
gh issue create \
  --title "BUG-001: [버그 제목]" \
  --body "## 관련 ID
- TC: TC-xxx
- FR: FR-xxx

## 재현 단계
1. ...

## 예상 결과
...

## 실제 결과
..." \
  --label "bug" \
  --assignee @developer
```

#### 이슈 조회

```bash
# 열린 버그 목록
gh issue list --label "bug" --state open

# 특정 이슈 상세
gh issue view 123
```

#### 버그 → Issue 매핑

```markdown
## 버그-이슈 매핑

| BUG ID | GitHub Issue | 상태 |
|--------|--------------|------|
| BUG-001 | #123 | Open |
| BUG-002 | #124 | Closed |
```

### 3.2 GitHub PR

#### PR 생성 (코드 완료 후)

```bash
gh pr create \
  --title "feat: FR-001 로그인 기능 구현" \
  --body "## 관련 문서
- FE 계획: docs/planning/login-frontend.md
- 관련 ID: FR-001, SCR-001, POL-001~004

## 변경 사항
- LoginForm 컴포넌트 구현
- 유효성 검사 로직 추가

## 테스트
- [ ] TC-001 통과
- [ ] TC-002 통과
" \
  --base develop \
  --head feature/login
```

#### PR 리뷰 연동

```bash
# security-reviewer 에이전트가 보안 검토 후 코멘트
gh pr comment 123 --body "## 보안 검토 결과

### 점검 항목
- [x] XSS 방지
- [x] CSRF 토큰
- [ ] Rate Limiting (권장)

### 발견 이슈
없음

### 권장 사항
API 엔드포인트에 Rate Limiting 추가 권장
"
```

---

## 4. Figma 연동

### 4.1 디자인 참조

#### URL 기반 참조

```markdown
## 디자인 계획

### Figma 링크
- 전체 시안: https://figma.com/file/xxx
- 로그인 화면: https://figma.com/file/xxx?node-id=123

### 화면별 매핑
| SCR ID | Figma Node | 설명 |
|--------|------------|------|
| SCR-001 | node-id=123 | 로그인 폼 |
| SCR-002 | node-id=124 | 로그아웃 모달 |
```

#### 디자인 토큰 추출

```markdown
## Figma → 디자인 토큰

### 색상 (Figma Variables)
| Figma Variable | 토큰명 | 값 |
|----------------|--------|-----|
| primary/500 | primary-500 | #3B82F6 |
| gray/900 | gray-900 | #111827 |

### 타이포그래피
| Figma Text Style | 토큰명 | 사이즈/무게 |
|------------------|--------|-------------|
| Heading/Large | heading-lg | 24px/700 |
| Body/Medium | body-md | 16px/400 |
```

### 4.2 Figma API 연동 (향후)

```javascript
// Figma API를 통한 디자인 토큰 자동 추출
const figma = require('figma-api');

async function extractDesignTokens(fileKey) {
  const file = await figma.getFile(fileKey);
  // 스타일 추출 로직
  return {
    colors: extractColors(file),
    typography: extractTypography(file),
    spacing: extractSpacing(file)
  };
}
```

---

## 5. Jira 연동 (계획)

### 5.1 이슈 타입 매핑

| Jira 이슈 타입 | 문서 ID | 설명 |
|----------------|---------|------|
| Story | US-xxx | 사용자 스토리 |
| Task | FR-xxx | 기능 요구사항 |
| Bug | BUG-xxx | 버그 리포트 |
| Sub-task | TC-xxx | 테스트 케이스 |

### 5.2 동기화 방향

```
[PRD 작성]
    ↓
[Jira Epic/Story 생성] ← 수동 또는 자동
    ↓
[개발 진행]
    ↓
[Jira 상태 업데이트] ← 수동
    ↓
[QA 완료]
    ↓
[Jira 완료 처리]
```

### 5.3 API 연동 예시

```bash
# Jira 이슈 생성 (jq 필요)
curl -X POST \
  -H "Authorization: Basic $JIRA_TOKEN" \
  -H "Content-Type: application/json" \
  --data '{
    "fields": {
      "project": {"key": "PROJ"},
      "summary": "FR-001: 이메일 로그인 처리",
      "issuetype": {"name": "Task"},
      "description": "PRD 참조: docs/prd/login.md"
    }
  }' \
  https://your-domain.atlassian.net/rest/api/3/issue
```

---

## 6. Slack 연동 (계획)

### 6.1 알림 유형

| 알림 유형 | 트리거 | 채널 |
|-----------|--------|------|
| 계획 완료 | 스킬 실행 완료 | #project-updates |
| 버그 발견 | qa-tester 버그 리포트 | #bugs |
| PR 생성 | 코드 커밋 | #pull-requests |
| 배포 완료 | CI/CD 파이프라인 | #deployments |

### 6.2 Webhook 형식

```json
{
  "channel": "#project-updates",
  "username": "Claude Code",
  "icon_emoji": ":robot_face:",
  "blocks": [
    {
      "type": "header",
      "text": {
        "type": "plain_text",
        "text": "✅ FE 계획 완료"
      }
    },
    {
      "type": "section",
      "fields": [
        {"type": "mrkdwn", "text": "*기능:*\n로그인"},
        {"type": "mrkdwn", "text": "*에이전트:*\nweb-frontend-developer"}
      ]
    },
    {
      "type": "section",
      "text": {
        "type": "mrkdwn",
        "text": "*산출물:* `docs/planning/login-frontend.md`"
      }
    }
  ]
}
```

### 6.3 Webhook 호출

```bash
curl -X POST \
  -H "Content-type: application/json" \
  --data @slack-message.json \
  $SLACK_WEBHOOK_URL
```

---

## 7. Notion 연동 (계획)

### 7.1 데이터베이스 구조

```
Notion Workspace
├── PRD Database
│   ├── 기능명 (Title)
│   ├── 상태 (Select)
│   ├── US 목록 (Relation)
│   └── FR 목록 (Relation)
├── 기획서 Database
│   ├── 화면명 (Title)
│   ├── SCR ID (Text)
│   ├── 관련 PRD (Relation)
│   └── 상태 (Select)
└── 버그 Database
    ├── 버그명 (Title)
    ├── BUG ID (Text)
    ├── 심각도 (Select)
    └── 상태 (Select)
```

### 7.2 동기화 전략

```
[로컬 docs/]     ←→     [Notion Database]

동기화 방향:
- 로컬 → Notion: 계획 문서 공유용
- Notion → 로컬: 협업자 피드백 반영

충돌 해결:
- 로컬 버전 우선 (소스 오브 트루스)
- Notion 변경 시 수동 머지
```

---

## 8. 연동 설정 파일

### 8.1 통합 설정 (.integrations.json)

```json
{
  "github": {
    "enabled": true,
    "repo": "owner/repo",
    "labels": {
      "bug": "bug",
      "feature": "enhancement"
    }
  },
  "figma": {
    "enabled": false,
    "fileKey": "xxx",
    "accessToken": "${FIGMA_TOKEN}"
  },
  "jira": {
    "enabled": false,
    "domain": "your-domain.atlassian.net",
    "project": "PROJ",
    "auth": "${JIRA_TOKEN}"
  },
  "slack": {
    "enabled": false,
    "webhooks": {
      "updates": "${SLACK_WEBHOOK_UPDATES}",
      "bugs": "${SLACK_WEBHOOK_BUGS}"
    }
  }
}
```

### 8.2 환경 변수

```bash
# .env.local (gitignore에 추가)
FIGMA_TOKEN=xxx
JIRA_TOKEN=xxx
SLACK_WEBHOOK_UPDATES=https://hooks.slack.com/...
SLACK_WEBHOOK_BUGS=https://hooks.slack.com/...
```

---

## 9. 데이터 Import/Export

### 9.1 외부 → 로컬

| 소스 | 대상 | 방법 |
|------|------|------|
| Figma 디자인 토큰 | docs/planning/*-design.md | 수동 복사 또는 API |
| Jira 백로그 | docs/prd/*.md | 수동 변환 |
| Notion 피드백 | 각 계획 문서 | 수동 머지 |

### 9.2 로컬 → 외부

| 소스 | 대상 | 방법 |
|------|------|------|
| BUG 리포트 | GitHub Issues | gh CLI |
| 완료 기능 | Jira 상태 | API 또는 수동 |
| 계획 문서 | Notion 페이지 | API 또는 수동 |

---

## 10. 보안 고려사항

### 10.1 토큰 관리

- API 토큰은 환경 변수로 관리
- 절대 코드나 문서에 토큰 하드코딩 금지
- 정기적 토큰 로테이션 권장

### 10.2 권한 최소화

| 도구 | 필요 권한 |
|------|-----------|
| GitHub | repo, issues (read/write) |
| Figma | file:read |
| Jira | browse_projects, create_issues |
| Slack | incoming-webhook |

### 10.3 감사 로그

```markdown
## 연동 감사 로그

| 일시 | 도구 | 액션 | 사용자 | 결과 |
|------|------|------|--------|------|
| 2026-02-01 10:00 | GitHub | Issue 생성 | qa-tester | 성공 |
| 2026-02-01 11:00 | Slack | 알림 발송 | system | 성공 |
```
