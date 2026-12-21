import { Amplify } from 'aws-amplify';

/**
 * AWS Amplify Configuration
 * 
 * Configures AWS Amplify for:
 * - AWS Cognito authentication
 * - AWS region
 * - Cognito user pool and client settings
 * 
 * Environment Variables Required:
 * - VITE_AWS_REGION: AWS region (e.g., 'us-east-1')
 * - VITE_AWS_COGNITO_USER_POOL_ID: Cognito User Pool ID
 * - VITE_AWS_COGNITO_CLIENT_ID: Cognito Client ID
 * - VITE_AWS_COGNITO_DOMAIN: Cognito domain for OAuth
 * 
 * Configuration happens automatically when this module is imported.
 * See src/main.tsx for import statement.
 */

const awsConfig = {
  Auth: {
    Cognito: {
      userPoolId: import.meta.env.VITE_AWS_COGNITO_USER_POOL_ID || '',
      userPoolClientId: import.meta.env.VITE_AWS_COGNITO_CLIENT_ID || '',
      region: import.meta.env.VITE_AWS_REGION || 'us-east-1',
      identityPoolId: import.meta.env.VITE_AWS_IDENTITY_POOL_ID,
      allowUnauthenticatedIdentities: false,
      oauth: {
        domain: import.meta.env.VITE_AWS_COGNITO_DOMAIN || '',
        scope: ['email', 'profile'],
        redirectSignIn: import.meta.env.VITE_COGNITO_REDIRECT_SIGN_IN || `${window.location.origin}/signin`,
        redirectSignOut: import.meta.env.VITE_COGNITO_REDIRECT_SIGN_OUT || `${window.location.origin}/signin`,
        responseType: 'code',
      },
    },
  },
};

/**
 * Initialize Amplify with configuration
 * 
 * This function should be called once at application startup.
 * It's called automatically when this module is imported in src/main.tsx.
 */
export const initializeAmplify = (): void => {
  try {
    Amplify.configure(awsConfig);
    console.log('✓ AWS Amplify configured successfully');
  } catch (error) {
    console.error('✗ AWS Amplify configuration failed:', error);
  }
};

// Auto-initialize on import
initializeAmplify();

export default awsConfig;
