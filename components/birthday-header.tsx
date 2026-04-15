'use client';

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const TYPING_LINES = [
  'Celebrating your smile, your warmth, and your spark.',
  'A page full of memories for the birthday girl.',
  'One more year of you making life brighter.',
];

export function BirthdayHeader() {
  const [mounted, setMounted] = useState(false);
  const [activeLineIndex, setActiveLineIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    const currentLine = TYPING_LINES[activeLineIndex];
    const lineFullyTyped = typedText === currentLine;
    const lineFullyDeleted = typedText.length === 0;
    const delay = lineFullyTyped ? 1600 : isDeleting ? 45 : 80;

    const timer = window.setTimeout(() => {
      if (!isDeleting && lineFullyTyped) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && lineFullyDeleted) {
        setIsDeleting(false);
        setActiveLineIndex((currentIndex) => (currentIndex + 1) % TYPING_LINES.length);
        return;
      }

      const nextLength = isDeleting ? typedText.length - 1 : typedText.length + 1;
      setTypedText(currentLine.slice(0, nextLength));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [activeLineIndex, isDeleting, mounted, typedText]);

  if (!mounted) return null;

  return (
    <div className="relative overflow-hidden bg-linear-to-br from-primary/5 via-transparent to-accent/5 px-4 py-20 md:py-24">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute inset-x-0 top-12 mx-auto h-px max-w-5xl bg-linear-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl space-y-8 text-center">
        {/* Icon and sparkles */}
        <div className="flex items-center justify-center gap-3">
          <Sparkles className="h-5 w-5 animate-spin text-primary" style={{ animationDuration: '3s' }} />
          <span className="rounded-full border border-primary/15 bg-background/70 px-4 py-1 text-sm font-semibold tracking-[0.35em] text-primary uppercase backdrop-blur-sm">
            Birthday Celebration
          </span>
          <Sparkles className="h-5 w-5 animate-spin text-primary" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
        </div>

        {/* Main heading */}
        <div className="space-y-4">
          <h1
            className="text-5xl md:text-7xl font-light tracking-tight text-foreground text-balance"
            style={{
              animation: 'bounce-in-scale 1s ease-out',
            }}
          >
            Happy Birthday
          </h1>
          <h2
            className="bg-linear-to-r from-primary via-accent to-primary bg-clip-text text-4xl font-semibold text-transparent text-balance md:text-6xl"
            style={{
              animation: 'bounce-in-scale 1.2s ease-out 0.2s both',
            }}
          >
            Swara
          </h2>
        </div>

        {/* Subtitle */}
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          A special day to celebrate you and the wonderful moments we&apos;ve shared
        </p>

        <div className="hero-typewriter mx-auto flex min-h-16 w-full max-w-2xl items-center justify-center rounded-full border border-primary/15 bg-background/75 px-6 py-4 shadow-[0_20px_60px_-30px_rgba(190,24,93,0.45)] backdrop-blur-md">
          <span aria-live="polite" className="text-sm font-medium tracking-[0.08em] text-primary/90 md:text-base">
            {typedText}
            <span className="hero-typewriter-caret" aria-hidden="true" />
          </span>
        </div>

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 pt-2">
          <div className="h-px w-12 bg-primary/30" />
          <div className="text-2xl">✨</div>
          <div className="h-px w-12 bg-primary/30" />
        </div>
      </div>
    </div>
  );
}
