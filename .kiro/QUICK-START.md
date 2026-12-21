# 🚀 Quick Start Guide - Institution Results Service MVP

**Start Date**: August 11, 2026  
**MVP Target**: 8-12 weeks  
**Status**: Design Phase Complete ✅ Ready for Development  

---

## 📚 Read These First (In Order)

### 1️⃣ Design Direction (15 min read)
**File**: `../output/DD-Institution-Results-Service-MVP.md`

**What you'll learn:**
- Why we're building this (problem statement)
- What we're building (business objective)
- Who we're building for (target users)
- How we're building it (architecture decisions)
- What success looks like (metrics)
- Timeline & risks

**Key takeaway**: Admission officers need instant result verification

---

### 2️⃣ Development Standards (20 min read)
**File**: `steering/institution-development-standards.md`

**What you'll learn:**
- Tech stack (React 18+, Vite, CSS Modules)
- Folder structure
- Code style (camelCase, PascalCase, etc.)
- Component templates
- State management (Context API)
- Testing approach (Jest + RTL)

**Key takeaway**: Follow the conventions or align with team first

---

### 3️⃣ Frontend Specification (20 min read)
**File**: `specs/institution-results-service-frontend-spec.md`

**What you'll learn:**
- 7 pages to build (Login, Dashboard, Team, Settings, etc.)
- 8 reusable components (ResultCard, SearchForm, etc.)
- Pages and components required
- Hooks, services, utilities needed
- Styling guidelines

**Key takeaway**: This is your implementation blueprint

---

### 4️⃣ API Standards (10 min read)
**File**: `steering/institution-api-standards.md`

**What you'll learn:**
- 10+ REST endpoints with request/response examples
- Authentication (JWT tokens, Cognito)
- Error handling (status codes, messages)
- Rate limiting (5 searches/60s MVP)
- Mocking strategy for MVP

**Key takeaway**: Know the API contract before coding

---

### 5️⃣ Testing Guidelines (10 min read)
**File**: `steering/institution-testing-guidelines.md`

**What you'll learn:**
- Test structure (Jest + React Testing Library)
- Coverage targets (80%+)
- Writing unit tests (examples provided)
- Integration testing patterns
- Manual QA checklist

**Key takeaway**: 80%+ test coverage is mandatory

---

### 6️⃣ Security Checklist (5 min review)
**File**: `steering/institution-security-checklist.md`

**What you need to know:**
- Authentication done via Cognito (don't build custom auth)
- All requests HTTPS only
- Rate limiting enforced
- Input validation on client & server
- Never commit secrets (use .env.local)

**Key takeaway**: Follow the checklist before launch

---

## 🗂️ Folder Structure to Create

```
institution-results-portal/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── RequestAccess.jsx
│   │   ├── Setup.jsx
│   │   └── Portal/
│   │       ├── Dashboard.jsx
│   │       ├── Team.jsx
│   │       ├── Settings.jsx
│   │       └── Help.jsx
│   ├── components/
│   │   ├── common/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Button.jsx
│   │   ├── auth/
│   │   │   ├── LoginForm.jsx
│   │   │   ├── AccessRequestForm.jsx
│   │   │   └── SetupForm.jsx
│   │   ├── results/
│   │   │   ├── SearchForm.jsx
│   │   │   ├── ResultCard.jsx
│   │   │   └── ScoreVisualization.jsx
│   │   ├── team/
│   │   │   ├── TeamTable.jsx
│   │   │   └── InviteModal.jsx
│   │   └── settings/
│   │       └── InstitutionProfile.jsx
│   ├── context/
│   │   └── AuthContext.jsx (ROAuthContext)
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useApi.js
│   │   └── useRateLimit.js
│   ├── services/
│   │   ├── api.js
│   │   ├── auth.js
│   │   └── results.js
│   ├── utils/
│   │   ├── validators.js
│   │   ├── constants.js
│   │   └── formatters.js
│   ├── styles/
│   │   ├── variables.css
│   │   └── global.css
│   ├── App.jsx
│   └── index.jsx
├── __tests__/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   └── utils/
├── public/
│   └── index.html
├── package.json
├── vite.config.js
├── vitest.config.js
├── .env.example
└── README.md
```

---

## ✅ Week-by-Week Timeline

### Week 1-2: Setup & Scaffolding
- [ ] Set up repository structure
- [ ] Install dependencies (React, Router, Vite, Jest, RTL)
- [ ] Configure ESLint + Prettier
- [ ] Create `.env.example` with all required variables
- [ ] Create folder structure
- [ ] Set up Vite dev server
- [ ] Create component templates
- [ ] Scaffold all pages (empty)
- [ ] Scaffold all components (empty)

### Week 3-5: Pages Implementation
- [ ] Implement Login page
- [ ] Implement RequestAccess page
- [ ] Implement Setup page
- [ ] Implement Dashboard page (search form + results)
- [ ] Implement Team page (table + invite modal)
- [ ] Implement Settings page
- [ ] Implement Help page (FAQ)
- [ ] Connect pages with React Router
- [ ] Add sidebar navigation

### Week 6-7: State & Forms
- [ ] Build ROAuthContext
- [ ] Implement useAuth hook
- [ ] Build form validation (Assessment ID, Email, Password)
- [ ] Implement useRateLimit hook
- [ ] Build useApi hook
- [ ] Connect services (mocked API calls)
- [ ] Handle loading/error states
- [ ] Add success/error messages

### Week 8-9: Testing & Polish
- [ ] Write unit tests (80%+ coverage)
- [ ] Write integration tests
- [ ] Test all user flows
- [ ] Mobile responsiveness check
- [ ] Accessibility testing (keyboard, screen reader)
- [ ] Performance optimization
- [ ] Security review
- [ ] Bug fixes from testing

### Week 10-12: Pre-Launch
- [ ] Security checklist review
- [ ] Pen testing (if required)
- [ ] Design Authority approval
- [ ] Product sign-off
- [ ] Documentation complete
- [ ] Ready for backend integration (Phase 2)

---

## 🔧 Development Commands

```bash
# Initial setup
npm install
cp .env.example .env.local

# Development
npm run dev              # Start Vite dev server (port 5173)

# Testing
npm run test             # Run Jest tests
npm run test:cov         # Test coverage report
npm run test:watch       # Watch mode

# Code quality
npm run lint             # ESLint
npm run format           # Prettier format
npm run build            # Production build

# CI/CD (before commit)
npm run lint && npm run test && npm run build
```

---

## 📝 Before You Start Coding

### Checklist

- [ ] Read all 6 documents above (1.5 hours)
- [ ] Understand the architecture (pages, components, hooks)
- [ ] Know the styling approach (CSS Modules only, no Tailwind)
- [ ] Know the testing target (80%+ coverage)
- [ ] Know the code style (follow examples in standards)
- [ ] Understand rate limiting (5 searches/60s)
- [ ] Know the API contracts (from API standards)

### Setup Checklist

- [ ] Fork/clone repository
- [ ] Create feature branch
- [ ] Set up `.env.local`
- [ ] Run `npm install`
- [ ] Run `npm run dev` (verify Vite starts on port 5173)
- [ ] Run `npm run test` (verify Jest works)

### First Task

1. Create folder structure
2. Build Login page component (following template from spec)
3. Create LoginForm component
4. Add CSS Module styling
5. Write unit tests for LoginForm
6. Test locally with `npm run dev`

---

## 🎯 Key Principles

### 1. Follow the Spec
The Frontend Spec is your source of truth. Don't deviate without approval.

### 2. Test as You Code
Write tests alongside components. 80%+ coverage is mandatory, not optional.

### 3. Use CSS Modules Only
No Tailwind, no MUI, no Bootstrap. This aligns with IDP standards.

### 4. Mock APIs First
Don't wait for backend. Mock all responses in `src/services/api.js`.

### 5. Keyboard & Screen Reader
Test accessibility as you build. No mouse-only components.

### 6. Mobile First
Style for mobile, enhance for desktop. Test on real devices.

### 7. Document as You Go
Leave inline comments for complex logic. JSDoc for all functions.

### 8. Code Review Before Merge
All PRs require review. Address feedback before merging.

---

## 🚨 Common Pitfalls to Avoid

❌ **Don't**: Build custom authentication (use Cognito or mock with context)  
❌ **Don't**: Use Tailwind/MUI/Bootstrap (use CSS Modules)  
❌ **Don't**: Skip tests (80%+ coverage is mandatory)  
❌ **Don't**: Hardcode API URLs (use environment variables)  
❌ **Don't**: Use console.log for debugging (use logger)  
❌ **Don't**: Commit secrets (use .env.local, never .env)  
❌ **Don't**: Build mouse-only interactions (always keyboard accessible)  
❌ **Don't**: Skip security checklist (review before launch)  

---

## 💡 Tips for Success

✅ **Read the DD first** - Understanding the why helps with the how  
✅ **Follow the spec strictly** - It's been carefully designed  
✅ **Test early and often** - Catch bugs before they multiply  
✅ **Write JSDoc comments** - Future you will thank you  
✅ **Use semantic HTML** - Accessibility becomes easier  
✅ **Lazy load images** - Performance matters  
✅ **Memoize expensive components** - Prevent unnecessary re-renders  
✅ **Use TypeScript (optional in Phase 2)** - Catch more bugs early  

---

## 📞 Quick Reference

### File Locations

| What | Where |
|------|-------|
| Design Direction | `../output/DD-Institution-Results-Service-MVP.md` |
| Development Standards | `steering/institution-development-standards.md` |
| API Standards | `steering/institution-api-standards.md` |
| Frontend Spec | `specs/institution-results-service-frontend-spec.md` |
| Testing Guide | `steering/institution-testing-guidelines.md` |
| Security Guide | `steering/institution-security-checklist.md` |
| Project README | `README.md` (this directory) |

### Key Contact Info

| Role | Contact |
|------|---------|
| Design Producer | Jayadev Devaraj |
| Design Lead | Pete Edwards |
| Product Owner | Agnes Lee / Christopher Thomas |
| Security Lead | Romualdo Antonio |
| Data Governance | Karthikeyan B |

---

## 🎉 You're Ready!

You have:
- ✅ Complete Design Direction
- ✅ Comprehensive Standards
- ✅ Technical Specifications
- ✅ Testing Guidelines
- ✅ Security Checklist
- ✅ Implementation Blueprint

**Next Step**: Start building! Begin with Week 1-2 setup tasks.

**Questions?** Check the relevant steering document or ask the Design Lead.

---

**Last Updated**: August 11, 2026  
**Version**: 1.0  
**Status**: Ready for Development ✅
