# Hisporty v2.0 - 프로젝트 Walkthrough

## 프로젝트 개요

기존 Hisporty 프로젝트를 모던 스택으로 완전히 재구현했습니다. **KBO 야구 경기 리뷰 플랫폼**으로, 사용자들이 경기를 평가하고 리뷰를 공유할 수 있습니다.

### 🎯 주요 목표
- ✅ 모던 기술 스택으로 업그레이드 (Next.js 14, FastAPI)
- ✅ 프리미엄 디자인 (TailwindCSS, Dark Mode, Glassmorphism)
- ✅ 완전한 인증 시스템 (JWT)
- ✅ 반응형 UI

---

## 📦 구현 완료 사항

### Backend (FastAPI)

#### 1. 데이터베이스 모델
[models.py](file:///Users/jhg/hisporty-v2/backend/models.py)에 6개의 모델 구현:

- **User**: 이메일, 닉네임, 비밀번호(해시), 선호팀
- **Team**: KBO 10개 팀 정보
- **Match**: 경기 정보 (날짜, 구장, 홈/어웨이 팀, 점수)
- **Review**: 경기 리뷰 (평점, 코멘트, 관람방식, 동행인)
- **Follow**: 팔로우 관계 (Phase 2)
- **Like**: 리뷰 좋아요 (Phase 2)

#### 2. API 엔드포인트

**인증** ([routers/auth.py](file:///Users/jhg/hisporty-v2/backend/routers/auth.py)):
- `POST /api/auth/signup` - 회원가입
- `POST /api/auth/login` - 로그인 (JWT 발급)
- `GET /api/auth/me` - 현재 사용자 정보

**팀** ([routers/teams.py](file:///Users/jhg/hisporty-v2/backend/routers/teams.py)):
- `GET /api/teams` - KBO 10개 팀 목록

**경기** ([routers/matches.py](file:///Users/jhg/hisporty-v2/backend/routers/matches.py)):
- `GET /api/matches` - 경기 목록 (필터: 팀, 날짜)
- `GET /api/matches/{id}` - 경기 상세 + 통계

**리뷰** ([routers/reviews.py](file:///Users/jhg/hisporty-v2/backend/routers/reviews.py)):
- `GET /api/reviews?match_id=X` - 경기별 리뷰
- `POST /api/reviews` - 리뷰 작성 (인증 필요)
- `DELETE /api/reviews/{id}` - 리뷰 삭제 (본인만)

#### 3. 보안
[security.py](file:///Users/jhg/hisporty-v2/backend/security.py):
- bcrypt 비밀번호 해싱
- JWT 토큰 생성/검증 (30일 유효기간)

#### 4. 데이터 시딩
[seed_data.py](file:///Users/jhg/hisporty-v2/backend/seed_data.py):
- 10개 KBO 팀 자동 생성
- 최근 4주간의 Mock 경기 데이터 생성 (완료/예정)

---

### Frontend (Next.js 14)

#### 1. Design System
[app/globals.css](file:///Users/jhg/hisporty-v2/frontend/app/globals.css):
- 🎨 야구 테마 컬러 (Navy, Red, Amber)
- 🌓 다크 모드 자동 감지
- ✨ Glassmorphism 효과
- 📱 완전한 반응형

#### 2. UI Components
[components/ui/](file:///Users/jhg/hisporty-v2/frontend/components/ui/):
- `button.tsx` - 다양한 variants (default, outline, ghost 등)
- `card.tsx` - 콘텐츠 카드 컴포넌트
- `input.tsx` - 폼 입력 필드
- `badge.tsx` - 상태 표시 뱃지

#### 3. 페이지 구현

**홈 페이지** ([app/page.tsx](file:///Users/jhg/hisporty-v2/frontend/app/page.tsx)):
- 경기 목록을 카드 그리드로 표시
- 각 카드에 팀 정보, 점수, 평균 평점, 리뷰 개수 표시
- 경기 상태 뱃지 (종료/예정)

**회원가입** ([app/signup/page.tsx](file:///Users/jhg/hisporty-v2/frontend/app/signup/page.tsx)):
- 이메일, 닉네임, 비밀번호 입력
- 응원하는 팀 선택 (드롭다운)
- 클라이언트 측 유효성 검사

**로그인** ([app/login/page.tsx](file:///Users/jhg/hisporty-v2/frontend/app/login/page.tsx)):
- 이메일/비밀번호 입력
- JWT 토큰 localStorage 저장
- 성공 시 홈으로 리다이렉트

**경기 상세** ([app/matches/\[id\]/page.tsx](file:///Users/jhg/hisporty-v2/frontend/app/matches/%5Bid%5D/page.tsx)):
- 경기 정보 카드 (팀 로고, 점수, 날짜, 구장)
- 평균 평점 및 리뷰 개수
- 리뷰 목록 (별점, 코멘트, 관람방식, 동행인)
- 리뷰 작성 폼 (인증된 사용자만):
  - 별점 선택기 (1-5)
  - 관람방식 버튼 (직관/집관/펍)
  - 동행인 입력
  - 코멘트 textarea

#### 4. API 통합
[lib/api.ts](file:///Users/jhg/hisporty-v2/frontend/lib/api.ts):
- Axios 인스턴스 설정
- 자동 JWT 토큰 헤더 추가
- 타입 안전한 API 함수

---

## 🚀 실행 방법

### 1. 백엔드 실행

> [!IMPORTANT]
사용자에게 Supabase PostgreSQL 연결 정보가 필요합니다:
> - Host
> - Database name
> - User
> - Password

```bash
cd /Users/jhg/hisporty-v2/backend

# 가상환경 생성 (권장)
python3 -m venv venv
source venv/bin/activate

# 의존성 설치
pip install -r requirements.txt

# database.py에서 DATABASE_URL 수정
# 또는:
export DATABASE_URL="postgresql://user:password@host:5432/dbname"

# 데이터베이스 시딩
python seed_data.py

# 서버 실행
uvicorn main:app --reload
```

✅ 백엔드: http://localhost:8000
✅ API Docs: http://localhost:8000/docs

### 2. 프론트엔드 실행

```bash
cd /Users/jhg/hisporty-v2/frontend

# 의존성 설치
npm install

# 환경 변수 설정 (수동)
# .env.local 파일 생성하고:
# NEXT_PUBLIC_API_URL=http://localhost:8000 추가

# 서버 실행
npm run dev
```

✅ 프론트엔드: http://localhost:3000

---

## 🧪 테스트 시나리오

### 1. 회원가입/로그인 플로우
1. http://localhost:3000/signup 접속
2. 정보 입력 + 팀 선택
3. 가입 완료 후 로그인 페이지로 이동
4. 로그인 성공 → 홈으로 리다이렉트

### 2. 경기 조회
1. 홈 페이지에서 경기 목록 확인
2. 경기 카드 클릭 → 상세 페이지 이동
3. 경기 정보, 평균 평점, 리뷰 목록 확인

### 3. 리뷰 작성
1. 경기 상세 페이지
2. 리뷰 작성 폼:
   - 별점 선택 (1-5)
   - 관람 방식 선택 (직관/집관/펍)
   - 동행인 입력
   - 코멘트 작성
3. 제출 → 리뷰 목록에 즉시 표시

---

## 📊 주요 기술 결정

| 항목 | 선택 | 이유 |
|------|------|------|
| Frontend Framework | Next.js 14 (App Router) | SSR, 최적화, 라우팅 내장 |
| Styling | TailwindCSS v4 | 빠른 개발, 커스터마이징 |
| Backend | FastAPI | 고성능, 자동 API 문서 |
| Auth | JWT | Stateless, 확장성 |
| Database | PostgreSQL (Supabase) | 관계형 데이터, 호스팅 편의성 |

---

## 🔜 다음 단계

### Phase 2 Features
- [ ] **프로필 페이지**: 내 리뷰 히스토리, 통계
- [ ] **팔로우 시스템**: 다른 사용자 팔로우
- [ ] **리뷰 좋아요**: 유용한 리뷰에 좋아요
- [ ] **팀별 필터**: 특정 팀 경기만 보기
- [ ] **통계 대시보드**: 사용자 활동 분석

### 배포
- [ ] **Backend**: Railway 또는 Render
- [ ] **Frontend**: Vercel
- [ ] **Database**: Supabase (이미 클라우드)

### 고도화
- [ ] **실시간 스크래핑**: KBO 공식 사이트에서 최신 경기 데이터
- [ ] **이미지 업로드**: 리뷰에 사진 첨부
- [ ] **알림 시스템**: 경기 시작 알림, 팔로워 리뷰 알림
- [ ] **소셜 로그인**: Google, Kakao OAuth

---

## 📝 코드 하이라이트

### 별점 입력 컴포넌트
경기 상세 페이지에서 Lucide React의 Star 아이콘을 사용한 인터랙티브 별점 선택:

```tsx
{[1, 2, 3, 4, 5].map((star) => (
  <button
    key={star}
    type="button"
    onClick={() => setReviewForm({ ...reviewForm, rating: star })}
  >
    <Star
      className={`w-8 h-8 ${
        star <= reviewForm.rating
          ? 'fill-[--color-accent] text-[--color-accent]'
          : 'text-gray-300'
      }`}
    />
  </button>
))}
```

### JWT 자동 헤더 추가
API 클라이언트에서 localStorage의 토큰을 자동으로 요청에 추가:

```typescript
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});
```

---

## ✅ 결과

- ✅ **완전한 풀스택 애플리케이션** 완성
- ✅ **모던하고 반응형 UI** 구현
- ✅ **안전한 인증 시스템** 구축
- ✅ **확장 가능한 아키텍처** 설계
- ✅ **개발자 친화적 문서화** 제공

사용자가 **Supabase 연결 정보만 입력하면 바로 실행 가능**한 상태입니다! 🚀
