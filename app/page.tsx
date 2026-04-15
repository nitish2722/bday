'use client';

import { useState, useEffect } from 'react';
import { PasswordGate } from '@/components/password-gate';
import { BirthdayHeader } from '@/components/birthday-header';
import { MediaGallery } from '@/components/media-gallery';
import { JourneySection } from '@/components/journey-section';

import { ClosingMessage } from '@/components/closing-message';

const CORRECT_PASSWORD = '2016';

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if already unlocked in this session
    const wasUnlocked = localStorage.getItem('birthday-unlocked') === 'true';
    if (wasUnlocked) {
      setIsUnlocked(true);
    }
  }, []);

  if (!mounted) {
    return null;
  }

  if (!isUnlocked) {
    return <PasswordGate onUnlock={() => setIsUnlocked(true)} correctPassword={CORRECT_PASSWORD} />;
  }

  return (
    <main className="bg-background min-h-screen">
      {/* Confetti animation on load */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `-10px`,
              opacity: Math.random() * 0.6 + 0.3,
              animation: `fall ${Math.random() * 3 + 2}s linear infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            {['🎉', '🎊', '🎈', '✨', '💕'][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>

      {/* Header */}
      <BirthdayHeader />

      {/* Media Gallery with Real Images & Videos */}
      <MediaGallery />

      {/* Our Journey Together */}
      <JourneySection />

      {/* Closing Message */}
      <ClosingMessage />

      {/* Footer */}
      <footer className="bg-primary/5 border-t border-primary/10 py-8 px-4 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            Made with 💕 to celebrate Swara&apos;s special day
          </p>
        </div>
      </footer>
    </main>
  );
}
