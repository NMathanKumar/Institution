# Design Direction: Institution Results Service MVP

**Date**: August 11, 2026  
**Idea Initiator**: Christopher Thomas  
**Design Producer**: Jayadev Devaraj  
**Design Contributors**: Mauricio Franzoni, Chris Martyn  
**Governance Tier**: HIGH  
**Status**: DRAFT  
**Version**: v0.1  

---

## Executive Summary

The **Institution Results Service MVP** delivers a branded web portal for Admission Officers at universities, colleges, and language schools to verify IDP English Test candidate results securely and instantly. This solves the friction of manual verification requests and enables institutions to make faster admissions decisions.

**Recommended Approach**: Build a React web portal (Option 1) with serverless backend architecture, launching in 8-12 weeks with AI-assisted development.

---

## Table of Contents

1. [Problem Statement](#problem-statement)
2. [Business Objective](#business-objective)
3. [Target Users](#target-users)
4. [Business Value & Success Metrics](#business-value--success-metrics)
5. [Options Analysis](#options-analysis)
6. [Design Components](#design-components)
7. [Architecture Overview](#architecture-overview)
8. [Key Decisions](#key-decisions)
9. [End-to-End User Flows](#end-to-end-user-flows)
10. [Requirements Summary](#requirements-summary)
11. [Assumptions](#assumptions)
12. [Dependencies](#dependencies)
13. [Risks & Mitigation](#risks--mitigation)
14. [Roadmap: MVP vs Future](#roadmap-mvp-vs-future)
15. [Data Model (Conceptual)](#data-model-conceptual)
16. [Security & Compliance](#security--compliance)
17. [Governance & Approvals](#governance--approvals)
18. [Open Questions](#open-questions)

---

## Problem Statement

**Current State:**
Institutions accepting IDP English Test results have no self-service way to verify candidate scores. Admission officers must:
- Contact IDP support manually
- Wait for manual lookup and response
- Cannot instantly verify requirements
- Friction delays admissions decisions

**Impact:**
- **User Friction**: Manual contact required, slow verification (~hours or days vs <30s target)
- **Support Burden**: IDP teams handle repetitive verification requests
- **Business Impact**: Slower admissions processing, reduced institutional satisfaction
- **Competitive Disadvantage**: Institutions may prefer test providers with instant verification portals

**Root Cause:** No institutional self-service portal exists; verification is manual only.

---

## Business Objective

**Goal:**  
Deliver the institutional counterpart to the Test Taker dashboard—a web portal for Institution Admission Officers to verify IDP English Test results, manage their institution's access, and determine whether candidates meet the institution's minimum CEFR requirement.

**Vision:**  
Enable institutions to integrate IDP English Test results into their admissions workflows with zero friction, reducing support load and increasing test adoption.

---

## Target Users

### Primary User: Admission Officer
- **Role**: Responsible for reviewing candidate applications and English proficiency at the institution
- **Context**: Works during business hours, uses institution computer/browser
- **Goal**: Quickly verify if a candidate's IDP English Test score meets the institution's requirements
- **Pain Point**: Currently must email/call IDP support, wait for response

### Secondary Users
- **IDP Internal Reviewers**: Review external access requests from institutions not yet enabled
- **Institution Admin**: Manages team access, invites colleagues, configures minimum CEFR requirement
- **IDP Operations**: Monitor institution usage, troubleshoot issues

---

## Business Value & Success Metrics

### Value Drivers

| Dimension | Value |
|-----------|-------|
| **User Experience** | Instant result verification (<30s) vs manual request (~hours/days) |
| **Support Efficiency** | Reduce manual verification requests by 80%+ |
| **Adoption** | Enable self-service activation (invite-based setup) |
| **Competitive** | Match or exceed result verification offerings from competitors |

### Success Metrics

| Type | Goal | Metric |
|------|------|--------|
| **Adoption** | Self-service activation | % invited institutions completing /ro/setup within 7 days |
| **Outcome** | Fast verification | Median time from Assessment ID submit to result display < 30s |
| **Quality** | Clear decisions | % successful lookups displaying meets/doesn't meet requirement indicator |
| **Support Load** | Reduce manual requests | Support tickets about result verification per RO per month (target: 90% reduction) |

---

## Options Analysis

### Option 1: Web Portal (Build) ✅ RECOMMENDED

**Description:**  
Build a branded React web application for institutions to search, verify, and manage result verification workflows.

**Architecture:**
- **Frontend**: React + React Router + CSS Modules (SPA, responsive, branded)
- **Backend**: Serverless (AWS Lambda, API Gateway, DynamoDB, Cognito)
- **Hosting**: CloudFront (SPA distribution), API Gateway (REST endpoints)

**Pros:**
- ✅ Complete UX control, full branding alignment
- ✅ Responsive across devices (desktop, tablet, mobile)
- ✅ Aligns with Test Taker dashboard (consistency, shared components)
- ✅ Rapid deployment with AI-assisted development (8-12 weeks)
- ✅ Flexible for future expansion (pipeline, batch verification, CRM integration)
- ✅ Serverless architecture: auto-scaling, pay-as-you-go, low ops burden

**Cons:**
- ❌ Requires backend API readiness (test results, institution data)
- ❌ Security implementation complexity (auth, rate limiting, audit logging)
- ❌ Ongoing maintenance and monitoring

**Timeline:** 8-12 weeks (with AI-assisted development; 16-20 weeks without)

**Cost Estimate:** Low-to-Medium
- Frontend hosting: ~$50-100/month (CloudFront + S3)
- Backend compute: ~$200-500/month (Lambda, API Gateway, DynamoDB, based on usage)
- Total: ~$300-600/month running costs

**Dependencies:**
- Test results API available (schema defined)
- Institution database/setup process defined
- Authentication system (Cognito or IDP auth integration)

**Key Risks:**
- **Backend readiness** (Medium): If API not ready, blocks integration
- **Security implementation** (High): Auth, rate limiting, audit logging must be production-ready
- **Data schema mismatch** (Medium): If results API schema differs from assumptions

**Mitigation:**
- Define API contracts early (parallel work)
- Use Cognito for quick auth setup
- Security requirements document + pen testing plan upfront
- Phased backend integration (mock → real)

---

### Option 2: Native Mobile App

**Description:** Build iOS/Android native apps for result verification.

**Pros:**
- Native performance, device capabilities (fingerprint, notifications)

**Cons:**
- ❌ Double development effort (iOS + Android)
- ❌ App store approval delays
- ❌ Higher maintenance burden
- ❌ Admission officers likely use work computers, not personal phones
- ❌ Longer timeline (16-20 weeks minimum)

**Verdict:** ❌ Not recommended for MVP

---

### Option 3: Email/API-Only

**Description:** No portal; institutions receive email notifications or query results via REST API.

**Pros:**
- Minimal frontend dev
- Low complexity

**Cons:**
- ❌ Poor UX (no self-service portal experience)
- ❌ Doesn't align with product vision or Test Taker dashboard
- ❌ Requires technical integration from each institution
- ❌ Low adoption friction

**Verdict:** ❌ Not recommended

---

### Option 4: Do Nothing / Defer

**Description:** Continue manual support model indefinitely.

**Pros:**
- No development cost initially

**Cons:**
- ❌ Continued friction, delayed admissions, support load growth
- ❌ Competitive disadvantage
- ❌ Poor customer experience

**Verdict:** ❌ Not viable

---

## Design Components

### New Business Application: Institution Results Portal

**Purpose:**  
Web application enabling Admission Officers to verify IDP English Test results instantly.

**Scope:**
- **MVP In Scope**: Sign in, request access, account setup, result verification by Assessment ID, recent lookup history, team management, settings, help/FAQ
- **Future Out of Scope**: Student pipeline visibility, batch verification, CRM integration, notifications

**Features:**

| Feature | MVP | Future |
|---------|-----|--------|
| Email/password sign in | ✅ | - |
| Request access (manual IDP review) | ✅ | - |
| Invite-based account setup | ✅ | - |
| Result verification (Assessment ID search) | ✅ | - |
| CEFR score display (per skill + overall) | ✅ | - |
| Meets/doesn't meet requirement indicator | ✅ | - |
| Recent lookups (session-based history) | ✅ | - |
| Team management + invite modal | ✅ | - |
| Institution settings (CEFR requirement) | ✅ | - |
| Help & FAQ | ✅ | - |
| Student pipeline view | - | ✅ |
| Pipeline analytics & trends | - | ✅ |
| Batch CSV verification | - | ✅ |
| CRM integration | - | ✅ |
| Notifications (new candidates, met requirement) | - | ✅ |

---

## Architecture Overview

### Frontend Architecture (MVP)

```
Frontend (React SPA)
├── Pages
│   ├── /ro/login (Sign In)
│   ├── /ro/request-access (Request Access)
│   ├── /ro/setup (Account Setup)
│   └── /ro (Portal)
│       ├── /ro/dashboard (Result Search)
│       ├── /ro/team (Team Management)
│       ├── /ro/settings (Institution Settings)
│       └── /ro/help (FAQ)
├── Components
│   ├── Auth Context (ROAuthContext)
│   ├── Result Card (Display candidate info, scores, requirement)
│   ├── Team Table (Display members, invite modal)
│   ├── Layout (Sidebar + main content)
│   └── Forms (Login, search, settings)
├── Services
│   ├── API Client (mocked initially, backend later)
│   └── Auth Service (login, logout, session management)
└── Styling
    └── CSS Modules (no external UI libraries)
```

**Tech Stack:**
- React 18+ (framework)
- React Router v6+ (SPA routing)
- CSS Modules (styling, matches IDP standards)
- SVG icons (no emoji or icon fonts)
- Jest + React Testing Library (unit tests)

**Deployment:**
- Build: `npm run build` → React SPA (static files)
- Hosting: AWS CloudFront (CDN) + S3 (origin)
- CI/CD: GitLab CI/CD → AWS deployment

---

### Backend Architecture (Phased Integration)

**Phase 1 (MVP - Mocked):**
- All data mocked inline in React components
- Client-side rate limiting (5 searches/60s)
- No backend calls

**Phase 2 (Post-MVP - Integration):**
```
Client (React SPA)
↓
API Gateway (REST endpoints)
├── POST /auth/login
├── POST /auth/logout
├── POST /results/search (Assessment ID)
├── GET /institution/profile
├── POST /team/invite
├── GET /team/members
└── PUT /institution/settings

↓
Lambda Functions (Business Logic)
├── AuthHandler (validate credentials, JWT)
├── ResultsHandler (search, transform results)
├── TeamHandler (manage members, invites)
└── InstitutionHandler (profile, settings)

↓
Data Sources
├── Cognito (user authentication)
├── DynamoDB
│   ├── Institutions table (id, name, minCEFR, createdAt)
│   ├── Users table (id, institutionId, email, role, createdAt)
│   ├── SearchHistory table (id, userId, assessmentId, found, timestamp)
│   └── Invites table (id, institutionId, email, token, status, createdAt)
└── Results API (external call to results backend)
    └── Returns candidate info, CEFR scores, overall band
```

**Security & Rate Limiting (Phase 2):**
- Server-side rate limiting: Redis (or DynamoDB) + Lambda (5 searches/user/minute)
- Audit logging: CloudWatch + CloudTrail
- Encryption: TLS in transit, AES-256 at rest (DynamoDB)
- Authentication: AWS Cognito (OAuth 2.0)
- Authorization: IAM roles, fine-grained access control

---

## Key Decisions

| Decision | Rationale | Implications |
|----------|-----------|--------------|
| **Tech Stack: React + React Router + CSS Modules** | Matches IDP standards, no external UI libraries, proven by Test Taker dashboard | Consistency with existing products, faster hiring, reduced dependency risk |
| **Serverless Backend (Lambda, API Gateway, DynamoDB)** | Auto-scaling, low ops burden, cost-effective for variable load | Need to manage cold starts, DynamoDB design upfront, IAM complexity |
| **Mocked Data (MVP)** | Faster MVP, unblocks frontend dev from backend | Need clear contract before Phase 2, integration risks if schema differs |
| **Invite-Based + Manual Access Requests** | Control adoption, manageable onboarding | Manual review bottleneck; prioritize automation in Phase 2 |
| **Flat Permission Model** | Simpler MVP, all users are Admissions Officers | No role hierarchy initially; add role-based access in future |
| **Client-Side Rate Limiting (MVP)** | Fast MVP, blocks obvious abuse | Requires server-side enforcement before production; vulnerable to manipulation |
| **Email/Password Auth** | Simple, standard, matches IDP | Need secure password storage, Cognito integration, MFA optional in future |
| **CSS Modules (No Tailwind/MUI)** | Consistency with IDP standards | More manual styling work, but ensures alignment |

---

## End-to-End User Flows

### Flow 1: External Institution (No Invite)

```
1. Institution representative visits portal landing page
2. Clicks "Request Access" link → navigates to /ro/request-access
3. Fills form: Institution name, email, role, reason
4. Submits request → confirmation message ("IDP will review and follow up")
5. IDP internal team reviews request (manual)
6. If approved: Send invite email with setup link
7. User clicks link → navigates to /ro/setup (pre-filled with institution + email)
8. User creates password → account activated
9. User redirected to /ro/login to sign in
```

### Flow 2: Invited Institution

```
1. Institution representative receives invite email (from IDP admin)
2. Clicks setup link → navigates to /ro/setup (pre-filled)
3. Enters password → account created
4. Redirected to /ro/login
5. Enters email + password → authenticated
6. Redirected to /ro (dashboard)
```

### Flow 3: Returning User - Result Verification

```
1. User navigates to /ro/login
2. Enters email + password → authenticated
3. Redirected to /ro (dashboard)
4. Sees search box: "Enter Assessment ID (e.g., ENV-HST-XXXX-XXXX)"
5. Enters Assessment ID → hits search button
6. If found:
   - Display: Candidate name, DOB, test date
   - Display: CEFR per skill (Listening, Reading, Writing, Speaking)
   - Display: Overall CEFR band
   - Display: Visual score presentation (bars/gauge)
   - Display: "✅ Meets requirement" or "❌ Doesn't meet requirement" (based on institution's min CEFR)
7. If not found:
   - Display: "No result found for Assessment ID XXX-XXX-XXXX-XXXX"
8. Add to recent lookups
9. User can:
   - Perform another search
   - Navigate to Team, Settings, Help, or Logout
```

### Flow 4: Team Management

```
1. User navigates to /ro/team
2. Sees table: Team Members (name, email, role, joined date, actions)
3. Clicks "Invite Colleague" button
4. Modal opens: Enter email address
5. Submits → Invite sent
6. Colleague receives email with setup link
7. Colleague completes /ro/setup
```

### Flow 5: Settings & Profile

```
1. User navigates to /ro/settings
2. Sees institution profile:
   - Institution name
   - Minimum CEFR requirement (e.g., "B2 overall")
   - Notification settings (future)
3. Can edit minimum CEFR requirement
4. Can view institution details, member count
5. Can access API documentation (future)
```

---

## Requirements Summary

### Functional Requirements

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| FR1 | User can sign in with email/password at /ro/login | MVP | Use Cognito or mock auth |
| FR2 | User can request access via /ro/request-access form | MVP | Manual IDP review required |
| FR3 | Invited user can set up account at /ro/setup (pre-filled) | MVP | Email + password creation |
| FR4 | User can search results by Assessment ID (format: ENV-HST-XXXX-XXXX) | MVP | Returns candidate info + CEFR scores |
| FR5 | Result display shows meets/doesn't meet requirement indicator | MVP | Based on institution's min CEFR |
| FR6 | User can view recent lookup history (session-based) | MVP | Show found/not-found status |
| FR7 | User can view team members and invite colleagues | MVP | Flat permissions (all Admissions Officers) |
| FR8 | User can view/edit institution settings (min CEFR) | MVP | Persist to backend |
| FR9 | User can access FAQ/help page | MVP | Static content |
| FR10 | User can log out | MVP | Clear session, redirect to login |
| FR11 | Rate limiting: 5 searches per 60 seconds | MVP | Client-side; server-side in Phase 2 |
| FR12 | Display CEFR per skill (Listening, Reading, Writing, Speaking) | MVP | From result data |
| FR13 | Display overall CEFR band | MVP | From result data |
| FR14 | Display visual score presentation (bars/gauge) | MVP | UI component for score visualization |

### Non-Functional Requirements

| ID | Requirement | Priority | Target |
|----|-------------|----------|--------|
| NFR1 | Performance: Result display within 30s of search | MVP | Measured from client submit to first paint |
| NFR2 | Availability: 99% uptime | MVP | Serverless SLA |
| NFR3 | Security: TLS for all requests | MVP | CloudFront + API Gateway |
| NFR4 | Security: No client-side data storage (session tokens) | MVP | In-memory, cleared on logout |
| NFR5 | Accessibility: WCAG 2.1 AA compliance | MVP | Keyboard nav, screen reader support |
| NFR6 | Responsive: Works on desktop, tablet, mobile | MVP | CSS Media queries |
| NFR7 | Localization: English only (MVP); future: multi-language | MVP | I18n setup deferred |
| NFR8 | Mobile: Mobile-friendly, no mobile-specific app | MVP | Responsive web only |

### UI/UX Requirements

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| UXR1 | Sign-in page branded with IDP English Test logo | MVP | Consistent with Test Taker dashboard |
| UXR2 | Portal sidebar navigation (Dashboard, Team, Settings, Help) | MVP | Mirrored from Test Taker design |
| UXR3 | Search form with Assessment ID input field | MVP | Placeholder: "ENV-HST-XXXX-XXXX" |
| UXR4 | Result card shows candidate, scores, requirement status | MVP | Clear, scannable layout |
| UXR5 | Empty state guidance: "No recent lookups" | MVP | Helpful onboarding message |
| UXR6 | Error states: Invalid format, not found, rate limit | MVP | Clear, non-enumerating error messages |
| UXR7 | Success feedback: "✅ Meets requirement" / "❌ Doesn't meet" | MVP | Visual + text confirmation |
| UXR8 | Help & FAQ grid with common tasks | MVP | Copy from PRD, expand based on feedback |
| UXR9 | No external UI libraries (Tailwind, MUI, Bootstrap) | MVP | CSS Modules only |
| UXR10 | SVG icons, no emoji | MVP | Custom SVG or icon library |

---

## Assumptions

### Access & Authentication (Medium Risk)

| Assumption | Details | Risk |
|-----------|---------|------|
| Email/password login functional at /ro/login | Cognito integration or mock implementation | Medium |
| Invite setup at /ro/setup with pre-filled institution + email | Email delivery + token generation working | Medium |
| External access requests at /ro/request-access routed to manual review | Manual IDP review SLA defined | Low |
| Session tokens stored securely (JWT, secure cookies) | Backend auth implementation ready | Medium |

**Mitigation:**
- Use AWS Cognito for fast auth setup
- Define invite + token expiration (e.g., 7 days)
- Document manual review process + SLA

### Data (Medium Risk)

| Assumption | Details | Risk |
|-----------|---------|------|
| Result data available via backend API | Test results backend ready, schema defined | Medium |
| Candidate info includes: name, DOB, test date | Schema matches assumptions | Medium |
| CEFR scores: per-skill (L, R, W, S) + overall band | Score mapping (e.g., "B2 overall", "C1 Writing") | Medium |
| Mocked data sufficient for MVP (100+ sample results) | Manual curation of test data | Low |

**Mitigation:**
- Document API contract (request/response schema) upfront
- Share sample result payloads early
- Agree on CEFR mapping + score band ranges

### Permissions (Low Risk)

| Assumption | Details | Risk |
|-----------|---------|------|
| All users are Admissions Officers (flat model) | No role-based access control initially | Low |
| Invited users can search results + invite colleagues | Simple permissions suffice for MVP | Low |

**Mitigation:**
- Document permission model clearly
- Plan role-based access for Phase 2

### Security (High Risk)

| Assumption | Details | Risk |
|-----------|---------|------|
| Client-side rate limiting sufficient for MVP | 5 searches/60s enforced by localStorage | High |
| No audit logging required in MVP | Logging added in Phase 2 | High |
| Production auth + TLS enforced before launch | Security testing included in timeline | High |

**Mitigation:**
- Implement server-side rate limiting before production
- Security requirements document + pen testing plan upfront
- Allocate 2-3 weeks for security hardening before launch

---

## Dependencies

### Upstream Dependencies

| Dependency | Owner | Timeline | Impact |
|-----------|-------|----------|--------|
| Test results API (schema + endpoints) | Backend team | Required for Phase 2 | Blocks result verification feature |
| Institution database / onboarding process | Product/Ops | Required for Phase 1 | How are institutions initially set up? |
| Cognito setup / IDP auth integration | Backend / Auth team | Required for Phase 1 | Sign-in functionality |
| CEFR requirement mapping (per skill + overall) | Product / QA | Required for Phase 1 | Requirement indicator logic |
| Security requirements (audit, rate limiting, MFA) | Security team | Required before launch | May extend timeline by 1-2 weeks |

### Downstream Dependencies

| Dependent | Usage | Timeline |
|-----------|-------|----------|
| Test Taker Dashboard (design reuse) | UI components, layout, branding | Phase 1 (MVP) |
| IDP Analytics | Usage metrics, adoption tracking | Phase 2 |
| CRM systems | Batch result export | Phase 2+ (future) |

---

## Risks & Mitigation

### Risk 1: Backend API Not Ready (Medium Severity)

**Cause:** Test results API schema not defined or delayed

**Impact:** MVP features blocked; must defer to Phase 2

**Likelihood:** Medium (common in parallel development)

**Consequence:** 2-4 week slip, MVP incomplete

**Rating:** 🔴 **High** (Medium likelihood × High consequence)

**Mitigation:**
- ✅ Define API contracts in DD phase (this sprint)
- ✅ Agree on request/response schemas with backend team
- ✅ Use mocked data for Phase 1 (independent development)
- ✅ Plan phased backend integration (mock → real) in Phase 2

---

### Risk 2: Security Gaps in Production (Critical Severity)

**Cause:** Rate limiting, auth, audit logging incomplete

**Impact:** Abuse, data exposure, compliance violations

**Likelihood:** High (common in rapid MVP development)

**Consequence:** Critical (data breach, regulatory fines)

**Rating:** 🔴 **Critical** (High likelihood × Critical consequence)

**Mitigation:**
- ✅ Allocate 2-3 weeks for security hardening before launch
- ✅ Implement server-side rate limiting (Redis/DynamoDB) before production
- ✅ Add audit logging (CloudWatch) for all sensitive operations
- ✅ Pen testing + security review mandatory before launch
- ✅ Authentication via Cognito (managed service, reduces custom code)

---

### Risk 3: Data Integration Mismatch (Medium Severity)

**Cause:** Result API schema differs from assumptions

**Impact:** MVP feature doesn't work correctly

**Likelihood:** Medium (common in distributed development)

**Consequence:** High (rework, testing, slip)

**Rating:** 🔴 **High** (Medium likelihood × High consequence)

**Mitigation:**
- ✅ Share sample result payloads early
- ✅ Agree on CEFR mapping (e.g., "B2 overall" vs "CEFR_B2")
- ✅ Build flexible API client (can adapt to schema changes)
- ✅ Test integration thoroughly in Phase 2

---

### Risk 4: Insufficient CEFR Requirement Logic (Medium Severity)

**Cause:** Ambiguity in how to calculate "meets requirement"

**Impact:** Wrong decisions displayed to users

**Likelihood:** Medium (product team must clarify)

**Consequence:** High (user frustration, wrong admissions decisions)

**Rating:** 🟡 **High** (Medium likelihood × High consequence)

**Mitigation:**
- ✅ Interview product team + sample institutions for CEFR rules
- ✅ Document rules clearly (e.g., "Overall band >= institution min? OR all skills >= min?")
- ✅ Build test cases + QA checklist
- ✅ Validate with real institutions before launch

---

### Risk 5: Rate Limiting Insufficient (Low Severity)

**Cause:** 5 searches/60s too restrictive or too permissive

**Impact:** User frustration or abuse

**Likelihood:** Low (can adjust dynamically)

**Consequence:** Medium (poor UX or security issue)

**Rating:** 🟡 **Low** (Low likelihood × Medium consequence)

**Mitigation:**
- ✅ Monitor usage metrics (Phase 2+)
- ✅ Adjust rate limit based on data (e.g., 10 searches/min)
- ✅ Provide feedback to users (e.g., "5 searches remaining in this minute")

---

### Risk 6: Adoption Slower Than Projected (Low Severity)

**Cause:** Institutions hesitant to migrate from manual process

**Impact:** Lower DAU, lower support reduction

**Likelihood:** Low (self-service is attractive)

**Consequence:** Low (product still delivers value)

**Rating:** 🟢 **Low** (Low likelihood × Low consequence)

**Mitigation:**
- ✅ Provide setup support (onboarding email, FAQ, help desk)
- ✅ Gather early feedback from beta institutions
- ✅ Celebrate success stories (case studies)

---

## Roadmap: MVP vs Future

### MVP (Q4 2026 - Target: 8-12 Weeks)

**In Scope:**
- ✅ Sign in / sign out (email/password)
- ✅ Request access (manual review)
- ✅ Account setup (invite-based)
- ✅ Result search (by Assessment ID)
- ✅ CEFR display (per skill + overall band)
- ✅ Requirement indicator (meets/doesn't meet)
- ✅ Recent lookup history
- ✅ Team management + invite
- ✅ Settings (institution profile, min CEFR)
- ✅ Help & FAQ
- ✅ Rate limiting (client-side, 5 searches/60s)
- ✅ Client-side data only (mocked)

**Out of Scope:**
- ❌ Student pipeline visibility
- ❌ Pipeline analytics
- ❌ Batch CSV verification
- ❌ CRM integration
- ❌ Notifications
- ❌ Server-side rate limiting
- ❌ Audit logging
- ❌ MFA / advanced auth
- ❌ Multi-language support

### Phase 2 (Q1 2027 - Dependent on Q4 Launch)

**Planned Enhancements:**
- Backend API integration (real data, not mocked)
- Server-side rate limiting + audit logging
- Student pipeline view (candidates targeting institution)
- Pipeline insights (trends, conversion funnel)
- Notifications (new candidates, met requirement)
- Batch CSV verification
- CRM integration (Salesforce, HubSpot, etc.)
- Role-based access control (admin, viewer, etc.)
- Multi-language support
- Advanced analytics & reporting

---

## Data Model (Conceptual)

### Entities

```
Institution
├── id (UUID)
├── name (string)
├── domain (string, e.g., "university.edu")
├── minCEFRRequirement (string, e.g., "B2")
├── status (enum: active, inactive, suspended)
├── createdAt (timestamp)
└── updatedAt (timestamp)

User
├── id (UUID)
├── institutionId (FK → Institution)
├── email (string, unique)
├── firstName (string)
├── lastName (string)
├── role (enum: admin, admissions_officer)
├── status (enum: active, inactive, invited)
├── passwordHash (string, bcrypt)
├── createdAt (timestamp)
└── updatedAt (timestamp)

SearchHistory
├── id (UUID)
├── userId (FK → User)
├── assessmentId (string, e.g., "ENV-HST-1234-5678")
├── found (boolean)
├── candidateName (string, optional)
├── overallCEFR (string, optional, e.g., "B2")
├── timestamp (timestamp)
└── resultId (FK → external results backend, optional)

Invite
├── id (UUID)
├── institutionId (FK → Institution)
├── email (string)
├── token (string, unique, random)
├── status (enum: pending, used, expired)
├── createdAt (timestamp)
├── expiresAt (timestamp, default: +7 days)
└── usedAt (timestamp, optional)

AccessRequest
├── id (UUID)
├── institutionName (string)
├── email (string)
├── role (string)
├── reason (text)
├── status (enum: pending, approved, rejected)
├── reviewedBy (string, optional)
├── reviewedAt (timestamp, optional)
├── createdAt (timestamp)
└── notes (text, optional)
```

### Result Data (External)

```
Result
├── id (UUID)
├── assessmentId (string)
├── candidateName (string)
├── dateOfBirth (date)
├── testDate (date)
├── scores
│   ├── listening (object)
│   │   ├── rawScore (number, 0-40)
│   │   └── cefr (string, A1-C2)
│   ├── reading (object)
│   │   ├── rawScore (number, 0-40)
│   │   └── cefr (string, A1-C2)
│   ├── writing (object)
│   │   ├── rawScore (number, 0-40)
│   │   └── cefr (string, A1-C2)
│   ├── speaking (object)
│   │   ├── rawScore (number, 0-40)
│   │   └── cefr (string, A1-C2)
│   └── overall (object)
│       ├── rawScore (number, 0-160)
│       └── cefr (string, A1-C2)
└── validUntil (date, optional)
```

---

## Security & Compliance

### Authentication & Authorization

| Control | Implementation | Phase |
|---------|-----------------|-------|
| Email/password sign-in | AWS Cognito (managed) | MVP |
| Session tokens | JWT, secure HttpOnly cookies | MVP |
| Password policy | Min 8 chars, complexity requirements | MVP |
| Account lockout | After 5 failed attempts, 15-min lockout | Phase 2 |
| MFA (Multi-Factor Authentication) | TOTP via Cognito | Phase 2 |
| Single Sign-On (SSO) | SAML/OAuth integration with IDP | Phase 2 |

### Data Protection

| Control | Implementation | Phase |
|---------|-----------------|-------|
| Encryption in transit | TLS 1.2+ for all HTTPS connections | MVP |
| Encryption at rest | AES-256 for DynamoDB data | Phase 2 |
| PII masking | Don't log full names/emails in audit | Phase 2 |
| Data retention | Delete search history after 90 days | Phase 2 |

### Rate Limiting & Abuse Prevention

| Control | Implementation | Phase |
|---------|-----------------|-------|
| Client-side rate limiting | 5 searches per 60 seconds | MVP |
| Server-side rate limiting | DynamoDB + Lambda counters | Phase 2 |
| IP-based throttling | CloudFront rate limiting | Phase 2 |
| CAPTCHA (optional) | Verify after repeated failures | Phase 2 |

### Audit & Compliance

| Control | Implementation | Phase |
|---------|-----------------|-------|
| Audit logging | CloudWatch logs for auth, searches | Phase 2 |
| Activity dashboard | IDP admin view of institution usage | Phase 2 |
| Compliance reports | GDPR, SOC 2 readiness | Phase 2 |
| Data export | Allow users to export their data | Phase 2 |

---

## Governance & Approvals

### Design Governance Tier: **HIGH**

**Justification:**
- **Design Impact**: HIGH (new institutional user journey, portal UX)
- **Business Impact**: HIGH (affects admissions workflows across institutions)
- **Data Governance**: HIGH (candidate PII, results data, PII compliance)
- **Security**: HIGH (authentication, authorization, rate limiting, audit)
- **Regulatory**: MEDIUM (GDPR, data privacy, SOC 2 compliance)

### Required Approvals

| Role | Name | Status | Evidence |
|------|------|--------|----------|
| Design Authority | Moonshot ARB | ⏳ Pending | - |
| Design Lead | Pete Edwards (or designate) | ⏳ Pending | - |
| Cybersecurity | Romualdo Antonio | ⏳ Pending | Security requirements, pen testing plan |
| Data Governance | Karthikeyan B | ⏳ Pending | PII handling, data retention policy |
| Privacy (if applicable) | Jess Wilson | ⏳ Pending | Privacy impact assessment |
| Product/Business Owner | Agnes Lee, Christopher Thomas, Mauricio Franzoni | ⏳ Pending | Product vision alignment |
| Dependent Tech Owner | Volodymyr Kutsenko, Igal Muchnik | ⏳ Pending | Architecture alignment, API readiness |

### Governance Checklist

- [ ] DD approved by Design Authority
- [ ] Security requirements documented + approved
- [ ] Data governance + privacy review completed
- [ ] API contracts defined (Results API, Institution API)
- [ ] Backend readiness confirmed (Auth, Database)
- [ ] Timeline + resource allocation confirmed
- [ ] Risk mitigation plans reviewed
- [ ] Ready to proceed to Solution Design (SD) phase

---

## Open Questions

### Product & Requirements

1. **Institution Onboarding**: How are institutions currently identified/set up? Database? Manual? API integration?
2. **CEFR Requirement Mapping**: How is minimum CEFR requirement configured per institution? Database field? Settings UI?
3. **Requirement Logic**: Is requirement based on:
   - Overall band >= institution minimum? OR
   - ALL skills >= institution minimum? OR
   - Specific skill minimums (e.g., Writing >= C1)?
4. **Pipeline Feature**: When should student pipeline visibility be added? Is Phase 2 timeline realistic?
5. **Notifications**: Should institutions receive alerts when new candidates target them? When they meet requirements?
6. **Batch Verification**: CSV upload format? How large? Timeline?
7. **CRM Integration**: Which CRM systems? (Salesforce, HubSpot, Workday?) Timeline?

### Technical & Architecture

8. **Test Results API**: Schema? Latency expectations? Rate limits?
9. **Authentication**: Use Cognito or existing IDP auth system? MFA required for MVP?
10. **Institution Database**: Table/schema? Existing or new? Who manages?
11. **Hosting Region**: ap-southeast-1 (Singapore) or other? Data residency requirements?
12. **Backend Readiness**: When will results API be production-ready?
13. **CI/CD Pipeline**: Existing GitLab CI? Deployment process?

### Security & Compliance

14. **Audit Logging**: What events must be logged? Retention period? Who reviews?
15. **Compliance**: SOC 2? ISO 27001? GDPR? Data residency rules?
16. **Pen Testing**: Required before MVP launch? Timeline?
17. **Rate Limiting**: Is 5 searches/60s appropriate? Can adjust?
18. **IP Allowlisting**: Should institutions be able to restrict by IP?

### Go-to-Market & Operations

19. **Beta Program**: Should we beta test with a subset of institutions first?
20. **Onboarding Support**: How much hand-holding per institution? Self-service?
21. **Support SLA**: For manual access requests? For support tickets?
22. **Metrics Tracking**: How will we measure adoption, outcome, support reduction?

---

## Next Steps

### Immediate (This Week)

1. **Stakeholder Review**: Share DD with Design Authority, Security, Data Governance teams
2. **Approval Gate**: Collect feedback and approvals from required roles
3. **API Contract Definition**: Backend team defines Results API + Institution API schemas
4. **Backend Readiness Check**: Confirm Cognito, DynamoDB, Lambda readiness

### Next Phase (Solution Design - SD)

1. **Low-Fidelity Wireframes**: Layout, user flows, component hierarchy
2. **Data Model Refinement**: Finalize DynamoDB schema, indexes
3. **API Specification**: OpenAPI/Swagger contract for all endpoints
4. **Security Design**: Detailed auth flow, rate limiting logic, audit schema
5. **Testing Strategy**: Unit, integration, E2E test plan

### Implementation (Technical Design - TD)

1. **Frontend Code Structure**: Component hierarchy, folder structure, state management
2. **Backend Lambdas**: Handler templates, error handling, logging
3. **Database Design**: Table design, indexes, access patterns
4. **CI/CD Pipeline**: GitLab CI configuration, deployment automation
5. **Security Hardening**: Cognito config, IAM roles, encryption

---

## Appendices

### Appendix A: Prototype Screenshots

[Screenshots from existing prototype would go here, showing:
- /ro/login page
- /ro/request-access page
- /ro/setup page
- /ro dashboard (search, results)
- /ro/team (team management)
- /ro/settings
- /ro/help]

### Appendix B: Related Documents

| Document | Link | Purpose |
|----------|------|---------|
| PRD 4.1 - Institution Results Service MVP | https://idpchange.atlassian.net/wiki/x/vwA5FAE | Business requirements |
| SD: MVP - Institution Management | https://idpchange.atlassian.net/wiki/x/YAB2JgE | Design governance, stakeholders |
| Seamless Journey (ROs) | https://idpchange.atlassian.net/wiki/x/h4B4EQE | Business context, RO personas |
| Test Taker Dashboard (design reference) | [Internal link] | UI/UX consistency, component reuse |

### Appendix C: Acronyms & Definitions

| Acronym | Meaning |
|---------|---------|
| **RO** | Registered Organisation (Institution) |
| **MVP** | Minimum Viable Product |
| **CEFR** | Common European Framework of Reference for Languages (A1-C2) |
| **SPA** | Single Page Application |
| **API** | Application Programming Interface |
| **JWT** | JSON Web Token |
| **MFA** | Multi-Factor Authentication |
| **SSO** | Single Sign-On |
| **PII** | Personally Identifiable Information |
| **QA** | Quality Assurance |
| **E2E** | End-to-End |
| **DD** | Design Direction |
| **SD** | Solution Design |
| **TD** | Technical Design |

---

## Document Sign-Off

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Design Producer | Jayadev Devaraj | _________________ | _______ |
| Design Lead | Pete Edwards | _________________ | _______ |
| Product Owner | Agnes Lee / Christopher Thomas | _________________ | _______ |
| Design Authority | Moonshot ARB | _________________ | _______ |

---

**Document Version**: v0.1 (DRAFT)  
**Last Updated**: August 11, 2026  
**Next Review**: After stakeholder feedback + approvals
