# Developer Checklist - Getting Started

**Print this checklist and check off items as you go**

---

## ✅ SETUP (15 minutes)

- [ ] Clone/navigate to: `c:\Users\mathankumar.n\Downloads\Institution\frontend`
- [ ] Read `QUICK-START.md` (5 min)
- [ ] Terminal: `npm install` (3-5 min)
- [ ] Terminal: `npm run dev` (wait for server)
- [ ] Browser opens to `http://localhost:5173` automatically
- [ ] See "IDP Institution Portal" login page

## ✅ FIRST LOGIN (1 minute)

- [ ] Enter email: `admin@institution.edu`
- [ ] Enter password: (any value)
- [ ] Click "Sign In"
- [ ] Should navigate to Dashboard
- [ ] See "Welcome back, admin" message
- [ ] No console errors (F12 to check)

## ✅ VERIFY TOOLING (5 minutes)

- [ ] `npm run typecheck` → Should pass
- [ ] `npm run lint` → Should pass (or only formatting issues)
- [ ] `npm run format:check` → Might show formatting differences
- [ ] `npm run format` → Fixes formatting
- [ ] `npm test` → Jest should start in watch mode (Ctrl+C to exit)

## ✅ EXPLORE CODE (10 minutes)

- [ ] Open `src/main.tsx` - see React bootstrap
- [ ] Open `src/app/App.tsx` - see providers & routing
- [ ] Open `src/context/AuthContext.tsx` - see state management
- [ ] Open `src/hooks/useAuth.tsx` - see context hook
- [ ] Open `src/routes/AppRoutes.tsx` - see route definitions
- [ ] Open `src/components/auth/SignIn/SignIn.tsx` - see form component
- [ ] Open `src/services/auth/authService.ts` - see API layer

## ✅ CONFIGURATION (10 minutes)

- [ ] Read `.env.example` to see all configuration options
- [ ] Check `.env.local` - this is used for development
- [ ] Note: `.env.local` is in `.gitignore` - keep secrets safe
- [ ] When AWS Cognito is ready:
  - [ ] Get User Pool ID
  - [ ] Get Client ID
  - [ ] Update `.env.local` with real values
  - [ ] Test sign in with real credentials

## ✅ DESIGN SYSTEM (5 minutes)

- [ ] Open `src/styles/variables.css` - see design tokens
- [ ] Look for color names: `--brand-primary`, `--brand-secondary`, etc.
- [ ] Open `src/styles/tailwind.css` - see Tailwind theme
- [ ] Try using Tailwind classes in components:
  - `bg-brand-primary` → Orange button
  - `text-brand-accent` → Red text
  - `border-border-default` → Gray border

## ✅ REUSABLE COMPONENTS (10 minutes)

- [ ] Open `src/components/common/`
- [ ] See 5 components:
  - [ ] Button (Button.tsx)
  - [ ] Input (Input.tsx)
  - [ ] Card (Card.tsx)
  - [ ] Alert (Alert.tsx)
  - [ ] Modal (Modal.tsx)
- [ ] Try importing one in a page:
  ```typescript
  import { Button } from '@/components/common';
  ```

## ✅ UNDERSTANDING AUTHENTICATION (15 minutes)

- [ ] AuthContext provides:
  - [ ] `authenticatedUser` - current user
  - [ ] `isLoading` - loading state
  - [ ] `error` - error messages
- [ ] useAuth hook gives access to above
- [ ] SignIn component:
  - [ ] Gets email/password from user
  - [ ] Calls authService.signIn()
  - [ ] Updates AuthContext on success
  - [ ] Currently uses mock (Phase 1b: use real AWS Cognito)

## ✅ PATH ALIASES (5 minutes)

- [ ] Instead of: `import x from '../../../utils/helper'`
- [ ] Use: `import x from '@/utils/helper'`
- [ ] Available aliases:
  - [ ] `@/` → src/
  - [ ] `@components` → src/components
  - [ ] `@common` → src/components/common
  - [ ] `@services` → src/services
  - [ ] `@pages` → src/pages
  - [ ] `@types` → src/types
  - [ ] (See vite.config.ts for complete list)

## ✅ UNDERSTANDING ROUTES (10 minutes)

- [ ] Open `src/routes/AppRoutes.tsx`
- [ ] Public routes (don't require auth):
  - [ ] `/signin` → Sign In page
- [ ] Protected routes (require auth):
  - [ ] `/dashboard` → Dashboard page
  - [ ] Others to be added in Phase 1b
- [ ] Route guards:
  - [ ] `PublicRoute` - redirects authenticated users to /dashboard
  - [ ] `ProtectedRoute` - requires auth, redirects to /signin

## ✅ QUICK EDITS (5 minutes)

- [ ] Edit `src/components/auth/SignIn/SignIn.tsx`
  - [ ] Change text "IDP Institution Portal" to something else
  - [ ] File saves automatically
  - [ ] Browser updates automatically (HMR)
- [ ] Edit `src/pages/Dashboard/Dashboard.tsx`
  - [ ] Change "Welcome back" message
  - [ ] See changes instantly
- [ ] Revert your changes (Ctrl+Z)

## ✅ UNDERSTANDING FILE STRUCTURE (15 minutes)

- [ ] `src/app/` → Main app component
- [ ] `src/components/` → React components
  - [ ] `auth/` → Auth pages (SignIn, SignUp, ConfirmSignUp)
  - [ ] `common/` → Reusable UI components
- [ ] `src/pages/` → Full-page components
  - [ ] `Dashboard/`, `Settings/`, `Results/` (add more here)
- [ ] `src/routes/` → Route definitions
- [ ] `src/services/` → Business logic & API calls
  - [ ] `auth/` → Authentication service
- [ ] `src/hooks/` → React hooks
  - [ ] `useAuth.tsx` → Access auth state
- [ ] `src/context/` → React Context providers
  - [ ] `AuthContext.tsx` → Auth state provider
- [ ] `src/layouts/` → Layout wrappers
  - [ ] `AppShell.tsx` → Main layout for protected pages
- [ ] `src/styles/` → Styling
  - [ ] `variables.css` → Design tokens
  - [ ] `tailwind.css` → Tailwind configuration
  - [ ] `index.css` → Global styles
- [ ] `src/types/` → TypeScript types
- [ ] `src/utils/` → Utility functions
- [ ] `src/config/` → Configuration
  - [ ] `awsConfig.ts` → AWS Amplify setup
- [ ] `src/constants/` → Constants & enums (empty - add as needed)

## ✅ DOCUMENTATION (5 minutes)

- [ ] Read these files in this order:
  1. [ ] `QUICK-START.md` (10 min) - in frontend/ folder
  2. [ ] `PHASE-1-COMPLETED.md` (15 min) - in Institution/ folder
  3. [ ] `DIRECTORY-TREE-FINAL.md` (10 min) - in Institution/ folder
  4. [ ] `STRUCTURE-COMPARISON.md` (20 min) - detailed reference

## ✅ NEXT STEPS

### For Phase 1b (Coming Next)

- [ ] Create `src/components/auth/SignUp/SignUp.tsx`
- [ ] Create `src/components/auth/ConfirmSignUp/ConfirmSignUp.tsx`
- [ ] Implement actual AWS Cognito integration
- [ ] Update `.env.local` with real credentials
- [ ] Create more pages (Settings, Results, etc.)
- [ ] Connect to backend API
- [ ] Write tests

### Right Now - Try These:

1. **Create a new component**:
   ```bash
   # Create: src/components/common/Badge/Badge.tsx
   # Add to: src/components/common/index.ts
   # Use in: SignIn.tsx
   ```

2. **Update a page**:
   ```bash
   # Edit: src/pages/Dashboard/Dashboard.tsx
   # Add more stat cards, quick actions
   ```

3. **Write a test**:
   ```bash
   # Create: src/components/common/Button/Button.test.tsx
   # Run: npm test
   ```

4. **Add a route**:
   ```bash
   # Edit: src/routes/AppRoutes.tsx
   # Add: <Route path="/newpage" element={...} />
   ```

## ✅ TROUBLESHOOTING

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Restart dev server (Ctrl+C, npm run dev) |
| TypeScript errors | Run `npm run typecheck` to see details |
| Browser not updating | Refresh browser (F5) or check HMR in console |
| Port 5173 in use | Kill other processes or change port in vite.config.ts |
| npm install fails | Delete node_modules, package-lock.json, try again |

## ✅ DEVELOPER TIPS

- **Hot Module Replacement**: Changes auto-reload without losing state
- **TypeScript**: Hover over variables to see types (IDE feature)
- **Keyboard shortcuts**: In dev server terminal, press `h + enter` for help
- **Console**: F12 to open dev tools, check console for errors/logs
- **Network**: Check Network tab to see API calls (when backend ready)
- **React DevTools**: Install React DevTools extension for Chrome/Firefox

## ✅ GIT WORKFLOW

```bash
# Create feature branch
git checkout -b feature/your-feature

# Make changes
# ... edit files ...

# Check what changed
git status
git diff

# Stage files
git add src/pages/YourPage/

# Commit with message
git commit -m "feat: implement your feature"

# Push to remote
git push -u origin feature/your-feature

# Create Pull Request
# (Use GitHub/GitLab web UI)
```

## ✅ BUILD & DEPLOYMENT

```bash
# Local development
npm run dev

# Production build
npm run build
# Output: dist/ folder

# Preview production build
npm run preview

# Deploy dist/ to hosting (AWS, Vercel, etc.)
```

## ✅ QUESTIONS?

| Question | Answer |
|----------|--------|
| What's the structure? | See: DIRECTORY-TREE-FINAL.md |
| How do I add a page? | See: PHASE-1-COMPLETED.md section "Common Development Tasks" |
| How do I use auth? | See: useAuth hook example in QUICK-START.md |
| What are the colors? | See: src/styles/variables.css |
| How do tests work? | See: npm test → opens Jest in watch mode |
| What's Phase 1b? | See: IMPLEMENTATION-CHECKLIST.md |

---

## SIGN-OFF

**Date Completed**: _______________

**Completed By**: _______________

**Notes**: 

```
_________________________________
_________________________________
_________________________________
_________________________________
```

---

## SUCCESS! ✅

You're now ready to develop the Institution Portal!

**Next step**: Start Phase 1b tasks  
**Goal**: Implement SignUp, ConfirmSignUp, and real AWS integration  
**Timeline**: 1-2 weeks  

Good luck! 🚀

