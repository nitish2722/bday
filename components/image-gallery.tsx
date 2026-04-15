'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

interface GalleryImage {
  id: number;
  title: string;
  date: string;
}

const galleryImages: GalleryImage[] = [
  { id: 1, title: 'Add your photos here', date: 'Date 1' },
  { id: 2, title: 'Add your photos here', date: 'Date 2' },
  { id: 3, title: 'Add your photos here', date: 'Date 3' },
  { id: 4, title: 'Add your photos here', date: 'Date 4' },
  { id: 5, title: 'Add your photos here', date: 'Date 5' },
  { id: 6, title: 'Add your photos here', date: 'Date 6' },
];

export function ImageGallery() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handlePrevious = () => {
    if (selectedId === null) return;
    const currentIndex = galleryImages.findIndex(img => img.id === selectedId);
    if (currentIndex > 0) {
      setSelectedId(galleryImages[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (selectedId === null) return;
    const currentIndex = galleryImages.findIndex(img => img.id === selectedId);
    if (currentIndex < galleryImages.length - 1) {
      setSelectedId(galleryImages[currentIndex + 1].id);
    }
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section title */}
        <div className="text-center space-y-3">
          <h2 className="text-4xl md:text-5xl font-light text-foreground">
            Memories We Share
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Click on any image to view and navigate through our special moments
          </p>
        </div>

        {/* Grid gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              onClick={() => setSelectedId(image.id)}
              className="group cursor-pointer"
              style={{
                animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="relative aspect-square bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:scale-110 group-hover:rotate-1">
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/10 to-accent/5 animate-pulse" />
                
                {/* Placeholder background */}
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-secondary/30 backdrop-blur-sm">
                  <div className="text-center space-y-2 transform group-hover:scale-110 transition-transform duration-500">
                    <div className="text-5xl group-hover:animate-bounce" style={{ animationDuration: '0.8s' }}>📷</div>
                    <p className="text-sm font-medium text-muted-foreground">Photo {image.id}</p>
                    <p className="text-xs text-muted-foreground/60">{image.date}</p>
                  </div>
                </div>

                {/* Enhanced overlay with color shift */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-all duration-700" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox modal */}
        {selectedId !== null && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-in fade-in duration-300"
            onClick={() => setSelectedId(null)}
          >
            <div
              className="relative max-w-2xl w-full animate-in fade-in zoom-in duration-400"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Decorative glow background */}
              <div className="absolute -inset-6 bg-gradient-to-r from-primary/30 via-accent/30 to-primary/30 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
              
              {/* Image container */}
              <div className="relative aspect-square bg-gradient-to-br from-primary/15 to-accent/15 rounded-2xl overflow-hidden shadow-2xl border border-primary/20">
                {/* Animated background */}
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 via-primary/5 to-accent/40 animate-gradient" />
                
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-secondary/50 backdrop-blur-sm">
                  <div className="text-center space-y-3 transform transition-all duration-500">
                    <div className="text-8xl animate-float">📷</div>
                    <p className="text-2xl font-light text-muted-foreground">
                      {galleryImages.find(img => img.id === selectedId)?.title}
                    </p>
                    <p className="text-sm text-muted-foreground/60">
                      {galleryImages.find(img => img.id === selectedId)?.date}
                    </p>
                  </div>
                </div>
                
                {/* Corner accents */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/40 rounded-tr-lg" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary/40 rounded-bl-lg" />
              </div>

              {/* Navigation controls */}
              <div className="flex items-center justify-between gap-4 mt-8">
                <Button
                  onClick={handlePrevious}
                  disabled={galleryImages.findIndex(img => img.id === selectedId) === 0}
                  variant="outline"
                  size="icon"
                  className="h-12 w-12 rounded-full border-primary/40 text-primary hover:bg-primary/20 hover:border-primary/60 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
                >
                  <ChevronLeft className="w-6 h-6" />
                </Button>

                <p className="text-sm text-muted-foreground/80 font-light tracking-wide">
                  {galleryImages.findIndex(img => img.id === selectedId) + 1} / {galleryImages.length}
                </p>

                <Button
                  onClick={handleNext}
                  disabled={galleryImages.findIndex(img => img.id === selectedId) === galleryImages.length - 1}
                  variant="outline"
                  size="icon"
                  className="h-12 w-12 rounded-full border-primary/40 text-primary hover:bg-primary/20 hover:border-primary/60 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110"
                >
                  <ChevronRight className="w-6 h-6" />
                </Button>
              </div>

              {/* Close button */}
              <button
                onClick={() => setSelectedId(null)}
                className="absolute -top-12 right-0 text-white/70 hover:text-white transition-all duration-300 hover:scale-125 hover:rotate-90"
              >
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
