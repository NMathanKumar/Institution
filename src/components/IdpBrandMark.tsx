import React from 'react';
import idpLogo from '@assets/idp-english-test-brand-logo.png';

export interface IdpBrandMarkProps {
  className?: string;
}

/**
 * Shared IDP English Test brand logo used on authentication pages.
 * Uses transparent 4-petal lockup PNG (swap import directly to Figma SVG once supplied).
 */
export const IdpBrandMark: React.FC<IdpBrandMarkProps> = ({ className = '' }) => {
  return (
    <div className={`inline-flex items-center justify-center ${className}`.trim()}>
      <img
        src={idpLogo}
        alt="IDP English Test"
        aria-label="IDP"
        className="h-9 w-auto max-w-full object-contain block"
      />
    </div>
  );
};

export default IdpBrandMark;
