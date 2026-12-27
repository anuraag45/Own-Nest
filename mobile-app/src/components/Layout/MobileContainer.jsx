import React from 'react';

export default function MobileContainer({ children }) {
  return (
    <div className="min-h-screen bg-background-base flex justify-center selection:bg-accent selection:text-black">
      <div className="w-full max-w-lg min-h-screen bg-background-base flex flex-col relative border-x border-border/40 shadow-2xl">
        {children}
      </div>
    </div>
  );
}
