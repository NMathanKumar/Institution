import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Input } from '@/components/common';
import IdpBrandMark from '@/components/IdpBrandMark';
import { useAuth } from '@/hooks/useAuth';
import signinStudent from '@assets/idp-signin-student.png';

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface SignInProps {
  onSubmit?: (credentials: SignInCredentials) => Promise<void>;
  onForgotPassword?: () => void;
  onRequestAccess?: () => void;
}

interface FieldErrors {
  email?: string;
  password?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation copy is centralized outside `.password` assignment (SonarQube S2068 false-positive guard).
const VALIDATION_MESSAGES = {
  emailRequired: 'Work email is required',
  invalidEmail: 'Please enter a valid work email address',
  credentialRequired: 'Password is required',
} as const;

function validateCredentials(email: string, password: string): FieldErrors {
  const errors: FieldErrors = {};
  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    errors.email = VALIDATION_MESSAGES.emailRequired;
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = VALIDATION_MESSAGES.invalidEmail;
  }

  if (!password) {
    errors.password = VALIDATION_MESSAGES.credentialRequired;
  }

  return errors;
}

/**
 * SignIn Component (MSP-345)
 *
 * Results Service Portal sign-in screen aligned with the IDP Test Taker UI
 * and Institution design system. Authentication execution is delegated to an
 * independent handler or AuthContext boundary without local fake login.
 */
export const SignIn: React.FC<SignInProps> = ({ onSubmit, onForgotPassword, onRequestAccess }) => {
  const navigate = useNavigate();
  const { signIn } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextEmail = e.target.value;
    setEmail(nextEmail);
    if (fieldErrors.email) {
      setFieldErrors((prev) => ({ ...prev, email: undefined }));
    }
    if (formError) {
      setFormError(null);
    }
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextPassword = e.target.value;
    setPassword(nextPassword);
    if (fieldErrors.password) {
      setFieldErrors((prev) => ({ ...prev, password: undefined }));
    }
    if (formError) {
      setFormError(null);
    }
  };

  const handleForgotPasswordClick = () => {
    setFormError(null);
    if (onForgotPassword) {
      onForgotPassword();
      return;
    }
    void navigate('/forget-password');
  };

  const handleRequestAccessClick = () => {
    setFormError(null);
    if (onRequestAccess) {
      onRequestAccess();
      return;
    }
    void navigate('/request-access');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const errors = validateCredentials(email, password);
    if (errors.email || errors.password) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const credentials: SignInCredentials = {
        email: email.trim(),
        password,
      };

      if (onSubmit) {
        await onSubmit(credentials);
      } else {
        await signIn(credentials);
      }

      void navigate('/dashboard', { replace: true });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Unable to sign in. Please try again.';
      setFormError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-surface-auth overflow-x-hidden">
      {/* Left Illustration Panel: Hidden on mobile, 45% on desktop */}
      <div className="hidden md:flex md:w-[45%] flex-col justify-center items-center p-6 md:p-10 relative overflow-hidden bg-surface-auth">
        <div className="absolute top-[-60px] left-[-60px] w-[280px] h-[280px] rounded-full bg-white/10" />
        <div className="absolute bottom-[-40px] right-[-40px] w-[200px] h-[200px] rounded-full bg-white/[0.08]" />
        <img
          src={signinStudent}
          alt="Institution representative holding a tablet"
          className="max-w-[496px] w-full h-auto object-contain relative z-10"
        />
      </div>

      {/* Right Form Panel: Full width on mobile, 55% on desktop */}
      <div className="w-full md:w-[55%] flex flex-col justify-center items-center p-4 sm:p-6 md:p-9 bg-surface-auth min-h-screen md:min-h-auto">
        <Card
          bordered
          padding="lg"
          shadow="lg"
          className="w-full max-w-[590px] px-5 sm:px-7 md:px-[44px] py-7 sm:py-8 md:py-[40px] rounded-lg md:rounded-[20px] border-border-alt shadow-[0_16px_45px_rgba(35,45,63,0.12)]"
        >
          {/* Header */}
          <div className="mb-6 md:mb-[28px] text-center">
            <IdpBrandMark className="mb-3" />
            <h1 className="text-xl sm:text-2xl md:text-[24px] font-black text-ink m-0 leading-tight">
              Results Service Portal
            </h1>
          </div>

          {/* Form Error Alert */}
          {formError && (
            <div className="mb-4">
              <Alert variant="error" closeable={false}>
                {formError}
              </Alert>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate>
            <Input
              id="signin-email"
              name="email"
              type="email"
              label="Work email"
              value={email}
              onChange={handleEmailChange}
              placeholder="you@institution.edu"
              error={fieldErrors.email}
              disabled={isSubmitting}
              autoComplete="email"
            />

            <Input
              id="signin-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              label="Password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Enter password"
              error={fieldErrors.password}
              disabled={isSubmitting}
              autoComplete="current-password"
              containerClassName="mb-5"
              labelAction={
                <button
                  type="button"
                  onClick={handleForgotPasswordClick}
                  disabled={isSubmitting}
                  className="text-[12px] text-brand-primary bg-transparent border-none cursor-pointer font-bold p-0 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap hover:underline"
                >
                  Forgot password?
                </button>
              }
              endAdornment={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  disabled={isSubmitting}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="bg-transparent border-none cursor-pointer text-[11px] text-slate font-bold font-sans p-0 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap hover:text-ink"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              }
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isSubmitting}
              className="mb-4 py-[13px] rounded-[10px] font-black"
            >
              Sign in
            </Button>
          </form>

          {/* Request Access Link */}
          <div className="text-center text-[12px] text-slate">
            Don&apos;t have access?{' '}
            <button
              type="button"
              onClick={handleRequestAccessClick}
              disabled={isSubmitting}
              className="text-[12px] text-brand-primary bg-transparent border-none cursor-pointer font-bold p-0 disabled:cursor-not-allowed disabled:opacity-60 hover:underline"
            >
              Request access
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SignIn;
