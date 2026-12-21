---
inclusion: auto
name: Institution Results Service - Testing Guidelines
description: Testing strategy, test coverage targets, and quality assurance standards. Use before writing tests or running QA.
---

# Institution Results Service - Testing Guidelines

## Testing Strategy Overview

**Testing Pyramid**:
- 🟩 **Unit Tests** (60%): Functions, components, utilities
- 🟧 **Integration Tests** (30%): API mocking, state flow, context
- 🟥 **E2E Tests** (10%): Full user flows, critical paths

**Coverage Targets**:
- **Statements**: 80%+
- **Branches**: 75%+
- **Functions**: 80%+
- **Lines**: 80%+

**Test Framework**:
- **Unit/Integration**: Jest + React Testing Library
- **E2E**: Playwright (Phase 2+)
- **API Mocking**: MSW (Mock Service Worker) or jest.mock()

---

## Unit Testing Standards

### Test File Structure

```javascript
// ResultCard.test.js
import { render, screen } from '@testing-library/react';
import { ResultCard } from './ResultCard';

describe('ResultCard', () => {
  // Setup / Teardown
  beforeEach(() => {
    // Common setup
  });

  afterEach(() => {
    // Cleanup
  });

  // Test Cases
  describe('rendering', () => {
    it('should display candidate name', () => {
      // Arrange
      const mockResult = { candidateName: 'Jane Doe', scores: {} };

      // Act
      render(<ResultCard result={mockResult} meetsRequirement={true} />);

      // Assert
      expect(screen.getByText('Jane Doe')).toBeInTheDocument();
    });

    it('should display CEFR score', () => {
      const mockResult = {
        candidateName: 'Jane Doe',
        scores: { overall: { cefr: 'B2' } },
      };

      render(<ResultCard result={mockResult} meetsRequirement={true} />);

      expect(screen.getByText(/B2/i)).toBeInTheDocument();
    });
  });

  describe('requirement indicator', () => {
    it('should show meets requirement badge when meetsRequirement is true', () => {
      const mockResult = { candidateName: 'Jane Doe', scores: {} };

      render(<ResultCard result={mockResult} meetsRequirement={true} />);

      expect(screen.getByText(/Meets requirement/i)).toBeInTheDocument();
    });

    it('should show does not meet badge when meetsRequirement is false', () => {
      const mockResult = { candidateName: 'Jane Doe', scores: {} };

      render(<ResultCard result={mockResult} meetsRequirement={false} />);

      expect(screen.getByText(/doesn't meet/i)).toBeInTheDocument();
    });
  });

  describe('error states', () => {
    it('should not render when result is null', () => {
      render(<ResultCard result={null} meetsRequirement={false} />);

      expect(screen.queryByText(/Jane/i)).not.toBeInTheDocument();
    });
  });
});
```

### Test Naming Convention

```javascript
// ✅ Good test names
it('should display candidate name when result is provided')
it('should show meets requirement badge when score >= minimum')
it('should not render when result is null')

// ❌ Bad test names
it('works')
it('test 1')
it('displays data')
```

### Assertion Best Practices

```javascript
// ✅ Query by role (accessible)
expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();

// ✅ Query by label (forms)
expect(screen.getByLabelText(/Assessment ID/i)).toHaveValue('ENV-HST-1234-5678');

// ✅ Query by text (content)
expect(screen.getByText('Jane Doe')).toBeInTheDocument();

// ✅ Avoid implementation details
expect(component).toHaveClass('active'); // ❌ Avoid
expect(screen.getByRole('button')).toHaveFocus(); // ✅ Better

// ✅ Wait for async updates
const button = await screen.findByText('Submit'); // Waits up to 1s
```

---

## Integration Testing Standards

### Context & State Testing

```javascript
// useAuth.test.js
import { renderHook, act } from '@testing-library/react';
import { useAuth } from './useAuth';
import { ROAuthProvider } from './AuthContext';

describe('useAuth', () => {
  it('should update user on successful login', async () => {
    // Arrange
    const wrapper = ({ children }) => (
      <ROAuthProvider>{children}</ROAuthProvider>
    );
    const { result } = renderHook(() => useAuth(), { wrapper });

    // Act
    await act(async () => {
      await result.current.login('officer@university.edu', 'password123');
    });

    // Assert
    expect(result.current.user).not.toBeNull();
    expect(result.current.user.email).toBe('officer@university.edu');
  });

  it('should clear user on logout', async () => {
    const wrapper = ({ children }) => (
      <ROAuthProvider>{children}</ROAuthProvider>
    );
    const { result } = renderHook(() => useAuth(), { wrapper });

    // Setup: Login first
    await act(async () => {
      await result.current.login('officer@university.edu', 'password123');
    });

    // Act: Logout
    act(() => {
      result.current.logout();
    });

    // Assert
    expect(result.current.user).toBeNull();
  });
});
```

### API Mocking (MSW - Mock Service Worker)

```javascript
// __tests__/mocks/handlers.js
import { rest } from 'msw';

export const handlers = [
  rest.post('*/auth/login', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        accessToken: 'mock-jwt-token',
        user: { id: '1', email: 'officer@university.edu' },
      })
    );
  }),

  rest.post('*/results/search', (req, res, ctx) => {
    const { assessmentId } = req.body;

    if (assessmentId === 'ENV-HST-1234-5678') {
      return res(
        ctx.status(200),
        ctx.json({
          success: true,
          result: {
            candidateName: 'Jane Smith',
            scores: { overall: { cefr: 'B2' } },
          },
        })
      );
    }

    return res(
      ctx.status(404),
      ctx.json({ success: false, error: 'RESULT_NOT_FOUND' })
    );
  }),
];

// __tests__/mocks/server.js
import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);

// __tests__/setup.js
import { server } from './mocks/server';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

### Component Integration Tests

```javascript
// Dashboard.integration.test.js
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { ROAuthProvider } from '../../context/AuthContext';
import { Dashboard } from './Dashboard';

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <ROAuthProvider>{component}</ROAuthProvider>
    </BrowserRouter>
  );
};

describe('Dashboard Integration', () => {
  it('should search results and display them', async () => {
    // Arrange
    renderWithProviders(<Dashboard />);

    // Act: Fill in Assessment ID
    const input = screen.getByPlaceholderText(/Assessment ID/i);
    fireEvent.change(input, { target: { value: 'ENV-HST-1234-5678' } });

    // Act: Click search
    const searchButton = screen.getByRole('button', { name: /search/i });
    fireEvent.click(searchButton);

    // Assert: Wait for result to appear
    const result = await screen.findByText('Jane Smith');
    expect(result).toBeInTheDocument();

    // Assert: Requirement indicator
    expect(screen.getByText(/Meets requirement/i)).toBeInTheDocument();
  });

  it('should show error when result not found', async () => {
    renderWithProviders(<Dashboard />);

    const input = screen.getByPlaceholderText(/Assessment ID/i);
    fireEvent.change(input, { target: { value: 'ENV-HST-9999-9999' } });

    fireEvent.click(screen.getByRole('button', { name: /search/i }));

    const errorMessage = await screen.findByText(/No result found/i);
    expect(errorMessage).toBeInTheDocument();
  });

  it('should enforce rate limiting', async () => {
    renderWithProviders(<Dashboard />);

    const input = screen.getByPlaceholderText(/Assessment ID/i);
    const searchButton = screen.getByRole('button', { name: /search/i });

    // Perform 5 searches (the limit)
    for (let i = 0; i < 5; i++) {
      fireEvent.change(input, { target: { value: `ENV-HST-000${i}-000${i}` } });
      fireEvent.click(searchButton);
      await waitFor(() => {});
    }

    // 6th search should be blocked
    fireEvent.change(input, { target: { value: 'ENV-HST-9999-9999' } });
    fireEvent.click(searchButton);

    const rateLimitMessage = await screen.findByText(/Too many requests/i);
    expect(rateLimitMessage).toBeInTheDocument();
  });
});
```

---

## Utility & Helper Testing

### Validator Functions

```javascript
// validators.test.js
import { isValidAssessmentId, isValidEmail, isValidCEFR } from './validators';

describe('validators', () => {
  describe('isValidAssessmentId', () => {
    it('should accept valid formats', () => {
      expect(isValidAssessmentId('ENV-HST-1234-5678')).toBe(true);
      expect(isValidAssessmentId('ENV-HST-0000-0000')).toBe(true);
      expect(isValidAssessmentId('ENV-HST-9999-9999')).toBe(true);
    });

    it('should reject invalid formats', () => {
      expect(isValidAssessmentId('ENV-HST-123-456')).toBe(false);
      expect(isValidAssessmentId('HST-1234-5678')).toBe(false);
      expect(isValidAssessmentId('ENV1234567')).toBe(false);
      expect(isValidAssessmentId('')).toBe(false);
      expect(isValidAssessmentId(null)).toBe(false);
    });
  });

  describe('isValidEmail', () => {
    it('should accept valid emails', () => {
      expect(isValidEmail('officer@university.edu')).toBe(true);
      expect(isValidEmail('test+alias@example.co.uk')).toBe(true);
    });

    it('should reject invalid emails', () => {
      expect(isValidEmail('notanemail')).toBe(false);
      expect(isValidEmail('missing@domain')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
    });
  });

  describe('isValidCEFR', () => {
    it('should accept valid CEFR levels', () => {
      ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].forEach((level) => {
        expect(isValidCEFR(level)).toBe(true);
      });
    });

    it('should reject invalid CEFR levels', () => {
      expect(isValidCEFR('B3')).toBe(false);
      expect(isValidCEFR('D1')).toBe(false);
      expect(isValidCEFR('a1')).toBe(false);
      expect(isValidCEFR('')).toBe(false);
    });
  });
});
```

---

## E2E Testing (Phase 2+)

### Playwright Test Example

```javascript
// e2e/search-results.spec.js
import { test, expect } from '@playwright/test';

test.describe('Institution Results Portal - Search Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173/ro/login');
  });

  test('should login and search for results', async ({ page }) => {
    // Login
    await page.fill('input[type="email"]', 'officer@university.edu');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button:has-text("Sign In")');

    // Wait for dashboard
    await page.waitForURL('**/ro');

    // Search for result
    await page.fill('input[placeholder*="Assessment ID"]', 'ENV-HST-1234-5678');
    await page.click('button:has-text("Search")');

    // Verify result displayed
    await expect(page.locator('text=Jane Smith')).toBeVisible();
    await expect(page.locator('text=B2')).toBeVisible();
    await expect(page.locator('text=Meets requirement')).toBeVisible();
  });

  test('should handle rate limiting', async ({ page }) => {
    // ... (login)

    // Perform 5 searches
    for (let i = 0; i < 5; i++) {
      await page.fill('input[placeholder*="Assessment ID"]', `ENV-HST-000${i}-000${i}`);
      await page.click('button:has-text("Search")');
      await page.waitForTimeout(100);
    }

    // 6th search should show rate limit message
    await page.fill('input[placeholder*="Assessment ID"]', 'ENV-HST-9999-9999');
    await page.click('button:has-text("Search")');

    await expect(page.locator('text=Too many requests')).toBeVisible();
  });

  test('should handle not found results', async ({ page }) => {
    // ... (login)

    await page.fill('input[placeholder*="Assessment ID"]', 'ENV-HST-9999-9999');
    await page.click('button:has-text("Search")');

    await expect(page.locator('text=No result found')).toBeVisible();
  });
});
```

---

## Running Tests

### Local Development

```bash
# Run all tests
npm run test

# Run with coverage report
npm run test:cov

# Run specific file
npm run test ResultCard.test.js

# Watch mode (re-run on file change)
npm run test:watch
```

### CI/CD Pipeline

```yaml
# .gitlab-ci.yml (excerpt)
test:
  stage: test
  script:
    - npm ci
    - npm run test -- --coverage
  coverage: '/Lines\s+:\s+(\d+\.\d+)%/'
  artifacts:
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura-coverage.xml
  only:
    - merge_requests
    - main
```

---

## Manual QA Checklist

### Sign-In Flow

- [ ] Can sign in with valid credentials
- [ ] Error shown for invalid credentials (non-enumerating)
- [ ] Session persists on page refresh
- [ ] Can logout and are redirected to login
- [ ] Cannot access `/ro` without being logged in

### Result Search

- [ ] Can enter Assessment ID in correct format
- [ ] Invalid format shows error/hint
- [ ] Result displays: candidate name, CEFR per skill, overall band
- [ ] Requirement badge shows correctly (meets/doesn't meet)
- [ ] "Not found" state handled gracefully
- [ ] Rate limiting prevents >5 searches/60s

### Team Management

- [ ] Can view team members
- [ ] Can invite colleague (valid email)
- [ ] Error shown for invalid email
- [ ] Invite email sent (check inbox)
- [ ] Colleague can click link and set up account

### Settings

- [ ] Can view institution profile
- [ ] Can change minimum CEFR requirement
- [ ] Change persists on page refresh
- [ ] Can logout from settings

### Help & FAQ

- [ ] FAQ content visible
- [ ] All links working
- [ ] Search function works (if implemented)

### Accessibility

- [ ] Keyboard navigation works (Tab through all elements)
- [ ] Screen reader announces buttons, form fields
- [ ] Focus visible on all interactive elements
- [ ] Text contrast passes WCAG AA
- [ ] Mobile-responsive on tablet and mobile

### Performance

- [ ] Page loads < 2.5s (LCP)
- [ ] Search result displays < 30s
- [ ] No jank/layout shifts (CLS)
- [ ] Smooth interactions (FID)

---

## Test Coverage Report Template

```
--------|---------|---------|---------|---------|-----------
File    |Stmts   |Branch  |Funcs   |Lines   |Uncovered
--------|---------|---------|---------|---------|-----------
All     | 85.2%  | 78.5%  | 82.1%  | 85.4%  | 
components/ | 86% | 80%  | 83%   | 86%   | 
pages/  | 84%   | 76%    | 81%   | 84%   | 
hooks/  | 88%   | 82%    | 85%   | 88%   | 
services/ | 82% | 75%   | 80%   | 82%   | 
utils/  | 90%   | 88%    | 90%   | 90%   | 
--------|---------|---------|---------|---------|-----------
```

---

## Regression Testing

### Critical Flows to Test Before Each Release

1. ✅ Login → Search → Logout
2. ✅ Invalid Assessment ID → Error handling
3. ✅ Rate limit → Countdown timer
4. ✅ Invite team member → Email delivery
5. ✅ Change CEFR requirement → Persistence
6. ✅ Access without token → Redirect to login
7. ✅ Mobile responsiveness → All pages
8. ✅ Accessibility → Keyboard + screen reader

---

**Last Updated**: August 11, 2026  
**Version**: 1.0 (DRAFT)
