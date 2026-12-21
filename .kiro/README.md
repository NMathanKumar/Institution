# Institution Results Service - Kiro Project Structure

## 📋 Overview

This directory contains all Kiro-managed files for the **Institution Results Service MVP** project, including Design Direction, steering guides, specifications, and project documentation.

**Project**: Institution Results Service MVP  
**Status**: Design Phase (DD - DRAFT)  
**Timeline**: 8-12 weeks (MVP)  
**Tech Stack**: React 18+ | React Router | CSS Modules | Serverless Backend

---

## 📁 Directory Structure

```
.kiro/
├── steering/                              # Development Standards & Guides
│   ├── institution-development-standards.md
│   ├── institution-code-style.md         (reference in main standards doc)
│   ├── institution-api-standards.md
│   ├── institution-security-checklist.md
│   ├── institution-testing-guidelines.md
│   └── README.md                         (THIS FILE)
│
├── specs/                                 # Technical Specifications
│   ├── institution-results-service-frontend-spec.md
│   ├── institution-results-service-backend-spec.md (Phase 2)
│   └── institution-results-service-database-spec.md (Phase 2)
│
└── hooks/                                 # Automation Hooks (Future)
    └── institution-enforce-standards.json (Optional - CI/CD validation)
```

---

## 📚 Documentation Index

### Design & Strategy

| Document | Location | Purpose |
|----------|----------|---------|
| **Design Direction (DD)** | `../output/DD-Institution-Results-Service-MVP.md` | High-level design, options analysis, decisions, roadmap |
| **DD Brainstorm** | `../output/dd-institution-results-service-brainstorm.md` | Detailed problem statement, options, risks, assumptions |

### Development Standards (Steering)

| Document | Purpose | When to Read |
|----------|---------|--------------|
| **Development Standards** | Frontend/backend architecture, code style, conventions | Before starting any coding |
| **API Standards** | REST endpoint design, request/response formats, mocking | Before implementing API client or endpoints |
| **Security Checklist** | Authentication, encryption, rate limiting, compliance | Before MVP launch, during security review |
| **Testing Guidelines** | Unit, integration, E2E test standards, coverage targets | Before writing tests |

### Technical Specifications

| Document | Purpose | Scope |
|----------|---------|-------|
| **Frontend Spec** | Component architecture, state management, styling | React, pages, hooks, services |
| **Backend Spec** | Lambda handlers, database design, API contracts | Infrastructure (Phase 2+) |
| **Database Spec** | DynamoDB tables, indexes, access patterns | Data layer (Phase 2+) |

---

## 🚀 Getting Started

### For New Developers

1. **Read the Design Direction** (5-10 min)
   - `../output/DD-Institution-Results-Service-MVP.md`
   - Understand the problem, objective, architecture, decisions

2. **Read Development Standards** (10-15 min)
   - `.kiro/steering/institution-development-standards.md`
   - Learn project conventions, folder structure, code style

3. **Read Frontend Spec** (15-20 min)
   - `.kiro/specs/institution-results-service-frontend-spec.md`
   - Understand component architecture, pages, hooks, services

4. **Set Up Local Environment** (5 min)
   - `npm install`
   - Create `.env.local` from `.env.example`
   - `npm run dev` to start Vite dev server

5. **Start Coding**
   - Follow the folder structure from the spec
   - Reference the development standards for code style
   - Write tests (Jest + React Testing Library)

### For Security Reviews

1. Read: `institution-security-checklist.md`
2. Review: Authentication, data protection, rate limiting
3. Run: `npm audit`, security tests
4. Sign-off: Before production launch

### For QA/Testing

1. Read: `institution-testing-guidelines.md`
2. Review: Test coverage targets, regression checklist
3. Execute: Manual QA flows, E2E tests (Phase 2+)
4. Report: Coverage report, findings

### For Architecture Reviews

1. Read: `../output/DD-Institution-Results-Service-MVP.md`
2. Review: Architecture section, infrastructure decisions
3. Validate: Serverless stack, DynamoDB schema, API contracts
4. Approve: By Design Authority

---

## 📖 Document Reference

### Quick Links by Role

**Frontend Developer**
- Development Standards → Code Style, Component Structure
- Frontend Spec → Pages, Components, Hooks
- API Standards → Request/Response formats, Mocking

**Backend Developer**
- Development Standards → Backend Stack, Rate Limiting
- API Standards → Endpoint design, Authentication
- Backend Spec → Lambda handlers, DynamoDB (Phase 2)

**QA Engineer**
- Testing Guidelines → Test standards, coverage targets
- Development Standards → Code conventions
- DD → Features, acceptance criteria

**Security Engineer**
- Security Checklist → Pre-launch review items
- API Standards → Authentication, encryption
- DD → Risks, mitigation strategies

**Product Manager**
- Design Direction → Business objective, success metrics
- DD Brainstorm → Roadmap, MVP vs. Future
- Steering docs → Feature scope, standards

---

## ✅ Checklists

### Pre-Development Checklist

- [ ] Design Direction (DD) reviewed and approved
- [ ] API contracts defined (Results API, Institution API)
- [ ] Frontend folder structure created
- [ ] `.env.example` with all required variables
- [ ] Package.json with dependencies (React, Router, Jest, Vite)
- [ ] Vite config with dev server + build settings
- [ ] ESLint + Prettier configured
- [ ] Git repository initialized with `.gitignore`

### Pre-MVP Launch Checklist

- [ ] All pages implemented (Login, RequestAccess, Setup, Dashboard, Team, Settings, Help)
- [ ] All components built (ResultCard, SearchForm, TeamTable, Sidebar, Header)
- [ ] Mocked API data working (5+ test results)
- [ ] Rate limiting enforced (5 searches/60s)
- [ ] Form validation complete (Assessment ID, Email, Password)
- [ ] Error handling implemented
- [ ] Accessibility tested (keyboard nav, screen reader)
- [ ] Mobile responsive confirmed
- [ ] Jest + RTL tests written (80%+ coverage)
- [ ] Security checklist reviewed
- [ ] Pen testing completed
- [ ] Design Authority approval
- [ ] Product sign-off

### Pre-Backend Integration Checklist

- [ ] Results API schema finalized
- [ ] Institution database design confirmed
- [ ] Cognito setup completed
- [ ] Lambda function templates created
- [ ] DynamoDB tables defined
- [ ] API Gateway routes configured
- [ ] Audit logging setup
- [ ] Server-side rate limiting implemented
- [ ] Security testing passed

---

## 🔧 Development Workflow

### 1. Creating a New Page

```bash
# Create folder
mkdir -p src/pages/Portal/YourPage

# Create component
touch src/pages/YourPage.jsx
touch src/pages/YourPage.module.css

# Reference: See Dashboard.jsx structure in Frontend Spec
```

### 2. Creating a Reusable Component

```bash
# Create folder
mkdir -p src/components/category/ComponentName

# Create files
touch src/components/category/ComponentName.jsx
touch src/components/category/ComponentName.module.css
touch src/components/category/ComponentName.test.js
```

### 3. Writing Tests

```bash
# Create test file (same folder as component)
touch src/components/ResultCard.test.js

# Run tests
npm run test

# Check coverage
npm run test:cov
```

### 4. Adding API Integration

```javascript
// 1. Add method to src/services/api.js
export const newFeatureApi = async (params) => {
  const response = await api.post('/new-endpoint', params);
  return response.data;
};

// 2. Use in component
const { data, loading, error } = useApi(async () => {
  return await newFeatureApi(params);
}, [params]);
```

### 5. Styling a Component

```css
/* src/components/MyComponent.module.css */
.container {
  display: flex;
  padding: var(--spacing-md);
  gap: var(--spacing-sm);
  border-radius: var(--radius-md);
}

.button {
  background-color: var(--color-primary);
  color: white;
  padding: var(--spacing-sm) var(--spacing-md);
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: var(--transition);
}

.button:hover {
  background-color: #0747a6;
  opacity: 0.9;
}
```

---

## 📊 Project Metrics

### Code Coverage Targets

```
Statements:  80%+
Branches:    75%+
Functions:   80%+
Lines:       80%+
```

### Performance Targets

```
LCP (Largest Contentful Paint):  < 2.5s
FID (First Input Delay):         < 100ms
CLS (Cumulative Layout Shift):   < 0.1
Bundle Size (gzipped):           < 150KB
```

### Timeline

```
Week 1-2:   Setup, component scaffold, mocking
Week 3-5:   Pages implementation, state management
Week 6-7:   Forms, validation, error handling
Week 8-9:   Testing, accessibility, security
Week 10-12: Polish, optimizations, deployment prep
```

---

## 🔐 Security Notes

- **Never commit secrets**: Use `.env.local` (not in git)
- **HTTP-only cookies**: JWT tokens stored securely
- **HTTPS only**: All API calls via HTTPS
- **Input validation**: Both client and server
- **Rate limiting**: 5 searches/60s enforced
- **Audit logging**: All sensitive operations logged (Phase 2)

---

## 📞 Support & Questions

### Common Questions

**Q: Can I use Tailwind CSS?**  
A: ❌ No. Use CSS Modules only (aligns with IDP standards).

**Q: What's the Assessment ID format?**  
A: `ENV-HST-XXXX-XXXX` (e.g., ENV-HST-1234-5678)

**Q: How do I test async API calls?**  
A: Use Jest async/await or MSW (Mock Service Worker) for HTTP mocking.

**Q: Can I modify the folder structure?**  
A: Stick to the spec structure. Changes require approval from Design Lead.

### Getting Help

- **Code questions**: Check Development Standards + Frontend Spec
- **Architecture questions**: Read Design Direction
- **API questions**: Check API Standards
- **Security questions**: Review Security Checklist
- **Testing questions**: See Testing Guidelines

---

## 📝 Document Maintenance

| Document | Last Updated | Reviewer | Next Review |
|----------|--------------|----------|-------------|
| Design Direction | Aug 11, 2026 | Jayadev Devaraj | After stakeholder feedback |
| Development Standards | Aug 11, 2026 | - | Phase 2 start (Nov 2026) |
| API Standards | Aug 11, 2026 | - | Before backend integration |
| Security Checklist | Aug 11, 2026 | Romualdo Antonio | Before MVP launch |
| Testing Guidelines | Aug 11, 2026 | - | After first test suite |
| Frontend Spec | Aug 11, 2026 | - | After component review |

---

## 🎯 Success Criteria

### MVP (Q4 2026)

- ✅ All pages implemented
- ✅ Mocked data working
- ✅ Forms validated
- ✅ 80%+ test coverage
- ✅ Accessibility (WCAG AA)
- ✅ Security checklist signed off
- ✅ Ready for backend integration

### Phase 2 (Q1 2027)

- 🔄 Backend API integrated
- 🔄 Real data from results service
- 🔄 Server-side authentication + rate limiting
- 🔄 Audit logging
- 🔄 E2E tests
- 🔄 Production deployment

---

**Last Updated**: August 11, 2026  
**Version**: 1.0 (DRAFT)  
**Status**: Ready for Development
