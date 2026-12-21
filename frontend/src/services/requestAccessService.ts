/**
 * Request Access Service
 *
 * Handles the submission of access requests.
 * Currently, the backend service is not configured, so submissions are not processed.
 */

export interface RequestAccessPayload {
  institutionName: string;
  institutionType: string;
  country: string;
  fullName: string;
  jobTitle: string;
  workEmail: string;
  businessPhoneNumber?: string;
}

export interface RequestAccessResponse {
  status: 'success' | 'pending' | 'error';
  message: string;
  requestId?: string;
}

/**
 * Submit an access request
 *
 * @param payload - The request access form data
 * @returns Promise<RequestAccessResponse>
 * @throws Error if the service is unavailable
 *
 * Note: Backend integration pending. Currently returns service unavailable error.
 */
export const submitAccessRequest = async (
  payload: RequestAccessPayload,
): Promise<RequestAccessResponse> => {
  // Check if the submission service API is available via environment variable
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  if (!apiBaseUrl) {
    throw new Error('Request access service is not currently available');
  }

  try {
    // Prepare the endpoint (placeholder - actual endpoint TBD)
    const endpoint = `${apiBaseUrl}/access-requests`;

    // Attempt to submit (will fail if backend is not configured)
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Service error: ${response.statusText}`);
    }

    const data = (await response.json()) as RequestAccessResponse;
    return data;
  } catch (error) {
    // Service is unavailable - throw to caller
    throw new Error('Request access service is not currently available');
  }
};

/**
 * Type for request access form data (re-export for convenience)
 */
export type { RequestAccessPayload as RequestAccessFormData };
