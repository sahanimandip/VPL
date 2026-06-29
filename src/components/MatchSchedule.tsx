import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Shield, Trophy } from 'lucide-react';
import { MatchFixture } from '../types';

interface MatchScheduleProps {
  fixtures: MatchFixture[];
}

export default function MatchSchedule({ fixtures }: MatchScheduleProps) {
  const [filter, setFilter] = useState<'All' | 'Upcoming' | 'Live' | 'Completed' | 'Delayed'>('All');

  const filteredFixtures = fixtures.filter(f => {
    if (filter === 'All') return true;
    return f.status === filter;
  });

  const getStatusBadgeClass = (status: MatchFixture['status']) => {
    switch (status) {
      case 'Live':
        return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 animate-pulse';
      case 'Completed':
        return 'bg-purple-500/10 border-purple-500/30 text-purple-400';
      case 'Delayed':
        return 'bg-amber-500/10 border-amber-500/30 text-amber-400';
      case 'Upcoming':
      default:
        return 'bg-red-500/10 border-red-500/30 text-red-400';
    }
  };

  return (
    <section className="py-12 px-4 max-w-7xl mx-auto space-y-8 animate-fade-in" id="match-schedule-section">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full text-[10px] font-mono tracking-wider font-semibold uppercase">
          <Calendar className="w-3 h-3" /> Season 2 Fixtures
        </div>
        <h2 className="text-3xl md:text-5xl font-black font-display text-white uppercase tracking-tight">
          VCL <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">Match Schedule</span>
        </h2>
        <p className="text-slate-400 text-xs md:text-sm max-w-xl mx-auto font-sans leading-relaxed">
          Stay updated with the latest battle grounds, kick-off times, and team head-to-heads in Season 2 of Vishwa Cricket League.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2">
        {(['All', 'Upcoming', 'Live', 'Completed', 'Delayed'] as const).map((tab) => {
          const count = tab === 'All' ? fixtures.length : fixtures.filter(f => f.status === tab).length;
          return (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider font-display transition-all duration-300 border cursor-pointer ${
                filter === tab
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-600 border-amber-500 text-black font-black shadow-lg shadow-amber-500/10'
                  : 'bg-slate-950/80 border-slate-900 text-slate-400 hover:text-white hover:border-slate-800'
              }`}
              id={`schedule-filter-${tab.toLowerCase()}`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {/* Grid of Fixtures */}
      {filteredFixtures.length === 0 ? (
        <div className="text-center py-16 bg-slate-950/40 border border-slate-900 rounded-2xl max-w-md mx-auto space-y-3">
          <Shield className="w-10 h-10 text-slate-600 mx-auto" />
          <p className="text-slate-400 font-display font-bold uppercase tracking-wider text-xs">No Matches Scheduled</p>
          <p className="text-slate-500 text-[11px]">Check back later or view other categories.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredFixtures.map((fixture) => (
            <div
              key={fixture.id}
              className="relative bg-slate-950/80 border border-slate-900 hover:border-amber-500/20 rounded-2xl p-5 md:p-6 transition-all duration-300 hover:shadow-2xl overflow-hidden group"
              id={`match-card-${fixture.id}`}
            >
              {/* Card Lights Overlay */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[50px] pointer-events-none rounded-full" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-500/5 blur-[50px] pointer-events-none rounded-full" />

              <div className="flex flex-col justify-between h-full gap-4 relative z-10">
                {/* Top Row: Match No and Status */}
                <div className="flex justify-between items-center border-b border-slate-900/80 pb-3">
                  <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-widest bg-amber-500/5 px-2 py-0.5 border border-amber-500/10 rounded">
                    Match #{fixture.matchNumber}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono tracking-wider font-bold uppercase border ${getStatusBadgeClass(fixture.status)}`}>
                    {fixture.status}
                  </span>
                </div>

                {/* Match VS Layout */}
                <div className="grid grid-cols-11 items-center gap-1 py-2">
                  {/* Team A */}
                  <div className="col-span-5 text-right flex flex-col items-end gap-1.5">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-display font-black text-white text-sm shadow uppercase">
                      {fixture.teamA.split(' ').map(n => n[0] || '').slice(0, 3).join('') || 'T'}
                    </div>
                    <span className="font-display font-black text-xs md:text-sm text-white uppercase tracking-wide leading-tight">
                      {fixture.teamA}
                    </span>
                  </div>

                  {/* VS */}
                  <div className="col-span-1 text-center flex flex-col items-center">
                    <span className="w-7 h-7 rounded-full bg-red-600/10 border border-red-500/20 flex items-center justify-center text-[10px] font-black tracking-tighter text-red-500 shadow">
                      VS
                    </span>
                  </div>

                  {/* Team B */}
                  <div className="col-span-5 text-left flex flex-col items-start gap-1.5">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-display font-black text-white text-sm shadow uppercase">
                      {fixture.teamB.split(' ').map(n => n[0] || '').slice(0, 3).join('') || 'T'}
                    </div>
                    <span className="font-display font-black text-xs md:text-sm text-white uppercase tracking-wide leading-tight">
                      {fixture.teamB}
                    </span>
                  </div>
                </div>

                {/* Details Footer Row */}
                <div className="border-t border-slate-900/80 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-500/80" />
                      <span className="font-mono text-[11px]">{fixture.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500/80" />
                      <span className="font-mono text-[11px]">{fixture.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 max-w-xs shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-red-500/80 shrink-0" />
                    <span className="truncate text-[11px]">{fixture.venue}</span>
                  </div>
                </div>

                {/* Optional Result / Comment Banner */}
                {fixture.result && (
                  <div className="bg-slate-900/40 border border-slate-900 p-2.5 rounded-lg flex items-center gap-2 text-[10px]" id={`match-result-${fixture.id}`}>
                    <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="text-slate-300 font-sans leading-relaxed">
                      <strong className="text-amber-400 font-semibold uppercase">Status Info:</strong> {fixture.result}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
