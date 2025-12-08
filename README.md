# Hisporty v2.0

⚾ **KBO 경기 리뷰 플랫폼** - 야구 경기를 평가하고 리뷰를 공유하는 웹 서비스

## 🚀 기술 스택

### Backend
- **FastAPI** - 고성능 Python 웹 프레임워크
- **SQLAlchemy** - ORM
- **PostgreSQL** (Supabase) - 데이터베이스
- **JWT** - 인증

### Frontend
- **Next.js 14** - React 프레임워크 (App Router)
- **TypeScript** - 타입 안전성
- **TailwindCSS** - 스타일링
- **Axios** - API 클라이언트
- **Zustand** - 상태 관리
- **date-fns** - 날짜 포맷팅
- **Lucide React** - 아이콘

## 📁 프로젝트 구조

```
hisporty-v2/
├── backend/                 # FastAPI 백엔드
│   ├── routers/            # API 라우터
│   │   ├── auth.py        # 인증 엔드포인트
│   │   ├── teams.py       # 팀 엔드포인트
│   │   ├── matches.py     # 경기 엔드포인트
│   │   └── reviews.py     # 리뷰 엔드포인트
│   ├── database.py        # DB 연결 설정
│   ├── models.py          # SQLAlchemy 모델
│   ├── schemas.py         # Pydantic 스키마
│   ├── crud.py            # CRUD 함수
│   ├── security.py        # JWT & 비밀번호 해싱
│   ├── seed_data.py       # 데이터 시딩
│   ├── main.py            # FastAPI 앱
│   └── requirements.txt   # Python 의존성
│
└── frontend/               # Next.js 프론트엔드
    ├── app/               # App Router 페이지
    │   ├── layout.tsx    # 루트 레이아웃
    │   ├── page.tsx      # 홈 (경기 목록)
    │   ├── signup/       # 회원가입
    │   ├── login/        # 로그인
    │   └── matches/[id]/ # 경기 상세
    ├── components/        # React 컴포넌트
    │   └── ui/           # UI 컴포넌트
    ├── lib/              # 유틸리티
    │   ├── api.ts        # API 클라이언트
    │   └── utils.ts      # 헬퍼 함수
    └── types/            # TypeScript 타입

```

## 🛠️ 설치 및 실행

### 1. Supabase PostgreSQL 설정

Supabase 대시보드에서 데이터베이스 연결 정보를 확인하세요.

### 2. 백엔드 설정

```bash
cd backend

# 가상 환경 생성 (권장)
python3 -m venv venv
source venv/bin/activate  # macOS/Linux
# Windows: venv\Scripts\activate

# 의존성 설치
pip install -r requirements.txt

# 환경 변수 설정
# database.py에서 DATABASE_URL 수정 또는 .env 파일 생성
export DATABASE_URL="postgresql://user:password@host:5432/dbname"

# 데이터베이스 시딩 (KBO 팀 및 Mock 경기 데이터)
python seed_data.py

# 서버 실행
uvicorn main:app --reload
```

백엔드 API는 http://localhost:8000 에서 실행됩니다.
API 문서: http://localhost:8000/docs

### 3. 프론트엔드 설정

```bash
cd frontend

# 의존성 설치
npm install

# 환경 변수 설정 (.env.local 파일 생성)
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local

# 개발 서버 실행
npm run dev
```

프론트엔드는 http://localhost:3000 에서 실행됩니다.

## ✨ 주요 기능

### ✅ 구현 완료
- 🔐 **사용자 인증**: 회원가입, 로그인 (JWT)
- ⚾ **KBO 팀 데이터**: 10개 KBO 팀 정보
- 📅 **경기 목록**: 날짜별 경기 일정 및 결과
- ⭐ **경기 리뷰**: 평점, 코멘트, 관람 방식, 동행인 정보
- 📊 **통계**: 경기별 평균 평점 및 리뷰 개수
- 🌓 **다크 모드**: 자동 시스템 테마 감지

### 🚧 향후 개발 예정
- 👤 프로필 페이지 (내 리뷰 히스토리)
- 👥 팔로우/팔로워 기능
- ❤️ 리뷰 좋아요
- 🏆 팀별 필터링
- 📈 통계 대시보드
- 🕷️ 실시간 KBO 스크래핑

## 🎨 디자인

- **컬러 팔레트**: 야구 테마 (Navy, Red, Amber)
- **다크 모드**: 자동 감지 및 커스텀 테마
- **반응형**: 모바일, 태블릿, 데스크톱 대응
- **Glassmorphism**: 모던한 글래스 효과

## 📝 API 엔드포인트

### 인증
- `POST /api/auth/signup` - 회원가입
- `POST /api/auth/login` - 로그인
- `GET /api/auth/me` - 현재 사용자 정보

### 팀
- `GET /api/teams` - 전체 팀 목록

### 경기
- `GET /api/matches` - 경기 목록 (필터: team_id, start_date, end_date)
- `GET /api/matches/{id}` - 경기 상세

### 리뷰
- `GET /api/reviews?match_id={id}` - 경기별 리뷰
- `GET /api/reviews?user_id={id}` - 사용자별 리뷰
- `POST /api/reviews` - 리뷰 작성 (인증 필요)
- `DELETE /api/reviews/{id}` - 리뷰 삭제 (인증 필요)

## 🧪 개발 팁

### 백엔드 테스트
FastAPI Swagger UI 사용: http://localhost:8000/docs

### 프론트엔드 디버깅
브라우저 개발자 도구에서 Network 탭을 확인하여 API 호출 상태를 모니터링하세요.

### 데이터베이스 리셋
```bash
cd backend
# 시딩 스크립트 재실행
python seed_data.py
```

## 📄 라이선스

MIT License

## 👨‍💻 개발자

Built with ❤️ by Hisporty Team
