import React from 'react';
import {
  RequestAccess as RequestAccessComponent,
  type RequestAccessProps,
} from '@/components/auth/RequestAccess';

/**
 * RequestAccess Page (MSP-346)
 */
export const RequestAccess: React.FC<RequestAccessProps> = (props) => {
  return <RequestAccessComponent {...props} />;
};

export default RequestAccess;
