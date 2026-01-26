import React from 'react';

interface ButtonProps {
  variant: 'figma' | 'github' | 'notion';
  onClick?: () => void;
  icon?: React.ReactNode;
}

export const ActionButton: React.FC<ButtonProps & { children: React.ReactNode }> = ({
  variant,
  onClick,
  icon,
  children,
}) => {
  const variants = {
    figma: 'bg-[#0A84FF] text-white hover:bg-blue-600',
    github: 'bg-[#1D1D1F] text-white hover:bg-[#2d2d2f]',
    notion: 'bg-[#F5F5F7] text-black hover:bg-[#e5e5e7]',
  };

  return (
    <button
      onClick={onClick}
      className={`
        w-[135px] h-[40px] rounded-full
        flex items-center justify-center gap-2
        font-semibold text-sm
        transition-colors duration-200
        ${variants[variant]}
      `}
    >
      {icon && <span className="text-base">{icon}</span>}
      {children}
    </button>
  );
};
