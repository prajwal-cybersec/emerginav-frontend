import React from 'react';

export interface CartoonProps {
  category: string;
  className?: string;
}

export const CategoryCartoon: React.FC<CartoonProps> = ({ category, className = "w-14 h-14" }) => {
  switch (category.toLowerCase()) {
    case 'police':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cartoon Police Officer Cap & Badge */}
          <rect x="8" y="24" width="48" height="12" rx="6" fill="#1D4ED8" />
          <path d="M14 24C14 14 22 8 32 8C42 8 50 14 50 24H14Z" fill="#2563EB" />
          <ellipse cx="32" cy="38" rx="26" ry="6" fill="#1E293B" />
          <path d="M32 14L35 20L41 21L37 25L38 31L32 28L26 31L27 25L23 21L29 20L32 14Z" fill="#F59E0B" stroke="#FBBF24" strokeWidth="1.5" />
          <circle cx="32" cy="22" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'medical':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cartoon Cute Ambulance / First Aid Kit */}
          <rect x="8" y="14" width="48" height="36" rx="10" fill="#EF4444" stroke="#DC2626" strokeWidth="2" />
          <rect x="14" y="20" width="36" height="24" rx="6" fill="#FFFFFF" />
          <path d="M32 24V40M24 32H40" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
          <circle cx="20" cy="50" r="4" fill="#1E293B" />
          <circle cx="44" cy="50" r="4" fill="#1E293B" />
        </svg>
      );

    case 'cybercrime':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cartoon Friendly Cyber Shield Robot */}
          <rect x="12" y="16" width="40" height="32" rx="8" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <rect x="18" y="22" width="28" height="20" rx="4" fill="#0F172A" />
          <circle cx="26" cy="32" r="3" fill="#38BDF8" />
          <circle cx="38" cy="32" r="3" fill="#38BDF8" />
          <path d="M28 38H36" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <path d="M32 6V16M32 6L28 10M32 6L36 10" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'women safety':
    case 'women_helpline':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cartoon Guardian Lotus Shield */}
          <path d="M32 8L52 16V32C52 44 32 56 32 56C32 56 12 44 12 32V16L32 8Z" fill="#9333EA" stroke="#7E22CE" strokeWidth="2" />
          <path d="M32 20C27 26 24 30 24 35C24 40 27.5 43.5 32 43.5C36.5 43.5 40 40 40 35C40 30 37 26 32 20Z" fill="#F472B6" />
          <circle cx="32" cy="32" r="4" fill="#FFFFFF" />
        </svg>
      );

    case 'disaster':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cartoon Rescue Lifebuoy & Storm Cloud */}
          <circle cx="32" cy="32" r="20" fill="#EA580C" stroke="#C2410C" strokeWidth="2" />
          <circle cx="32" cy="32" r="10" fill="#FFFFFF" />
          <rect x="28" y="10" width="8" height="6" fill="#FFFFFF" />
          <rect x="28" y="48" width="8" height="6" fill="#FFFFFF" />
          <rect x="10" y="28" width="6" height="8" fill="#FFFFFF" />
          <rect x="48" y="28" width="6" height="8" fill="#FFFFFF" />
        </svg>
      );

    case 'mental health':
    case 'mental_health':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cartoon Smiling Brain & Warm Heart */}
          <path d="M32 16C24 10 14 16 14 26C14 38 32 50 32 50C32 50 50 38 50 26C50 16 40 10 32 16Z" fill="#0D9488" stroke="#0F766E" strokeWidth="2" />
          <circle cx="25" cy="26" r="2.5" fill="#FFFFFF" />
          <circle cx="39" cy="26" r="2.5" fill="#FFFFFF" />
          <path d="M26 33C28 36 36 36 38 33" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="20" cy="30" r="2" fill="#F472B6" opacity="0.6" />
          <circle cx="44" cy="30" r="2" fill="#F472B6" opacity="0.6" />
        </svg>
      );

    case 'fire':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cartoon Friendly Fire Flame Hero */}
          <path d="M32 8C32 8 44 20 44 34C44 45 38.6 52 32 52C25.4 52 20 45 20 34C20 25 27 16 32 8Z" fill="#D97706" stroke="#B45309" strokeWidth="2" />
          <path d="M32 20C32 20 40 28 40 36C40 43 36.4 47 32 47C27.6 47 24 43 24 36C24 29 29 24 32 20Z" fill="#F59E0B" />
          <circle cx="27" cy="34" r="2.5" fill="#1E293B" />
          <circle cx="37" cy="34" r="2.5" fill="#1E293B" />
          <path d="M28 40C30 42 34 42 36 40" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'child safety':
    case 'child_abuse':
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cartoon Cute Teddy Bear Shield */}
          <circle cx="20" cy="18" r="8" fill="#16A34A" />
          <circle cx="44" cy="18" r="8" fill="#16A34A" />
          <circle cx="32" cy="34" r="20" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
          <circle cx="32" cy="36" r="10" fill="#DCFCE7" />
          <circle cx="26" cy="30" r="2.5" fill="#1E293B" />
          <circle cx="38" cy="30" r="2.5" fill="#1E293B" />
          <ellipse cx="32" cy="35" rx="3" ry="2" fill="#15803D" />
          <path d="M30 38C31 40 33 40 34 38" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="24" fill="#3B82F6" />
          <path d="M32 18V36M32 44H32.02" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
};

export default CategoryCartoon;
