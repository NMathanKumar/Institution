# MSP-507: Institution Portal Frontend - Requirements Overview

**Initiative**: IDP Institution Results Service  
**Scope**: Client-side application for Institution Users  
**Type**: UI/UX Implementation  
**Status**: Foundation Complete, Requirements Gathering

---

## MVP Scope (8-10 Weeks Estimated)

### Core Features (Must Have)

#### MSP-345: Sign In
**Purpose**: Authenticate Institution users  
**Scope**: Institution admin/manager login  
**Components Needed**:
- Login form (email/password)
- Institution branding
- Error handling
- "Forgot password" link (phase 2)
- Remember me (optional)

**Current Status**: ✅ UI skeleton exists, needs Institution API integration

---

#### MSP-346: Request Access
**Purpose**: Allow new users to request Institution account  
**Scope**: Self-service access request flow  
**Components Needed**:
- Registration form
- Institution selection
- Email verification
- Confirmation page
- Status tracking

**Current Status**: ⏳ Not implemented yet

---

#### MSP-347: Account Setup
**Purpose**: Initial configuration after access granted  
**Scope**: Profile setup and preferences  
**Components Needed**:
- User profile form
- Security settings
- Notification preferences
- API key management (if applicable)
- 2FA setup (phase 2)

**Current Status**: ⏳ Not implemented yet

---

#### MSP-348: Dashboard
**Purpose**: Institution home page  
**Scope**: Overview of institution data & quick actions  
**Components Needed**:
- Statistics cards (tests administered, results, etc.)
- Quick action buttons
- Recent activity feed
- Key metrics
- Navigation to other sections
- Customizable widgets (phase 2)

**Current Status**: ⏳ Placeholder exists, needs content

---

#### MSP-349: Result Verification
**Purpose**: Search and verify test results  
**Scope**: Institution to find and verify student test results  
**Components Needed**:
- Advanced search form
- Result display table
- Result detail view
- Verification status indicators
- Export/print options (phase 2)
- Audit trail

**Current Status**: ⏳ Not implemented yet

---

#### MSP-350: Recent Lookups
**Purpose**: Quick access to recently viewed results  
**Scope**: History and favorites  
**Components Needed**:
- Recent lookups list
- Quick re-search
- Saved searches/favorites
- Lookup history
- Clear history option

**Current Status**: ⏳ Not implemented yet

---

#### MSP-351: Team Management
**Purpose**: Manage Institution team members  
**Scope**: User management and role assignment  
**Components Needed**:
- Team member list
- Add/remove users
- Role assignment (Admin, Manager, Viewer, etc.)
- Permission matrix
- Invite workflow
- Activity log

**Current Status**: ⏳ Not implemented yet

---

#### MSP-352: Settings
**Purpose**: Institution and user settings  
**Scope**: Configuration and preferences  
**Components Needed**:
- Institution settings (name, logo, contact info)
- User profile settings
- Security settings
- Notification preferences
- API management
- Subscription/plan info

**Current Status**: ⏳ Folder exists, page needs implementation

---

#### MSP-353: Help & Support
**Purpose**: Support resources and documentation  
**Scope**: Help center, FAQs, contact  
**Components Needed**:
- FAQ section
- Knowledge base search
- Support contact form
- System status
- Documentation links
- In-app tutorials (phase 2)

**Current Status**: ⏳ Not implemented yet

---

## Phase 2 Features (Future)

### Advanced Features

#### MSP-354: Student Pipeline
- Bulk student import
- Student status tracking
- Scheduled batch operations
- Automation rules

#### MSP-355: Batch Verification
- Batch result uploads
- Bulk verification
- Batch reporting
- Scheduled verification

#### MSP-356: CRM Integration
- Salesforce integration
- HubSpot integration
- Webhook support
- Event streaming

---

## Technical Requirements

### Frontend Architecture

**Components to Build**:
- 8-10 main feature pages
- 15-20 reusable UI components
- 10+ service layer endpoints
- 5+ custom hooks
- 10+ utility functions
- Comprehensive test suite

**State Management**:
- Authentication (already implemented)
- User profile
- Institution data
- Search/filter state
- UI state (modals, dropdowns, etc.)

**Styling**:
- Institution branding
- Responsive design (mobile, tablet, desktop)
- Dark/light mode support (phase 2)
- Accessibility (WCAG 2.1 AA)
- Animation & transitions

### API Integration

**Required Endpoints** (TBD - Needs Backend Specification):
- POST `/auth/login` - User authentication
- POST `/auth/logout` - Sign out
- POST `/auth/request-access` - Access request
- POST `/users/profile` - Create user profile
- GET `/institution` - Get institution details
- POST `/institution` - Update institution
- GET `/results/search` - Search results
- GET `/results/:id` - Get result detail
- GET `/team` - List team members
- POST `/team` - Add team member
- DELETE `/team/:id` - Remove team member
- And more (dependent on backend design)

### Authentication & Authorization

**Current State**: Mock authentication implemented

**To Be Implemented**:
- Real Cognito integration (or institution's chosen provider)
- Token management
- Role-based access control (RBAC)
- Permission checking
- Session management

**Roles Needed** (TBD):
- Admin (full access)
- Manager (team & results)
- Viewer (read-only)
- Support (limited access)
- Analyst (custom role)
- Other roles per institution requirements

---

## Design System & Branding

### Current State
- Generic IDP branding (orange primary color)
- Generic typography
- Generic spacing & layout

### To Be Updated
- [ ] Institution brand colors
- [ ] Institution logo & assets
- [ ] Institution typography preferences
- [ ] Institution color scheme
- [ ] Custom components styling
- [ ] Dark mode theme (phase 2)

### Design System Files
- `src/styles/variables.css` - Color & token definitions
- `src/styles/tailwind.css` - Tailwind customization
- `src/components/common/` - Reusable components

---

## Development Roadmap

### Sprint 1: Core MVP (Weeks 1-2)
- [ ] Institution branding setup
- [ ] MSP-345: Sign In (with Institution API)
- [ ] MSP-348: Dashboard (basic)
- [ ] Authentication integration
- [ ] Initial testing

### Sprint 2: Access & Setup (Weeks 3-4)
- [ ] MSP-346: Request Access
- [ ] MSP-347: Account Setup
- [ ] Email notifications
- [ ] User flow refinement

### Sprint 3: Results Management (Weeks 5-6)
- [ ] MSP-349: Result Verification
- [ ] MSP-350: Recent Lookups
- [ ] Search & filter UI
- [ ] Result display components

### Sprint 4: Team & Settings (Weeks 7-8)
- [ ] MSP-351: Team Management
- [ ] MSP-352: Settings
- [ ] Permission system
- [ ] Advanced settings

### Sprint 5: Support & Polish (Weeks 9-10)
- [ ] MSP-353: Help & Support
- [ ] Final UI polish
- [ ] Performance optimization
- [ ] Security audit
- [ ] Testing & QA

---

## Information Required from Institution

### Business Requirements
- [ ] Detailed feature requirements for each MSP item
- [ ] User workflow documentation
- [ ] Business rules & validation rules
- [ ] Reporting requirements
- [ ] Integration points with existing systems
- [ ] SLA & performance requirements
- [ ] Support & escalation procedures

### Branding & Design
- [ ] Institution logo (SVG preferred)
- [ ] Brand colors (primary, secondary, accent)
- [ ] Typography preferences
- [ ] Style guide documentation
- [ ] Approved design assets
- [ ] Accessibility requirements

### Infrastructure & Security
- [ ] AWS account details (Region, VPC, etc.)
- [ ] Cognito configuration (if applicable)
- [ ] API Gateway configuration
- [ ] Database specifications
- [ ] Security requirements (encryption, 2FA, etc.)
- [ ] Compliance requirements (GDPR, HIPAA, etc.)
- [ ] SSL/TLS certificate information

### Team & Coordination
- [ ] Backend team API specifications
- [ ] Database schema / data models
- [ ] Deployment environment setup
- [ ] CI/CD pipeline requirements
- [ ] GitLab repository setup
- [ ] Team members & contact info
- [ ] Review/approval process

### Project Management
- [ ] Project timeline & milestones
- [ ] Success criteria
- [ ] Acceptance criteria for each feature
- [ ] Change management process
- [ ] Issue tracking system
- [ ] Communication channels

---

## Assumptions

### Technology Assumptions
- Institution will use the same AWS region as specified
- Cognito authentication (or will specify alternative)
- PostgreSQL or specified database
- REST API for backend
- Standard HTTPS/TLS security

### User Assumptions
- 10-500 Institution users initially
- Multiple roles and permissions
- Concurrent user sessions
- Cross-device access (desktop, tablet, mobile)
- Average session duration: 30-60 minutes

### Performance Assumptions
- Page load time < 2 seconds
- Result search < 1 second
- API response time < 500ms
- Support 100+ concurrent users

---

## Success Criteria

### Functional Criteria
- [ ] All 8 core features implemented
- [ ] All user workflows functioning
- [ ] Data accuracy verified
- [ ] Security requirements met
- [ ] API integration complete

### Quality Criteria
- [ ] 80%+ code test coverage
- [ ] ESLint passes with 0 errors
- [ ] TypeScript strict mode: 100% compliance
- [ ] Accessibility: WCAG 2.1 AA compliant
- [ ] Performance: 90+ Lighthouse score

### User Experience Criteria
- [ ] <2s page load time
- [ ] <500ms API response time
- [ ] Zero UI bugs in core flows
- [ ] Mobile-responsive design
- [ ] Intuitive navigation

---

## Notes & Blockers

### Blocking Issues (Needs Resolution)
1. **Backend API Specification**
   - Cannot finalize API client without endpoint details
   - Blocking: Sprint 2+

2. **Authentication Method**
   - Using mock auth temporarily
   - Blocking: Production deployment

3. **Institution Branding**
   - Using generic IDP branding
   - Blocking: User acceptance testing

4. **Database Schema**
   - Data models undefined
   - Blocking: Result display & search

5. **Role Model**
   - Roles and permissions not defined
   - Blocking: Team management & authorization

---

## Deliverables

### Code Deliverables
- [ ] Frontend source code (src/)
- [ ] Configuration files
- [ ] Test suite
- [ ] Build artifacts (dist/)
- [ ] Documentation

### Documentation Deliverables
- [ ] Architecture documentation
- [ ] API client documentation
- [ ] Component library documentation
- [ ] Deployment guide
- [ ] User manual

### Infrastructure Deliverables
- [ ] CI/CD pipeline configuration
- [ ] Environment setup guide
- [ ] Deployment checklist
- [ ] Monitoring & alerts configuration

---

**Next Step**: Gather Institution specifications for:
1. Business requirements
2. Branding assets
3. Backend API specifications
4. Infrastructure configuration

