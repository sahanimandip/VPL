import React, { useState, useEffect } from 'react';
import { Shield, MapPin, Calendar, Users, Trophy, ChevronRight, Phone } from 'lucide-react';
import { TournamentInfo } from '../types';

interface HeroProps {
  tournamentInfo: TournamentInfo;
  onRegisterClick: () => void;
  onRulesClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ tournamentInfo, onRegisterClick, onRulesClick, onContactClick }: HeroProps) {
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    // If no target date is set, do not run the countdown
    if (!tournamentInfo.countdownDate) {
      setTimeLeft(null);
      return;
    }

    const calculateTime = () => {
      const target = new Date(`${tournamentInfo.countdownDate}T00:00:00`);
      const now = new Date();
      const difference = target.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [tournamentInfo.countdownDate]);

  return (
    <div className="relative min-h-[92vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden pt-16">
      
      {/* 1. ANIMATED CRICKET STADIUM BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1540747737956-37872404a831?auto=format&fit=crop&q=80&w=1920"
          alt="Cricket Stadium"
          className="w-full h-full object-cover opacity-15 filter brightness-50"
          referrerPolicy="no-referrer"
        />
        {/* Dynamic Color Gradients and Stadium Lights */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-red-600/10 rounded-full blur-[120px] stadium-glow-effect" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-amber-500/10 rounded-full blur-[120px] stadium-glow-effect" />
        
        {/* Animated Stadium Light Beams */}
        <div className="absolute top-0 left-[25%] w-[1px] h-[70vh] bg-gradient-to-b from-white/20 to-transparent rotate-[-15deg] origin-top" />
        <div className="absolute top-0 right-[25%] w-[1px] h-[70vh] bg-gradient-to-b from-white/20 to-transparent rotate-[15deg] origin-top" />
      </div>

      {/* 2. OFFICIAL TOURNAMENT HERO WRAPPER */}
      <div className="relative z-10 max-w-4xl flex flex-col items-center space-y-6">
        
        {/* Golden Crown / Badge Accent */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-red-950/50 to-amber-950/50 border border-amber-500/30 rounded-full shadow-lg backdrop-blur-md">
          <Trophy className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span className="text-[10px] md:text-xs font-black tracking-widest text-amber-300 uppercase font-display">
            VCL Season 2 • Vishwa Cricket League
          </span>
        </div>

        {/* VCL OFFICIAL LOGO DISPLAY */}
        <div className="w-32 h-32 md:w-36 md:h-36 bg-black rounded-3xl p-1.5 border-2 border-amber-500/60 shadow-2xl overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <img
            src={tournamentInfo.logoUrl || "/assets/input_file_0.png"}
            alt="VCL Season 2 Official Logo"
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Tournament Title & Slogan */}
        <div className="space-y-2">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-display tracking-tight text-white uppercase leading-none">
            VCL SEASON 2
          </h1>
          <p className="text-xl sm:text-2xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 uppercase tracking-widest">
            VISHWA CRICKET LEAGUE
          </p>
          <p className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-red-500 uppercase font-display">
            "Play With Passion • Play With Pride"
          </p>
        </div>

        {/* 3. DYNAMIC COUNTDOWN TIMER */}
        <div className="w-full max-w-lg bg-slate-900/60 backdrop-blur-md border border-slate-800 p-5 rounded-2xl shadow-xl glow-gold">
          {timeLeft ? (
            <div className="space-y-3">
              <p className="text-[10px] md:text-xs font-bold text-amber-500 uppercase tracking-widest font-display">
                Tournament Starts In
              </p>
              <div className="grid grid-cols-4 gap-2 text-center">
                {/* Days */}
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  <span className="block text-xl md:text-3xl font-black text-white font-mono leading-none">
                    {String(timeLeft.days).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] md:text-[10px] text-slate-500 uppercase tracking-wider mt-1 font-semibold block">Days</span>
                </div>
                {/* Hours */}
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  <span className="block text-xl md:text-3xl font-black text-white font-mono leading-none">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] md:text-[10px] text-slate-500 uppercase tracking-wider mt-1 font-semibold block">Hours</span>
                </div>
                {/* Minutes */}
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  <span className="block text-xl md:text-3xl font-black text-white font-mono leading-none">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] md:text-[10px] text-slate-500 uppercase tracking-wider mt-1 font-semibold block">Mins</span>
                </div>
                {/* Seconds */}
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                  <span className="block text-xl md:text-3xl font-black text-red-500 font-mono leading-none text-glow-red">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </span>
                  <span className="text-[8px] md:text-[10px] text-slate-500 uppercase tracking-wider mt-1 font-semibold block">Secs</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-2">
              <p className="text-xs md:text-sm font-bold font-display text-amber-400 tracking-wider uppercase">
                Start Date: To be announced by the Host
              </p>
              <p className="text-[10px] text-slate-500 mt-1 font-sans">
                Keep an eye on bulletins for the official draft and match calendar.
              </p>
            </div>
          )}

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 gap-4 border-t border-slate-800/80 mt-4 pt-3.5 text-xs text-slate-400">
            <div className="flex items-center gap-1.5 justify-center">
              <MapPin className="w-3.5 h-3.5 text-red-500" />
              <span className="truncate">Venue: {tournamentInfo.venueText}</span>
            </div>
            <div className="flex items-center gap-1.5 justify-center">
              <Calendar className="w-3.5 h-3.5 text-amber-500" />
              <span>Status: Registration Live</span>
            </div>
          </div>
        </div>

        {/* 4. CALL TO ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md justify-center pt-2">
          <button
            onClick={onRegisterClick}
            id="hero-register-btn"
            className="flex-1 py-3.5 bg-gradient-to-r from-red-500 to-crimson-600 hover:from-red-400 hover:to-crimson-500 text-white font-display font-black text-xs tracking-wider rounded-xl transition-all duration-300 glow-button-red uppercase flex items-center justify-center gap-1.5 cursor-pointer"
          >
            Register Now
            <ChevronRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={onRulesClick}
            id="hero-rules-btn"
            className="flex-1 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-display font-bold text-xs tracking-wider border border-slate-800 hover:border-amber-500/40 rounded-xl transition-all duration-300 uppercase cursor-pointer"
          >
            Rules & Regulations
          </button>

          <button
            onClick={onContactClick}
            id="hero-contact-btn"
            className="flex-1 py-3.5 bg-slate-950/60 hover:bg-slate-900 text-slate-400 hover:text-white font-display font-bold text-xs tracking-wider border border-slate-900 rounded-xl transition-all duration-300 uppercase cursor-pointer"
          >
            Contact Us
          </button>
        </div>

      </div>
    </div>
  );
}
