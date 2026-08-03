
import React from 'react';
import { LockIcon } from './Icons';

interface LockedContentProps {
  children: React.ReactNode;
  isLocked: boolean;
  message?: string;
}

const LockedContent: React.FC<LockedContentProps> = ({ children, isLocked, message = "Purchase a higher tier to unlock" }) => {
  if (!isLocked) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      <div className="blur-sm select-none opacity-40">{children}</div>
      <div className="absolute inset-0 bg-[#131211]/85 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 rounded-2xl border border-[#2e2a25]">
        <LockIcon className="w-10 h-10 text-[#da684a] mb-2" />
        <p className="font-serif font-bold text-[#f4efe6] text-sm">{message}</p>
      </div>
    </div>
  );
};

export default LockedContent;
