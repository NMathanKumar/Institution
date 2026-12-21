# Institution Portal Frontend - Quick Start Guide

**Last Updated**: December 21, 2026  
**Status**: ✅ Ready to Run

---

## Installation (1 minute)

```bash
# Navigate to frontend directory
cd c:\Users\mathankumar.n\Downloads\Institution\frontend

# Install dependencies
npm install

# Wait for installation to complete (usually 2-3 minutes)
```

---

## Start Development Server (1 minute)

```bash
# Run development server
npm run dev

# Server starts at: http://localhost:5173
# Browser opens automatically
```

Expected output:
```
  VITE v6.4.6  ready in 342 ms

  ➜  Local:   http://localhost:5173/
  ➜  Press h + enter to show help
```

---

## Login Page

The app opens to the login page:

```
IDP Institution Portal
Sign in to manage tests and results

[Email input field]
[Password input field]
[Forgot password? link]

[Sign In button]

---

New to Institution Portal?
Request Access [link]

By signing in, you agree to our Terms of Service & Privacy Policy
```

### Demo Login

**Current Status**: Mock authentication (accepts any email/password)

```
Email: admin@institution.edu
Password: (any password)
```

Click "Sign In" to proceed to dashboard.

> ⚠️ **TODO**: Replace with real AWS Cognito authentication in Phase 1b

---

## Available Commands

### Development

```bash
# Start dev server
npm run dev

# Type check
npm run typecheck

# Lint code
npm run lint
npm run lint:fix

# Format code
npm run format
npm run format:check
```

### Testing

```bash
# Run tests in watch mode
npm test

# Run all tests once
npm run test:run

# Generate coverage report
npm run test:coverage
```

### Build

```bash
# Build for production
npm run build

# Output: dist/ directory
```

---

## Project Structure Quick Reference

```
src/
├── app/                     Main App component
├── components/
│   ├── auth/               SignIn, SignUp components
│   └── common/             Reusable UI components
├── config/                 AWS Amplify config
├── context/                AuthContext for state
├── hooks/                  useAuth() hook
├── layouts/                AppShell layout
├── pages/                  Dashboard, Settings, Results
├── routes/                 Route definitions
├── services/               Auth service layer
├── styles/                 Design system (CSS + Tailwind)
├── types/                  TypeScript types
├── utils/                  Utility functions
├── main.tsx               React entry point
└── vite-env.d.ts          Vite types
```

---

## Common Development Tasks

### Add a New Component

```typescript
// 1. Create file
// src/components/common/YourComponent/YourComponent.tsx

import React from 'react';

export interface YourComponentProps {
  title: string;
  onClick?: () => void;
}

export const YourComponent: React.FC<YourComponentProps> = ({
  title,
  onClick,
}) => {
  return <div onClick={onClick}>{title}</div>;
};

export default YourComponent;

// 2. Export from common/index.ts
// Add to src/components/common/index.ts:
export { YourComponent } from './YourComponent/YourComponent';

// 3. Use in a page
// src/pages/Dashboard/Dashboard.tsx

import { YourComponent } from '@/components/common';

export const Dashboard = () => {
  return <YourComponent title="Hello" />;
};
```

### Add a New Page

```typescript
// 1. Create file
// src/pages/YourPage/YourPage.tsx

import React from 'react';

export const YourPage: React.FC = () => {
  return <div>Your Page Content</div>;
};

export default YourPage;

// 2. Add route
// src/routes/AppRoutes.tsx

import YourPage from '@/pages/YourPage/YourPage';

<Route path="/yourpage" element={<ProtectedRoute element={<YourPage />} />} />
```

### Access Auth State

```typescript
// In any component:

import { useAuth } from '@/hooks/useAuth';

export const MyComponent = () => {
  const { authenticatedUser, isLoading, error } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!authenticatedUser) {
    return <div>Not signed in</div>;
  }

  return <div>Welcome, {authenticatedUser.username}</div>;
};
```

---

## Configuration

### Environment Variables

Create `.env.local` with your AWS credentials:

```env
# AWS Cognito
VITE_AWS_REGION=us-east-1
VITE_AWS_COGNITO_USER_POOL_ID=us-east-1_xxxxxxxxxxxx
VITE_AWS_COGNITO_CLIENT_ID=1234567890abcdefghijklmnop

# API
VITE_API_BASE_URL=http://localhost:3000/api

# Features
VITE_ENABLE_MOCK_API=true  # Use mock data during development
```

**Note**: `.env.local` is ignored by git - keep sensitive values here

---

## Troubleshooting

### "Cannot find module '@/...'"

**Solution**: Restart dev server after adding new files:

```bash
# Stop server: Ctrl+C
npm run dev
```

### TypeScript errors but code looks correct

**Solution**: Run type check to see detailed errors:

```bash
npm run typecheck
```

### App not updating after file changes

**Solution**: Vite has hot module replacement, but sometimes manual refresh helps:

```bash
# In browser: F5 or Cmd+R to refresh
# Or enable auto-refresh in browser dev tools
```

### Port 5173 already in use

**Solution**: Kill the existing process or use different port:

```bash
# In terminal: Ctrl+C to stop current server
# Or change port in vite.config.ts
```

---

## Architecture Overview

### Authentication Flow

```
User Input (Email/Password)
  ↓
SignIn Component (src/components/auth/SignIn/SignIn.tsx)
  ↓
authService.signIn() (src/services/auth/authService.ts)
  ↓
AWS Amplify / Cognito
  ↓
AuthContext.setAuthenticatedUser()
  ↓
useAuth() hook updates components
  ↓
AppShell Layout renders
  ↓
Protected Pages (Dashboard, Settings, etc.)
```

### Component Hierarchy

```
App
  ├── Router (React Router)
  ├── AuthProvider (src/context/AuthContext.tsx)
  │   └── AppRoutes (src/routes/AppRoutes.tsx)
  │       ├── Public Route → SignIn
  │       └── Protected Route → AppShell → Page
```

---

## Design System

All styling uses **Tailwind CSS** with custom design tokens:

### Primary Colors

```
Primary Orange:    #EB7900 (brand-primary)
Error Red:         #E01F26 (brand-accent)
Success Green:     #2e7d32 (brand-success)
Warning Amber:     #f9a825 (brand-warning)
```

### Using Design Tokens

```typescript
// In components:
<div className="bg-brand-primary text-brand-on-primary p-spacing-md rounded-radius-md">
  Primary Button
</div>

<div className="bg-surface border border-border-default">
  Card Container
</div>

<p className="text-text-secondary text-font-sm">
  Secondary text
</p>
```

---

## Testing

### Run Tests

```bash
npm test                   # Watch mode
npm run test:run          # Single run
npm run test:coverage     # Coverage report
```

### Write a Test

```typescript
// src/components/common/Button/Button.test.tsx

import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button Component', () => {
  it('renders with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick handler', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    screen.getByText('Click').click();
    expect(handleClick).toHaveBeenCalled();
  });
});
```

---

## Next Steps

### Phase 1b Tasks

1. **Configure AWS Cognito**
   - Update `.env.local` with real credentials
   - Test sign in with AWS

2. **Create SignUp Page**
   - `src/components/auth/SignUp/SignUp.tsx`
   - Add route in `src/routes/AppRoutes.tsx`

3. **Create ConfirmSignUp Page**
   - Email verification code entry
   - Resend code flow

4. **Implement Dashboard**
   - Replace placeholder content
   - Connect to backend API
   - Display institution statistics

5. **Add More Pages**
   - Settings
   - Results
   - Team Management (Institution-specific)

---

## Useful Links

- **React Docs**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **React Router**: https://reactrouter.com
- **AWS Amplify**: https://aws.amazon.com/amplify
- **Vite**: https://vitejs.dev
- **TypeScript**: https://www.typescriptlang.org

---

## Getting Help

### Check Documentation

1. **PHASE-1-COMPLETED.md** - Detailed Phase 1a summary
2. **STRUCTURE-COMPARISON.md** - Full architecture overview
3. **IMPLEMENTATION-CHECKLIST.md** - Next phase tasks
4. **DIRECTORY-TREE-FINAL.md** - Complete file structure

### Debug Mode

Enable debug logging:

```env
VITE_DEBUG_MODE=true
```

Then check browser console (F12) for detailed logs.

---

## Tips & Tricks

### Keyboard Shortcuts in Dev Server

```
h + enter        Show help
r                Restart server
o                Open in browser
q                Quit
```

### Hot Module Replacement (HMR)

Changes auto-reload in browser without losing state:

```typescript
// Edit this component and see changes instantly
export const MyComponent = () => {
  return <div>Hello World</div>;  // Change this text
};
```

### TypeScript Autocomplete

Your IDE should provide full autocomplete for:

```typescript
import { useAuth } from '@/hooks/useAuth';
// Hover over useAuth to see return type
// Press Ctrl+Space for suggestions
```

---

## Performance Tips

1. **Use Component Memoization**
   ```typescript
   const MemoizedComponent = React.memo(YourComponent);
   ```

2. **Lazy Load Pages**
   ```typescript
   const Dashboard = React.lazy(() => import('@/pages/Dashboard/Dashboard'));
   ```

3. **Optimize Renders**
   ```typescript
   const MyComponent = React.FC = React.memo(({ data }) => {
     // Only re-renders if data prop changes
     return <div>{data}</div>;
   });
   ```

---

**Ready to code!** 🚀

Start the dev server and begin implementing Phase 1b features.

Questions? See PHASE-1-COMPLETED.md for detailed information.

