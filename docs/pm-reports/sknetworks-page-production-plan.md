# SK Networks 웹사이트 페이지 제작 계획서

> 작성일: 2026-02-01
> 프로젝트: SK Networks 브랜드 웹사이트 전체 메뉴 페이지 제작
> PM: brand-website-pm

---

## 1. 현황 분석

### 1.1 제작 완료 페이지 (10개)

| No | 카테고리 | 파일명 | 상태 |
|----|----------|--------|------|
| 1 | Home | index.html | 완료 |
| 2 | Company | company/about.html | 완료 |
| 3 | Company | company/ceo.html | 완료 |
| 4 | Company | company/history.html | 완료 |
| 5 | Business | business/index.html | 완료 |
| 6 | Business | business/speedmate.html | 완료 |
| 7 | Business | business/mintit.html | 완료 |
| 8 | PR | pr/newsroom.html | 완료 |
| 9 | Contact | contact/index.html | 완료 |

### 1.2 제작 필요 페이지 (36개)

#### Company (1개)
| No | 파일명 | 메뉴명 | 템플릿 | 우선순위 |
|----|--------|--------|--------|----------|
| 1 | company/global.html | 글로벌 네트워크 | TPL-002 | P2 |

#### Business (6개, 외부링크 3개 제외)
| No | 파일명 | 메뉴명 | 템플릿 | 우선순위 |
|----|--------|--------|--------|----------|
| 1 | business/namux.html | 나무엑스 | TPL-003 | P1 |
| 2 | business/ntgen.html | 엔티젠 | TPL-003 | P1 |
| 3 | business/onetruck.html | SK 원트럭 | TPL-003 | P1 |
| 4 | business/connect.html | 커넥트 | TPL-003 | P1 |
| 5 | business/ict.html | 정보통신사업 | TPL-003 | P1 |
| 6 | business/global.html | 글로벌사업 | TPL-003 | P1 |

#### Sustainability (10개)
| No | 파일명 | 메뉴명 | 템플릿 | 우선순위 |
|----|--------|--------|--------|----------|
| 1 | sustainability/overview.html | ESG 개요 | TPL-002 | P1 |
| 2 | sustainability/environment/green.html | 친환경 경영 | TPL-002 | P2 |
| 3 | sustainability/environment/carbon.html | 탄소중립 | TPL-002 | P2 |
| 4 | sustainability/environment/climate.html | 기후변화 대응 | TPL-002 | P2 |
| 5 | sustainability/social/safety.html | 안전보건 | TPL-002 | P2 |
| 6 | sustainability/social/human-rights.html | 인권경영 | TPL-002 | P2 |
| 7 | sustainability/social/csr.html | 사회공헌 | TPL-002 | P2 |
| 8 | sustainability/governance/board.html | 이사회 | TPL-002 | P2 |
| 9 | sustainability/governance/ethics.html | 윤리경영 | TPL-002 | P2 |
| 10 | sustainability/governance/compliance.html | 컴플라이언스 | TPL-002 | P2 |

#### IR (10개)
| No | 파일명 | 메뉴명 | 템플릿 | 우선순위 |
|----|--------|--------|--------|----------|
| 1 | ir/stock.html | 주가정보 | TPL-005 | P1 |
| 2 | ir/financial/highlights.html | 재무 하이라이트 | TPL-005 | P1 |
| 3 | ir/financial/statements.html | 재무제표 | TPL-005 | P1 |
| 4 | ir/disclosure/dart.html | 전자공시 | TPL-004 | P2 |
| 5 | ir/disclosure/fair.html | 공정공시 | TPL-004 | P2 |
| 6 | ir/library/annual.html | 사업보고서 | TPL-004 | P2 |
| 7 | ir/library/presentation.html | IR프레젠테이션 | TPL-004 | P2 |
| 8 | ir/library/sustainability.html | 지속가능경영보고서 | TPL-004 | P2 |
| 9 | ir/calendar.html | IR일정 | TPL-004 | P2 |
| 10 | ir/contact.html | IR문의 | TPL-006 | P2 |

#### Newsroom (1개)
| No | 파일명 | 메뉴명 | 템플릿 | 우선순위 |
|----|--------|--------|--------|----------|
| 1 | pr/videos.html | 광고영상 | TPL-004 | P2 |

#### Careers (4개)
| No | 파일명 | 메뉴명 | 템플릿 | 우선순위 |
|----|--------|--------|--------|----------|
| 1 | career/jobs.html | 채용공고 | TPL-004 | P1 |
| 2 | career/talent.html | 인재상 | TPL-002 | P1 |
| 3 | career/culture.html | 조직문화 | TPL-002 | P1 |
| 4 | career/benefits.html | 복리후생 | TPL-002 | P1 |

---

## 2. 템플릿 매칭 기준

| 템플릿 | 용도 | 적용 페이지 수 |
|--------|------|----------------|
| TPL-001 | 메인 페이지 | 0 (이미 완료) |
| TPL-002 | 서브페이지 기본 (텍스트 중심) | 15개 |
| TPL-003 | 사업 소개 (풀스크린 히어로) | 6개 |
| TPL-004 | 리스트형 (뉴스, 자료실) | 9개 |
| TPL-005 | 데이터형 (IR/재무정보) | 3개 |
| TPL-006 | 폼형 (문의하기) | 1개 |

---

## 3. 스프린트 계획

### Sprint 1: 핵심 사업 페이지 (Day 1-2)
- Business 카테고리 6개 페이지
- 템플릿: TPL-003 (사업 소개형)

### Sprint 2: ESG/Sustainability (Day 2-3)
- Sustainability 카테고리 10개 페이지
- 템플릿: TPL-002 (서브페이지 기본)

### Sprint 3: IR 정보 (Day 3-4)
- IR 카테고리 10개 페이지
- 템플릿: TPL-004, TPL-005, TPL-006 혼합

### Sprint 4: 기타 페이지 (Day 4-5)
- Careers 4개 페이지
- Newsroom 1개 페이지 (videos.html)
- Company 1개 페이지 (global.html)

### Sprint 5: QA 및 최종 점검 (Day 5)
- 전체 36개 페이지 링크 테스트
- 반응형 테스트
- AllMenu 연동 확인

---

## 4. 콘텐츠 방향 정의

### 4.1 Business 페이지 (6개)

| 페이지 | 콘텐츠 방향 |
|--------|-------------|
| namux.html | 나무엑스 - AI 기반 중고차 플랫폼, 데이터 분석 기술 강조 |
| ntgen.html | 엔티젠 - 바이오헬스케어 사업, 신약개발 파이프라인 |
| onetruck.html | SK 원트럭 - 화물 물류 플랫폼, 디지털 물류 혁신 |
| connect.html | 커넥트 - ICT 인프라 서비스, 통신 솔루션 |
| ict.html | 정보통신사업 - ICT 마케팅, 모바일 유통망 |
| global.html | 글로벌사업 - 해외 진출 현황, 글로벌 네트워크 |

### 4.2 Sustainability 페이지 (10개)

| 카테고리 | 페이지 | 콘텐츠 방향 |
|----------|--------|-------------|
| Overview | overview.html | ESG 경영 비전, 추진 전략, 핵심 성과 |
| Environment | green.html | 친환경 경영 정책, 환경 목표 |
| Environment | carbon.html | 탄소중립 로드맵, 감축 실적 |
| Environment | climate.html | TCFD 기반 기후변화 대응 전략 |
| Social | safety.html | 안전보건 경영시스템, 산업재해 현황 |
| Social | human-rights.html | 인권정책, 공급망 인권 실사 |
| Social | csr.html | 사회공헌 프로그램, 지역사회 기여 |
| Governance | board.html | 이사회 구성, 위원회 운영 |
| Governance | ethics.html | 윤리강령, 반부패 정책 |
| Governance | compliance.html | 컴플라이언스 체계, 내부통제 |

### 4.3 IR 페이지 (10개)

| 페이지 | 콘텐츠 방향 |
|--------|-------------|
| stock.html | 실시간 주가, 차트, 거래 정보 (외부 API 연동) |
| financial/highlights.html | 주요 재무지표 대시보드, 연도별 비교 |
| financial/statements.html | 재무제표 다운로드, 연결/별도 재무제표 |
| disclosure/dart.html | DART 전자공시 연동, 공시 목록 |
| disclosure/fair.html | 공정공시 자료 목록, 날짜순 정렬 |
| library/annual.html | 사업보고서 PDF 다운로드 |
| library/presentation.html | IR 발표자료 다운로드 |
| library/sustainability.html | 지속가능경영보고서 다운로드 |
| calendar.html | IR 일정 캘린더, 이벤트 목록 |
| contact.html | IR 담당자 문의 폼 |

### 4.4 Careers 페이지 (4개)

| 페이지 | 콘텐츠 방향 |
|--------|-------------|
| jobs.html | 채용공고 목록, 직무별 필터링, 지원하기 링크 |
| talent.html | 인재상, 핵심 역량, 성장 스토리 |
| culture.html | 조직문화, 일하는 방식, 팀 소개 |
| benefits.html | 복리후생 제도, 급여, 휴가, 교육 지원 |

### 4.5 기타 페이지 (2개)

| 페이지 | 콘텐츠 방향 |
|--------|-------------|
| company/global.html | 글로벌 네트워크 지도, 해외법인 목록 |
| pr/videos.html | 광고영상 갤러리, YouTube 임베드 |

---

## 5. 작업 배분

### Phase 1: 콘텐츠 리서치 (brand-marketing-researcher)
- 각 페이지별 실제 콘텐츠 조사
- SK Networks 공식 정보 기반 텍스트 작성
- 이미지/영상 URL 수집

### Phase 2: 페이지 제작 (web-frontend-developer)
- 템플릿 기반 HTML 생성
- CSS 스타일링 적용
- JavaScript 인터랙션 추가
- AllMenu 연동 확인

### Phase 3: QA 테스트 (qa-tester)
- 링크 동작 확인
- 반응형 레이아웃 테스트
- 브라우저 호환성 테스트
- AllMenu 메뉴 연동 테스트

---

## 6. 리스크 및 대응

| 리스크 | 영향 | 대응책 |
|--------|------|--------|
| 콘텐츠 부족 | 페이지 품질 저하 | 플레이스홀더 텍스트 + 추후 업데이트 표시 |
| 외부 API 연동 실패 | 주가정보 등 미표시 | 샘플 데이터로 대체 |
| 템플릿 수정 필요 | 일정 지연 | 기본 템플릿 우선 적용, 2차 개선 |

---

## 7. 산출물

- 36개 HTML 페이지
- 업데이트된 AllMenu 연동
- 테스트 리포트
- 최종 완료 보고서
