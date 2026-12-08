import type { SVGProps } from 'react';

/**
 * Editorial split-serif monogram matching the RK & Associates visual identity.
 */
export function FirmMonogram({ className = 'w-10 h-10', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <text
        x="11"
        y="46"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="40"
        fontWeight="700"
        fill="currentColor"
      >
        R
      </text>
      <text
        x="29"
        y="46"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="40"
        fontWeight="700"
        fill="#B89047"
      >
        K
      </text>
    </svg>
  );
}
