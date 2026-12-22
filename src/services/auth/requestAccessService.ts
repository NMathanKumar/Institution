/**
 * Request Access Service Boundary (MSP-346)
 *
 * Defines the independent payload contract and adapter boundary for
 * submitting institution access requests without coupling UI to backend APIs.
 */

export type InstitutionType = 'University' | 'College' | 'Language school' | 'Other';

export type ApplicantRange = 'Under 100' | '100–500' | '500–2,000' | '2,000–10,000' | '10,000+';

export type EnglishProficiencyBand = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'N/A';

export interface RequestAccessPayload {
  institutionName: string;
  institutionType: InstitutionType;
  country: string;
  fullName: string;
  jobTitle: string;
  email: string;
  telephone?: string;
  website?: string;
  applicantsPerYear?: ApplicantRange | '';
  englishRequirement?: EnglishProficiencyBand | '';
}

export type RequestAccessHandler = (payload: RequestAccessPayload) => Promise<void>;

/**
 * Default boundary when no backend adapter is wired.
 * Does not simulate real-world success or persist data locally.
 */
export const submitRequestAccess: RequestAccessHandler = async () => {
  throw new Error(
    'Access request submission service is not configured yet. Please contact IDP support directly.'
  );
};
