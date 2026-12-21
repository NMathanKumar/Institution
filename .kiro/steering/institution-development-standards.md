---
inclusion: auto
name: Institution Results Service Development
description: Technical standards, conventions, and best practices for the Institution Results Service MVP. Use before implementing any features or making architectural decisions.
---

# Institution Results Service - Development Standards & Guide

## Project Overview

**Project Name**: Institution Results Service MVP  
**Objective**: Web portal for admission officers to verify IDP English Test results instantly  
**Tech Stack**: React 18+ + React Router + CSS Modules (frontend), serverless backend (Lambda, DynamoDB, Cognito)  
**Governance Tier**: HIGH (high impact, security-sensitive)  
**Timeline**: 8-12 weeks (MVP)  
**Start Date**: August 11, 2026  

---

## Architecture Standards

### Frontend Stack (Mandatory)

| Component | Technology | Version | Notes |
|-----------|-----------|---------|-------|
| **Framework** | React | 18+ | Functional components, hooks only |
| **Router** | React Router | 6+ | v6 API (useNavigate, useParams) |
| **Styling** | CSS Modules | Native | ⚠️ NO Tailwind, MUI, or Bootstrap |
| **HTTP Client** | Axios | Latest | Interceptors for auth/errors |
| **State Mgmt** | React Context API | Native | ROAuthContext for auth |
| **Testing** | Jest + RTL | Latest | Unit + integration tests |
| **Build** | Vite | Latest | Fast dev server, optimized builds |
| **Icons** | SVG Custom | - | ⚠️ NO emoji or icon fonts |
| **Package Mgr** | npm | 9+ | Lock file: package-lock.json |

### Backend Stack (Serverless)

| Layer | Service | Purpose |
|-------|---------|---------|
| **Compute** | AWS Lambda | Business logic, handlers |
| **API** | API Gateway | REST endpoints, validation |
| **Database** | DynamoDB | NoSQL - institutions, users, history |
| **Auth** | Cognito | Email/password, JWT tokens |
| **Hosting** | CloudFront + S3 | SPA distribution, CDN |
| **Monitoring** | CloudWatch | Logs, metrics, alarms |

---

## Folder Structure

```
Institution/
├── .kiro/
│   ├── steering/
│   │   ├── institution-development-standards.md (THIS FILE)
│   │   ├── institution-code-style.md
│   │   ├── institution-api-standards.md
│   │   ├── institution-security-checklist.md
│   │   └── institution-testing-guidelines.md
│   ├── specs/
│   │   └── institution-results-service/
│   │       ├── frontend-spec.md
│   │       ├── backend-spec.md
│   │       └── database-spec.md
│   └── hooks/
│       └── institution-enforce-standards.json
├── output/
│   ├── DD-Institution-Results-Service-MVP.md (DESIGN DIRECTION)
│   ├── dd-institution-results-service-brainstorm.md
│   └── screenshots/ (future)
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
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Button.jsx
│   │   │   └── Button.module.css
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
│   │   ├── global.css
│   │   └── variables.css
│   ├── App.jsx
│   └── index.jsx
├── __tests__/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   └── utils/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── images/
├── package.json
├── vite.config.js
├── vitest.config.js
├── .env.example
└── README.md
```

---

## Code Style Conventions

### JavaScript/React Standards

```javascript
// ✅ Mandatory: Use const by default, arrow functions
const calculateCEFR = (score) => {
  // logic
};

// ✅ Mandatory: Destructure props and state
const { email, assessmentId } = props;
const [results, setResults] = useState([]);

// ✅ Mandatory: JSDoc for all functions
/**
 * Validates Assessment ID format
 * @param {string} id - Format: ENV-HST-XXXX-XXXX
 * @returns {boolean} True if valid
 */
const isValidAssessmentId = (id) => /^ENV-HST-\d{4}-\d{4}$/.test(id);

// ✅ Mandatory: Meaningful, full variable names
const isValidEmail = true; // ✅
const validEmail = true;   // ✅

// ✅ Mandatory: Error handling with try-catch
try {
  const data = await searchResults(assessmentId);
  setResults(data);
} catch (error) {
  console.error('Search failed:', error);
  showErrorMessage('Unable to fetch results');
}

// ❌ Forbidden: No var keyword
var oldStyle = {}; // ❌ USE const

// ❌ Forbidden: Abbreviations (except standard: id, url, etc.)
const usr = {}; // ❌ USE user
const res = {}; // ❌ USE result or response

// ❌ Forbidden: Console.log in production code
console.log('debug'); // ❌ USE logger or remove
```

### File & Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| **React Components** | PascalCase.jsx | ResultCard.jsx, SearchForm.jsx |
| **React Hooks** | camelCase.js | useAuth.js, useApi.js |
| **Services** | camelCase.js | api.js, auth.js, results.js |
| **Utils** | camelCase.js | validators.js, formatters.js |
| **CSS Modules** | PascalCase.module.css | ResultCard.module.css |
| **Tests** | [name].test.js | ResultCard.test.js |
| **Constants** | UPPER_SNAKE_CASE | ASSESSMENT_ID_REGEX, MAX_RESULTS |
| **Directories** | lowercase | components, hooks, services |

### Component Structure Template

```javascript
import React, { useState } from 'react';
import PropTypes from 'prop-types';
import styles from './ResultCard.module.css';
import { useAuth } from '../../hooks/useAuth';

/**
 * ResultCard displays a single test result
 * @component
 * @param {Object} result - Test result data
 * @param {boolean} meetsRequirement - Requirement check result
 * @returns {JSX.Element}
 */
export const ResultCard = ({ result, meetsRequirement }) => {
  const { user } = useAuth();
  const [expanded, setExpanded] = useState(false);

  if (!result) return null;

  return (
    <div className={styles.card}>
      <h3>{result.candidateName}</h3>
      {meetsRequirement && <span>✅ Meets requirement</span>}
    </div>
  );
};

ResultCard.propTypes = {
  result: PropTypes.shape({
    candidateName: PropTypes.string.isRequired,
    scores: PropTypes.object.isRequired,
  }).isRequired,
  meetsRequirement: PropTypes.bool.isRequired,
};

ResultCard.defaultProps = {};

export default ResultCard;
```

---

## State Management Rules

### Authentication Context (ROAuthContext)

```javascript
// ✅ Centralize auth state in React Context
const ROAuthContext = createContext();

export const ROAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const login = async (email, password) => {
    // Login logic
  };

  const logout = () => {
    // Logout logic, clear tokens
  };

  return (
    <ROAuthContext.Provider value={{ user, loading, error, login, logout }}>
      {children}
    </ROAuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(ROAuthContext);
  if (!context) {
    throw new Error('useAuth must be used within ROAuthProvider');
  }
  return context;
};
```

### Local State (Component-Level)

```javascript
// ✅ Use useState for component-specific state
const [searchResults, setSearchResults] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

// ✅ Use useCallback to memoize event handlers
const handleSearch = useCallback(async (assessmentId) => {
  setLoading(true);
  try {
    const data = await api.searchResults(assessmentId);
    setSearchResults(data);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
}, []);
```

---

## Styling Rules (CSS Modules)

### ✅ Mandatory Standards

```css
/* ✅ Use CSS custom properties for colors */
:root {
  --color-primary: #0747a6;
  --color-success: #216e4e;
  --color-error: #ae2a19;
  --color-bg: #ffffff;
  --color-border: #ebecf0;
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --font-size-sm: 12px;
  --font-size-base: 14px;
  --font-size-lg: 16px;
}

/* ✅ Use scoped class names */
.resultCard {
  padding: var(--spacing-md);
  border: 1px solid var(--color-border);
  border-radius: 4px;
}

.cardHeader {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-md);
}

.meetsRequirement {
  color: var(--color-success);
  font-weight: 600;
}

/* ✅ Use flexbox/grid for layouts */
.scoringGrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-sm);
}

/* ✅ Use semantic class names */
.button {
  /* ... */
}

.button--primary {
  background-color: var(--color-primary);
  color: white;
}

.button--secondary {
  background-color: var(--color-bg);
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
}
```

### ❌ Forbidden

```css
/* ❌ NO Tailwind classes */
<div className="flex justify-between p-4"> /* DON'T USE */

/* ❌ NO inline styles */
<div style={{ color: 'red', padding: '10px' }}> /* DON'T USE */

/* ❌ NO global class names */
.red { color: red; } /* ❌ Not scoped */
.large { font-size: 20px; } /* ❌ Not scoped */

/* ❌ NO IDs for styling */
#resultCard { ... } /* ❌ DON'T USE */
```

---

## Testing Standards

### Unit Tests (Jest + React Testing Library)

```javascript
// ✅ Test file structure
import { render, screen, fireEvent } from '@testing-library/react';
import { ResultCard } from './ResultCard';

describe('ResultCard', () => {
  it('should display candidate name and scores', () => {
    const mockResult = {
      candidateName: 'John Doe',
      scores: { overall: { cefr: 'B2' } },
    };

    render(<ResultCard result={mockResult} meetsRequirement={true} />);

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText(/B2/i)).toBeInTheDocument();
  });

  it('should show meets requirement badge when applicable', () => {
    const mockResult = { candidateName: 'Jane Doe', scores: {} };

    render(<ResultCard result={mockResult} meetsRequirement={true} />);

    expect(screen.getByText(/Meets requirement/i)).toBeInTheDocument();
  });

  it('should show error when result is null', () => {
    render(<ResultCard result={null} meetsRequirement={false} />);

    expect(screen.queryByText(/John/i)).not.toBeInTheDocument();
  });
});
```

### Coverage Targets

- **Statements**: 80%+
- **Branches**: 75%+
- **Functions**: 80%+
- **Lines**: 80%+

---

## Security Checklist

### Authentication

- [ ] Use Cognito for user authentication (don't implement custom auth)
- [ ] Store JWT tokens in secure HttpOnly cookies
- [ ] Implement automatic token refresh (pre-expiry)
- [ ] Clear tokens on logout
- [ ] Never log sensitive data (passwords, tokens, PII)

### Data Protection

- [ ] All API calls use HTTPS/TLS
- [ ] Validate Assessment ID format on client & server
- [ ] Sanitize user input to prevent XSS
- [ ] Use Content Security Policy (CSP) headers
- [ ] Never store sensitive data in localStorage (use sessionStorage if needed)

### Rate Limiting

- [ ] Implement client-side rate limiting (5 searches/60s, MVP)
- [ ] Server-side rate limiting required before production
- [ ] Show user feedback: "5 searches remaining"
- [ ] Log rate limit violations

---

## Performance Guidelines

### Bundle Size

- Target: < 150KB (gzipped)
- Monitor: Use `npm run analyze` or Webpack Bundle Analyzer

### Core Web Vitals

- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

### Optimization Best Practices

```javascript
// ✅ Code splitting with React.lazy
const Dashboard = React.lazy(() => import('./pages/Portal/Dashboard'));

// ✅ Memoize components
export const ResultCard = React.memo(({ result, meetsRequirement }) => {
  // ...
});

// ✅ Memoize callbacks
const handleSearch = useCallback(async (id) => { ... }, []);

// ✅ Lazy load images
<img loading="lazy" src="..." alt="..." />
```

---

## Accessibility (WCAG 2.1 AA)

### Keyboard Navigation

- [ ] All interactive elements accessible via Tab
- [ ] Focus visible (outline or other indicator)
- [ ] Buttons trigger with Enter/Space
- [ ] Form inputs properly labeled

### Screen Readers

- [ ] Semantic HTML (`<button>`, `<form>`, `<label>`)
- [ ] aria-label for icon-only buttons
- [ ] aria-hidden for decorative elements
- [ ] Alt text for all images

### Color & Contrast

- [ ] Text contrast >= 4.5:1 for normal text
- [ ] Text contrast >= 3:1 for large text
- [ ] Don't rely on color alone (use icons + text)

---

## Error Handling

### API Errors

```javascript
// ✅ Centralized error handler
const handleApiError = (error) => {
  if (error.response?.status === 401) {
    // Unauthorized - redirect to login
  } else if (error.response?.status === 404) {
    // Not found - show friendly message
  } else if (error.response?.status >= 500) {
    // Server error - show generic message
  } else {
    // Network or unknown error
  }
};
```

### User Feedback

```javascript
// ✅ Clear, non-technical error messages
showError('Assessment ID not found. Please check the format.');

// ❌ Technical error messages
showError('404 Not Found'); // DON'T USE
showError('ECONNREFUSED'); // DON'T USE
```

---

## Logging & Debugging

### Client-Side Logging

```javascript
// ✅ Use a logging service, not console.log
import logger from './services/logger';

logger.info('User logged in', { userId, timestamp });
logger.error('Search failed', { assessmentId, error: error.message });
logger.warn('Rate limit approaching', { searchesRemaining: 1 });
```

### Production Logging

- Log to CloudWatch (backend) or similar
- Never log PII (passwords, full emails in certain contexts)
- Include userId, timestamp, action, result

---

## Deployment & CI/CD

### Git Workflow

- **Branches**: `main` (production), `develop` (staging), feature branches
- **Commits**: Atomic, descriptive messages (`feat: add result search`, `fix: auth token refresh`)
- **PRs**: Code review required, CI checks must pass

### Build & Deploy

```bash
# Local development
npm install
npm run dev        # Vite dev server on http://localhost:5173

# Testing
npm run test       # Jest unit tests
npm run test:cov   # Coverage report

# Build & deploy
npm run build      # Vite build to dist/
# Deploy dist/ to S3 → CloudFront

# Environment variables
# .env.example → .env.local (local only)
# Secrets in AWS Secrets Manager
```

### Pre-Commit Checks

- [ ] ESLint passes
- [ ] Prettier format applied
- [ ] Tests pass locally
- [ ] No hardcoded secrets
- [ ] No breaking changes documented

---

## Common Gotchas & FAQs

### Q: Can I use Tailwind CSS?
**A**: ❌ No. Use CSS Modules only. This aligns with IDP standards and the Test Taker dashboard.

### Q: Can I use Redux or MobX?
**A**: ❌ No. Use React Context API for auth. For complex state, refactor components.

### Q: Can I fetch data directly in components?
**A**: ✅ Use `useEffect` hooks or custom hooks like `useApi`. Abstract API calls into services.

### Q: How do I handle form state?
**A**: ✅ Use `useState` for form fields, consider `useReducer` for complex forms.

### Q: What about styling UI libraries?
**A**: ❌ No MUI, Tailwind, Bootstrap. Build custom components with CSS Modules.

### Q: How do I test async operations?
**A**: ✅ Use Jest async/await, Mock API responses with jest.mock() or MSW (Mock Service Worker).

---

## References

- **Design Direction**: `output/DD-Institution-Results-Service-MVP.md`
- **React Docs**: https://react.dev
- **React Router v6**: https://reactrouter.com
- **CSS Modules**: https://github.com/css-modules/css-modules
- **Testing Library**: https://testing-library.com/react
- **Airbnb JS Style**: https://github.com/airbnb/javascript

---

**Last Updated**: August 11, 2026  
**Version**: 1.0 (DRAFT)
