'use client';

import { useState } from 'react';
import { Heart, Star, Sparkles, AlertCircle } from 'lucide-react';

interface JourneyMilestone {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  accent: string;
}

const milestones: JourneyMilestone[] = [
  {
    id: 1,
    title: 'The First Moment',
    description: 'When everything began, that unforgettable day when our story started. A memory forever etched in our hearts.',
    icon: <Heart className="w-8 h-8" />,
    color: 'from-rose-500/20 to-pink-500/20',
    accent: 'border-rose-500/50 shadow-rose-500/20',
  },
  {
    id: 2,
    title: 'Growing Together',
    description: 'Through ups and downs, we grew stronger. Every moment shaped who we are today, building something beautiful.',
    icon: <Star className="w-8 h-8" />,
    color: 'from-amber-500/20 to-orange-500/20',
    accent: 'border-amber-500/50 shadow-amber-500/20',
  },
  {
    id: 3,
    title: 'Precious Moments',
    description: 'Every laugh, every hug, every quiet moment counts. These are the threads that weave our story together.',
    icon: <Sparkles className="w-8 h-8" />,
    color: 'from-purple-500/20 to-pink-500/20',
    accent: 'border-purple-500/50 shadow-purple-500/20',
  },
  {
    id: 4,
    title: '2025 & Beyond',
    description: 'The future awaits us, full of new adventures and beautiful memories yet to be created. Together, we are unstoppable.',
    icon: <AlertCircle className="w-8 h-8" />,
    color: 'from-red-500/20 to-orange-500/20',
    accent: 'border-red-500/50 shadow-red-500/20',
  },

];

export function JourneySection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <div className="py-20 px-4 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section title */}
        <div className="text-center space-y-3 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-light text-foreground">
            Our Journey Together
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A timeline of love, growth, and beautiful moments that define us
          </p>
        </div>

        {/* Journey cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {milestones.map((milestone, index) => (
            <div
              key={milestone.id}
              onMouseEnter={() => setHoveredId(milestone.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                animation: `slideInUp 0.6s ease-out ${index * 0.15}s both`,
              }}
            >
              {/* Card */}
              <div
                className={`group relative p-8 rounded-2xl transition-all duration-500 cursor-pointer ${
                  hoveredId === milestone.id ? 'scale-105' : 'scale-100'
                }`}
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${milestone.color} rounded-2xl transition-all duration-500`}
                />

                {/* Border glow effect */}
                <div
                  className={`absolute inset-0 border-2 ${milestone.accent} rounded-2xl shadow-lg transition-all duration-500 ${
                    hoveredId === milestone.id ? `shadow-2xl` : ''
                  }`}
                />

                {/* Shine effect on hover */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 ${
                    hoveredId === milestone.id ? 'opacity-100' : ''
                  }`}
                  style={{
                    animation:
                      hoveredId === milestone.id ? 'shimmer 2s infinite' : 'none',
                  }}
                />

                {/* Content */}
                <div className="relative space-y-4 z-10">
                  {/* Icon container */}
                  <div
                    className={`w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-primary transition-all duration-500 ${
                      hoveredId === milestone.id
                        ? 'scale-125 shadow-lg'
                        : 'scale-100'
                    }`}
                    style={{
                      animation:
                        hoveredId === milestone.id
                          ? 'float 3s ease-in-out infinite'
                          : 'none',
                    }}
                  >
                    {milestone.icon}
                  </div>

                  {/* Text */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-light text-foreground">
                      {milestone.title}
                    </h3>
                    <p
                      className={`text-muted-foreground leading-relaxed transition-all duration-500 ${
                        hoveredId === milestone.id
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-90'
                      }`}
                    >
                      {milestone.description}
                    </p>
                  </div>

                  {/* Decorative element */}
                  <div
                    className={`absolute bottom-0 right-0 w-32 h-32 opacity-10 transition-all duration-500 ${
                      hoveredId === milestone.id ? 'rotate-45' : 'rotate-0'
                    }`}
                  >
                    {milestone.icon}
                  </div>
                </div>
              </div>

              {/* Card number */}
              <div className="mt-4 flex items-center gap-2">
                <div className="h-1 flex-grow bg-gradient-to-r from-primary/50 to-transparent rounded-full" />
                <span className="text-sm font-light text-muted-foreground">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Connection visualization */}
        <div className="relative mt-12 h-32 hidden lg:block">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary/30 to-transparent rounded-full" />
          </div>

          {/* Dots connecting the journey */}
          <div className="relative flex justify-between px-4">
            {milestones.map((_, index) => (
              <div
                key={index}
                className="w-4 h-4 rounded-full bg-primary/50 border-2 border-primary ring-4 ring-primary/20 transition-all duration-300 hover:scale-150 hover:shadow-lg hover:shadow-primary/50"
                style={{
                  animation: `pulse 2s ease-in-out ${index * 0.3}s infinite`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Bottom message */}
        <div className="text-center mt-8 space-y-2 animate-in fade-in duration-1000 delay-500">
          <p className="text-muted-foreground text-lg">
            Every moment with you is a treasure, Swara.
          </p>
          <p className="text-primary font-light text-lg">
            Here&apos;s to many more beautiful chapters together!
          </p>
        </div>
      </div>
    </div>
  );
}
