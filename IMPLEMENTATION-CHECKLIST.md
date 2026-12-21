# Institution Portal Frontend - Implementation Checklist

**Target Completion**: 4-6 weeks  
**Reference**: STRUCTURE-COMPARISON.md  
**Last Updated**: December 21, 2026

---

## ✅ PHASE 0: Foundation (COMPLETE)

- [x] Design system (variables.css, tailwind.css, index.css)
- [x] Core UI components (Button, Input, Card, Alert, Modal)
- [x] TypeScript strict configuration
- [x] Build tools (Vite, ESLint, Prettier, Jest)
- [x] Package.json with all dependencies
- [x] Path aliases configured
- [x] Verification checklist

**Foundation Files**: 15 files  
**Status**: COMPLETE ✅

---

## ⏳ PHASE 1: MVP - Critical Path (1-2 Weeks)

### Sprint 1.1: Bootstrap & App Setup (Days 1-2)

#### Priority 1: Entry Points

- [ ] **src/main.tsx** (15-20 lines)
  - React bootstrap
  - Render App component to #root
  - Import styles/index.css
  - Setup React Router

- [ ] **src/app/App.tsx** (30-50 lines)
  - AuthProvider wrapper
  - Main Router component
  - Error boundary (optional)
  - Layout structure

**Checklist**:
- [ ] `npm run dev` runs without errors
- [ ] App loads in browser at http://localhost:5173
- [ ] Page shows "App component" message
- [ ] No console errors

---

### Sprint 1.2: Authentication State (Days 2-3)

#### Priority 2: Context & Hooks

- [ ] **src/context/AuthContext.tsx** (100-150 lines)
  - AuthProvider component
  - User state: `authenticatedUser`, `isLoading`, `error`
  - Sign in/out methods
  - Session validation on mount
  - Local storage for session persistence

- [ ] **src/hooks/useAuth.ts** (30-50 lines)
  - useContext(AuthContext)
  - Return auth state and methods
  - Error handling

- [ ] **src/types/index.ts** - Update with auth types
  ```typescript
  export interface AuthUser {
    username: string;
    email: string;
    attributes?: Record<string, string>;
  }
  
  export enum UserRole {
    ADMIN = 'ADMIN',
    MANAGER = 'MANAGER',
    VIEWER = 'VIEWER',
  }
  ```

**Checklist**:
- [ ] `useAuth()` hook works in components
- [ ] Can set authenticated user
- [ ] Can clear authentication
- [ ] Session persists on page reload (localStorage)
- [ ] TypeScript compilation succeeds

---

### Sprint 1.3: AWS Configuration (Days 2-3)

#### Priority 3: AWS & Config Files

- [ ] **src/config/awsConfig.ts** (40-60 lines)
  - Amplify.configure() with Cognito settings
  - Use environment variables from .env
  - Export Amplify instance

- [ ] **src/services/auth/authService.ts** (150-200 lines)
  - signIn(email, password)
  - signUp(email, password, attributes)
  - confirmSignUp(email, code)
  - signOut()
  - getCurrentUser()
  - fetchAuthSession()
  - Error handling

- [ ] **.env.example** (15-20 lines)
  ```env
  VITE_AWS_REGION=us-east-1
  VITE_AWS_COGNITO_USER_POOL_ID=...
  VITE_AWS_COGNITO_CLIENT_ID=...
  VITE_AWS_COGNITO_DOMAIN=...
  VITE_API_BASE_URL=http://localhost:3000/api
  ```

**Checklist**:
- [ ] .env file created from .env.example
- [ ] Amplify initializes without errors
- [ ] AWS region/pool IDs configured
- [ ] Can import authService in components
- [ ] No TypeScript errors

---

### Sprint 1.4: Auth Components (Days 3-4)

#### Priority 4: Sign In, Sign Up, Confirm Email

- [ ] **src/components/auth/SignIn/SignIn.tsx** (150-200 lines)
  - Email & password inputs
  - "Sign In" button
  - "Forgot Password" link
  - "Don't have an account? Sign Up" link
  - Loading state
  - Error display
  - On success: navigate to /dashboard
  - Use authService.signIn()

- [ ] **src/components/auth/SignUp/SignUp.tsx** (150-200 lines)
  - Email input
  - Password input
  - Confirm password input
  - Date of birth picker
  - Accept terms checkbox
  - "Sign Up" button
  - Loading state
  - Validation
  - On success: navigate to /confirm-signup
  - Use authService.signUp()

- [ ] **src/components/auth/ConfirmSignUp/ConfirmSignUp.tsx** (80-120 lines)
  - Email display (read-only)
  - Code input (6 digits)
  - "Resend Code" button
  - "Confirm" button
  - Loading state
  - Error display
  - On success: navigate to /signin
  - Use authService.confirmSignUp()

**Checklist**:
- [ ] SignIn form renders
- [ ] SignUp form renders
- [ ] ConfirmSignUp form renders
- [ ] Form validation works
- [ ] Errors display properly
- [ ] Loading states show spinners
- [ ] All inputs have labels and accessibility
- [ ] No console errors

---

### Sprint 1.5: Routing & Layout (Days 4-5)

#### Priority 5: Routes & Protected Layouts

- [ ] **src/routes/AppRoutes.tsx** (60-100 lines)
  - Public routes: /signin, /signup, /confirm-signup
  - Protected routes wrapped in AppShell layout
  - Root "/" redirects to /signin (if not authenticated) or /dashboard (if authenticated)
  - 404 fallback

- [ ] **src/layouts/AppShell.tsx** (80-120 lines)
  - Outlet for child routes
  - Check useAuth() - redirect to /signin if not authenticated
  - Include Sidebar navigation
  - Header with logout button
  - Responsive layout

- [ ] **src/components/layout/Sidebar.tsx** (100-150 lines)
  - Navigation links: Dashboard, Results, Settings, etc.
  - Active route highlighting
  - Responsive (hide on mobile, show menu button)
  - Logout button

- [ ] **src/constants/enums.ts** (40-60 lines)
  ```typescript
  export enum UserRole {
    ADMIN = 'ADMIN',
    MANAGER = 'MANAGER',
    VIEWER = 'VIEWER',
  }
  
  export enum SortOrder {
    ASC = 'asc',
    DESC = 'desc',
  }
  ```

**Checklist**:
- [ ] Routes render without errors
- [ ] Can navigate to /signin
- [ ] Can navigate to /signup
- [ ] Protected routes redirect to signin when not authenticated
- [ ] Sidebar renders in protected pages
- [ ] Active link highlighting works
- [ ] Logout clears authentication

---

### Sprint 1.6: HTTP Client & Services (Days 4-5)

#### Priority 6: API Layer

- [ ] **src/services/apiClient.ts** (100-150 lines)
  - Base URL from environment
  - Inject Amplify auth token automatically
  - Request/response interceptors
  - Error handling (parse error messages)
  - Retry logic (optional)
  - Export fetch-like interface: `get()`, `post()`, `put()`, `delete()`

- [ ] **src/config/constants.ts** (30-50 lines)
  ```typescript
  export const API_ENDPOINTS = {
    AUTH: '/auth',
    INSTITUTIONS: '/institutions',
    TEAMS: '/teams',
    RESULTS: '/results',
    USERS: '/users',
  };
  
  export const PAGINATION_DEFAULTS = {
    PAGE_SIZE: 20,
    MAX_PAGE_SIZE: 100,
  };
  ```

**Checklist**:
- [ ] apiClient initializes
- [ ] Can make GET/POST/PUT/DELETE requests
- [ ] Auth token injected automatically
- [ ] Errors parsed and formatted
- [ ] TypeScript types correct

---

### Sprint 1.7: First Page (Days 5)

#### Priority 7: Dashboard Page

- [ ] **src/pages/Dashboard/Dashboard.tsx** (100-150 lines)
  - Welcome message with user's name
  - Display user role
  - Links to main features (Results, Teams, Settings)
  - Quick stats cards (optional)
  - Use UserProfileContext (define next)

- [ ] **src/context/UserProfileContext.tsx** (100-150 lines)
  - UserProfileProvider
  - User profile state: name, email, role, institution
  - Set/update profile methods
  - Fetch profile from API on mount

**Checklist**:
- [ ] Dashboard page renders
- [ ] User info displayed
- [ ] Can navigate back from dashboard
- [ ] Logout from dashboard works
- [ ] Page refresh maintains authentication

---

### Sprint 1.8: Testing Setup (Day 5)

#### Priority 8: Jest Configuration

- [ ] **tests/setup.ts** (30-50 lines)
  - Setup DOM testing library
  - Mock AWS Amplify
  - Setup fetchMock or MSW
  - Global test utilities

- [ ] **src/__mocks__/authMocks.ts** (40-60 lines)
  - Mock Amplify Auth
  - Mock authService
  - Mock user data

**Checklist**:
- [ ] `npm test` runs without errors
- [ ] Can run first component test
- [ ] Mocks work for Amplify

---

## 📋 PHASE 1 COMPLETE CHECKLIST

**MVP Deliverables**:
- [ ] Login workflow operational (SignIn → Confirm → Dashboard)
- [ ] User can sign up, confirm email, sign in
- [ ] Authentication state persists across page reload
- [ ] Protected routes work (redirects to signin if not authenticated)
- [ ] Navigation sidebar present in protected pages
- [ ] All 10+ critical files created
- [ ] TypeScript compilation succeeds
- [ ] `npm run build` completes successfully
- [ ] `npm test` runs without errors
- [ ] No console errors/warnings

**Testing Complete**:
- [ ] All 10 components have basic unit tests
- [ ] Auth flow tested end-to-end
- [ ] Protected routes tested

**Timeline**: 1-2 weeks

---

## ⏳ PHASE 2: Institution-Specific Features (2-3 Weeks)

### Sprint 2.1: Results Page

- [ ] **src/pages/Results/Results.tsx** (200+ lines)
  - Results table/list
  - Filters (date range, test, student)
  - Search input
  - Sorting
  - Pagination
  - Export to CSV

- [ ] **src/services/results/resultsService.ts**
  - fetchResults(filters)
  - exportResults(filters)

**Timeline**: 3-4 days

---

### Sprint 2.2: Team Management

- [ ] **src/pages/Teams/TeamsList.tsx**
  - List all teams
  - Create button
  - Edit/delete actions

- [ ] **src/pages/Teams/CreateTeam.tsx**
  - Form to create new team
  - Name, description fields

- [ ] **src/pages/Teams/EditTeam.tsx**
  - Edit existing team
  - Delete confirmation

- [ ] **src/services/teams/teamsService.ts**
  - fetchTeams()
  - createTeam(data)
  - updateTeam(id, data)
  - deleteTeam(id)

**Timeline**: 4-5 days

---

### Sprint 2.3: Access Control

- [ ] **src/pages/AccessControl/RoleMatrix.tsx**
  - User/team permission matrix
  - Assign roles per team
  - Bulk operations

- [ ] **src/services/access/accessService.ts**
  - fetchAccessMatrix()
  - updateUserRole(userId, role)
  - updateTeamAccess(teamId, users)

**Timeline**: 3-4 days

---

### Sprint 2.4: Advanced Components

- [ ] **src/components/common/Combobox/Combobox.tsx** (100+ lines)
  - Searchable dropdown
  - Multiple selection
  - Keyboard navigation

- [ ] **src/components/common/Dropdown/Dropdown.tsx** (80+ lines)
  - Simple dropdown
  - Click-to-open
  - Keyboard support

- [ ] **src/components/common/Toast/Toast.tsx** (120+ lines)
  - Toast notification
  - Auto-dismiss
  - Multiple types (success, error, warning, info)

- [ ] **src/components/common/Stepper/Stepper.tsx** (100+ lines)
  - Multi-step form UI
  - Step validation
  - Previous/Next navigation

**Timeline**: 4-5 days

---

### Sprint 2.5: Advanced Pages

- [ ] **src/pages/Settings/Settings.tsx**
  - User profile edit
  - Password change
  - Institution settings (if admin)
  - Webhook configuration

- [ ] **src/pages/Reports/Reports.tsx**
  - Reporting dashboard
  - Charts (Recharts)
  - Export reports

**Timeline**: 3-4 days

---

### Sprint 2.6: Testing

- [ ] Component unit tests for new components
- [ ] Integration tests for pages
- [ ] Service tests with API mocks

**Timeline**: 2-3 days

---

## 🎯 PHASE 3: Polish & Deployment (1+ Week)

### Sprint 3.1: Code Quality

- [ ] Run Snyk security scan
  ```bash
  npx snyk test
  ```

- [ ] Run SonarQube analysis
- [ ] Fix security vulnerabilities
- [ ] Achieve 80%+ test coverage

**Timeline**: 1-2 days

---

### Sprint 3.2: Performance

- [ ] Lighthouse audit
- [ ] Bundle size analysis
- [ ] Code splitting optimization
- [ ] Image optimization

**Timeline**: 1-2 days

---

### Sprint 3.3: Documentation

- [ ] [ ] README.md - Project overview
- [ ] [ ] DEVELOPMENT.md - Developer setup
- [ ] [ ] API.md - API documentation
- [ ] [ ] COMPONENTS.md - Component library
- [ ] [ ] CONTRIBUTING.md - Contribution guidelines

**Timeline**: 1-2 days

---

### Sprint 3.4: Infrastructure

- [ ] [ ] CDK stacks for frontend deployment
- [ ] [ ] CI/CD pipeline (.gitlab-ci.yml or GitHub Actions)
- [ ] [ ] Environment configuration (dev, sit, uat, prod)
- [ ] [ ] Deployment scripts

**Timeline**: 2-3 days

---

### Sprint 3.5: E2E Testing

- [ ] [ ] Install Playwright
- [ ] [ ] Write E2E tests for critical flows
- [ ] [ ] Authentication flow E2E test
- [ ] [ ] Results search E2E test
- [ ] [ ] Team management E2E test

**Timeline**: 2-3 days

---

## 📊 Tracking & Metrics

### By-Week Progress Targets

| Week | Phase | Files | Tests | Commits | Status |
|------|-------|-------|-------|---------|--------|
| **Week 1** | Phase 1a | 15 | 10 | 20+ | Foundation + Bootstrap |
| **Week 2** | Phase 1b | 15 | 10 | 20+ | Auth + Routes |
| **Week 3-4** | Phase 2 | 30 | 25 | 30+ | Institution Features |
| **Week 5-6** | Phase 3 | 15 | 15 | 15+ | Polish + Deploy |

### Code Quality Targets

| Metric | Target | Method |
|--------|--------|--------|
| Test Coverage | 80%+ | `npm run test:coverage` |
| TypeScript Errors | 0 | `npm run typecheck` |
| ESLint Errors | 0 | `npm run lint` |
| Security Issues | 0 | `npx snyk test` |
| Bundle Size | <150KB | `npm run build` |

---

## 🚀 Daily Stand-up Template

```
## Daily Update - [DATE]

**Completed Today**:
- [ ] Item 1
- [ ] Item 2

**In Progress**:
- [ ] Item 3 (% done)

**Blockers/Issues**:
- Issue 1: description

**Tomorrow's Priority**:
1. Task 1
2. Task 2
3. Task 3

**Metrics**:
- Lines of code: +XXX
- Test coverage: XX%
- Commits: XX
```

---

## 📌 Important Notes

### Authentication
- Cognito User Pool: `us-east-1_xxxxxxxxxxxx` (Institution MSP-345)
- Client ID: Configure in .env
- Callback URLs: http://localhost:5173, https://[domain]/

### API Integration
- Base URL: Configure in .env (default: http://localhost:3000/api)
- Auth tokens injected automatically via apiClient
- Error handling: 401 → redirect to signin, 403 → show error

### Git Workflow
- Create feature branches: `feature/auth-setup`
- Commit often: `git commit -m "Add SignIn component"`
- Push daily: `git push -u origin feature/...`
- Create MR when ready for review

### Testing
- Unit tests: `npm test` (watch mode)
- Full suite: `npm run test:run` (single run)
- Coverage: `npm run test:coverage`
- E2E tests: `npm run test:e2e` (Phase 3)

### Linting & Format
- Before every commit: `npm run lint:fix && npm run format`
- Or use pre-commit hook: `.kiro/hooks/enforce-gates-before-push-lt.kiro.hook`

---

## 📚 Reference Files

**Comparison & Structure**:
- `STRUCTURE-COMPARISON.md` - Full structure analysis

**Configuration**:
- `vite.config.ts` - Build configuration
- `tsconfig.json` - TypeScript settings
- `.eslintrc.json` - Linting rules
- `jest.config.cjs` - Testing setup

**Design System**:
- `src/styles/variables.css` - Design tokens
- `src/styles/tailwind.css` - Tailwind theme
- `src/styles/index.css` - Global styles

**Reusable Components**:
- `src/components/common/Button/Button.tsx`
- `src/components/common/Input/Input.tsx`
- `src/components/common/Card/Card.tsx`
- `src/components/common/Alert/Alert.tsx`
- `src/components/common/Modal/Modal.tsx`

---

## ✅ Sign-Off Checklist

### Pre-Development
- [ ] Node.js >= 24 installed
- [ ] npm >= 10 installed
- [ ] `npm install` completed successfully
- [ ] `npm run dev` runs without errors
- [ ] All foundation files verified
- [ ] Environment variables configured

### Weekly Sign-Off
- [ ] All planned items completed
- [ ] Tests passing: `npm test`
- [ ] Linting passing: `npm run lint`
- [ ] TypeScript errors: 0
- [ ] Code formatted: `npm run format`
- [ ] MR submitted for review

### Phase Completion
- [ ] All files created for phase
- [ ] 80%+ test coverage
- [ ] All TypeScript strict mode violations resolved
- [ ] Security audit passed
- [ ] Documentation complete
- [ ] Ready for next phase

---

**Last Updated**: December 21, 2026  
**Document Owner**: Frontend Team  
**Version**: 1.0

