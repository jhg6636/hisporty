# Hisporty Reimplementation Plan

Complete rebuild of the Hisporty KBO match review platform using modern web technologies. This project will provide users with a sleek, Watcha Pedia-style interface to rate and review KBO baseball games.

## User Review Required

> [!IMPORTANT]
> **New Technology Stack**: Migrating frontend from React to Next.js 14 with App Router. This enables better performance, built-in routing, and server-side rendering capabilities.

> [!IMPORTANT]
> **Mock Data Strategy**: Starting with hardcoded mock match data instead of live scraping to accelerate MVP development. Scraper can be added in Phase 2.

> [!IMPORTANT]
> **Supabase Setup**: Will need your Supabase database connection details (host, database name, user, password) to configure backend connectivity.

## Proposed Changes

### Backend Component (FastAPI + PostgreSQL)

#### [NEW] [project_structure.txt](file:///Users/jhg/hisporty-v2/backend/project_structure.txt)
Directory structure documentation for the backend

#### [NEW] [requirements.txt](file:///Users/jhg/hisporty-v2/backend/requirements.txt)
Python dependencies:
- `fastapi` - Web framework
- `uvicorn[standard]` - ASGI server
- `sqlalchemy` - ORM
- `psycopg2-binary` - PostgreSQL driver
- `pydantic` - Data validation
- `python-jose[cryptography]` - JWT handling
- `passlib[bcrypt]` - Password hashing
- `python-multipart` - Form data support

#### [NEW] [database.py](file:///Users/jhg/hisporty-v2/backend/database.py)
- Database connection configuration
- SQLAlchemy engine and session setup
- Supabase PostgreSQL connection string
- Dependency injection for DB sessions

#### [NEW] [models.py](file:///Users/jhg/hisporty-v2/backend/models.py)
SQLAlchemy ORM models (matching existing schema):
- `User`: email, nickname, hashed_password, team_id, is_active
- `Team`: name, logo_url
- `Match`: match_date, stadium, status, home_team_id, away_team_id, scores
- `Review`: rating, comment, viewing_location, with_who, author_id, match_id
- `Follow`: follower_id, following_id (many-to-many)
- `Like`: user_id, review_id (many-to-many)

#### [NEW] [schemas.py](file:///Users/jhg/hisporty-v2/backend/schemas.py)
Pydantic schemas for request/response validation:
- Base schemas: `UserBase`, `TeamBase`, `MatchBase`, `ReviewBase`
- Create schemas: `UserCreate`, `MatchCreate`, `ReviewCreate`
- Response schemas with relationships
- `Token`, `TokenData` for authentication

#### [NEW] [security.py](file:///Users/jhg/hisporty-v2/backend/security.py)
- Password hashing with bcrypt
- JWT token creation and verification
- Token expiration handling (30-day validity)
- Password verification utilities

#### [NEW] [crud.py](file:///Users/jhg/hisporty-v2/backend/crud.py)
Database operations:
- User CRUD: create, get by email, get by id
- Team operations: get all, get by id
- Match operations: get all, filter by date/team, get by id
- Review operations: create, get by match, get by user, update, delete
- Follow/Like operations

#### [NEW] [routers/auth.py](file:///Users/jhg/hisporty-v2/backend/routers/auth.py)
Authentication endpoints:
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - Login with JWT token

#### [NEW] [routers/teams.py](file:///Users/jhg/hisporty-v2/backend/routers/teams.py)
Team endpoints:
- `GET /api/teams` - List all KBO teams

#### [NEW] [routers/matches.py](file:///Users/jhg/hisporty-v2/backend/routers/matches.py)
Match endpoints:
- `GET /api/matches` - List matches with filters (date, team)
- `GET /api/matches/{id}` - Match details

#### [NEW] [routers/reviews.py](file:///Users/jhg/hisporty-v2/backend/routers/reviews.py)
Review endpoints:
- `POST /api/reviews` - Create review (authenticated)
- `GET /api/reviews?match_id={id}` - Reviews for a match
- `GET /api/reviews?user_id={id}` - User's review history
- `DELETE /api/reviews/{id}` - Delete own review

#### [NEW] [seed_data.py](file:///Users/jhg/hisporty-v2/backend/seed_data.py)
Data seeding script:
- 10 KBO teams with logos
- Mock match data (recent season games)
- Sample reviews for demonstration

#### [NEW] [main.py](file:///Users/jhg/hisporty-v2/backend/main.py)
FastAPI application:
- CORS configuration for Next.js frontend
- Router registration
- Database initialization
- Startup event for data seeding

---

### Frontend Component (Next.js 14 + TailwindCSS)

#### [NEW] [package.json](file:///Users/jhg/hisporty-v2/frontend/package.json)
Dependencies:
- `next@14` - Framework
- `react@18`, `react-dom@18`
- `typescript`
- `tailwindcss` - Styling
- `@radix-ui/*` - Headless UI components (via shadcn/ui)
- `lucide-react` - Icons
- `axios` - API client
- `date-fns` - Date formatting
- `zustand` - State management

#### [NEW] [tailwind.config.ts](file:///Users/jhg/hisporty-v2/frontend/tailwind.config.ts)
TailwindCSS configuration:
- Custom color palette (baseball-themed: navy, red, white)
- Dark mode support
- Custom spacing and typography
- shadcn/ui integration

#### [NEW] [app/layout.tsx](file:///Users/jhg/hisporty-v2/frontend/app/layout.tsx)
Root layout:
- HTML structure with dark mode support
- Global navigation bar
- Footer
- Auth provider wrapper

#### [NEW] [app/globals.css](file:///Users/jhg/hisporty-v2/frontend/app/globals.css)
Global styles:
- TailwindCSS imports
- CSS variables for theming
- Custom scrollbar styles
- Glassmorphism utilities

#### [NEW] [app/page.tsx](file:///Users/jhg/hisporty-v2/frontend/app/page.tsx)
Home page:
- Hero section with tagline
- Featured/recent matches grid
- Filter controls (date, team)
- Responsive card layout

#### [NEW] [app/signup/page.tsx](file:///Users/jhg/hisporty-v2/frontend/app/signup/page.tsx)
Sign up page:
- Form with email, nickname, password
- Team selection dropdown
- Client-side validation
- Redirect to login on success

#### [NEW] [app/login/page.tsx](file:///Users/jhg/hisporty-v2/frontend/app/login/page.tsx)
Login page:
- Email and password form
- JWT token storage
- Redirect to home on success

#### [NEW] [app/matches/[id]/page.tsx](file:///Users/jhg/hisporty-v2/frontend/app/matches/[id]/page.tsx)
Match detail page:
- Match information card (teams, score, date, stadium)
- Review statistics (average rating, count)
- Review list with pagination
- Write review section (authenticated users only)

#### [NEW] [app/profile/page.tsx](file:///Users/jhg/hisporty-v2/frontend/app/profile/page.tsx)
User profile page:
- User stats (total reviews, favorite team)
- Review history timeline
- Edit profile option

#### [NEW] [components/ui/*](file:///Users/jhg/hisporty-v2/frontend/components/ui/)
shadcn/ui components:
- `button.tsx` - Styled button variants
- `card.tsx` - Content cards
- `input.tsx` - Form inputs
- `select.tsx` - Dropdown selects
- `dialog.tsx` - Modal dialogs
- `badge.tsx` - Status badges
- `avatar.tsx` - User avatars

#### [NEW] [components/MatchCard.tsx](file:///Users/jhg/hisporty-v2/frontend/components/MatchCard.tsx)
Match display card:
- Team logos and names
- Score display
- Date and stadium info
- Average rating badge
- Click to view details

#### [NEW] [components/ReviewCard.tsx](file:///Users/jhg/hisporty-v2/frontend/components/ReviewCard.tsx)
Review display card:
- Star rating visualization
- User info with avatar
- Comment text
- Viewing location and companion badges
- Like button (if authenticated)

#### [NEW] [components/ReviewForm.tsx](file:///Users/jhg/hisporty-v2/frontend/components/ReviewForm.tsx)
Review creation form:
- Star rating selector
- Comment textarea
- Viewing location radio (직관/집관/펍)
- Companion text input
- Submit handler

#### [NEW] [components/Navbar.tsx](file:///Users/jhg/hisporty-v2/frontend/components/Navbar.tsx)
Navigation bar:
- Logo and app name
- Navigation links
- User menu (if authenticated)
- Dark mode toggle

#### [NEW] [lib/api.ts](file:///Users/jhg/hisporty-v2/frontend/lib/api.ts)
API client:
- Axios instance with base URL
- Auth token interceptor
- Error handling
- Typed API functions for all endpoints

#### [NEW] [lib/auth.ts](file:///Users/jhg/hisporty-v2/frontend/lib/auth.ts)
Auth utilities:
- Token storage (localStorage)
- Get current user
- Login/logout helpers
- Auth state hook

#### [NEW] [types/index.ts](file:///Users/jhg/hisporty-v2/frontend/types/index.ts)
TypeScript type definitions:
- `User`, `Team`, `Match`, `Review` interfaces
- API request/response types

---

### Configuration Files

#### [NEW] [.env.example](file:///Users/jhg/hisporty-v2/.env.example)
Environment variable template for both backend and frontend

#### [NEW] [README.md](file:///Users/jhg/hisporty-v2/README.md)
Project documentation:
- Setup instructions
- Technology stack overview
- Development workflow
- API documentation

## Verification Plan

### Automated Tests

```bash
# Start backend server
cd backend
python -m uvicorn main:app --reload

# Start frontend dev server
cd frontend
npm run dev
```

### Manual Verification

1. **Authentication Flow**
   - Sign up with new user
   - Verify JWT token is stored
   - Log out and log back in
   - Verify protected routes work

2. **Match Browsing**
   - View match list on home page
   - Filter by team
   - Click into match details
   - Verify data displays correctly

3. **Review Creation**
   - Create review for a match
   - Verify it appears in match detail page
   - Check it shows in profile history
   - Test validation errors

4. **UI/UX**
   - Test dark mode toggle
   - Verify responsive design on mobile
   - Check all hover effects and animations
   - Accessibility testing (keyboard navigation)

5. **Browser Testing**
   - Chrome, Firefox, Safari
   - Mobile browsers
