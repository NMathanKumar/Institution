import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Dropdown, Input, type Option } from '@/components/common';
import IdpBrandMark from '@/components/IdpBrandMark';
import {
  type ApplicantRange,
  type EnglishProficiencyBand,
  type InstitutionType,
  type RequestAccessHandler,
  type RequestAccessPayload,
  submitRequestAccess,
} from '@/services/auth/requestAccessService';
import signupStudent from '@assets/idp-signup-student.png';

export interface RequestAccessProps {
  onSubmit?: RequestAccessHandler;
}

interface FieldErrors {
  institutionName?: string;
  institutionType?: string;
  country?: string;
  fullName?: string;
  jobTitle?: string;
  email?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INSTITUTION_TYPE_OPTIONS: Option[] = [
  { label: 'University', value: 'University' },
  { label: 'College', value: 'College' },
  { label: 'Language school', value: 'Language school' },
  { label: 'Other', value: 'Other' },
];

const COUNTRY_OPTIONS: Option[] = [
  { label: 'Australia', value: 'Australia' },
  { label: 'United Kingdom', value: 'United Kingdom' },
  { label: 'Canada', value: 'Canada' },
  { label: 'United States', value: 'United States' },
  { label: 'New Zealand', value: 'New Zealand' },
  { label: 'Other', value: 'Other' },
];

const APPLICANT_RANGE_OPTIONS: Option[] = [
  { label: 'Under 100', value: 'Under 100' },
  { label: '100–500', value: '100–500' },
  { label: '500–2,000', value: '500–2,000' },
  { label: '2,000–10,000', value: '2,000–10,000' },
  { label: '10,000+', value: '10,000+' },
];

const ENGLISH_BANDS: EnglishProficiencyBand[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'N/A'];

function validateForm(values: {
  institutionName: string;
  institutionType: string;
  country: string;
  fullName: string;
  jobTitle: string;
  email: string;
}): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.institutionName.trim()) {
    errors.institutionName = 'Institution name is required';
  }
  if (!values.institutionType) {
    errors.institutionType = 'Institution type is required';
  }
  if (!values.country) {
    errors.country = 'Country is required';
  }
  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required';
  }
  if (!values.jobTitle.trim()) {
    errors.jobTitle = 'Job title is required';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Work email is required';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid work email address';
  }

  return errors;
}

/**
 * RequestAccess Component (MSP-346)
 *
 * Allows external institutions to request portal access for IDP manual review.
 * Submission is decoupled behind an adapter/callback with no local persistence.
 */
export const RequestAccess: React.FC<RequestAccessProps> = ({ onSubmit }) => {
  const navigate = useNavigate();

  const [institutionName, setInstitutionName] = useState('');
  const [institutionType, setInstitutionType] = useState('');
  const [country, setCountry] = useState('');
  const [fullName, setFullName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [website, setWebsite] = useState('');
  const [applicantsPerYear, setApplicantsPerYear] = useState('');
  const [englishRequirement, setEnglishRequirement] = useState<EnglishProficiencyBand | ''>('');

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const clearFieldError = (field: keyof FieldErrors) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formError) {
      setFormError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    const errors = validateForm({
      institutionName,
      institutionType,
      country,
      fullName,
      jobTitle,
      email,
    });

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const payload: RequestAccessPayload = {
        institutionName: institutionName.trim(),
        institutionType: institutionType as InstitutionType,
        country,
        fullName: fullName.trim(),
        jobTitle: jobTitle.trim(),
        email: email.trim(),
        telephone: telephone.trim() || undefined,
        website: website.trim() || undefined,
        applicantsPerYear: (applicantsPerYear as ApplicantRange) || undefined,
        englishRequirement: englishRequirement || undefined,
      };

      const handler = onSubmit ?? submitRequestAccess;
      await handler(payload);
      setIsSubmitted(true);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to submit your access request. Please try again.';
      setFormError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-surface-auth py-5 sm:py-7 md:py-8 px-4 sm:px-6 md:px-10 flex justify-center items-start">
      <div className="w-full max-w-[1160px] flex flex-col md:flex-row items-center md:items-start justify-center gap-8 md:gap-12">
        {/* Left Intro & Illustration Panel */}
        <div className="hidden md:flex md:w-[44%] md:pt-20 flex-col items-center">
          <div className="w-full max-w-[420px] flex flex-col items-start">
            <IdpBrandMark className="mb-5" />

            <img
              src={signupStudent}
              alt="Institution representative holding a notebook"
              className="w-full h-auto object-contain mb-6"
            />

            <h2 className="text-[22px] font-black text-ink mb-2 m-0 leading-tight">
              Get Started with Results Verification
            </h2>
            <p className="text-sm text-slate leading-relaxed m-0">
              Tell us about your institution. We&apos;ll review and send your Results Service Portal
              invitation within 3 business days.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="w-full md:w-[56%] flex flex-col items-center">
          <div className="md:hidden mb-4 text-center">
            <IdpBrandMark />
          </div>

          <Card
            bordered
            padding="lg"
            shadow="lg"
            className="w-full max-w-[590px] px-5 sm:px-7 md:px-[36px] py-5 sm:py-6 md:py-[28px] rounded-lg md:rounded-[20px] border-border-alt shadow-[0_16px_45px_rgba(35,45,63,0.12)]"
          >
            {isSubmitted ? (
              <div className="space-y-5">
                <div className="text-center">
                  <h1 className="text-xl sm:text-2xl font-black text-ink mb-2 m-0 leading-tight">
                    Access request submitted
                  </h1>
                  <p className="text-sm text-slate m-0">
                    Thank you for registering your institution&apos;s interest in the Results
                    Service Portal.
                  </p>
                </div>

                <Alert variant="success" title="Pending IDP review" closeable={false}>
                  We&apos;ll review your institution details and send your Results Service Portal
                  invitation within 3 business days.
                </Alert>

                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => navigate('/signin')}
                  className="py-[13px] rounded-[10px] font-black"
                >
                  Return to sign in
                </Button>
              </div>
            ) : (
              <>
                <div className="mb-4">
                  <h1
                    className="text-xl sm:text-2xl md:text-[22px] font-bold text-ink mb-1 m-0 leading-tight"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Sign up to verify results
                  </h1>
                  <p className="text-xs text-slate m-0">* Mandatory fields</p>
                </div>

                {formError && (
                  <div className="mb-3">
                    <Alert variant="error" closeable={false}>
                      {formError}
                    </Alert>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  <Input
                    id="request-institution-name"
                    name="institutionName"
                    label="Institution name"
                    required
                    value={institutionName}
                    onChange={(e) => {
                      setInstitutionName(e.target.value);
                      clearFieldError('institutionName');
                    }}
                    placeholder="e.g. University of Sydney"
                    error={fieldErrors.institutionName}
                    disabled={isSubmitting}
                    containerClassName="mb-3"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                    <Dropdown
                      id="request-institution-type"
                      name="institutionType"
                      label="Institution type"
                      required
                      placeholder="Select type"
                      options={INSTITUTION_TYPE_OPTIONS}
                      value={institutionType}
                      onChange={(value) => {
                        setInstitutionType(value);
                        clearFieldError('institutionType');
                      }}
                      error={fieldErrors.institutionType}
                      disabled={isSubmitting}
                      containerClassName="mb-3"
                    />

                    <Dropdown
                      id="request-country"
                      name="country"
                      label="Country"
                      required
                      placeholder="Select country"
                      options={COUNTRY_OPTIONS}
                      value={country}
                      onChange={(value) => {
                        setCountry(value);
                        clearFieldError('country');
                      }}
                      error={fieldErrors.country}
                      disabled={isSubmitting}
                      containerClassName="mb-3"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                    <Input
                      id="request-full-name"
                      name="fullName"
                      label="Full name"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        clearFieldError('fullName');
                      }}
                      placeholder="Full name"
                      error={fieldErrors.fullName}
                      disabled={isSubmitting}
                      autoComplete="name"
                      containerClassName="mb-3"
                    />

                    <Input
                      id="request-job-title"
                      name="jobTitle"
                      label="Job title"
                      required
                      value={jobTitle}
                      onChange={(e) => {
                        setJobTitle(e.target.value);
                        clearFieldError('jobTitle');
                      }}
                      placeholder="e.g. Admissions Officer"
                      error={fieldErrors.jobTitle}
                      disabled={isSubmitting}
                      autoComplete="organization-title"
                      containerClassName="mb-3"
                    />
                  </div>

                  <Input
                    id="request-email"
                    name="email"
                    type="email"
                    label="Work email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearFieldError('email');
                    }}
                    placeholder="you@institution.edu"
                    error={fieldErrors.email}
                    disabled={isSubmitting}
                    autoComplete="email"
                    containerClassName="mb-3"
                  />

                  <Input
                    id="request-telephone"
                    name="telephone"
                    type="tel"
                    label="Business telephone number"
                    value={telephone}
                    onChange={(e) => setTelephone(e.target.value)}
                    placeholder="+61 3 9000 0000"
                    disabled={isSubmitting}
                    autoComplete="tel"
                    containerClassName="mb-3"
                  />

                  <Input
                    id="request-website"
                    name="website"
                    type="url"
                    label="Website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://www.institution.edu"
                    disabled={isSubmitting}
                    autoComplete="url"
                    containerClassName="mb-3"
                  />

                  <Dropdown
                    id="request-applicants-per-year"
                    name="applicantsPerYear"
                    label="Approx. international applicants per year"
                    placeholder="Select range"
                    options={APPLICANT_RANGE_OPTIONS}
                    value={applicantsPerYear}
                    onChange={setApplicantsPerYear}
                    disabled={isSubmitting}
                    containerClassName="mb-3"
                  />

                  <div className="mb-5">
                    <div className="font-['Inter'] text-xs font-bold uppercase tracking-[0.66px] text-slate mb-0.5">
                      English proficiency requirement
                    </div>
                    <p className="text-xs text-slate mb-2.5">Minimum band required for admission</p>
                    <div
                      role="group"
                      aria-label="English proficiency requirement"
                      className="flex flex-wrap gap-2"
                    >
                      {ENGLISH_BANDS.map((band) => {
                        const isSelected = englishRequirement === band;
                        return (
                          <button
                            key={band}
                            type="button"
                            disabled={isSubmitting}
                            aria-pressed={isSelected}
                            onClick={() =>
                              setEnglishRequirement((prev) => (prev === band ? '' : band))
                            }
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border border-solid transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                              isSelected
                                ? 'bg-[#00A859] text-white border-[#00A859]'
                                : 'bg-white text-ink border-border-default hover:border-[#00A859]'
                            }`}
                          >
                            {band}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    isLoading={isSubmitting}
                    className="mb-4 py-[13px] rounded-[10px] font-black"
                  >
                    Submit registration
                  </Button>
                </form>

                <div className="text-center text-[12px] text-slate">
                  Already have an account?{' '}
                  <Link
                    to="/signin"
                    className="text-brand-primary font-bold no-underline hover:underline"
                  >
                    Sign in here
                  </Link>
                </div>
              </>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RequestAccess;
