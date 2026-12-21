# Frontend Technical Specification - Institution Results Service MVP

**Document**: Frontend Technical Specification  
**Version**: 1.0 (DRAFT)  
**Date**: August 11, 2026  
**Status**: For Implementation  

## Overview

This document details the technical implementation of the Institution Results Service frontend - a React SPA for admission officers to verify IDP English Test results.

**Key Details:**
- **Framework**: React 18+, React Router 6+, CSS Modules
- **Build Tool**: Vite
- **Package Manager**: npm 9+
- **Target Browsers**: Chrome, Firefox, Safari (latest 2 versions), Edge
- **Responsive**: Mobile-first, desktop-optimized

---

## Project Setup

### Environment Variables

Create `.env.local` (never commit):

```env
VITE_API_BASE_URL=http://localhost:3000/api (dev)
VITE_COGNITO_DOMAIN=your-cognito-domain.auth.region.amazoncognito.com
VITE_COGNITO_CLIENT_ID=your-cognito-client-id
VITE_COGNITO_REDIRECT_URI=http://localhost:5173/ro/login
VITE_APP_ENV=development
```

### Installation

```bash
npm install
npm run dev        # Start Vite dev server on http://localhost:5173
npm run build      # Build for production
npm run preview    # Preview production build locally
npm run test       # Run Jest tests
npm run test:cov   # Test coverage report
npm run lint       # ESLint
npm run format     # Prettier
```

---

## Component Architecture

### Page Components

#### 1. Login Page (`src/pages/Login.jsx`)

**Route**: `/ro/login`

**Features:**
- Centered login card with IDP branding
- Email + password form fields
- "Sign In" button (disabled while loading)
- Link to request access
- Error messages (non-enumerating)
- Loading spinner during auth

**Props**: None (uses context)

**State Management**:
- Uses `useAuth()` hook
- Redirects to `/ro` on success
- Shows error on failure

**Styling**:
- Responsive: Mobile stack, desktop horizontal
- Max-width: 450px
- CSS Module: `Login.module.css`

---

#### 2. Request Access Page (`src/pages/RequestAccess.jsx`)

**Route**: `/ro/request-access`

**Features:**
- Form with fields: Institution Name, Email, Role, Reason
- Submit button
- Validation feedback
- Success confirmation message
- Link back to login

**Form Validation**:
- Institution Name: Required, 3-100 chars
- Email: Valid email format
- Role: Required, dropdown (Admissions Officer, Admin, Other)
- Reason: Required, 10-500 chars

**API Call**: `POST /auth/request-access` (no auth required)

**Styling**: Similar to login page, centered card

---

#### 3. Setup Page (`src/pages/Setup.jsx`)

**Route**: `/ro/setup?token=invite-token`

**Features:**
- Pre-filled: Institution name, email
- Password input field
- Confirm password field
- Password requirements display
- "Create Account" button
- Error handling for expired tokens

**Password Validation**:
- Min 12 characters
- 1 uppercase letter
- 1 number
- 1 special character

**API Call**: `POST /auth/setup`

**On Success**: Redirect to `/ro/login`

---

#### 4. Portal / Dashboard Page (`src/pages/Portal/Dashboard.jsx`)

**Route**: `/ro` (or `/ro/dashboard`)

**Layout**:
- Sidebar + main content (responsive stacking on mobile)
- Header with institution name + user menu
- Search box prominent
- Recent lookups list (or empty state)

**Features**:
- Search box: Assessment ID input
- Format hint: "ENV-HST-XXXX-XXXX"
- Search button (disabled while loading)
- Results display: ResultCard component
- Recent lookups: Table of past searches

**Rate Limiting**:
- Enforce 5 searches/60s
- Show countdown: "X searches remaining"
- Disable search after limit reached

**API Calls**:
- `POST /results/search`
- `GET /results/history`

---

#### 5. Team Page (`src/pages/Portal/Team.jsx`)

**Route**: `/ro/team`

**Features**:
- Team members table (name, email, role, joined date)
- Columns: Member, Email, Role, Joined, Actions
- "Invite Colleague" button
- Invite modal (email input)
- Member count display

**Team Table**:
- Sortable by name, email, joined date
- Pagination: 10 members per page
- Empty state: "No team members yet"

**Invite Modal**:
- Email input field
- "Send Invite" button
- Validation: Email format
- Success/error messages

**API Calls**:
- `GET /team/members`
- `POST /team/invite`

---

#### 6. Settings Page (`src/pages/Portal/Settings.jsx`)

**Route**: `/ro/settings`

**Features**:
- Institution profile section (name, domain, member count)
- Minimum CEFR requirement dropdown (A1-C2)
- Save button
- Success/error messages
- Display: Last updated timestamp

**CEFR Dropdown**:
- Options: A1, A2, B1, B2, C1, C2
- Default: Current setting

**API Calls**:
- `GET /institution/profile`
- `PUT /institution/settings`

---

#### 7. Help Page (`src/pages/Portal/Help.jsx`)

**Route**: `/ro/help`

**Features**:
- FAQ grid/accordion
- Common questions:
  - What is an Assessment ID?
  - How do I find my Assessment ID?
  - What do CEFR levels mean?
  - How do I invite colleagues?
  - What does "meets requirement" mean?
  - What if the result isn't found?
- Search/filter FAQs (optional)
- Contact support link

---

### Reusable Components

#### ResultCard (`src/components/results/ResultCard.jsx`)

**Props**:
```javascript
{
  result: {
    candidateName: string,
    dateOfBirth: string (YYYY-MM-DD),
    testDate: string (YYYY-MM-DD),
    scores: {
      listening: { cefr: 'A1'-'C2', rawScore: 0-40 },
      reading: { cefr: 'A1'-'C2', rawScore: 0-40 },
      writing: { cefr: 'A1'-'C2', rawScore: 0-40 },
      speaking: { cefr: 'A1'-'C2', rawScore: 0-40 },
      overall: { cefr: 'A1'-'C2', rawScore: 0-160 }
    },
    validUntil: string (YYYY-MM-DD)
  },
  meetsRequirement: boolean,
  onDismiss?: function
}
```

**Features**:
- Displays candidate name, DOB, test date
- Skill scores table: Listening, Reading, Writing, Speaking
- Overall band prominently displayed
- Visual score bars (0-100 scale per skill)
- Requirement indicator: Green ✅ Meets / Red ❌ Doesn't meet
- Responsive layout

**Styling**: `ResultCard.module.css`

---

#### SearchForm (`src/components/results/SearchForm.jsx`)

**Props**:
```javascript
{
  onSearch: function (assessmentId: string),
  loading: boolean,
  disabled: boolean,
  error?: string
}
```

**Features**:
- Text input for Assessment ID
- Placeholder: "ENV-HST-XXXX-XXXX"
- Search button
- Format validation feedback
- Error message display
- Loading spinner

---

#### TeamTable (`src/components/team/TeamTable.jsx`)

**Props**:
```javascript
{
  members: Array<{ id, email, firstName, lastName, role, createdAt }>,
  onInvite: function,
  onRemove: function (userId),
  loading: boolean
}
```

**Features**:
- Responsive table (stack on mobile)
- Columns: Name, Email, Role, Joined, Actions
- Action buttons: Invite, Remove
- Empty state message

---

#### InviteModal (`src/components/team/InviteModal.jsx`)

**Props**:
```javascript
{
  isOpen: boolean,
  onClose: function,
  onSubmit: function (email: string),
  loading: boolean
}
```

**Features**:
- Modal overlay
- Email input field
- "Send Invite" button
- Cancel button
- Form validation

---

#### Sidebar (`src/components/common/Sidebar.jsx`)

**Props**:
```javascript
{
  activeRoute: string,
  onNavigate: function (route)
}
```

**Features**:
- Navigation links: Dashboard, Team, Settings, Help
- Active link highlighting
- Mobile toggle (hamburger)
- Logo + institution name

---

#### Header (`src/components/common/Header.jsx`)

**Features**:
- IDP logo
- Breadcrumb or page title
- User menu (dropdown):
  - Display name
  - Institution name
  - Sign Out link
- Mobile menu toggle

---

### Context & Hooks

#### ROAuthContext (`src/context/AuthContext.jsx`)

**Provides**:
```javascript
{
  user: { id, email, firstName, lastName, institutionId, role },
  loading: boolean,
  error: string | null,
  login: (email: string, password: string) => Promise<void>,
  logout: () => void,
  isAuthenticated: boolean
}
```

**Features**:
- Manages authentication state
- Stores JWT token in HttpOnly cookie
- Auto-refresh token before expiry
- Redirect to login if not authenticated

---

#### useAuth Hook (`src/hooks/useAuth.js`)

**Returns**: `ROAuthContext` value

**Usage**:
```javascript
const { user, login, logout, isAuthenticated } = useAuth();
```

---

#### useApi Hook (`src/hooks/useApi.js`)

**Purpose**: Wrapper around API calls with error handling

**Usage**:
```javascript
const { data, loading, error } = useApi(async () => {
  return await api.searchResults(assessmentId);
}, [assessmentId]);
```

---

#### useRateLimit Hook (`src/hooks/useRateLimit.js`)

**Purpose**: Client-side rate limiting (5 searches/60s)

**Returns**:
```javascript
{
  canSearch: boolean,
  searchesRemaining: number,
  resetAt: Date,
  recordSearch: () => void
}
```

---

### Services

#### API Service (`src/services/api.js`)

**Axios client with interceptors**:
- Base URL from env vars
- Authorization header (JWT token)
- Error handling (convert to user-friendly messages)
- Request/response logging (dev only)

**Methods**:
```javascript
api.login(email, password)
api.logout()
api.searchResults(assessmentId)
api.getSearchHistory(limit, offset)
api.getInstitutionProfile()
api.updateSettings(settings)
api.getTeamMembers()
api.inviteTeamMember(email)
api.requestAccess(data)
api.setupAccount(token, password)
```

---

#### Auth Service (`src/services/auth.js`)

**Cognito integration**:
```javascript
auth.signIn(email, password)
auth.signOut()
auth.getAccessToken()
auth.refreshToken()
auth.getUser()
auth.isAuthenticated()
```

---

### Utilities

#### Validators (`src/utils/validators.js`)

```javascript
isValidAssessmentId(id: string): boolean
isValidEmail(email: string): boolean
isValidCEFR(level: string): boolean
isValidPassword(password: string): boolean
```

---

#### Formatters (`src/utils/formatters.js`)

```javascript
formatDate(date: string, format: string): string
formatCEFRLevel(level: string): string
capitalizeFirstLetter(str: string): string
maskEmail(email: string): string
```

---

#### Constants (`src/utils/constants.js`)

```javascript
ASSESSMENT_ID_REGEX = /^ENV-HST-\d{4}-\d{4}$/
CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
API_TIMEOUT = 30000 // 30 seconds
RATE_LIMIT = { requests: 5, windowMs: 60000 }
TOKEN_REFRESH_THRESHOLD = 300000 // Refresh 5 minutes before expiry
```

---

## Styling Guidelines

### CSS Variables (`src/styles/variables.css`)

```css
:root {
  /* Colors */
  --color-primary: #0747a6;
  --color-success: #216e4e;
  --color-error: #ae2a19;
  --color-warning: #974f0c;
  --color-info: #0747a6;
  --color-bg: #ffffff;
  --color-bg-secondary: #f4f5f7;
  --color-border: #ebecf0;
  --color-text: #161b22;
  --color-text-secondary: #626f86;

  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;

  /* Typography */
  --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
  --font-size-sm: 12px;
  --font-size-base: 14px;
  --font-size-lg: 16px;
  --font-size-xl: 18px;
  --font-size-2xl: 24px;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;

  /* Transitions */
  --transition: all 0.2s ease;
}
```

### Responsive Breakpoints

```css
/* Mobile */
@media (min-width: 320px) {
  /* Base styles */
}

/* Tablet */
@media (min-width: 768px) {
  /* Tablet adjustments */
}

/* Desktop */
@media (min-width: 1024px) {
  /* Desktop adjustments */
}

/* Large Desktop */
@media (min-width: 1440px) {
  /* Large screen adjustments */
}
```

---

## Accessibility (WCAG 2.1 AA)

### Semantic HTML

```html
<!-- ✅ Correct -->
<button onClick={handleSearch}>Search</button>
<label htmlFor="email">Email</label>
<input id="email" type="email" />

<!-- ❌ Incorrect -->
<div onClick={handleSearch}>Search</div>
<input type="text" placeholder="Email" />
```

### ARIA Attributes

```jsx
// Icon-only buttons
<button aria-label="Close modal">×</button>

// Loading state
<button aria-busy={loading}>Search</button>

// Error messages
<input aria-invalid={error ? 'true' : 'false'} aria-describedby="error-msg" />
<div id="error-msg" role="alert">{error}</div>
```

---

## Performance Optimization

### Code Splitting

```javascript
// React.lazy + Suspense
const Dashboard = React.lazy(() => import('./pages/Portal/Dashboard'));
const Team = React.lazy(() => import('./pages/Portal/Team'));

<Suspense fallback={<Loading />}>
  <Routes>
    <Route path="dashboard" element={<Dashboard />} />
  </Routes>
</Suspense>
```

### Memoization

```javascript
// Memoize expensive components
export const ResultCard = React.memo(({ result, meetsRequirement }) => {
  // ...
});

// Memoize callbacks
const handleSearch = useCallback(async (id) => {
  // ...
}, []);
```

### Lazy Loading Images

```jsx
<img loading="lazy" src="result-chart.png" alt="Result visualization" />
```

---

## Error Handling Strategy

### Error Boundaries (Phase 2)

```javascript
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    logger.error('Error boundary caught:', { error, errorInfo });
    this.setState({ hasError: true });
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

### User-Friendly Error Messages

```javascript
// API Error → User Message Mapping
const getErrorMessage = (error) => {
  if (error.response?.status === 401) {
    return 'Session expired. Please sign in again.';
  } else if (error.response?.status === 404) {
    return 'Assessment ID not found. Please check the format.';
  } else if (error.response?.status === 429) {
    return 'Too many requests. Please wait a moment before trying again.';
  } else {
    return 'Something went wrong. Please try again later.';
  }
};
```

---

**Last Updated**: August 11, 2026  
**Version**: 1.0 (DRAFT)
