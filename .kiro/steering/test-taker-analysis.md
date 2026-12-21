# IDP Test Taker Frontend Analysis - Design System & Architecture Foundation

**Analysed**: December 2026  
**Reference**: HST_IDP_SPEAKNOW (Local: C:\Users\mathankumar.n\Downloads\HST-personal\HST_IDP_SPEAKNOW)  
**Status**: Complete Analysis - Ready for Integration

---

## 1. Project Overview

**Project Name**: IET UI Test Taker  
**Package Name**: iet-ui-testtaker  
**Version**: 0.1.0  
**Purpose**: IDP English Test - Test Taker Portal (Candidate-facing portal)  

### Key Technology Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **React** | React | 18.2.0 |
| **Build Tool** | Vite | 6.4.6 |
| **Language** | TypeScript | 5.4.0 |
| **Styling** | Tailwind CSS | 4.3.5 |
| **Routing** | React Router DOM | 7.18.7 |
| **State Management** | React Context API | Built-in |
| **Authentication** | AWS Amplify | 6.22.2 |
| **Testing** | Jest + React Testing Library | 29.7.0 / 14.1.0 |
| **Linting** | ESLint | 8.54.0 |
| **Formatting** | Prettier | 3.1.0 |
| **Charts** | Recharts | 2.15.4 |
| **Payment** | Stripe | 7.1.0 / 10.3.0 |
| **Infrastructure** | AWS CDK | 2.278.0 |

### Node & NPM Requirements
- Node.js: >= 24
- NPM: >= 10

---

## 2. Design Tokens & Brand System

### Primary Brand Colors (IDP Brand)

| Token | Hex Value | Usage | CSS Variable |
|-------|-----------|-------|---|
| **Primary Orange** | #EB7900 | Primary actions, links, focus rings | `--brand-primary` / `--color-brand-primary` |
| **Primary Orange Hover** | #E85A00 | Hover states on primary elements | `--brand-primary-hover` / `--color-brand-primary-hover` |
| **Primary Orange Active** | #D14900 | Active/pressed states | `--brand-primary-active` / `--color-brand-primary-active` |
| **Secondary Yellow** | #FFC01E | Accent, secondary actions | `--brand-secondary` / `--color-brand-yellow` |
| **Accent Red** | #E01F26 | Danger, errors, critical actions | `--brand-accent` / `--color-brand-red` |
| **Accent Red Hover** | #C01520 | Danger hover states | `--brand-accent-hover` / `--color-brand-red-hover` |
| **Success Green** | #2e7d32 | Success states, positive indicators | `--brand-success` / `--color-success` |
| **Warning Amber** | #f9a825 | Warnings, cautions | `--brand-warning` / `--color-warning` |
| **Info Blue** | #17a2b8 | Information, help text | `--brand-info` / `--color-info` |
| **Surface (White)** | #ffffff | Main background, card backgrounds | `--brand-surface` / `--color-surface` |

### Semantic Colors

| Component | Color | Hex Value | CSS Variable |
|-----------|-------|-----------|---|
| **Text Primary** | Ink (Dark Navy) | #232D3F | `--color-text-primary` / `--color-ink` |
| **Text Secondary** | Slate (Medium Gray) | #55657B | `--color-text-secondary` / `--color-slate` |
| **Text Muted** | Light Gray | #6b7280 | `--color-text-muted` / `--color-muted-foreground` |
| **Border Default** | Light Gray | #DDE2E7 | `--color-border-default` / `--color-border` |
| **Border Subtle** | Very Light Gray | #E9EDF0 | `--color-border-subtle` / `--color-border-light` |
| **Background Cream** | Warm Light | #FFF3EA | `--color-cream` / `--color-surface-brand` |
| **Surface Light** | Light Gray | #F7F9FA | `--color-surface-subtle` / `--color-surface-light` |
| **On Primary Text** | White | #ffffff | `--brand-on-primary` / `--color-on-action` |

### Error/Alert Surfaces

| State | Color | Hex Value | Usage |
|-------|-------|-----------|-------|
| **Error Background** | Very Light Pink | #FEF2F2 | Error message backgrounds, alert backgrounds |
| **Error Text** | Red | #E01F26 | Error message text, validation text |
| **Success Background** | Very Light Green | #e8f5e9 | Success message backgrounds |
| **Warning Background** | Very Light Yellow | #fff8e1 | Warning message backgrounds |
| **Info Background** | Very Light Blue | #e3f2fd | Info message backgrounds |

### Design System Files

**Location**: `src/styles/`

| File | Purpose | Key Content |
|------|---------|-------------|
| `variables.css` | Layer 1: Raw brand palette | CSS custom properties for all design tokens |
| `tailwind.css` | Layer 2+: Semantic design system | Tailwind @theme directive with extended colors |
| `index.css` | Global styles entry point | Font imports, base element resets, Tailwind imports |

---

## 3. Typography System

### Font Families

| Font | Type | Source | Usage |
|------|------|--------|-------|
| **Inter** | Sans-serif | Google Fonts + Figma | Default body text, UI labels, most content |
| **Farro** | Display Font | Figma Design System | Headings, display text (optional use) |
| **System Font Stack** | Fallback | `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif` | Fallback for all text |
| **Monospace** | Code | 'Courier New', monospace | Code blocks, technical display |

### Font Sizes

| Token | Size (px) | CSS Variable | Usage |
|-------|-----------|---|-------|
| **xs** | 12px | `--font-size-xs` | Small labels, helper text, fine print |
| **sm** | 14px | `--font-size-sm` | Form labels, secondary text |
| **base** | 16px | `--font-size-base` | Body text, default |
| **lg** | 18px | `--font-size-lg` | Large body text, subheadings |
| **xl** | 20px | `--font-size-xl` | Secondary headings |
| **2xl** | 24px | `--font-size-2xl` | Large headings |
| **3xl** | 28px | `--font-size-3xl` | Larger headings |
| **4xl** | 32px | `--font-size-4xl` | Hero/page titles |

### Font Weights

| Token | Weight | CSS Variable | Usage |
|-------|--------|---|-------|
| **Light** | 300 | `--font-weight-light` | Decorative, rarely used |
| **Normal** | 400 | `--font-weight-normal` | Body text |
| **Medium** | 500 | `--font-weight-medium` | Emphasized body, labels |
| **Semibold** | 600 | `--font-weight-semibold` | Subheadings, form labels |
| **Bold** | 700 | `--font-weight-bold` | Headings, strong emphasis |
| **Black** | 900 | `--font-weight-black` | Very strong emphasis, page titles |

### Line Heights

| Token | Ratio | CSS Variable | Usage |
|-------|-------|---|-------|
| **Tight** | 1.2 | `--line-height-tight` | Headings |
| **Normal** | 1.5 | `--line-height-normal` | Body text (default) |
| **Relaxed** | 1.75 | `--line-height-relaxed` | Long-form content, accessibility |

### Heading Styles (from index.css)

```css
h1 { font-size: 32px (4xl); font-weight: bold; }
h2 { font-size: 28px (3xl); font-weight: bold; }
h3 { font-size: 24px (2xl); font-weight: bold; }
h4 { font-size: 20px (xl); font-weight: bold; }
h5 { font-size: 18px (lg); font-weight: bold; }
h6 { font-size: 16px (base); font-weight: bold; }
```

---

## 4. Spacing & Layout System

### Spacing Scale

| Token | Size (px) | CSS Variable | Usage |
|-------|-----------|---|-------|
| **xs** | 4px | `--spacing-xs` | Minimal internal spacing, micro-interactions |
| **sm** | 8px | `--spacing-sm` | Tight spacing between elements |
| **md** | 16px | `--spacing-md` | Default spacing between components |
| **lg** | 24px | `--spacing-lg` | Comfortable spacing, sections |
| **xl** | 32px | `--spacing-xl` | Major sections |
| **2xl** | 48px | `--spacing-2xl` | Large sections |
| **3xl** | 64px | `--spacing-3xl` | Hero sections, page-level spacing |

### Border Radius

| Token | Size (px) | CSS Variable | Usage |
|-------|-----------|---|-------|
| **sm** | 8px | `--radius-sm` / `--border-radius-sm` | Subtle rounding on inputs, small components |
| **md** | 12px | `--radius-md` / `--border-radius-md` | Standard rounding on buttons, cards |
| **lg** | 16px | `--radius-lg` / `--border-radius-lg` | Large components, modals |
| **full** | 9999px | `--border-radius-full` | Circular elements, pills |

### Responsive Breakpoints

| Breakpoint | Min-width (px) | CSS Variable | Usage |
|-----------|-----------|---|-------|
| **xs** | 480px | `--breakpoint-xs` | Extra small devices (small phones) |
| **sm** | 576px | `--breakpoint-sm` | Small devices (phones) |
| **md** | 768px | `--breakpoint-md` | Tablets |
| **lg** | 992px | `--breakpoint-lg` | Small desktops |
| **xl** | 1200px | `--breakpoint-xl` | Desktops |
| **2xl** | 1400px | `--breakpoint-2xl` | Large desktops |

---

## 5. Shadows System

### Shadow Definitions

| Token | CSS Value | Usage |
|-------|-----------|-------|
| **sm** | `0 1px 2px rgba(35, 45, 63, 0.04)` | Subtle elevation on small elements |
| **md** | `0 4px 16px rgba(35, 45, 63, 0.08)` | Standard card/input elevation |
| **lg** | `0 8px 24px rgba(35, 45, 63, 0.12)` | Prominent elevation on modals |
| **xl** | `0 12px 32px rgba(35, 45, 63, 0.16)` | High elevation on overlays |
| **2xl** | `0 18px 50px rgba(35, 45, 63, 0.13)` | Maximum elevation for dropdowns/popovers |
| **card** | `0 1px 2px rgba(35, 45, 63, 0.04), 0 8px 24px rgba(35, 45, 63, 0.06)` | Default card shadow |
| **card-hover** | `0 2px 4px rgba(35, 45, 63, 0.05), 0 12px 28px rgba(35, 45, 63, 0.09)` | Hover state card shadow |

---

## 6. Motion & Transitions

### Transition Timing

| Token | Duration | Easing | CSS Variable | Usage |
|-------|----------|--------|---|-------|
| **Fast** | 0.15s | ease-in-out | `--transition-fast` | Quick, snappy interactions |
| **Base** | 0.3s | ease-in-out | `--transition-base` | Standard state changes |
| **Slow** | 0.5s | ease-in-out | `--transition-slow` | Deliberate animations |
| **Default** | 160ms | ease | `--transition-default` | UI default |

### Common Uses
- Hover effects on buttons/links: `--transition-fast`
- Fade in/out of modals: `--transition-base`
- Background color transitions: `--transition-fast`

---

## 7. Z-Index System

| Token | Value | CSS Variable | Usage |
|-------|-------|---|-------|
| **Dropdown** | 1000 | `--z-index-dropdown` | Dropdown menus |
| **Sticky** | 1020 | `--z-index-sticky` | Sticky headers/sidebars |
| **Fixed** | 1030 | `--z-index-fixed` | Fixed navigation bars |
| **Modal Backdrop** | 1040 | `--z-index-modal-backdrop` | Modal overlay background |
| **Modal** | 1050 | `--z-index-modal` | Modal dialog |
| **Popover** | 1060 | `--z-index-popover` | Popovers, tooltips on modals |
| **Tooltip** | 1070 | `--z-index-tooltip` | Tooltips |

---

## 8. Reusable Components (Identified & Verified)

### A. Form Components

#### Button
**File**: `src/components/common/Button/Button.tsx`

**Props**:
```typescript
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
  size?: 'sm' | 'medium' | 'lg';
  disabled?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
  className?: string;
}
```

**Variants**:
- `primary`: Orange background, white text (IDP brand color)
- `secondary`: Gray background, slate text, border
- `danger`: Red background, white text
- `outline`: Orange border, orange text
- `ghost`: No background, orange text

**Sizes**: sm | medium | lg

**Features**:
- Loading state with spinner animation
- Full-width option
- Disabled state with reduced opacity
- Focus ring (outline-brand-primary)
- Semantic HTML button types

---

#### Input
**File**: `src/components/common/Input/Input.tsx`

**Props**:
```typescript
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: React.ReactNode;
  type?: string;
  name: string;
  value?: string | number;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  autoComplete?: string;
}
```

**Features**:
- Label with required indicator (*)
- Placeholder support
- Error state with red border and error message
- Helper text support
- Disabled state styling
- Accessibility: aria-invalid, aria-describedby
- Focus ring with brand color
- Tailwind-based styling

---

#### Modal
**File**: `src/components/common/Modal/Modal.tsx`

**Features**:
- Backdrop overlay
- Closeability via backdrop click or Escape key
- Semantic HTML dialog
- Accessibility support
- Animation transitions

---

#### Dropdown
**File**: `src/components/common/Dropdown/Dropdown.tsx`

**Features**:
- Menu positioning
- Click-to-toggle behavior
- Keyboard navigation
- Accessible menu items

---

#### Combobox
**File**: `src/components/common/Combobox/Combobox.tsx`

**Features**:
- Searchable selection
- Keyboard navigation
- Multiple/single selection modes
- Filtering on input

---

#### Toast Notifications
**File**: `src/components/common/Toast/Toast.tsx`

**Features**:
- Success, error, warning, info variants
- Auto-dismiss with configurable duration
- Stack management for multiple toasts
- Accessibility with aria-live regions

---

#### Alert
**File**: `src/components/common/Alert/Alert.tsx`

**Features**:
- Multiple severity levels (error, warning, success, info)
- Icon support
- Closable variant
- Background surface colors from design system

---

### B. Layout & Structure Components

#### Card
**File**: `src/components/common/Card/Card.tsx`

**Features**:
- Shadow from design system
- Border radius (md)
- Surface background color
- Responsive padding

---

#### Sidebar
**File**: `src/components/Sidebar/Sidebar.tsx` (Test Taker specific, but architecture reusable)

**Features**:
- Navigation items with icons
- Active route highlighting
- Mobile responsive (bottom nav on mobile, side nav on desktop)
- Persistent across pages (in AppShell)

---

#### PageHeader
**File**: `src/components/common/PageHeader.tsx`

**Features**:
- Page title display
- Subtitle support
- Breadcrumb/back link support
- Action buttons in header

---

### C. Specialized Components

#### Timer
**File**: `src/components/common/Timer/Timer.tsx`

**Features**:
- Countdown timer display
- Start/pause/stop controls
- Format display (MM:SS or custom)
- Used in test-taking experience

---

#### Stepper
**File**: `src/components/common/Stepper/Stepper.tsx`

**Features**:
- Multi-step form visualization
- Step indicators
- Active step highlighting
- Previous/next navigation

---

#### MediaControls
**File**: `src/components/common/MediaControls/MediaControls.tsx`

**Features**:
- Audio/video controls
- Play/pause buttons
- Volume control
- Progress bar

---

#### Tooltip
**File**: `src/components/common/Tooltip/Tooltip.tsx`

**Features**:
- Position support (top, bottom, left, right)
- Hover trigger
- Keyboard accessible
- Respects design system spacing

---

### D. Auth Components (Test Taker Specific, Architecture Reusable)

#### SignIn
**File**: `src/components/auth/SignIn/SignIn.tsx`

**Features**:
- Email and password inputs
- Password visibility toggle
- Error display
- Link to Sign Up and Forgot Password
- Background image asset (idp-signin-student.png)
- Session checking on mount

---

#### SignUp
**File**: `src/components/auth/SignUp/SignUp.tsx`

**Features**:
- Email, password, password confirmation inputs
- Guardian section (conditional)
- Date of birth picker
- Terms acceptance checkbox
- Multi-step form flow

---

#### ConfirmSignUp
**File**: `src/components/auth/ConfirmSignUp/ConfirmSignUp.tsx`

**Features**:
- Email confirmation code input
- Resend code flow
- Error handling
- Loading states

---

## 9. Project Architecture

### Folder Structure

```
src/
├── app/
│   └── App.tsx                          # Main App component with providers
├── assets/
│   ├── idp-english-test-logo.png       # IDP Logo
│   ├── idp-signin-student.png          # Sign In page background
│   ├── idp-signup-student.png          # Sign Up page background
│   └── verify-email-illustration.png   # Email verification illustration
├── components/
│   ├── auth/
│   │   ├── SignIn/
│   │   ├── SignUp/
│   │   └── ConfirmSignUp/
│   ├── common/
│   │   ├── Alert/
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Combobox/
│   │   ├── Dropdown/
│   │   ├── Input/
│   │   ├── MediaControls/
│   │   ├── Modal/
│   │   ├── Stepper/
│   │   ├── Timer/
│   │   ├── Toast/
│   │   ├── Tooltip/
│   │   ├── PageHeader.tsx
│   │   ├── index.ts                    # Re-exports
│   │   └── README.md                   # Component guidelines
│   ├── DuplicatePurchaseWarningModal/
│   └── Sidebar/
├── config/
│   └── ...                             # Configuration files
├── constants/
│   └── ...                             # App constants
├── context/
│   └── UserProfileContext.tsx          # React Context for user profile
├── debug/
│   └── ...                             # Debug utilities
├── hooks/
│   └── useAuth.tsx                     # Auth context hook
├── layouts/
│   └── AppShell.tsx                    # Authenticated layout wrapper
├── pages/
│   ├── Dashboard/
│   ├── Results/
│   ├── Settings/
│   ├── Practice/
│   ├── PurchaseTest/
│   ├── Checkout/
│   ├── CheckInAbout/
│   ├── CheckInIdentity/
│   ├── ForgetPassword/
│   └── PurchaseReturn/
├── routes/
│   └── AppRoutes.tsx                   # Route definitions
├── services/
│   ├── auth/                           # Authentication service (AWS Amplify)
│   ├── enrolment/                      # Enrolment API service
│   ├── identityVerification/           # Identity verification service
│   └── apiClient.ts                    # Base API client
├── styles/
│   ├── index.css                       # Global styles entry
│   ├── variables.css                   # CSS custom properties (design tokens)
│   └── tailwind.css                    # Tailwind theme configuration
├── types/
│   └── ...                             # TypeScript type definitions
├── utils/
│   ├── ageEligibility.ts               # Age validation utilities
│   ├── pendingProfileStorage.ts        # LocalStorage utils
│   └── ...                             # Other utilities
└── main.tsx                            # React app entry point
```

### Key Architecture Patterns

#### 1. Context API for State Management
- `UserProfileContext`: Manages authenticated user profile
- `AuthProvider` (in hooks/useAuth.tsx): Manages authentication state

#### 2. Authentication Flow
- Uses AWS Amplify for Cognito integration
- `services/auth.ts` provides sign-in, sign-up, session management
- Protected routes require AppShell layout
- Session checking on app load

#### 3. Protected Routes Pattern
```typescript
// Public routes
<Route path="/signin" element={<SignInPage />} />
<Route path="/signup" element={<SignUp onSubmit={handleSignUpSubmit} />} />

// Protected routes with layout
<Route element={<AppShell />}>
  <Route path="/dashboard" element={<Dashboard />} />
  {/* ... more protected routes */}
</Route>
```

#### 4. Component Organization
- **common/**: Reusable, presentational components
- **auth/**: Authentication-specific components
- **pages/**: Full-page components matching routes
- **layouts/**: Layout wrappers (AppShell for authenticated pages)

#### 5. Service Layer Pattern
- `services/auth.ts`: Authentication operations
- `services/apiClient.ts`: Base HTTP client
- `services/enrolment/`: Business logic for enrolment domain
- `services/identityVerification/`: Identity verification domain

#### 6. Utility Modules
- `utils/ageEligibility.ts`: Domain-specific validation logic
- `utils/pendingProfileStorage.ts`: LocalStorage abstraction
- Other utilities for formatting, validation, etc.

---

## 10. Build & Development Configuration

### TypeScript Configuration (`tsconfig.json`)

**Key Settings**:
- `target`: ES2020
- `module`: ESNext
- `jsx`: react-jsx (Automatic runtime)
- `strict`: true (all strict checks enabled)
- `noUnusedLocals`: true
- `noUnusedParameters`: true
- `moduleResolution`: bundler

**Path Aliases** (fully configured):
- `@components`, `@common`, `@context`, `@hooks`, `@styles`, `@assets`
- `@services`, `@routes`, `@pages`, `@utils`, `@layouts`, `@types`
- `@constants`

---

### Vite Configuration (`vite.config.ts`)

**Key Settings**:
- React plugin enabled
- Path aliases configured (matching tsconfig)
- Dev server on port 5173, opens in browser by default
- Build output: `dist/` folder
- Sourcemap: disabled in production

---

### ESLint Configuration (`.eslintrc.json`)

**Extends**:
- `eslint:recommended`
- `plugin:react/recommended`
- `plugin:react-hooks/recommended`
- TypeScript ESLint rules

**Key Rules**:
- React version auto-detect
- JSX in JS files allowed
- React hooks rules enforced

---

### Prettier Configuration (`.prettierrc`)

**Formatting**:
- Semicolons: enabled
- Single quotes: enabled
- Trailing commas: es5

---

### Jest Testing Configuration

**Files**: `jest.config.cjs`, `jest.config.integration.cjs`

**Setup**:
- jsdom environment
- Babel transformation
- Path aliases configured
- RTL matchers configured
- Module name mapper for CSS/assets

---

## 11. External Assets Inventory

### Location: `src/assets/`

| Filename | Type | Dimensions | Purpose | Recommended for Institution |
|----------|------|-----------|---------|---------------------------|
| `idp-english-test-logo.png` | PNG | Full-color | IDP English Test logo, header branding | ✅ Yes - reuse for Institution Portal |
| `idp-signin-student.png` | PNG | Background image | Sign In page illustration/background | ✅ Adapt - modify for Institution context |
| `idp-signup-student.png` | PNG | Background image | Sign Up page illustration/background | ✅ Adapt - modify for Institution context |
| `verify-email-illustration.png` | PNG | Illustration | Email verification feedback | ✅ Consider - may adapt for Institution |

### Asset Notes
- All assets are IDP-branded
- Logo suitable for direct reuse
- Background images are candidate/student-focused; consider institutional variations
- Assets are stored in the `assets` folder for direct import in components
- Path alias: `import logo from '@assets/idp-english-test-logo.png'`

---

## 12. Authentication Implementation

### Technology Stack
- **Provider**: AWS Cognito (via AWS Amplify)
- **Library**: aws-amplify 6.22.2
- **Flow**: Email/password with confirmation

### Auth Service (`src/services/auth.ts`)

**Key Functions**:
- `signIn(credentials)`: Authenticate user with email/password
- `signUp(credentials)`: Register new user with profile data
- `confirmSignUp(email, code)`: Confirm email after sign-up
- `signOut()`: Sign out user and clear session
- `getCurrentUser()`: Get authenticated user data
- `fetchAuthSession()`: Get current session tokens
- `getAuthSession()`: Retrieve session with token verification

### Auth Flow
1. User enters credentials on Sign In page
2. `authSignIn()` calls AWS Amplify
3. Session token stored in browser
4. User navigated to Dashboard
5. Protected routes check session on each mount
6. Sign Up creates account but requires email confirmation
7. After confirmation, user completes sign-in

### Auth Context Hook (`src/hooks/useAuth.tsx`)

**Provides**:
- `authenticatedUser`: Current user object
- `setAuthenticatedUser()`: Update auth state
- `isLoading`: Loading state during auth operations
- `error`: Error message if auth failed

---

## 13. API Integration Patterns

### Base API Client (`src/services/apiClient.ts`)

**Features**:
- Automatic token injection from Amplify session
- Base URL configuration
- Error handling and status code mapping
- Request/response interceptors

### Enrolment Service (`src/services/enrolment/`)

**Operations**:
- Create test taker profile
- Get test taker details
- Update test taker information
- Query enrolment status
- Domain-specific error handling

### Error Handling
- `ApiError` class for structured errors
- Status code interpretation
- User-friendly error messages
- Recovery strategies for transient errors

---

## 14. Testing Strategy

### Test Runners
- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: Jest config variant
- **E2E**: Not implemented in MVP (Phase 2 with Playwright)

### Test Structure
- Test files co-located with components: `Component.test.tsx`
- Utilities tested separately: `utils/ageEligibility.test.ts`
- Coverage target: 80%+

### Test Commands
```bash
npm test              # Watch mode
npm run test:run      # Single run
npm run test:coverage # With coverage report
npm run test:integration  # Integration tests only
```

---

## 15. Code Style & Conventions

### File Naming
- **Components**: PascalCase (`Button.tsx`, `SignIn.tsx`)
- **Utilities**: camelCase (`ageEligibility.ts`)
- **Styles**: lowercase (`index.css`, `variables.css`)
- **Tests**: `ComponentName.test.tsx`

### Component Structure
```typescript
// Component file (e.g., Button.tsx)
1. Import statements
2. Interface definitions (Props, etc.)
3. Component helper functions (getVariantClasses, etc.)
4. Main component export (default or named)

// Example: Button.tsx structure
import React from 'react';
export interface ButtonProps { /* ... */ }
const getVariantClasses = (variant: string): string => { /* ... */ }
export const Button: React.FC<ButtonProps> = ({ /* ... */ }) => { /* ... */ }
export default Button;
```

### TypeScript Standards
- Strict mode enabled
- All props typed with interfaces
- Return types on all functions
- No `any` types allowed
- Explicit error handling

### CSS Conventions
- Tailwind CSS classes for styling (no CSS Modules)
- CSS variables from design system: `--brand-primary`, `--spacing-md`, etc.
- Class utility approach: responsive prefixes (`md:flex`, `lg:px-4`)
- BEM-inspired naming for complex component classes

---

## 16. Responsive Design

### Mobile-First Approach

**Example Pattern**:
```tsx
// Mobile by default, then override on larger screens
<div className="flex flex-col md:flex-row">
  {/* Stack on mobile, row on md+ */}
</div>

<div className="px-4 md:px-[clamp(24px,4vw,56px)]">
  {/* Responsive padding using clamp() */}
</div>
```

### Common Breakpoints Used
- `md:` - Tablet and up (768px)
- `lg:` - Desktop and up (992px)
- `xl:` - Large desktop (1200px)

### Mobile Navigation Pattern
- Sidebar hidden on mobile, visible on desktop (`md:`)
- Bottom navigation bar for mobile users
- Hamburger menu (or similar) for navigation toggle

---

## 17. Performance Considerations

### Code Splitting
- Route-based splitting with React Router
- Lazy loading components for pages
- Vite handles automatic code splitting

### Optimization
- Tree-shaking enabled by default
- CSS minification in build
- Image optimization (use optimized PNG formats)
- External library optimization (Stripe, Recharts pre-optimized)

### Build Output
```bash
npm run build
# Creates dist/ folder with optimized bundles
# Sourcemaps disabled for production
# Min/max file sizes tracked via build output
```

---

## 18. Accessibility (WCAG 2.1 AA)

### Implemented Patterns

**Component-Level**:
- Input: `aria-invalid`, `aria-describedby` for error states
- Button: `aria-busy` for loading states
- Modal: `role="dialog"`, focus management
- Alert: `role="alert"` for Toast notifications

**Page-Level**:
- Semantic HTML: `<main>`, `<nav>`, proper heading hierarchy
- Color not sole differentiator (icons, text labels)
- Focus indicators visible (outline-brand-primary)
- Link text descriptive (not just "Click here")

**Typography**:
- Minimum font size 14px for body text
- Line height 1.5+ for readability
- Sufficient color contrast verified in component styles

**Forms**:
- Labels associated with inputs (`htmlFor` / `id`)
- Required indicators visible and semantic
- Error messages linked to inputs via `aria-describedby`
- Keyboard navigation supported

---

## 19. Environment Configuration

### Environment Files
- `.env.example`: Template for all variables
- `.env.development`: Development settings
- `.env.local`: Local overrides (not committed)
- `.env.test-integration.example`: Integration test config

### Key Variables
- `VITE_API_BASE_URL`: Backend API endpoint
- `VITE_AWS_REGION`: AWS region for Cognito
- `VITE_AWS_COGNITO_USER_POOL_ID`: Cognito user pool ID
- `VITE_AWS_COGNITO_CLIENT_ID`: Cognito client ID

---

## 20. Deployment & CI/CD

### CDK Infrastructure (`infra/` folder, `tsconfig.infra.json`)

**Stages Supported**:
- dev (development)
- sit (system integration testing)
- uat (user acceptance testing)
- prod (production)

**Commands**:
```bash
npm run synth:dev           # Generate CloudFormation
npm run diff:dev            # Show deployment diff
npm run deploy:dev          # Deploy to stage
npm run destroy:dev         # Remove stage
```

### Build Process
```bash
npm run build
# 1. TypeScript compilation
# 2. Vite bundle creation
# 3. Output to dist/ folder
```

### GitLab CI/CD (`.gitlab-ci.yml`)
- Configured for multi-stage pipeline
- Environment promotion (dev → sit → uat → prod)
- Automated tests before deployment

---

## 21. Key Dependencies & Versions

### Critical Dependencies
- **react** 18.2.0: UI library
- **react-router-dom** 7.18.7: Routing
- **aws-amplify** 6.22.2: Authentication & AWS integration
- **tailwindcss** 4.3.5: Styling framework
- **typescript** 5.4.0: Type checking

### Development Only
- **jest** 29.7.0: Testing
- **@testing-library/react** 14.1.0: Component testing
- **vite** 6.4.6: Build tool
- **prettier** 3.1.0: Code formatting
- **eslint** 8.54.0: Linting

---

## 22. Known Patterns & Best Practices

### ✅ Established Patterns (Reuse These)

1. **Component Composition**
   - Small, focused components in `/common`
   - Props-based configuration over hard-coding
   - Semantic HTML for accessibility

2. **State Management**
   - Context API for global state (auth, user profile)
   - Local state for component-level concerns
   - Custom hooks for state logic extraction

3. **Error Handling**
   - Try-catch blocks for async operations
   - User-friendly error messages
   - Error boundaries for UI errors

4. **Responsive Design**
   - Mobile-first with Tailwind breakpoints
   - Clamp() for fluid sizing
   - Flexbox for layouts

5. **TypeScript Usage**
   - Strict mode enforced
   - Interfaces for all props
   - Enums for constants (Gender, etc.)

6. **Testing**
   - Jest for unit tests
   - RTL for component testing
   - Mock services for API calls

### ❌ Anti-Patterns (Avoid These)

1. ❌ Inline styles (use Tailwind classes instead)
2. ❌ CSS-in-JS solutions (not in this stack)
3. ❌ Hard-coded values (use design tokens/constants)
4. ❌ Direct localStorage access (use utility wrappers)
5. ❌ Promise anti-patterns (use proper async/await)
6. ❌ Untyped components (always provide Props interface)

---

## 23. Institution Portal Integration Recommendations

### ✅ Ready to Reuse Directly

1. **Design Tokens** - All colors, spacing, typography
2. **Component Library** - Button, Input, Card, Modal, Alert, Toast
3. **Typography System** - Font sizes, weights, line heights
4. **Responsive Breakpoints** - Tailwind breakpoints configuration
5. **Build Configuration** - Vite + TypeScript + ESLint + Prettier
6. **Authentication Pattern** - Similar but separate Cognito config
7. **Route Structure** - Protected routes pattern with layout wrapper
8. **Testing Setup** - Jest + RTL configuration
9. **Utility Patterns** - Service layer, context providers, custom hooks
10. **Accessibility Standards** - WCAG 2.1 AA patterns

### ⚠️ Adapt or Create New

1. **Assets** - Logo reusable, backgrounds need institutional context
2. **Pages/Routes** - Different business requirements, adapt structure
3. **Services** - Institution-specific API contracts
4. **Auth Flow** - Same Cognito provider, different Institution user pool
5. **Sidebar/Navigation** - Different institution roles and permissions
6. **Data Models** - User profile, permissions, roles specific to Institution

### 🔧 Configuration Differences

| Aspect | Test Taker | Institution |
|--------|-----------|-----------|
| **Cognito User Pool** | Test Taker pool | Institution pool (MSP-345) |
| **Routes Base** | / (root) | /ro (Institution prefix, per spec) |
| **Role Model** | Single test taker | Institution admin/user roles |
| **Data Domain** | Tests, results, check-in | Institutions, teams, access control |
| **Navigation** | Student-centric | Institution-centric |

---

## 24. Files Summary

### Location: C:\Users\mathankumar.n\Downloads\HST-personal\HST_IDP_SPEAKNOW

| Path | Type | Purpose | Lines |
|------|------|---------|-------|
| `src/styles/variables.css` | CSS | Design tokens (Layer 1) | ~110 |
| `src/styles/tailwind.css` | CSS | Tailwind theme | ~80 |
| `src/styles/index.css` | CSS | Global styles | ~110 |
| `src/components/common/Button/Button.tsx` | TSX | Reusable button | ~70 |
| `src/components/common/Input/Input.tsx` | TSX | Reusable input | ~65 |
| `src/components/auth/SignIn/SignIn.tsx` | TSX | Sign In page | ~150+ |
| `src/routes/AppRoutes.tsx` | TSX | Route definitions | ~300+ |
| `src/app/App.tsx` | TSX | Main app component | ~20 |
| `vite.config.ts` | TS | Vite configuration | ~45 |
| `tsconfig.json` | JSON | TypeScript config | ~45 |
| `package.json` | JSON | Dependencies | ~70 |

---

## 25. Verification Checklist

- ✅ React 18.2.0 confirmed with TypeScript strict mode
- ✅ Tailwind CSS 4.3.5 configured with custom design tokens
- ✅ CSS custom properties defined in variables.css and tailwind.css
- ✅ 12+ reusable common components verified
- ✅ Authentication with AWS Amplify confirmed
- ✅ React Router DOM routing pattern confirmed
- ✅ Context API for state management verified
- ✅ Jest + React Testing Library setup confirmed
- ✅ ESLint + Prettier configuration verified
- ✅ Path aliases configured in tsconfig and vite.config
- ✅ Assets folder structure documented
- ✅ Responsive design with Tailwind breakpoints confirmed
- ✅ Accessibility patterns (aria-*, semantic HTML) verified
- ✅ Error handling patterns documented
- ✅ Service layer architecture confirmed

---

## 26. Next Steps for Institution Portal

1. **Foundation Setup**
   - Copy design tokens and styles
   - Set up project structure matching Test Taker patterns
   - Configure path aliases and build tools

2. **Component Library**
   - Adapt common components for Institution context
   - Create Institution-specific components (team table, access controls, etc.)
   - Extend component library as needed per MSP requirements

3. **Authentication**
   - Configure Institution Cognito user pool (MSP-345)
   - Create Institution auth flow with appropriate roles
   - Adapt SignIn/SignUp/ConfirmSignUp for Institution context

4. **Routing**
   - Define Institution routes under `/ro` prefix
   - Create protected route layout (Institution version of AppShell)
   - Implement role-based access control

5. **Services & API**
   - Create Institution API client
   - Define services for Institution operations
   - Implement mock/real data sources per MSP specifications

6. **Data Models**
   - Define Institution user model
   - Define access control/team models
   - Define results search and reporting models

7. **Testing**
   - Apply Test Taker testing patterns
   - Write unit tests for components
   - Set up integration tests for Institution API

---

**Analysis Completed**: December 2026  
**Analyst**: Kiro AI  
**Status**: Ready for Foundation Implementation
