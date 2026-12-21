# Institution Portal Frontend - Setup Guide

**Last Updated**: December 21, 2026  
**Status**: TypeScript 7.1.2 Upgrade in Progress  

---

## Prerequisites

- **Node.js**: ≥ 24
- **npm**: ≥ 10
- **Git**: For version control
- **Code Editor**: VS Code or similar (with TypeScript support)

---

## Installation (5 minutes)

```bash
# 1. Navigate to frontend directory
cd C:\Users\mathankumar.n\Downloads\Institution\frontend

# 2. Install dependencies
# (TypeScript 7.1.2 currently installing...)
npm install

# 3. This will download:
# - React 18.2.0
# - TypeScript 7.1.2
# - Vite 6.4.6
# - Tailwind CSS 4.3.5
# - React Router 7
# - ESLint, Prettier, Jest
# - And all other dependencies
```

**Expected time**: 2-5 minutes depending on internet speed

---

## Start Development

```bash
# 1. Start the development server
npm run dev

# 2. Browser automatically opens to:
# http://localhost:5173

# 3. You should see:
# "IDP Institution Portal - Sign in to manage..."

# 4. Try logging in with any email/password
# (Currently uses mock authentication)

# 5. Hot reload works automatically
# Edit a file and see changes instantly
```

**Development server**: Available until you press Ctrl+C

---

## Common Commands

### Development

```bash
npm run dev              # Start development server
npm run preview          # Preview production build
npm run build            # Build for production
```

### Code Quality

```bash
npm run typecheck        # TypeScript strict mode check
npm run lint             # ESLint checks
npm run lint:fix         # Fix lint issues automatically
npm run format           # Format code with Prettier
npm run format:check     # Check formatting
```

### Testing

```bash
npm test                 # Run tests in watch mode (Ctrl+C to exit)
npm run test:run         # Run tests once
npm run test:coverage    # Generate coverage report
```

---

## Project Structure Quick Reference

```
src/
├── app/                   Main App component
├── components/
│   ├── common/           Reusable UI components (Button, Input, Card, Alert, Modal)
│   └── auth/             Authentication components (SignIn, SignUp, ConfirmSignUp)
├── config/               Configuration (AWS Amplify)
├── context/              State management (AuthContext)
├── hooks/                React hooks (useAuth)
├── layouts/              Layout wrappers (AppShell)
├── pages/                Page components (Dashboard, Settings, Results)
├── routes/               Route definitions
├── services/             API service layer (auth service)
├── styles/               Design system (110+ tokens)
├── types/                TypeScript types
├── utils/                Utility functions
├── main.tsx              React entry point
└── vite-env.d.ts         Vite types

Configuration files:
├── package.json          Dependencies
├── vite.config.ts        Build configuration
├── tsconfig.json         TypeScript configuration
├── .eslintrc.json        ESLint rules
├── .prettierrc            Code formatting
├── jest.config.cjs        Test configuration
└── ...

Environment:
├── .env.example          Template for variables
└── .env.local            Local development (not committed)
```

---

## First Tasks

### 1. Verify Installation (5 min)

```bash
# Check TypeScript version
npm run typecheck

# Check code quality
npm run lint

# Run tests
npm run test:run

# Build production
npm run build
```

All should pass or show minimal issues.

### 2. Explore the Code (10 min)

**Start here**:
1. `src/main.tsx` - React bootstrap
2. `src/app/App.tsx` - Main component
3. `src/routes/AppRoutes.tsx` - Routes
4. `src/context/AuthContext.tsx` - Auth state
5. `src/components/auth/SignIn/SignIn.tsx` - Login page

### 3. Try Hot Reload (5 min)

1. Open `src/app/App.tsx`
2. Find: `<AppRoutes />`
3. Add a comment above it
4. Watch browser update automatically
5. No page refresh needed!

### 4. Check Design System (10 min)

1. Open `src/styles/variables.css`
2. See 110+ design tokens
3. Notice color variables: `--brand-primary`, `--brand-secondary`, etc.
4. These can be changed globally in one place

---

## Environment Configuration

### Local Development (.env.local)

```env
# AWS Configuration (not configured yet)
VITE_AWS_REGION=us-east-1
VITE_AWS_COGNITO_USER_POOL_ID=not_configured
VITE_AWS_COGNITO_CLIENT_ID=not_configured

# API Configuration
VITE_API_BASE_URL=http://localhost:3000/api

# Features
VITE_ENABLE_MOCK_API=true
VITE_DEBUG_MODE=true
```

**Note**: `.env.local` is in `.gitignore` - keep secrets safe here

---

## Understanding the Architecture

### Authentication Flow

```
SignIn Component
  ↓
authService.signIn(email, password)
  ↓
AWS Amplify / Cognito (or mock)
  ↓
AuthContext.setAuthenticatedUser()
  ↓
useAuth() hook updates all components
  ↓
AppShell Layout renders
  ↓
Dashboard Page displays
```

### Component Structure

```
<App>
  <Router>
    <AuthProvider>
      <AppRoutes>
        <PublicRoute>
          <SignIn /> (login page)
        </PublicRoute>
        <ProtectedRoute>
          <AppShell>
            <Dashboard /> (main page)
          </AppShell>
        </ProtectedRoute>
      </AppRoutes>
    </AuthProvider>
  </Router>
</App>
```

---

## Troubleshooting

### "Cannot find module '@/...'"

**Solution**: Restart dev server
```bash
# Press Ctrl+C to stop
npm run dev
```

### TypeScript errors but code looks correct

**Solution**: Run type check
```bash
npm run typecheck
# Shows detailed errors
```

### Browser doesn't update after changes

**Solution**: Check if file was saved
- File should auto-save if configured in editor
- Manual refresh: F5 in browser
- Or: Ctrl+C and npm run dev to restart

### Port 5173 already in use

**Solution**: Change port in vite.config.ts
```typescript
server: {
  port: 5174  // Change to different port
}
```

### npm install fails

**Solution**: Clean and retry
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

---

## Code Style Guide

### TypeScript

```typescript
// Always use interfaces for props
export interface MyComponentProps {
  title: string;
  onClick?: () => void;
  items?: Item[];
}

// Always type functions
export const MyComponent: React.FC<MyComponentProps> = ({
  title,
  onClick,
  items = [],
}) => {
  return <div onClick={onClick}>{title}</div>;
};

// Use const, avoid var
const count = 0;  // ✅ Good
let name = '';    // ✅ OK for mutable
var old = '';     // ❌ Avoid

// Prefer arrow functions
const handleClick = () => { };  // ✅ Good
function oldStyle() { }         // ⚠️ Avoid in components
```

### Imports

```typescript
// Use path aliases (clean imports)
import { Button } from '@/components/common';
import { useAuth } from '@/hooks/useAuth';
import type { AuthUser } from '@/types';

// NOT (avoid relative paths)
import { Button } from '../../../components/common/Button';
```

### Styling

```typescript
// Use Tailwind classes
<button className="bg-brand-primary text-white px-4 py-2 rounded-md hover:bg-brand-primary-hover">
  Click Me
</button>

// Use design tokens
<div className="bg-surface border border-border-default shadow-card">
  Content
</div>

// NOT (avoid inline styles)
<button style={{ backgroundColor: '#EB7900' }}>  {/* ❌ */}
```

---

## Useful Browser Extensions

### For VS Code

- **TypeScript Vue Plugin** - Better TypeScript support
- **ES7+ React/Redux/React-Native** - React snippets
- **Tailwind CSS IntelliSense** - Tailwind autocomplete
- **ESLint** - Real-time linting
- **Prettier** - Code formatting

### For Browser

- **React Developer Tools** - React debugging
- **Redux DevTools** - State debugging (when Redux added)
- **Lighthouse** - Performance auditing
- **WAVE** - Accessibility checking

---

## Keyboard Shortcuts (Dev Server)

When running `npm run dev`, in the terminal:

```
h + enter        Show help
r                Restart server
o                Open in browser
q                Quit dev server
```

---

## Git Workflow

### Create a feature branch

```bash
git checkout -b feature/your-feature-name
```

### Make changes

```bash
# Edit files...
# Changes auto-format on save
```

### Stage and commit

```bash
git add src/pages/YourPage/
git commit -m "feat: implement your feature"
```

### Push to remote

```bash
git push -u origin feature/your-feature-name
```

### Create Pull Request

- Use GitHub/GitLab web UI
- Write clear description
- Wait for code review

---

## Performance Tips

### During Development

1. **Use React DevTools** to find unnecessary re-renders
2. **Check Lighthouse scores** (npm run build, then preview)
3. **Monitor bundle size** - should be < 200KB gzipped
4. **Use Code Splitting** - lazy load pages

### Production Build

```bash
npm run build
# Creates: dist/ folder
# File sizes shown in console
# Check: dist/assets/*.js and *.css sizes
```

---

## Security Reminders

### Never Commit Secrets

```bash
# ❌ Don't commit .env.local
# ❌ Don't commit AWS credentials
# ❌ Don't commit authentication tokens
# ❌ Don't commit API keys

# ✅ Use .env.example for templates
# ✅ Use .env.local for secrets (in .gitignore)
# ✅ Use environment variables for sensitive data
```

### Local Development Only

- Authentication is mocked (for development)
- **Replace with real Cognito** before production
- **Never store passwords** in code
- **Never hardcode API keys** anywhere

---

## Next Steps

1. **Run npm install** (if not done) - Wait for completion
2. **Run npm run dev** - Start the development server
3. **Explore the code** - Read the application structure
4. **Review documentation** - Start with QUICK-START.md
5. **Ask questions** - Reach out to the team

---

## Support & Questions

### Documentation

- **QUICK-START.md** - 5-minute setup
- **FOUNDATION-REPORT.md** - Detailed technical overview
- **EXECUTIVE-SUMMARY.md** - High-level summary
- **MSP-507-REQUIREMENTS.md** - Feature requirements

### Code Examples

- Look in `src/pages/` for page examples
- Look in `src/components/` for component patterns
- Look in `src/services/` for service patterns
- Look in `src/hooks/` for hook examples

### Common Issues

- See TROUBLESHOOTING section above
- Check npm logs: `npm run build` with verbose flag
- Clear cache: `rm -rf .vite`

---

**Setup Complete!**

Your Institution Portal Frontend is ready for development.

Start with: `npm run dev`

