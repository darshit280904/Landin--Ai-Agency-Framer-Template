// components/BentoItem.tsx
import React, { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

interface BentoItemCardProps {
  title: string;
  description: string;
  imageAlt: string;
  children: ReactNode; // For the image/visual content
  isNew?: boolean; // To display the 'NEW' badge
  linkText?: string; // For the CTA button/link
  linkHref?: string;
  ctaButton?: boolean; // Whether to show a primary CTA button
  className?: string; // For applying grid spans from the parent
}

// Renamed to BentoItemCard to match the common file name convention if you renamed the file
const BentoItemCard: React.FC<BentoItemCardProps> = ({
  title,
  description,
  imageAlt,
  children,
  isNew = false,
  linkText,
  linkHref = '#',
  ctaButton = false,
  className = '',
}) => {
  return (
    <div
      className={`relative p-0 rounded-xl overflow-hidden text-white transition-all duration-300 shadow-2xl
        bg-black border border-white/10 hover:border-blue-500/50
        ${className}
      `}
    >
      {/* Visual Header */}
      <div className="w-full h-48 flex items-center justify-center overflow-hidden bg-linear-to-br from-gray-900 to-black/80">
        <div className="absolute inset-0 z-0">{children}</div>
      </div>

      {/* Content Area */}
      <div className="p-6 z-10 pt-4">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="text-xl font-bold">{title}</h3>
          {isNew && (
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-600 text-white shadow-lg">
              NEW
            </span>
          )}
        </div>
        <p className="text-sm text-gray-400 mb-4">{description}</p>

        {/* Optional CTAs/Links */}
        {(ctaButton || linkText) && (
          <div className="flex items-center space-x-4 mt-4">
            {ctaButton && (
              <a
                href={linkHref}
                className="px-4 py-2 text-sm font-semibold rounded-full bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg"
              >
                Book an Appointment
              </a>
            )}
            {linkText && (
              <a
                href={linkHref}
                className={`text-sm font-medium ${ctaButton ? 'text-blue-400 hover:text-blue-300' : 'text-blue-500 hover:text-blue-400'} flex items-center`}
              >
                {linkText}
                <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BentoItemCard;