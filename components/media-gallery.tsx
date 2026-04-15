'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { Button } from './ui/button';

interface MediaItem {
  id: number;
  type: 'image' | 'video';
  src: string;
  thumbnail?: string;
  title: string;
  date: string;
}

const mediaItems: MediaItem[] = [
  {
    id: 1,
    type: 'image',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-15%20at%2021.01.40%20%282%29-qcXb3iVPoXrYMw1yEXy4CS9nqV3w0b.jpeg',
    title: 'First Birthday Celebration ', 
    date: 'April 16, 2022',
    
  },
   {
    id: 2,
    type: 'image',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-15%20at%2021.01.40%20%281%29-grXEkbM53IUXHCbnef1AuPl64iiWmH.jpeg',
    title: 'Birthday with all',
    date: 'April 16, 2022',
  },
  {
    id: 3,
    type: 'image',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-15%20at%2021.01.40-M1CNS2HQoLMKCMeIyL8PL3pvpmLkh2.jpeg',
    title: 'Sweet Moments... Belated Birthday Celebration',
    date: 'April 16, 2023',
  },
  
 
  {
    id: 4,
    type: 'image',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-15%20at%2021.01.38-aI3xNhMKAaVxsdj2hkVrZNm7mhQVNJ.jpeg',
    title: 'Creating Memories',
    date: 'April 16, 2024',
  },
  {
    id: 5,
    type: 'image',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-15%20at%2021.01.39-iEtQoukcxZ4r2J729f4sZR7eiDcgek.jpeg',
    title: 'Together with You',
    date: 'April 16, 2024',
  },
  {
    id: 6,
    type: 'image',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-15%20at%2021.01.38%20%281%29-9Mw91AVtrtXNbBlJWX5NXVx54ztS78.jpeg',
    title: 'Happiness in a Frame',
    date: 'April 16, 2024',
  },
  {
    id: 7,
    type: 'image',
    src: 'https://www.flaticon.com/free-icon/error_10809585?term=error&page=1&position=1&origin=search&related_id=10809585',
    title: 'Error No celebration found...',
    date: 'April 16, 2025',
  },
  {
    id: 8,
    type: 'video',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Video%202026-04-15%20at%2021.02.11-C0Phowx0VxbqizWTnum62ipmoUW2h2.mp4',
    title: 'Beautiful Moments',
    date: 'April 16, 2026',
  },
  {
    id: 9,
    type: 'video',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Video%202026-04-15%20at%2021.01.59-DG3EMuhZUGtkicJ9i7u7U3RxEG7tWw.mp4',
    title: 'Precious Times',
    date: 'April 16, 2026',
  },
  {
    id: 10,
    type: 'video',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Video%202026-04-15%20at%2021.02.04-LhELgY7Plxvu9a9lTTE9iou4J8UBt5.mp4',
    title: 'Joy & Laughter',
    date: 'April 16, 2026',
  },
  {
    id: 11,
    type: 'video',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Video%202026-04-15%20at%2021.02.11%20%281%29-WlUMoCcYKmFJngG1igEAqDGgfqXyxJ.mp4',
    title: 'Pure Happiness',
    date: 'April 16, 2026',
  },
];

export function MediaGallery() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [activeView, setActiveView] = useState<'masonry'>('masonry');

  const selectedItem = mediaItems.find(item => item.id === selectedId);
  const selectedIndex = selectedId === null ? -1 : mediaItems.findIndex((item) => item.id === selectedId);

  useEffect(() => {
    if (selectedId === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedId(null);
        return;
      }

      if (event.key === 'ArrowLeft' && selectedIndex > 0) {
        setSelectedId(mediaItems[selectedIndex - 1].id);
      }

      if (event.key === 'ArrowRight' && selectedIndex < mediaItems.length - 1) {
        setSelectedId(mediaItems[selectedIndex + 1].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, selectedIndex]);

  const handlePrevious = () => {
    if (selectedId === null) return;
    const currentIndex = mediaItems.findIndex(item => item.id === selectedId);
    if (currentIndex > 0) {
      setSelectedId(mediaItems[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (selectedId === null) return;
    const currentIndex = mediaItems.findIndex(item => item.id === selectedId);
    if (currentIndex < mediaItems.length - 1) {
      setSelectedId(mediaItems[currentIndex + 1].id);
    }
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Title */}
        <div className="text-center space-y-3 animate-in fade-in duration-700">
          <h2 className="text-4xl md:text-5xl font-light text-foreground">
            Our Beautiful Memories
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every moment with you is a treasure, Swara. Here are the memories that matter most
          </p>
        </div>

        {/* Masonry View Only */}
        {activeView === 'masonry' && (

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 animate-in fade-in duration-500">
            {mediaItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className="group cursor-pointer mb-6 break-inside-avoid"
                style={{
                  animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div
                  className={`relative overflow-hidden rounded-2xl bg-linear-to-br from-primary/10 to-accent/10 shadow-md transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
                    index % 3 === 0 ? 'h-96' : index % 3 === 1 ? 'h-72' : 'h-80'
                  }`}
                >
                  <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-secondary/10 to-accent/5 animate-pulse" />

                  {item.type === 'image' ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center bg-linear-to-br from-slate-800 to-slate-900">
                      <video
                        src={item.src}
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-primary/80 rounded-full p-4 group-hover:bg-primary group-hover:scale-125 transition-all duration-500">
                          <Play className="w-8 h-8 text-white fill-white" />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-linear-to-t from-primary/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <p className="text-white font-medium text-sm">{item.title}</p>
                    <p className="text-white/60 text-xs">{item.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Enhanced Modal Viewer with Better Preview */}
        {selectedId !== null && selectedItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-lg animate-in fade-in duration-300 md:p-6"
            onClick={() => setSelectedId(null)}
          >
            <div
              className="relative flex w-full max-w-6xl flex-col gap-4 animate-in fade-in zoom-in duration-400"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pointer-events-none absolute inset-x-8 top-0 h-24 rounded-full bg-linear-to-r from-primary/10 via-accent/20 to-primary/10 blur-3xl" />

              {/* Main Content Area */}
              <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-black/70 shadow-2xl shadow-black/60">
                <div className="absolute inset-0 bg-linear-to-b from-white/5 via-transparent to-black/30" />
                <div className="relative mx-auto flex min-h-80 max-h-[68vh] w-full items-center justify-center bg-linear-to-b from-black via-slate-950 to-black md:min-h-105">
                  <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />

                  <button
                    onClick={() => setSelectedId(null)}
                    className="absolute left-4 top-4 z-20 rounded-full border border-white/10 bg-black/45 p-2 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-black/70 md:left-6 md:top-6"
                    aria-label="Close preview"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  {selectedItem.type === 'video' && (
                    <div className="absolute right-4 top-4 z-20 rounded-full border border-white/10 bg-primary/80 p-2 text-white backdrop-blur-sm md:right-6 md:top-6">
                      <Play className="h-4 w-4 fill-white md:h-5 md:w-5" />
                    </div>
                  )}

                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 md:pl-5">
                    <Button
                      onClick={handlePrevious}
                      disabled={selectedIndex <= 0}
                      variant="outline"
                      size="icon"
                      className="h-11 w-11 rounded-full border-white/15 bg-black/35 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/55 disabled:opacity-30"
                      aria-label="Show previous media"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                  </div>

                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 md:pr-5">
                    <Button
                      onClick={handleNext}
                      disabled={selectedIndex >= mediaItems.length - 1}
                      variant="outline"
                      size="icon"
                      className="h-11 w-11 rounded-full border-white/15 bg-black/35 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/55 disabled:opacity-30"
                      aria-label="Show next media"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>

                  {/* Media */}
                  {selectedItem.type === 'image' ? (
                    <img
                      src={selectedItem.src}
                      alt={selectedItem.title}
                      className="relative z-10 max-h-[68vh] w-full object-contain px-4 py-14 animate-in fade-in duration-500 md:px-14 md:py-16"
                    />
                  ) : (
                    <video
                      src={selectedItem.src}
                      controls
                      autoPlay
                      className="relative z-10 max-h-[68vh] w-full object-contain px-4 py-14 md:px-14 md:py-16"
                    />
                  )}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl md:p-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div className="space-y-1">
                    <p className="text-2xl font-light text-white md:text-3xl">{selectedItem.title}</p>
                    <p className="text-sm text-white/60">{selectedItem.date}</p>
                  </div>

                  <div className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm font-light tracking-[0.25em] text-white/70">
                    {selectedIndex + 1} / {mediaItems.length}
                  </div>
                </div>

                {/* Thumbnail Preview Strip */}
                <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                  {mediaItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedId(item.id)}
                      className={`group relative shrink-0 overflow-hidden rounded-xl transition-all duration-300 ${
                        selectedId === item.id ? 'scale-[1.03] ring-2 ring-primary' : 'ring-1 ring-white/10 hover:ring-primary/60'
                      }`}
                      aria-label={`Preview ${item.title}`}
                    >
                      <div className="h-16 w-16 bg-slate-800 md:h-20 md:w-20">
                        {item.type === 'image' ? (
                          <img
                            src={item.src}
                            alt={item.title}
                            className="h-full w-full object-cover opacity-70 transition-opacity group-hover:opacity-100"
                          />
                        ) : (
                          <>
                            <video src={item.src} className="h-full w-full object-cover opacity-70 transition-opacity group-hover:opacity-100" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <Play className="h-3 w-3 fill-white text-white" />
                            </div>
                          </>
                        )}
                      </div>
                      <div className="absolute inset-0 bg-white/0 transition-colors duration-300 group-hover:bg-white/10" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
