import React, { useEffect, useState } from 'react';
import { Megaphone, Calendar, AlertCircle } from 'lucide-react';
import { VCLDatabase } from '../db';
import { Announcement } from '../types';

export default function Announcements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);

  const fetchAnnouncements = () => {
    setAnnouncements(VCLDatabase.getAnnouncements());
  };

  useEffect(() => {
    fetchAnnouncements();

    // Custom event to update in real-time when admin changes announcements
    window.addEventListener('vcl_announcements_updated', fetchAnnouncements);
    return () => {
      window.removeEventListener('vcl_announcements_updated', fetchAnnouncements);
    };
  }, []);

  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 mb-3">
          <Megaphone className="w-4 h-4 text-red-500" />
          <span className="text-xs font-bold tracking-wider uppercase text-red-400 font-display">Live Bulletins</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white font-display">
          NEWS & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">ANNOUNCEMENTS</span>
        </h2>
        <p className="text-sm text-slate-400 max-w-lg mx-auto mt-2 font-sans">
          Stay up to date with match updates, venues, draft notifications, and news straight from organizer Ansh Kushwaha.
        </p>
      </div>

      {announcements.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/10 rounded-xl border border-slate-900">
          <Megaphone className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-display font-medium text-base">No Announcements Yet</p>
          <p className="text-slate-500 text-xs mt-1">Check back later for recent news and tournament updates.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className={`p-6 rounded-xl border relative overflow-hidden transition-all duration-300 ${
                ann.important
                  ? 'bg-red-950/20 border-red-500/40 glow-red'
                  : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
              }`}
            >
              {/* Highlight background light effect for important announcements */}
              {ann.important && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-3xl rounded-full" />
              )}

              {/* Top Row with Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    ann.important ? 'bg-red-500/15 text-red-400' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {ann.important ? (
                      <AlertCircle className="w-4 h-4 animate-bounce" />
                    ) : (
                      <Megaphone className="w-4 h-4" />
                    )}
                  </div>
                  {ann.important && (
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-black tracking-wider bg-red-500 text-white uppercase font-display">
                      Important Notification
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" />
                  <span>{ann.date}</span>
                </div>
              </div>

              {/* Announcement Content */}
              <div>
                <h3 className="text-lg md:text-xl font-bold font-display text-white tracking-wide">
                  {ann.title}
                </h3>
                <p className="text-slate-300 text-xs md:text-sm mt-3 leading-relaxed font-sans whitespace-pre-line">
                  {ann.content}
                </p>
              </div>

              {/* Host Tag */}
              <div className="border-t border-slate-800/40 mt-5 pt-3 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>VCL Season 2 Organizing Committee</span>
                <span>By: Ansh Kushwaha</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
