import React from 'react';
import idpLogo from '@assets/idp-logo.png';

export interface IdpBrandMarkProps {
  className?: string;
}

/**
 * Shared IDP brand logo image used on authentication pages.
 * Uses mix-blend-multiply so the logo background blends seamlessly with light surfaces.
 */
export const IdpBrandMark: React.FC<IdpBrandMarkProps> = ({ className = '' }) => {
  return (
    <div className={`inline-flex items-center justify-center ${className}`.trim()}>
      <img
        src={idpLogo}
        alt="IDP"
        aria-label="IDP"
        className="h-9 w-auto object-contain block mix-blend-multiply"
      />
    </div>
  );
};

export default IdpBrandMark;
