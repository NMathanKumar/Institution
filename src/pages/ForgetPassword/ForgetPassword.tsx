import React from 'react';
import {
  ForgetPassword as ForgetPasswordComponent,
  type ForgetPasswordProps,
} from '@/components/auth/ForgetPassword';

/**
 * ForgetPassword Page
 */
export const ForgetPassword: React.FC<ForgetPasswordProps> = (props) => {
  return <ForgetPasswordComponent {...props} />;
};

export default ForgetPassword;
