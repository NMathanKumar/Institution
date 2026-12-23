import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button, Card, Icon, Input } from '@/components/common';
import IdpBrandMark from '@/components/IdpBrandMark';
import { authResetPassword } from '@/services/auth/authService';
import signinStudent from '@assets/idp-signin-student.png';

export interface ForgetPasswordProps {
  onSubmit?: (email: string) => Promise<void>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(email: string): string | undefined {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Work email is required';
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid work email address';
  }
  return undefined;
}

/**
 * ForgetPassword Component
 *
 * Institution Portal password recovery page matching the Sign In layout and
 * Institution design system. Submission is decoupled behind onSubmit / authResetPassword.
 */
export const ForgetPassword: React.FC<ForgetPasswordProps> = ({ onSubmit }) => {
  const [email, setEmail] = useState('');
  const [fieldError, setFieldError] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (fieldError) {
      setFieldError(undefined);
    }
    if (formError) {
      setFormError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const validationError = validateEmail(email);
    if (validationError) {
      setFieldError(validationError);
      return;
    }

    setFieldError(undefined);
    setIsSubmitting(true);

    try {
      const trimmedEmail = email.trim();
      if (onSubmit) {
        await onSubmit(trimmedEmail);
      } else {
        await authResetPassword(trimmedEmail);
      }
      setIsSent(true);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to send reset instructions. Please try again.';
      setFormError(message);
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
          <div className="mb-6 text-center">
            <IdpBrandMark className="mb-3" />
            <h1 className="text-xl sm:text-2xl md:text-[24px] font-black text-ink m-0 leading-tight">
              Results Service Portal
            </h1>
          </div>

          {!isSent && (
            <div className="mb-5">
              <h2 className="text-lg font-bold text-ink mb-1 m-0 leading-tight">
                Reset your password
              </h2>
              <p className="text-xs sm:text-[13px] text-slate m-0 leading-relaxed">
                Enter your work email and we&apos;ll send you a reset link.
              </p>
            </div>
          )}

          {formError && (
            <div className="mb-4">
              <Alert variant="error" closeable={false}>
                {formError}
              </Alert>
            </div>
          )}

          {isSent ? (
            <div className="text-center pt-1" role="status">
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-full bg-surface-brand border border-brand-primary/20 flex items-center justify-center mx-auto mb-4 text-brand-primary"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </div>

              <h2 className="text-base sm:text-[17px] font-bold text-ink mb-2 m-0 leading-tight">
                Check your inbox
              </h2>
              <p className="text-xs sm:text-[13px] text-slate leading-relaxed max-w-[390px] mx-auto mb-6">
                A reset link has been sent to{' '}
                <strong className="font-semibold text-ink">{email.trim()}</strong>. Check your spam
                folder if it doesn&apos;t arrive within a few minutes.
              </p>

              <Link
                to="/signin"
                className="inline-flex items-center justify-center gap-1 text-xs text-slate font-semibold no-underline hover:text-ink transition-colors"
              >
                <Icon name="arrow_back" size={14} tone="inherit" />
                <span>Back to sign in</span>
              </Link>
            </div>
          ) : (
            <>
              <form onSubmit={handleSubmit} noValidate>
                <Input
                  id="forget-password-email"
                  name="email"
                  type="email"
                  label="Work email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="you@institution.edu"
                  error={fieldError}
                  disabled={isSubmitting}
                  autoComplete="email"
                  containerClassName="mb-5"
                />

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  isLoading={isSubmitting}
                  className="mb-4 py-[13px] rounded-[10px] font-black"
                >
                  Send reset link
                </Button>
              </form>

              <div className="text-center">
                <Link
                  to="/signin"
                  className="inline-flex items-center justify-center gap-1 text-xs text-slate font-semibold no-underline hover:text-ink transition-colors"
                >
                  <Icon name="arrow_back" size={14} tone="inherit" />
                  <span>Back to sign in</span>
                </Link>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ForgetPassword;
