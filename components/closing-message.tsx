'use client';

import { useEffect, useState } from 'react';

export function ClosingMessage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="py-20 px-4">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        {/* Main message */}
        <div className="space-y-6 animate-in fade-in duration-1000">
          <h2 className="text-3xl md:text-5xl font-light text-foreground leading-relaxed">
            May this day be filled with{' '}
            <span className="text-primary font-medium">happiness, laughter,</span> and all the{' '}
            <span className="text-primary font-medium">wonderful things</span> you deserve.
          </h2>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Thank you for being an amazing person and bringing so much joy to those around you. 
            Your kindness, warmth, and beautiful spirit make every day brighter.
          </p>
        </div>

        {/* Decorative elements */}
        <div className="flex items-center justify-center gap-4 py-8">
          <div className="text-3xl animate-bounce" style={{ animationDelay: '0s' }}>🎂</div>
          <div className="text-3xl animate-bounce" style={{ animationDelay: '0.2s' }}>✨</div>
          <div className="text-3xl animate-bounce" style={{ animationDelay: '0.4s' }}>🎉</div>
        </div>

        {/* Signature */}
        <div className="pt-8 space-y-3 border-t border-primary/20">
          <p className="text-muted-foreground italic">
            &quot;On your special day, I wish you every happiness and many more to come.&quot;
          </p>
          <p className="text-foreground font-light text-lg">
            With Love 💕
          </p>
        </div>
      </div>
    </div>
  );
}
