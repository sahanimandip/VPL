import React, { useEffect, useState } from 'react';
import { Image as ImageIcon, Calendar, X, Eye } from 'lucide-react';
import { VCLDatabase } from '../db';
import { GalleryPhoto } from '../types';

export default function Gallery() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  const fetchPhotos = () => {
    setPhotos(VCLDatabase.getGalleryPhotos());
  };

  useEffect(() => {
    fetchPhotos();
    
    // Add custom listener for real-time updates when admin adds photos
    window.addEventListener('vcl_gallery_updated', fetchPhotos);
    return () => {
      window.removeEventListener('vcl_gallery_updated', fetchPhotos);
    };
  }, []);

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 mb-3">
          <ImageIcon className="w-4 h-4 text-amber-500" />
          <span className="text-xs font-bold tracking-wider uppercase text-amber-400 font-display">Moments Capture</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white font-display">
          VCL GALLERY & <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-500">MEDIA</span>
        </h2>
        <p className="text-sm text-slate-400 max-w-lg mx-auto mt-2 font-sans">
          Take a look at unforgettable matches, training seasons, and host highlights from Vishwa Cricket League.
        </p>
      </div>

      {photos.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/10 rounded-xl border border-slate-900">
          <ImageIcon className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-display font-medium text-base">No Photos in Gallery</p>
          <p className="text-slate-500 text-xs mt-1">Host will upload official season photos soon.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setActivePhoto(photo)}
              className="group cursor-pointer bg-slate-900/40 border border-slate-800/80 hover:border-amber-500/30 rounded-xl overflow-hidden transition-all duration-300 relative shadow-lg"
            >
              {/* Photo Frame with overlay */}
              <div className="aspect-video relative overflow-hidden bg-slate-950">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60" />
                
                {/* Click to preview eye overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-amber-500/90 flex items-center justify-center text-black shadow-lg">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Photo Description footer */}
              <div className="p-4">
                <p className="text-white text-xs md:text-sm font-semibold tracking-wide leading-snug line-clamp-2">
                  {photo.caption}
                </p>
                <div className="flex items-center gap-1.5 mt-2.5 text-[10px] text-slate-500 font-mono">
                  <Calendar className="w-3 h-3 text-red-500" />
                  <span>{photo.uploadedAt}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Elegant Image Modal Viewport */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4">
          {/* Close trigger */}
          <button
            onClick={() => setActivePhoto(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
            id="close-gallery-modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Core Image Container */}
          <div className="max-w-4xl max-h-[80vh] overflow-hidden rounded-xl border border-slate-800 shadow-2xl relative">
            <img
              src={activePhoto.url}
              alt={activePhoto.caption}
              className="max-w-full max-h-[75vh] object-contain rounded-xl"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Description overlay */}
          <div className="max-w-xl text-center mt-4 px-4">
            <p className="text-white font-display font-bold text-sm md:text-base tracking-wide">
              {activePhoto.caption}
            </p>
            <p className="text-xs text-slate-500 font-mono mt-1">
              Captured on {activePhoto.uploadedAt}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
