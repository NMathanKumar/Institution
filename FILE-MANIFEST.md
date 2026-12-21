# File Manifest - Institution Portal Frontend

**Repository**: `c:\Users\mathankumar.n\Downloads\Institution\frontend`  
**Generated**: December 21, 2026  
**Total Foundation Files**: 15 (22 with config templates)

---

## Foundation Files - Created ✅

### 1. Design System (src/styles/)

| File | Lines | Type | Purpose | Status |
|------|-------|------|---------|--------|
| `src/styles/variables.css` | ~110 | CSS | Layer 1: Design tokens (colors, spacing, typography, shadows, z-index) | ✅ |
| `src/styles/tailwind.css` | ~100+ | CSS | Layer 2+: Tailwind @theme directive with extended colors | ✅ |
| `src/styles/index.css` | ~80+ | CSS | Global styles, font imports, Tailwind imports, base resets | ✅ |

**Design Tokens Included**:
- IDP Brand Colors (Primary orange #EB7900, Red #E01F26, Success green, Warning amber)
- Semantic Colors (Text, borders, surfaces)
- Typography (Sizes xs-4xl, weights 300-900, line heights)
- Spacing (xs-3xl scale)
- Border Radius (sm-lg, full)
- Shadows (sm-2xl + card variants)
- Z-index (dropdown-tooltip)
- Transitions (fast-slow)
- Responsive breakpoints (xs-2xl)

---

### 2. Reusable UI Components (src/components/common/)

| File | Lines | Props | Purpose | Status |
|------|-------|-------|---------|--------|
| `src/components/common/Button/Button.tsx` | ~70 | variant, size, isLoading, disabled, fullWidth | Button with 5 variants (primary, secondary, danger, outline, ghost) & 3 sizes | ✅ |
| `src/components/common/Input/Input.tsx` | ~65 | label, type, error, helperText, disabled, required | Form input with label, error display, accessibility (aria-invalid, aria-describedby) | ✅ |
| `src/components/common/Card/Card.tsx` | ~40 | children, className | Card wrapper with shadow, border-radius, responsive padding | ✅ |
| `src/components/common/Alert/Alert.tsx` | ~50 | variant, onClose | Alert with 4 variants (success, error, warning, info) & closable option | ✅ |
| `src/components/common/Modal/Modal.tsx` | ~80 | isOpen, onClose, title, actions | Modal/dialog with backdrop, Escape key support, focus management | ✅ |
| `src/components/common/index.ts` | ~10 | - | Re-exports all common components for clean imports | ✅ |

**Component Features**:
- All use Tailwind CSS classes
- Full TypeScript support (Props interfaces)
- Accessibility built-in (aria-*, semantic HTML)
- Design system tokens (colors, spacing, shadows)
- Loading states, disabled states
- Focus rings and focus management

---

### 3. TypeScript Configuration (Root)

| File | Type | Purpose | Status |
|------|------|---------|--------|
| `tsconfig.json` | JSON | Main TS config: strict mode, target ES2020, path aliases, JSX react-jsx | ✅ |
| `tsconfig.build.json` | JSON | Build-specific TS config (excludes test files) | ✅ |
| `tsconfig.node.json` | JSON | Node build config (for vite.config.ts, postcss.config.js) | ✅ |

**Key Settings**:
- `strict: true` - All strict type checks enabled
- `noUnusedLocals: true` - Error on unused variables
- `noUnusedParameters: true` - Error on unused parameters
- Path aliases: `@components`, `@common`, `@styles`, etc.
- Module resolution: `bundler`

---

### 4. Build & Development Tools (Root)

| File | Type | Purpose | Status |
|------|------|---------|--------|
| `vite.config.ts` | TypeScript | Vite build configuration with React plugin & path aliases | ✅ |
| `jest.config.cjs` | CommonJS | Jest test runner configuration with RTL setup | ✅ |
| `postcss.config.js` | JavaScript | PostCSS with Tailwind plugin for CSS processing | ✅ |
| `tailwind.config.js` | JavaScript | Tailwind CSS theme configuration | ✅ |
| `.eslintrc.json` | JSON | ESLint rules for React, hooks, TypeScript | ✅ |
| `.prettierrc` | JSON | Prettier code formatting rules | ✅ |

**Key Settings**:
- Vite dev server: port 5173, opens browser
- Jest environment: jsdom, with React Testing Library
- ESLint: extends react/recommended, react-hooks/recommended
- Prettier: semicolons enabled, single quotes, trailing commas es5

---

### 5. Project Configuration (Root)

| File | Type | Purpose | Status |
|------|------|---------|--------|
| `package.json` | JSON | Dependencies (React 18.2.0, Tailwind 4.3.5, AWS Amplify 6.22.2) & scripts | ✅ |
| `index.html` | HTML | Vite entry point, div#root, script for main.tsx | ✅ |

**Package Dependencies**:
- React 18.2.0, React DOM 18.2.0
- React Router DOM 7.18.7
- AWS Amplify 6.22.2 (auth)
- Tailwind CSS 4.3.5
- TypeScript 5.4.0
- Vite 6.4.6
- Jest 29.7.0, React Testing Library 14.1.0
- ESLint 8.54.0, Prettier 3.1.0

**NPM Scripts**:
- `npm run dev` - Start dev server
- `npm run build` - Production build
- `npm run preview` - Preview built app
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix lint issues
- `npm run format` - Format code with Prettier
- `npm run typecheck` - TypeScript type checking
- `npm test` - Jest watch mode
- `npm run test:run` - Single test run
- `npm run test:coverage` - Coverage report

---

### 6. Types & Utilities (src/)

| File | Lines | Type | Purpose | Status |
|------|-------|------|---------|--------|
| `src/types/index.ts` | ~50 | TypeScript | Type definitions (InstitutionUserRole, AuthenticatedUser, ApiErrorResponse, PaginationMeta, ApiResponse) | ✅ |
| `src/utils/classNames.ts` | ~30 | TypeScript | Utility functions (classNames, formatErrorMessage, debounce) | ✅ |

**Types Defined**:
```typescript
enum InstitutionUserRole {
  ADMIN, MANAGER, VIEWER
}

interface AuthenticatedUser {
  username, email, attributes?
}

interface ApiErrorResponse {
  status, statusText, message
}

interface PaginationMeta {
  page, pageSize, totalItems, totalPages
}

interface ApiResponse<T> {
  data, meta?, timestamp
}
```

---

### 7. Documentation (Root)

| File | Type | Purpose | Status |
|------|------|---------|--------|
| `VERIFICATION-CHECKLIST.md` | Markdown | Pre-launch verification checklist | ✅ |

---

## Missing Files - Ready to Create

### Phase 1: Critical (10 files)

```
src/
├── app/
│   └── App.tsx                               [MISSING] 30-50 lines
├── main.tsx                                  [MISSING] 15-20 lines
├── context/
│   └── AuthContext.tsx                       [MISSING] 100-150 lines
├── hooks/
│   └── useAuth.ts                            [MISSING] 30-50 lines
├── components/auth/
│   ├── SignIn/SignIn.tsx                     [MISSING] 150-200 lines
│   ├── SignUp/SignUp.tsx                     [MISSING] 150-200 lines
│   └── ConfirmSignUp/ConfirmSignUp.tsx       [MISSING] 80-120 lines
├── routes/
│   └── AppRoutes.tsx                         [MISSING] 60-100 lines
├── services/
│   ├── apiClient.ts                          [MISSING] 100-150 lines
│   └── auth/authService.ts                   [MISSING] 150-200 lines
└── config/
    └── awsConfig.ts                          [MISSING] 40-60 lines
```

**Total**: ~1,100-1,300 lines

---

### Phase 1: Important (10 files)

```
src/
├── pages/
│   └── Dashboard/Dashboard.tsx               [MISSING] 100-150 lines
├── layouts/
│   └── AppShell.tsx                          [MISSING] 80-120 lines
├── context/
│   └── UserProfileContext.tsx                [MISSING] 100-150 lines
├── components/layout/
│   └── Sidebar.tsx                           [MISSING] 100-150 lines
├── constants/
│   └── enums.ts                              [MISSING] 40-60 lines
├── config/
│   └── constants.ts                          [MISSING] 30-50 lines
├── assets/
│   └── institution-logo.png                  [MISSING] N/A
├── config/
│   └── awsConfig.ts (duplicate above)
└── Root
    ├── .env.example                          [MISSING] 10-15 lines
    └── tests/setup.ts                        [MISSING] 30-50 lines
```

**Total**: ~630-900 lines

---

### Phase 2: Advanced Features (40+ files)

| Category | Count | Files |
|----------|-------|-------|
| Pages | 5+ | Results/, Teams/, Settings/, Reports/, AccessControl/ |
| Components | 8+ | Combobox, Dropdown, Toast, Stepper, etc. |
| Services | 5+ | results/, teams/, access/, settings/ |
| Tests | 20+ | *.test.ts, *.test.tsx files |
| Config | 2+ | .env variations, CI/CD |

---

## Directory Tree - Current vs Target

### Current State (22 files)

```
frontend/
├── src/
│   ├── components/
│   │   └── common/              [5 components]
│   │       ├── Alert/Alert.tsx
│   │       ├── Button/Button.tsx
│   │       ├── Card/Card.tsx
│   │       ├── Input/Input.tsx
│   │       ├── Modal/Modal.tsx
│   │       └── index.ts
│   ├── styles/                  [3 CSS files]
│   │   ├── index.css
│   │   ├── tailwind.css
│   │   └── variables.css
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── classNames.ts
│   └── [app/, main.tsx, auth/, routes/, services/, layouts/, pages/ - ALL MISSING]
├── [7 config files]
│   ├── .eslintrc.json
│   ├── .prettierrc
│   ├── index.html
│   ├── jest.config.cjs
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig*.json (3 files)
│   └── vite.config.ts
└── [1 doc file]
    └── VERIFICATION-CHECKLIST.md
```

---

### Target State (120+ files)

```
frontend/
├── src/
│   ├── app/
│   │   └── App.tsx
│   ├── assets/
│   │   ├── idp-english-test-logo.png
│   │   └── institution-logo.png
│   ├── components/
│   │   ├── auth/
│   │   │   ├── SignIn/SignIn.tsx
│   │   │   ├── SignUp/SignUp.tsx
│   │   │   └── ConfirmSignUp/ConfirmSignUp.tsx
│   │   ├── common/              [25+ components total]
│   │   │   ├── Alert/
│   │   │   ├── Button/
│   │   │   ├── Card/
│   │   │   ├── Combobox/
│   │   │   ├── Dropdown/
│   │   │   ├── Input/
│   │   │   ├── Modal/
│   │   │   ├── Stepper/
│   │   │   ├── Toast/
│   │   │   ├── Tooltip/
│   │   │   ├── DataGrid/
│   │   │   ├── Table/
│   │   │   ├── Pagination/
│   │   │   └── [more...]
│   │   └── layout/
│   │       └── Sidebar.tsx
│   ├── config/
│   │   ├── awsConfig.ts
│   │   ├── constants.ts
│   │   └── apiConfig.ts
│   ├── constants/
│   │   └── enums.ts
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   └── UserProfileContext.tsx
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   ├── useUserProfile.ts
│   │   └── [more...]
│   ├── layouts/
│   │   ├── AppShell.tsx
│   │   └── AuthLayout.tsx
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── Results/
│   │   ├── Teams/
│   │   ├── Settings/
│   │   ├── Reports/
│   │   ├── AccessControl/
│   │   └── [more...]
│   ├── routes/
│   │   ├── AppRoutes.tsx
│   │   └── ProtectedRoute.tsx
│   ├── services/
│   │   ├── apiClient.ts
│   │   ├── auth/
│   │   ├── results/
│   │   ├── teams/
│   │   ├── institutions/
│   │   └── [more...]
│   ├── styles/
│   │   ├── index.css
│   │   ├── tailwind.css
│   │   └── variables.css
│   ├── types/
│   │   ├── index.ts
│   │   ├── auth.ts
│   │   ├── api.ts
│   │   └── [more...]
│   ├── utils/
│   │   ├── classNames.ts
│   │   ├── formatters.ts
│   │   ├── validation.ts
│   │   └── [more...]
│   ├── main.tsx
│   └── vite-env.d.ts
├── tests/
│   ├── __mocks__/
│   │   ├── authMocks.ts
│   │   ├── apiMocks.ts
│   │   └── dataMocks.ts
│   ├── integration/
│   │   └── [*.test.ts files]
│   └── setup.ts
├── [15 config files]
├── [5+ docs]
└── [CI/CD config]
```

---

## Import Paths - Path Aliases

All imports use configured path aliases for cleaner code:

```typescript
// Instead of:
import { Button } from '../../../components/common/Button/Button';

// Use:
import { Button } from '@components/common';
```

### Available Aliases

| Alias | Resolves To | Example |
|-------|------------|---------|
| `@components` | `src/components` | `import { Button } from '@components/common'` |
| `@common` | `src/components/common` | `import { Button } from '@common'` |
| `@context` | `src/context` | `import { useAuth } from '@context'` |
| `@hooks` | `src/hooks` | `import { useAuth } from '@hooks'` |
| `@styles` | `src/styles` | `import '@styles/index.css'` |
| `@assets` | `src/assets` | `import logo from '@assets/logo.png'` |
| `@services` | `src/services` | `import { authService } from '@services/auth'` |
| `@routes` | `src/routes` | `import AppRoutes from '@routes'` |
| `@pages` | `src/pages` | `import Dashboard from '@pages/Dashboard'` |
| `@utils` | `src/utils` | `import { classNames } from '@utils'` |
| `@layouts` | `src/layouts` | `import { AppShell } from '@layouts'` |
| `@types` | `src/types` | `import type { AuthUser } from '@types'` |
| `@constants` | `src/constants` | `import { UserRole } from '@constants/enums'` |

**Configuration**: Set in both `tsconfig.json` and `vite.config.ts`

---

## File Naming Conventions

| Type | Pattern | Example |
|------|---------|---------|
| **Components** | PascalCase | `Button.tsx`, `SignIn.tsx` |
| **Pages** | PascalCase | `Dashboard.tsx`, `Results.tsx` |
| **Utilities** | camelCase | `formatters.ts`, `validation.ts` |
| **Services** | camelCase | `authService.ts`, `apiClient.ts` |
| **Hooks** | camelCase, starts with `use` | `useAuth.ts`, `useFetch.ts` |
| **Types** | camelCase | `auth.ts`, `api.ts` |
| **Constants** | UPPER_SNAKE_CASE | `API_ENDPOINTS`, `USER_ROLES` |
| **Tests** | `*.test.ts(x)` | `Button.test.tsx`, `formatters.test.ts` |
| **Styles** | lowercase | `index.css`, `variables.css` |
| **Config** | lowercase with extensions | `.eslintrc.json`, `.prettierrc` |

---

## Dependency Versions

### Runtime Dependencies

```json
{
  "react": "18.2.0",
  "react-dom": "18.2.0",
  "react-router-dom": "7.18.7",
  "aws-amplify": "6.22.2"
}
```

### Build & Dev Dependencies

```json
{
  "vite": "6.4.6",
  "typescript": "5.4.0",
  "tailwindcss": "4.3.5",
  "@tailwindcss/forms": "latest",
  "postcss": "latest",
  "autoprefixer": "latest",
  "eslint": "8.54.0",
  "prettier": "3.1.0",
  "jest": "29.7.0",
  "@testing-library/react": "14.1.0",
  "@testing-library/jest-dom": "6.1.0"
}
```

### Node & NPM Requirements

- **Node.js**: >= 24
- **NPM**: >= 10

---

## Git Configuration

### .gitignore (Standard)

```
node_modules/
dist/
build/
.env
.env.local
*.log
.DS_Store
coverage/
.cache/
.vscode/
.idea/
*.swp
*.swo
```

### Branch Naming

- `feature/` - New features
- `fix/` - Bug fixes
- `chore/` - Maintenance
- `docs/` - Documentation

**Example**: `feature/auth-signin`, `fix/button-loading`, `chore/update-deps`

### Commit Convention

```
type(scope): subject

body (optional)

footer (optional)
```

**Types**: `feat`, `fix`, `chore`, `docs`, `test`, `refactor`

**Example**:
```
feat(auth): add sign-in component
- Email and password inputs
- Form validation
- Error display
```

---

## Continuous Integration

### Pre-commit Hooks (Optional)

Located in `.kiro/hooks/enforce-gates-before-push-lt.kiro.hook`:
- Run linter
- Run formatter
- Run TypeScript check
- Run tests

### Pre-push Checks

Before pushing:
1. `npm run typecheck` - TypeScript errors check
2. `npm run lint` - ESLint verification
3. `npm run test:run` - Jest test suite
4. `npm run build` - Production build

---

## Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests (watch mode)
npm test

# Run linter
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Type check
npm run typecheck

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## File Locations Summary

### Where to Find...

| What | Location |
|------|----------|
| **Design tokens** | `src/styles/variables.css` |
| **Component library** | `src/components/common/` |
| **Page components** | `src/pages/*/` |
| **Authentication** | `src/services/auth/`, `src/context/AuthContext.tsx` |
| **API client** | `src/services/apiClient.ts` |
| **Route definitions** | `src/routes/AppRoutes.tsx` |
| **TypeScript types** | `src/types/` |
| **Constants** | `src/constants/enums.ts`, `src/config/constants.ts` |
| **Build config** | `vite.config.ts`, `tsconfig.json` |
| **Test config** | `jest.config.cjs` |
| **Code style** | `.eslintrc.json`, `.prettierrc` |

---

**Total Foundation Files**: 15  
**Total Configuration Files**: 10  
**Total Documentation Files**: 1 (+ 2 generated: STRUCTURE-COMPARISON.md, IMPLEMENTATION-CHECKLIST.md)

**Next Phase Files to Create**: 95+  
**Estimated Total**: 120+ files

**Repository Ready**: ✅ YES - Ready for Phase 1 Development

