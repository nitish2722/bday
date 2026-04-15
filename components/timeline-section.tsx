'use client';

import { Heart } from 'lucide-react';

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

const events: TimelineEvent[] = [
  {
    year: 'Today',
    title: 'Happy Birthday!',
    description: 'Celebrating you and all the joy you bring to everyone around you',
  },
  {
    year: 'Date 1',
    title: 'Special Memory 1',
    description: 'Add your custom memory and date here',
  },
  {
    year: 'Date 2',
    title: 'Special Memory 2',
    description: 'Add your custom memory and date here',
  },
  {
    year: 'Date 3',
    title: 'Special Memory 3',
    description: 'Add your custom memory and date here',
  },
];

export function TimelineSection() {
  return (
    <div className="py-20 px-4 bg-gradient-to-br from-accent/5 to-transparent">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Section title */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl md:text-5xl font-light text-foreground">
            Our Journey Together
          </h2>
          <p className="text-muted-foreground text-lg">
            Moments that made us smile
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          {events.map((event, index) => (
            <div key={index} className="flex gap-6 animate-in fade-in slide-in-from-left-4 duration-500" style={{ animationDelay: `${index * 100}ms` }}>
              {/* Timeline marker */}
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center flex-shrink-0">
                  {index === 0 ? (
                    <Heart className="w-6 h-6 text-primary fill-primary" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </div>
                {index < events.length - 1 && (
                  <div className="w-0.5 h-20 bg-gradient-to-b from-primary/50 to-primary/0" />
                )}
              </div>

              {/* Content */}
              <div className="pt-2 pb-8 flex-1">
                <p className="text-sm font-semibold text-primary uppercase tracking-wider">
                  {event.year}
                </p>
                <h3 className="text-xl font-medium text-foreground mt-2">
                  {event.title}
                </h3>
                <p className="text-muted-foreground mt-2 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
