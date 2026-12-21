import React from 'react';

import { SignIn as SignInComponent, type SignInProps } from '@/components/auth/SignIn';

/**
 * SignIn Page (MSP-345)
 */

export const SignIn: React.FC<SignInProps> = (props) => {
  return <SignInComponent {...props} />;
};

export default SignIn;
