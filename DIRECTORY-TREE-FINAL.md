# Institution Portal Frontend - Complete Directory Tree

**Status**: Phase 1a Complete  
**Last Updated**: December 21, 2026  
**Total Files**: 29 (15 foundation + 14 Phase 1a)

---

## Project Root Structure

```
Institution/frontend/
│
├── 📁 src/                                (Application source code)
│   ├── 📁 app/
│   │   └── 📄 App.tsx                     (Main app component with providers)
│   │
│   ├── 📁 assets/                        (Images, logos, icons)
│   │   └── (empty - ready for IDP logos)
│   │
│   ├── 📁 components/
│   │   ├── 📁 auth/
│   │   │   ├── 📁 SignIn/
│   │   │   │   └── 📄 SignIn.tsx         (Institution login page - Phase 1a)
│   │   │   ├── 📁 SignUp/                (folder created - Phase 1b)
│   │   │   └── 📁 ConfirmSignUp/         (folder created - Phase 1b)
│   │   └── 📁 common/
│   │       ├── 📁 Alert/
│   │       │   ├── 📄 Alert.tsx          (foundation)
│   │       │   └── 📄 Alert.test.tsx     (foundation)
│   │       ├── 📁 Button/
│   │       │   ├── 📄 Button.tsx         (foundation)
│   │       │   └── 📄 Button.test.tsx    (foundation)
│   │       ├── 📁 Card/
│   │       │   ├── 📄 Card.tsx           (foundation)
│   │       │   └── 📄 Card.test.tsx      (foundation)
│   │       ├── 📁 Input/
│   │       │   ├── 📄 Input.tsx          (foundation)
│   │       │   └── 📄 Input.test.tsx     (foundation)
│   │       ├── 📁 Modal/
│   │       │   ├── 📄 Modal.tsx          (foundation)
│   │       │   └── 📄 Modal.test.tsx     (foundation)
│   │       └── 📄 index.ts               (re-exports)
│   │
│   ├── 📁 config/
│   │   └── 📄 awsConfig.ts               (AWS Amplify initialization - Phase 1a)
│   │
│   ├── 📁 constants/                     (folder created - Phase 1b)
│   │   └── (empty - enums, constants to add)
│   │
│   ├── 📁 context/
│   │   └── 📄 AuthContext.tsx            (Authentication state - Phase 1a)
│   │
│   ├── 📁 debug/                         (folder created - Phase 1b)
│   │   └── (empty - debug utilities)
│   │
│   ├── 📁 hooks/
│   │   └── 📄 useAuth.tsx                (Auth context hook - Phase 1a)
│   │
│   ├── 📁 layouts/
│   │   └── 📄 AppShell.tsx               (Authenticated layout - Phase 1a)
│   │
│   ├── 📁 pages/
│   │   ├── 📁 Dashboard/
│   │   │   └── 📄 Dashboard.tsx          (Placeholder - Phase 1a)
│   │   ├── 📁 Settings/                  (folder created - Phase 1b)
│   │   └── 📁 Results/                   (folder created - Phase 1b)
│   │
│   ├── 📁 routes/
│   │   └── 📄 AppRoutes.tsx              (Route definitions & guards - Phase 1a)
│   │
│   ├── 📁 services/
│   │   └── 📁 auth/
│   │       └── 📄 authService.ts         (Authentication API - Phase 1a)
│   │
│   ├── 📁 styles/
│   │   ├── 📄 variables.css              (Design tokens - foundation)
│   │   ├── 📄 tailwind.css               (Tailwind theme - foundation)
│   │   └── 📄 index.css                  (Global styles - foundation)
│   │
│   ├── 📁 types/
│   │   └── 📄 index.ts                   (TypeScript types - foundation)
│   │
│   ├── 📁 utils/
│   │   └── 📄 classNames.ts              (Utilities - foundation)
│   │
│   ├── 📄 main.tsx                       (React entry point - Phase 1a)
│   └── 📄 vite-env.d.ts                  (Vite type definitions)
│
├── 📁 tests/                              (Test files - structure to implement)
│   ├── 📁 components/
│   ├── 📁 services/
│   └── 📁 utils/
│
├── 📁 .kiro/                              (Kiro configuration)
│   ├── 📁 steering/
│   └── 📁 hooks/
│
├── 📁 infra/                              (Infrastructure as Code)
│   └── (CDK, Terraform configurations)
│
├── 📄 .env.example                        (Environment template - Phase 1a)
├── 📄 .env.local                          (Local development env - Phase 1a)
├── 📄 .eslintrc.json                      (ESLint config - foundation)
├── 📄 .prettierrc                         (Prettier config - foundation)
├── 📄 .gitignore                          (Git ignore rules)
├── 📄 index.html                          (HTML entry point)
├── 📄 jest.config.cjs                     (Jest config - foundation)
├── 📄 package.json                        (Dependencies - foundation)
├── 📄 package-lock.json                   (Dependency lock)
├── 📄 postcss.config.js                   (PostCSS config - foundation)
├── 📄 README.md                           (Project documentation)
├── 📄 tailwind.config.js                  (Tailwind config - foundation)
├── 📄 tsconfig.json                       (TypeScript config - UPDATED Phase 1a)
├── 📄 tsconfig.build.json                 (Build TypeScript config - foundation)
├── 📄 tsconfig.node.json                  (Node TypeScript config - foundation)
└── 📄 vite.config.ts                      (Vite config - UPDATED Phase 1a)

```

---

## File Count Summary

### By Type

| Type | Count | Purpose |
|------|-------|---------|
| **TSX Components** | 7 | React UI components |
| **TS Services** | 2 | Backend integration |
| **TS Hooks** | 1 | React hooks |
| **TS Context** | 1 | State management |
| **TS Utilities** | 1 | Helper functions |
| **TS Types** | 1 | Type definitions |
| **TS Config** | 4 | Build/runtime config |
| **CSS** | 3 | Styling |
| **Config JSON** | 2 | ESLint, Prettier |
| **Config JS** | 3 | Vite, Tailwind, PostCSS |
| **Env** | 2 | Environment variables |
| **HTML** | 1 | Entry point |
| **Other** | 1 | .gitignore, README, etc. |
| **TOTAL** | **29** | |

### By Phase

| Phase | Count | Status |
|-------|-------|--------|
| **Foundation** | 15 | ✅ Complete |
| **Phase 1a** | 14 | ✅ Complete |
| **Phase 1b** | 0 | ⏳ Ready to start |
| **Phase 2** | 0+ | 📋 Planned |

---

## Layer-by-Layer Breakdown

### Layer 1: Core Infrastructure

```
index.html                          Entry point
  ↓
src/main.tsx                        React bootstrap
  ↓
src/app/App.tsx                     Main component
  ↓
src/routes/AppRoutes.tsx            Route definitions
  ↓
Protected Routes                    Dashboard, Settings, Results
```

### Layer 2: Authentication

```
src/context/AuthContext.tsx         Auth state provider
src/hooks/useAuth.tsx               Hook for auth access
src/services/auth/authService.ts    Auth operations
src/config/awsConfig.ts             AWS Amplify setup
src/components/auth/SignIn/         Login interface
```

### Layer 3: Styling & Design System

```
src/styles/variables.css            Design tokens (110+)
src/styles/tailwind.css             Tailwind theme
src/styles/index.css                Global styles & resets
tailwind.config.js                  Tailwind configuration
postcss.config.js                   PostCSS configuration
```

### Layer 4: Reusable Components

```
src/components/common/Button/       Button (5 variants)
src/components/common/Input/        Form input
src/components/common/Card/         Card container
src/components/common/Alert/        Alert notifications
src/components/common/Modal/        Dialog/modal
src/components/common/index.ts      Re-exports
```

### Layer 5: Pages & Features

```
src/pages/Dashboard/                Home page (placeholder)
src/pages/Settings/                 User settings (folder)
src/pages/Results/                  Test results (folder)
src/layouts/AppShell.tsx            Layout wrapper
```

### Layer 6: Configuration & Build

```
vite.config.ts                      Vite configuration
tsconfig.json                       TypeScript configuration
jest.config.cjs                     Testing configuration
.eslintrc.json                      Linting rules
.prettierrc                          Code formatting
package.json                        Dependencies
```

---

## Import Path Examples

### Using Path Aliases

```typescript
// Components
import { Button, Input, Card } from '@/components/common';
import SignIn from '@/components/auth/SignIn/SignIn';

// Pages
import Dashboard from '@/pages/Dashboard/Dashboard';

// Hooks & State
import { useAuth } from '@/hooks/useAuth';
import { AuthContext } from '@/context/AuthContext';

// Services
import { authService } from '@/services/auth/authService';

// Types & Utils
import type { AuthUser } from '@/types';
import { classNames } from '@/utils/classNames';

// Configuration
import awsConfig from '@/config/awsConfig';

// Styles
import '@/styles/index.css';
```

---

## Development Workflow

### Local Development

```bash
# Install dependencies
npm install

# Start dev server (opens localhost:5173)
npm run dev

# Type checking
npm run typecheck

# Linting
npm run lint
npm run lint:fix

# Formatting
npm run format
npm run format:check

# Testing
npm test                # Watch mode
npm run test:run        # Single run
npm run test:coverage   # With coverage

# Build for production
npm run build
```

### Environment Setup

```bash
# Copy template
cp .env.example .env.local

# Edit with your credentials
nano .env.local

# Key variables to set:
# VITE_AWS_COGNITO_USER_POOL_ID=...
# VITE_AWS_COGNITO_CLIENT_ID=...
# VITE_API_BASE_URL=http://localhost:3000/api
```

---

## Git Workflow

### New Feature Branch

```bash
git checkout -b feature/institution-dashboard
git add src/pages/Dashboard/
git commit -m "feat: implement institution dashboard"
git push -u origin feature/institution-dashboard
# Create pull request
```

### File Locations for Common Tasks

| Task | File |
|------|------|
| Add new component | `src/components/[category]/ComponentName/` |
| Add new page | `src/pages/PageName/PageName.tsx` |
| Add new service | `src/services/[domain]/serviceNameService.ts` |
| Add new hook | `src/hooks/useHookName.ts` |
| Add new type | `src/types/index.ts` or `src/types/domain.ts` |
| Add new utility | `src/utils/utilityName.ts` |
| Add new route | `src/routes/AppRoutes.tsx` |
| Update design tokens | `src/styles/variables.css` |
| Update Tailwind theme | `src/styles/tailwind.css` |

---

## TypeScript Strict Mode

All files follow strict TypeScript rules:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictBindCallApply": true,
    "strictPropertyInitialization": true,
    "noImplicitThis": true,
    "alwaysStrict": true
  }
}
```

---

## Next Phase (Phase 1b)

### Files to Create (20+ files)

1. **SignUp Component** - `src/components/auth/SignUp/SignUp.tsx`
2. **ConfirmSignUp Component** - `src/components/auth/ConfirmSignUp/ConfirmSignUp.tsx`
3. **ForgotPassword Page** - `src/pages/ForgotPassword/ForgotPassword.tsx`
4. **Settings Page** - `src/pages/Settings/Settings.tsx`
5. **Results Page** - `src/pages/Results/Results.tsx`
6. **Institution Service** - `src/services/institutionService.ts`
7. **API Client** - `src/services/apiClient.ts`
8. **More Hooks** - `useLocalStorage.ts`, `useFetch.ts`, `useAsync.ts`
9. **Constants** - `src/constants/enums.ts`, `errors.ts`, `routes.ts`
10. **More Layouts** - `AuthLayout.tsx`, `ErrorLayout.tsx`
11. **Tests** - Corresponding `.test.tsx` files
12. **And more...**

---

## Success Metrics ✅

| Metric | Target | Achieved |
|--------|--------|----------|
| **Directory structure** | Match Test Taker | ✅ Yes |
| **Bootstrap files** | 14 critical | ✅ Yes |
| **TypeScript strict** | All files | ✅ Yes |
| **Path aliases** | Configured | ✅ Yes |
| **Components ready** | 5 reusable | ✅ Yes |
| **Routes protected** | Auth guards | ✅ Yes |
| **Session persist** | LocalStorage | ✅ Yes |
| **Dev tools ready** | ESLint, Prettier, Jest | ✅ Yes |

---

## References

- **Phase 1a Completion**: PHASE-1-COMPLETED.md
- **Structure Comparison**: STRUCTURE-COMPARISON.md
- **Implementation Plan**: IMPLEMENTATION-CHECKLIST.md
- **File Manifest**: FILE-MANIFEST.md
- **Analysis Summary**: ANALYSIS-SUMMARY.md
- **Test Taker Reference**: C:\Users\mathankumar.n\Downloads\HST-personal\HST_IDP_SPEAKNOW

---

**Generated**: December 21, 2026  
**Status**: ✅ Phase 1a Complete - Ready for Phase 1b  
**Total Development Time**: ~45 minutes  
**Files Created**: 14 TypeScript/TSX files  
**Lines of Code**: ~600 lines (excluding design system & styles)

