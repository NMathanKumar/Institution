# Design Direction Brainstorm: Institution Results Service MVP

## Problem Statement

Institutions accepting IDP English Test need a secure, fast, self-service way to verify candidate English proficiency results. Currently:
- Admission officers must contact IDP manually to verify results
- This creates friction in the admissions workflow, delaying decisions
- Manual processes increase IDP support load
- No self-service portal exists for institutions

**Impact**: Delayed admissions decisions, increased support costs, poor user experience for admission officers.

---

## Business Value

**Direct Benefits:**
- **Reduced friction**: Self-service verification eliminates manual contact
- **Faster admissions**: Admission officers get results in <30s instead of contacting support
- **Reduced support load**: Fewer manual verification requests to IDP teams
- **Increased adoption**: Self-service drives higher usage of IDP English Test results

**Success Metrics:**
- % of invited institutions completing setup within 7 days (adoption)
- Median time from Assessment ID submit to result display < 30s (outcome)
- % of lookups displaying meets/doesn't meet requirement (quality)
- Support tickets per RO per month (support reduction)

---

## Target Users

**Primary**: Admission Officers at universities, colleges, and language schools accepting IDP English Test
**Secondary**: IDP internal reviewers/ops teams managing institution access requests

---

## Options Analysis

### Option 1: Web Portal (Build) - Recommended
**Description**: Build a branded web application for institutions to verify results, manage teams, and view candidate requirements.

**Pros:**
- Complete control over UX and branding
- Aligns with Test Taker dashboard (consistency)
- Responsive across devices
- Can be deployed rapidly with AI-assisted development
- Flexible for future feature expansion (pipeline, batch verification, CRM integration)

**Cons:**
- Requires backend infrastructure (Lambda, API Gateway, authentication, database)
- Need to implement security, audit logging, rate limiting
- Ongoing maintenance and monitoring

**Tech Stack**: React + React Router + CSS Modules (frontend), serverless backend (Lambda, DynamoDB, API Gateway, Cognito)

**Timeline**: 8-12 weeks with AI-assisted development

**Cost Estimate**: Low-to-medium (serverless architecture, pay-as-you-go)

**Dependencies**: Existing IDP authentication system, test results database/API

**Risks**: 
- Authentication/authorization complexity (Medium)
- Data integration delays (Medium)
- Security requirements may extend timeline (High)

---

### Option 2: Native Mobile App
**Description**: Build iOS/Android native apps for result verification.

**Pros:**
- Native performance
- Can leverage phone capabilities (fingerprint auth, notifications)

**Cons:**
- Requires iOS and Android development (double effort)
- Longer approval/app store processes
- Higher maintenance burden
- Admission officers likely use browsers on work devices

**Timeline**: 16-20 weeks

**Cost Estimate**: High

**Verdict**: Not recommended for MVP

---

### Option 3: Email/API-Only (Lightweight)
**Description**: No portal; provide email notifications or API for institutions to query results programmatically.

**Pros:**
- Minimal frontend development
- Lower complexity

**Cons:**
- Poor user experience compared to portal
- Doesn't align with Test Taker dashboard
- Requires technical integration from institutions
- Doesn't drive adoption

**Timeline**: 4-6 weeks

**Cost Estimate**: Low

**Verdict**: Not recommended (insufficient user experience)

---

### Option 4: Do Nothing / Defer
**Description**: Continue manual support model.

**Pros:**
- No development cost initially

**Cons:**
- Continued friction, support load, delayed admissions
- Loses competitive advantage

**Verdict**: Not viable

---

## Recommended Approach: **Option 1 - Web Portal**

**Rationale:**
- Best user experience
- Aligns with product vision
- Enables future features (pipeline, batch verification)
- Feasible timeline with AI-assisted development
- Acceptable risk profile with mitigation strategies

---

## Design Components

### New Business Application: Institution Results Portal
- **Purpose**: Web application for admission officers to verify test results
- **Users**: Institution admission officers, IDP internal teams
- **Data**: Test candidate results, institution profiles, team management
- **Integration Points**: IDP authentication, test results backend, analytics

**Sub-components:**
1. **Authentication & Access Management** (pages: /ro/login, /ro/request-access, /ro/setup)
2. **Result Verification** (pages: /ro dashboard with search & results display)
3. **Team Management** (pages: /ro/team with invite management)
4. **Institution Settings** (pages: /ro/settings with CEFR requirements)
5. **Help & Support** (pages: /ro/help with FAQ)

### Infrastructure Changes (Backend Implementation - Future)
- API Gateway (result verification endpoints)
- Lambda functions (search, auth, team management)
- DynamoDB (institution, user, search history)
- Cognito (authentication)
- SNS/SQS (notifications)

---

## Key Decisions

1. **Tech Stack**: React + React Router + CSS Modules (matches IDP standards, no external UI libraries)
2. **Architecture**: Serverless (Lambda, API Gateway, DynamoDB) - cost-effective, scales automatically
3. **Authentication**: Email/password (via Cognito) with invite-based setup + manual access requests
4. **Permissions Model**: Flat (all users are Admissions Officers, can search results & invite colleagues)
5. **Data Model**: Mocked initially, backend integration phased
6. **Branding**: IDP Results Service Portal (consistent with Test Taker dashboard)
7. **Deployment**: AWS CloudFront (SPA hosting), API Gateway for backend

---

## End-to-End User Flow

1. **External User**: Visits /ro/request-access → submits details → IDP manual review
2. **Invited User**: Receives setup link → completes /ro/setup → invited via email
3. **Returning User**: /ro/login → enters credentials → redirected to dashboard
4. **In Portal**: 
   - Search by Assessment ID
   - View candidate info, CEFR scores, overall band
   - See meets/doesn't meet requirement indicator
   - Browse recent lookup history
   - Manage team and invite colleagues
   - View settings (institution profile, minimum CEFR)
   - Access FAQ

---

## Assumptions

**Access & Authentication:**
- Email/password login implemented at /ro/login
- Invite setup at /ro/setup (pre-filled institution/email)
- External access requests supported at /ro/request-access
- Risk Level: **Medium** (backend auth not yet implemented)

**Data:**
- Current prototype uses mocked inline data only
- Result data includes candidate info, CEFR per skill, overall band, score visualization
- Risk Level: **Medium** (needs backend integration)

**Permissions:**
- Flat permission model: all users are Admissions Officers
- No role-based access control initially
- Risk Level: **Low** (simple to implement)

**Security:**
- Client-side rate limiting: 5 searches per 60 seconds
- Server-side enforcement, audit logging, production auth = future work
- Risk Level: **High** (requires backend security implementation)

---

## Risks & Mitigations

| Risk | Cause | Impact | Likelihood | Consequence | Rating | Mitigation |
|------|-------|--------|------------|-------------|--------|-----------|
| Authentication complexity delays MVP | Backend auth not ready | 2-4 week slip | Medium | High | **High** | Use OAuth/Cognito (pre-built), mock initially, integrate later |
| Data integration delays | Backend API not available | MVP incomplete | Medium | High | **High** | Agree on API contracts early, mock data, parallel development |
| Security gaps in production | Rate limiting client-side only | Abuse, data exposure | High | Critical | **Critical** | Implement server-side enforcement before production |
| Lack of audit logging | Not in MVP scope | Compliance issues | Low | High | **Medium** | Add logging before launch (can be quick) |
| Rate limit insufficient | 5 searches/60s too low | User frustration | Low | Medium | **Low** | Monitor usage, adjust dynamically |
| CEFR requirement calculations incorrect | Mapping ambiguity | Wrong decisions | Medium | High | **High** | Test with IDP product team, document rules |

---

## Governance Tier: **HIGH**

**Justification:**
- Design impact: HIGH (new institutional user journey)
- Business impact: HIGH (affects admissions workflows across institutions)
- Data governance: HIGH (candidate PII, results data)
- Security: HIGH (authentication, data protection required)

**Approvals Needed:**
- Design Authority: Moonshot ARB
- Design Lead: Pete Edwards (or designate)
- Cybersecurity: Romualdo Antonio
- Data Governance: Karthikeyan B
- Product/Business Owner: Agnes Lee, Christopher Thomas, Mauricio Franzoni

---

## Assumptions Updated from Implementation

**Current prototype reflects:**
- Routes implemented: /ro/login, /ro/request-access, /ro/setup, /ro (dashboard)
- Portal sections: Dashboard, Pipeline (FUTURE badge), Recent Lookups, Team, Settings, Help
- Mocked data: No backend calls
- UI: React + Router + CSS Modules, sidebar layout, SVG icons
- Permissions: Flat (all Admissions Officers)
- Rate limiting: Client-side only (5 searches/60s)

---

## Open Questions

1. **Backend readiness**: When will test results API be available? What's the schema?
2. **Authentication**: Can we use Cognito or should we integrate with existing IDP auth?
3. **Institution onboarding**: How are institutions currently identified/set up? Do we have a database?
4. **Minimum CEFR requirement**: How is this configured per institution? Database or settings UI?
5. **Audit logging**: What events must be logged? Who reviews logs?
6. **Notifications**: Should institutions receive alerts when new candidates target them?
7. **Pipeline feature**: Timeline for student pipeline visibility? Data sources?
8. **Batch verification**: CSV upload feature timeline?
9. **CRM integration**: Which CRM systems? Timeline?

---

## Success Criteria

- [x] Design Direction approved by stakeholders
- [ ] Backend API contracts defined
- [ ] Authentication approach agreed
- [ ] Institution database/onboarding process documented
- [ ] Security requirements detailed (audit, rate limiting, encryption)
- [ ] Design ready for Solution Design phase
