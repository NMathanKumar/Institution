import { Amplify } from 'aws-amplify';

/**
 * AWS Amplify Configuration
 *
 * Configures AWS Amplify v6 for direct SDK Cognito User Pool authentication
 * using USER_SRP_AUTH (no Hosted UI OAuth redirect or client secret).
 */

const userPoolId = import.meta.env.VITE_AWS_COGNITO_USER_POOL_ID || '';
const userPoolClientId = import.meta.env.VITE_AWS_COGNITO_CLIENT_ID || '';
const region = import.meta.env.VITE_AWS_REGION || 'ap-southeast-1';

const PLACEHOLDER_VALUES = new Set([
  '',
  'not_configured',
  'us-east-1_xxxxxxxxxxxx',
  'us-east-1_test_pool',
  '1234567890abcdefghijklmnop',
  'test_client_id',
]);

export function isCognitoConfigured(): boolean {
  return !PLACEHOLDER_VALUES.has(userPoolId) && !PLACEHOLDER_VALUES.has(userPoolClientId);
}

const awsConfig = {
  Auth: {
    Cognito: {
      region,
      userPoolId,
      userPoolClientId,
    },
  },
};

/**
 * Initialize Amplify with Cognito configuration once at application startup.
 */
export const initializeAmplify = (): void => {
  if (!isCognitoConfigured()) {
    return;
  }
  Amplify.configure(awsConfig);
};

export default awsConfig;
