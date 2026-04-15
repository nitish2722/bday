'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

interface GalleryImage {
  id: number;
  title: string;
  date: string;
}

const galleryImages: GalleryImage[] = [
  { id: 1, title: 'First Memory', date: 'Date 1' },
  { id: 2, title: 'Special Moment', date: 'Date 2' },
  { id: 3, title: 'Happy Times', date: 'Date 3' },
  { id: 4, title: 'Precious Memory', date: 'Date 4' },
  { id: 5, title: 'Beautiful Day', date: 'Date 5' },
  { id: 6, title: 'Cherished Memory', date: 'Date 6' },
];

export function CreativeGallery() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<'grid' | 'carousel' | 'masonry'>('grid');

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
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Section title */}
        <div className="text-center space-y-3 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-light text-foreground">
            Memories We Share
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A collection of beautiful moments that make your birthday special
          </p>
        </div>

        {/* View selector */}
        <div className="flex justify-center gap-3 flex-wrap">
          {['grid', 'carousel', 'masonry'].map((view) => (
            <button
              key={view}
              onClick={() => setActiveSection(view as typeof activeSection)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeSection === view
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/40'
                  : 'bg-secondary/50 text-foreground hover:bg-secondary/70 border border-primary/20'
              }`}
            >
              {view.charAt(0).toUpperCase() + view.slice(1)}
            </button>
          ))}
        </div>

        {/* Grid View */}
        {activeSection === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-500">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                onClick={() => setSelectedId(image.id)}
                className="group cursor-pointer"
                style={{
                  animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="relative aspect-square bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:scale-110 group-hover:rotate-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/10 to-accent/5 animate-pulse" />
                  
                  <div className="relative w-full h-full flex flex-col items-center justify-center bg-secondary/30 backdrop-blur-sm">
                    <div className="text-center space-y-2 transform group-hover:scale-110 transition-transform duration-500">
                      <div className="text-5xl group-hover:animate-bounce" style={{ animationDuration: '0.8s' }}>📷</div>
                      <p className="text-sm font-medium text-muted-foreground">{image.title}</p>
                      <p className="text-xs text-muted-foreground/60">{image.date}</p>
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-all duration-700" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Carousel View */}
        {activeSection === 'carousel' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="relative h-96 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/10 to-accent/5 animate-gradient" />
              
              <div className="relative w-full h-full flex flex-col items-center justify-center bg-secondary/40 backdrop-blur-sm">
                <div className="text-center space-y-4 animate-float">
                  <div className="text-7xl">✨</div>
                  <div className="space-y-2">
                    <p className="text-2xl font-light text-foreground">
                      {galleryImages[0]?.title}
                    </p>
                    <p className="text-muted-foreground">{galleryImages[0]?.date}</p>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 border-2 border-primary/30 rounded-2xl pointer-events-none" />
            </div>

            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                size="icon"
                className="h-12 w-12 rounded-full border-primary/40 text-primary hover:bg-primary/20 hover:scale-110 transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>

              <div className="flex gap-2 flex-wrap justify-center">
                {galleryImages.map((image) => (
                  <div
                    key={image.id}
                    className="h-2 bg-primary/30 rounded-full transition-all duration-300"
                    style={{ width: '8px' }}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                className="h-12 w-12 rounded-full border-primary/40 text-primary hover:bg-primary/20 hover:scale-110 transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>
          </div>
        )}

        {/* Masonry View */}
        {activeSection === 'masonry' && (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 animate-in fade-in duration-500">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                onClick={() => setSelectedId(image.id)}
                className="group cursor-pointer mb-6 break-inside-avoid"
                style={{
                  animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className={`relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                  index % 3 === 0 ? 'h-80' : index % 3 === 1 ? 'h-64' : 'h-96'
                }`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/10 to-accent/5 animate-pulse" />
                  
                  <div className="relative w-full h-full flex flex-col items-center justify-center bg-secondary/30 backdrop-blur-sm transform group-hover:scale-110 transition-transform duration-500">
                    <div className="text-center space-y-2">
                      <div className="text-5xl animate-float" style={{ animationDelay: `${index * 0.2}s` }}>📷</div>
                      <p className="text-sm font-medium text-muted-foreground">{image.title}</p>
                      <p className="text-xs text-muted-foreground/60">{image.date}</p>
                    </div>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            ))}
          </div>
        )}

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
              <div className="relative aspect-square bg-gradient-to-br from-primary/15 to-accent/15 rounded-2xl overflow-hidden shadow-2xl border border-primary/20">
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
                
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-primary/40 rounded-tr-lg" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-primary/40 rounded-bl-lg" />
              </div>

              <div className="flex items-center justify-between gap-4 mt-8">
                <Button
                  onClick={handlePrevious}
                  disabled={galleryImages.findIndex(img => img.id === selectedId) === 0}
                  variant="outline"
                  size="icon"
                  className="h-12 w-12 rounded-full border-primary/40 text-primary hover:bg-primary/20 hover:scale-110 transition-all"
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
                  className="h-12 w-12 rounded-full border-primary/40 text-primary hover:bg-primary/20 hover:scale-110 transition-all"
                >
                  <ChevronRight className="w-6 h-6" />
                </Button>
              </div>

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
