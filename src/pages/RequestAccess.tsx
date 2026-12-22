import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Dropdown, Input } from '@/components/common';
import IdpBrandMark from '@/components/IdpBrandMark';
import { submitAccessRequest } from '@/services/requestAccessService';
import signinStudent from '@assets/idp-signin-student.png';

/**
 * RequestAccess Component (MSP-346)
 *
 * Allows new users to request access to the Institution Results Service Portal.
 * Form validates all required fields and provides clear feedback.
 * Service unavailable message shown on submission as backend is not configured.
 */

export interface RequestAccessFormData {
  institutionName: string;
  institutionType: string;
  country: string;
  fullName: string;
  jobTitle: string;
  workEmail: string;
  businessPhoneNumber?: string;
}

type FieldErrors = Partial<Record<keyof RequestAccessFormData, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INSTITUTION_TYPES = [
  { value: 'school', label: 'School' },
  { value: 'college', label: 'College' },
  { value: 'university', label: 'University' },
  { value: 'testing-centre', label: 'Testing Centre' },
  { value: 'other', label: 'Other' },
];

const COUNTRIES = [
  { value: 'uk', label: 'United Kingdom' },
  { value: 'us', label: 'United States' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'nz', label: 'New Zealand' },
  { value: 'other', label: 'Other' },
];

function validateForm(data: Partial<RequestAccessFormData>): FieldErrors {
  const errors: FieldErrors = {};

  if (!data.institutionName?.trim()) {
    errors.institutionName = 'Institution name is required';
  }

  if (!data.institutionType?.trim()) {
    errors.institutionType = 'Institution type is required';
  }

  if (!data.country?.trim()) {
    errors.country = 'Country is required';
  }

  if (!data.fullName?.trim()) {
    errors.fullName = 'Full name is required';
  }

  if (!data.jobTitle?.trim()) {
    errors.jobTitle = 'Job title is required';
  }

  const trimmedEmail = data.workEmail?.trim() || '';
  if (!trimmedEmail) {
    errors.workEmail = 'Work email is required';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.workEmail = 'Please enter a valid work email address';
  }

  return errors;
}

export const RequestAccess: React.FC = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<RequestAccessFormData>({
    institutionName: '',
    institutionType: '',
    country: '',
    fullName: '',
    jobTitle: '',
    workEmail: '',
    businessPhoneNumber: '',
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'unavailable'>('idle');

  const handleFieldChange =
    (field: keyof RequestAccessFormData) =>
    (value: string | React.ChangeEvent<HTMLInputElement>) => {
      const newValue = typeof value === 'string' ? value : value.target.value;
      setFormData((prev) => ({ ...prev, [field]: newValue }));

      // Clear field-specific error when user starts typing
      if (fieldErrors[field]) {
        setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
      }

      // Clear submission status when user edits form
      if (submissionStatus === 'unavailable') {
        setSubmissionStatus('idle');
      }
    };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmissionStatus('idle');

    // Validate form
    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      // Attempt submission to service (which will return unavailable message)
      await submitAccessRequest(formData);
    } catch {
      // Service is unavailable, show message
      setSubmissionStatus('unavailable');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignInClick = () => {
    void navigate('/signin');
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-surface-auth overflow-x-hidden">
      {/* Left Illustration Panel: Hidden on mobile, 45% on desktop */}
      <div className="hidden md:flex md:w-[45%] flex-col justify-center items-center p-6 md:p-10 relative overflow-hidden bg-surface-auth">
        <div className="absolute top-[-60px] left-[-60px] w-[280px] h-[280px] rounded-full bg-white/10" />
        <div className="absolute bottom-[-40px] right-[-40px] w-[200px] h-[200px] rounded-full bg-white/[0.08]" />
        <img
          src={signinStudent}
          alt=""
          aria-hidden="true"
          role="presentation"
          className="max-w-[496px] w-full h-auto object-contain relative z-10"
        />
      </div>

      {/* Right Form Panel: Full width on mobile, 55% on desktop */}
      <div className="w-full md:w-[55%] flex flex-col justify-center items-center p-4 sm:p-6 md:p-9 bg-surface-auth min-h-screen md:min-h-auto overflow-y-auto">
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
              Request Access
            </h1>
            <p className="text-xs sm:text-sm text-slate mt-2 m-0">
              Join the Institution Results Service Portal
            </p>
          </div>

          {/* Service Unavailable Alert */}
          {submissionStatus === 'unavailable' && (
            <div className="mb-4">
              <Alert variant="info" role="status">
                <strong>Service Not Available</strong>
                <br />
                <span>The access request service is not currently available</span>. Your form data has been
                preserved. Please try again later or contact support.
              </Alert>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate>
            {/* Institution Name */}
            <Input
              id="request-access-institution-name"
              name="institutionName"
              type="text"
              label="Institution name"
              value={formData.institutionName}
              onChange={handleFieldChange('institutionName')}
              placeholder="e.g. Example Academy"
              error={fieldErrors.institutionName}
              disabled={isSubmitting}
              required
            />

            {/* Institution Type */}
            <Dropdown
              id="request-access-institution-type"
              name="institutionType"
              label="Institution type"
              options={INSTITUTION_TYPES}
              value={formData.institutionType}
              onChange={handleFieldChange('institutionType')}
              placeholder="Select institution type"
              error={fieldErrors.institutionType}
              disabled={isSubmitting}
              required
            />

            {/* Country */}
            <Dropdown
              id="request-access-country"
              name="country"
              label="Country"
              options={COUNTRIES}
              value={formData.country}
              onChange={handleFieldChange('country')}
              placeholder="Select country"
              error={fieldErrors.country}
              disabled={isSubmitting}
              required
            />

            {/* Full Name */}
            <Input
              id="request-access-full-name"
              name="fullName"
              type="text"
              label="Full name"
              value={formData.fullName}
              onChange={handleFieldChange('fullName')}
              placeholder="e.g. John Smith"
              error={fieldErrors.fullName}
              disabled={isSubmitting}
              required
            />

            {/* Job Title */}
            <Input
              id="request-access-job-title"
              name="jobTitle"
              type="text"
              label="Job title"
              value={formData.jobTitle}
              onChange={handleFieldChange('jobTitle')}
              placeholder="e.g. Head of Examinations"
              error={fieldErrors.jobTitle}
              disabled={isSubmitting}
              required
            />

            {/* Work Email */}
            <Input
              id="request-access-work-email"
              name="workEmail"
              type="email"
              label="Work email"
              value={formData.workEmail}
              onChange={handleFieldChange('workEmail')}
              placeholder="you@institution.edu"
              error={fieldErrors.workEmail}
              disabled={isSubmitting}
              autoComplete="email"
              required
            />

            {/* Business Telephone Number (Optional) */}
            <Input
              id="request-access-business-phone"
              name="businessPhoneNumber"
              type="tel"
              label="Business telephone number"
              value={formData.businessPhoneNumber}
              onChange={handleFieldChange('businessPhoneNumber')}
              placeholder="+44 (0)123 456 7890"
              disabled={isSubmitting}
              containerClassName="mb-6"
              helperText="Optional. We may use this to verify your request."
            />

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              isLoading={isSubmitting}
              className="mb-4 py-[13px] rounded-[10px] font-black"
              disabled={isSubmitting}
            >
              Request access
            </Button>
          </form>

          {/* Sign In Link */}
          <div className="text-center text-[12px] text-slate">
            Already have access?{' '}
            <button
              type="button"
              onClick={handleSignInClick}
              disabled={isSubmitting}
              className="text-[12px] text-brand-primary bg-transparent border-none cursor-pointer font-bold p-0 disabled:cursor-not-allowed disabled:opacity-60 hover:underline"
            >
              Sign in
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default RequestAccess;
