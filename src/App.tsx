import React, { useState, useEffect } from 'react';
import { 
  Instagram, Phone, Shield, Heart, MapPin, Search, 
  MessageSquare, AlertTriangle, CheckCircle2, Award, 
  Settings, Loader2, Play, Users, Landmark, HelpCircle, 
  X, Check, ExternalLink, Calendar, Mail
} from 'lucide-react';
import { VCLDatabase } from './db';
import { Registration, TournamentInfo, MatchFixture } from './types';

// Component Imports
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RegistrationForm from './components/RegistrationForm';
import RulesSection from './components/RulesSection';
import Announcements from './components/Announcements';
import Gallery from './components/Gallery';
import FAQSection from './components/FAQSection';
import AdminDashboard from './components/AdminDashboard';
import MatchSchedule from './components/MatchSchedule';

export default function App() {
  // Global States
  const [currentTab, setCurrentTab] = useState('home');
  const [tournamentInfo, setTournamentInfo] = useState<TournamentInfo>(VCLDatabase.getTournamentInfo());
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  
  // App Loading State
  const [isLoading, setIsLoading] = useState(true);

  // Fixtures State
  const [fixtures, setFixtures] = useState<MatchFixture[]>(VCLDatabase.getMatchFixtures());

  // Public Registry Search State
  const [publicSearchQuery, setPublicSearchQuery] = useState('');
  const [searchedPlayer, setSearchedPlayer] = useState<Registration | null>(null);
  const [searchAttempted, setSearchAttempted] = useState(false);

  useEffect(() => {
    // Simulate premium sports loader
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    // Initial load check
    checkAdminStatus();

    // Listen for admin changes
    window.addEventListener('vcl_admin_status_changed', checkAdminStatus);

    const handleFixturesUpdate = () => {
      setFixtures(VCLDatabase.getMatchFixtures());
    };
    window.addEventListener('vcl_fixtures_updated', handleFixturesUpdate);

    return () => {
      window.removeEventListener('vcl_admin_status_changed', checkAdminStatus);
      window.removeEventListener('vcl_fixtures_updated', handleFixturesUpdate);
      clearTimeout(timer);
    };
  }, []);

  const checkAdminStatus = () => {
    setIsAdminLoggedIn(sessionStorage.getItem('vcl_admin_logged') === 'true');
  };

  const handleUpdateTournamentInfo = (updatedInfo: TournamentInfo) => {
    setTournamentInfo(updatedInfo);
  };

  // Public Player Search query handler
  const handlePublicSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!publicSearchQuery.trim()) return;

    const allRegs = VCLDatabase.getRegistrations();
    const found = allRegs.find(
      r => r.id.toLowerCase() === publicSearchQuery.trim().toLowerCase() ||
           r.fullName.toLowerCase() === publicSearchQuery.trim().toLowerCase()
    );

    setSearchedPlayer(found || null);
    setSearchAttempted(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-center relative overflow-hidden">
        {/* Animated Stadium Lights Overlay */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-red-600/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-amber-500/10 rounded-full blur-[100px] animate-pulse" />
        
        {/* Spinner Logo Wrapper */}
        <div className="relative z-10 space-y-4">
          <div className="relative w-24 h-24 mx-auto mb-4 bg-black border-2 border-amber-500/40 rounded-3xl p-1.5 animate-bounce shadow-[0_0_25px_rgba(234,179,8,0.25)]">
            <img
              src={tournamentInfo.logoUrl || "/assets/input_file_0.png"}
              alt="VCL Logo"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex items-center justify-center gap-2">
            <Loader2 className="w-5 h-5 text-amber-500 animate-spin" />
            <p className="text-white font-display font-extrabold tracking-widest text-sm uppercase">
              VCL SEASON 2 LOADING...
            </p>
          </div>
          <p className="text-[10px] text-slate-500 font-mono tracking-wide">
            "Play With Passion • Play With Pride"
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans selection:bg-amber-500 selection:text-black pb-12">
      
      {/* Floating Header Navigation */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          // Scroll to top on tab navigation
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        isAdminLoggedIn={isAdminLoggedIn}
        onLogout={() => {
          sessionStorage.removeItem('vcl_admin_logged');
          checkAdminStatus();
          if (currentTab === 'admin') setCurrentTab('home');
        }}
        onOpenAdminLogin={() => {
          if (isAdminLoggedIn) {
            setCurrentTab('admin');
          } else {
            setShowAdminLoginModal(true);
          }
        }}
        tournamentInfo={tournamentInfo}
      />

      {/* Main Content Area */}
      <main className="pt-24 md:pt-28">

        {/* Tab Router Switch */}
        {currentTab === 'home' && (
          <div className="space-y-16">
            {/* Hero Banner Component */}
            <Hero
              tournamentInfo={tournamentInfo}
              onRegisterClick={() => setCurrentTab('register')}
              onRulesClick={() => setCurrentTab('rules')}
              onContactClick={() => {
                const element = document.getElementById('footer-contact-section');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* QUICK BULLETIN BAR (Pre-fetch announcements) */}
            <div className="max-w-4xl mx-auto px-4">
              <div className="bg-gradient-to-r from-red-950/40 via-slate-900 to-amber-950/40 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3 text-center md:text-left">
                  <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                    <Calendar className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-white font-display font-black text-xs md:text-sm uppercase tracking-wide">
                      HAVE YOU REGISTERED YET?
                    </h4>
                    <p className="text-[10px] md:text-xs text-slate-400 font-sans">
                      Don't miss the premium draft system. Slots are filling up fast!
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentTab('register')}
                  className="px-5 py-2 bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-display font-bold text-xs uppercase rounded-lg hover:from-amber-400 hover:to-yellow-500 transition-all cursor-pointer"
                >
                  Enter Registration
                </button>
              </div>
            </div>

            {/* MEET OUR HOST / ORGANIZER (Image 2) */}
            <section className="max-w-5xl mx-auto px-4">
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-10 relative overflow-hidden">
                {/* Visual Glow */}
                <div className="absolute top-0 left-0 w-44 h-44 bg-amber-500/5 blur-3xl rounded-full" />
                <div className="absolute bottom-0 right-0 w-44 h-44 bg-red-600/5 blur-3xl rounded-full" />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
                  
                  {/* Organizer Photo frame (Image 2) */}
                  <div className="md:col-span-5 flex justify-center">
                    <div className="relative w-64 h-64 md:w-72 md:h-72 bg-gradient-to-tr from-amber-500 to-purple-600 rounded-full p-1.5 shadow-2xl overflow-hidden relative group">
                      <div className="absolute inset-0 bg-black rounded-full overflow-hidden">
                        <img
                          src={tournamentInfo.hostPhotoUrl || "/assets/input_file_1.png"}
                          alt={`Host Mr. ${tournamentInfo.hostName}`}
                          className="w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Organizer Details */}
                  <div className="md:col-span-7 space-y-4 text-center md:text-left">
                    <span className="inline-block px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono font-bold text-[10px] uppercase tracking-wider">
                      Host & Chief Organizer
                    </span>
                    <h3 className="text-2xl md:text-4xl font-black font-display text-white uppercase tracking-tight">
                      {tournamentInfo.hostName}
                    </h3>
                    <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-sans">
                      "Welcome to the second grand season of Vishwa Cricket League (VCL). VCL represents unity, high-octane talent, and professional district-level athletics. We are committed to giving every talented cricketer a premium draft platform to showcase their dedication and play with raw passion."
                    </p>
                    
                    {/* Direct Contact links */}
                    <div className="flex flex-wrap gap-4 pt-2 justify-center md:justify-start">
                      <a
                        href={`https://wa.me/${tournamentInfo.hostWhatsApp.replace(/\s+/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 bg-slate-950 border border-slate-800 hover:border-amber-500/40 px-4 py-2 rounded-lg text-xs font-bold text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4 text-green-500" />
                        Chat on WhatsApp
                      </a>
                      <a
                        href={`tel:${tournamentInfo.hostWhatsApp}`}
                        className="flex items-center gap-2 bg-slate-950 border border-slate-800 px-4 py-2 rounded-lg text-xs font-bold text-slate-300 cursor-pointer"
                      >
                        <Phone className="w-4 h-4 text-amber-500" />
                        Call: {tournamentInfo.hostWhatsApp}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* PUBLIC PLAYERS LOOKUP / REGISTRY STATUS CHECK */}
            <section className="max-w-4xl mx-auto px-4">
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl glow-gold text-center space-y-5">
                <div>
                  <h3 className="text-lg md:text-xl font-black font-display text-white uppercase tracking-wide">
                    CHECK REGISTRATION STATUS
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Enter your Registration ID (e.g., VCL2-XXXXX) or Full Name to search and verify your slot status instantly.
                  </p>
                </div>

                {/* Search query box */}
                <form onSubmit={handlePublicSearch} className="flex gap-2 max-w-lg mx-auto">
                  <input
                    type="text"
                    placeholder="Enter Registration ID or Full Name..."
                    value={publicSearchQuery}
                    onChange={(e) => setPublicSearchQuery(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white font-medium focus:border-amber-500/80 focus:outline-none"
                    id="input-public-search"
                  />
                  <button
                    type="submit"
                    className="px-5 bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-display font-bold text-xs uppercase rounded-lg hover:from-amber-400 hover:to-yellow-500 cursor-pointer flex items-center gap-1"
                  >
                    <Search className="w-4 h-4" />
                    Search
                  </button>
                </form>

                {/* Status Output Box */}
                {searchAttempted && (
                  <div className="border border-slate-800 bg-slate-950/80 p-5 rounded-xl text-left max-w-xl mx-auto">
                    {searchedPlayer ? (
                      <div className="space-y-4">
                        <div className="flex items-start justify-between border-b border-slate-900 pb-2.5">
                          <div>
                            <h4 className="text-white font-display font-bold text-sm">{searchedPlayer.fullName}</h4>
                            <p className="text-[10px] text-slate-500 font-mono mt-0.5">ID: {searchedPlayer.id}</p>
                          </div>
                          <span className={`px-2.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                            searchedPlayer.paymentStatus === 'Approved' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900' :
                            searchedPlayer.paymentStatus === 'Rejected' ? 'bg-red-950 text-red-400 border border-red-900' :
                            'bg-amber-950 text-amber-400 border border-amber-900'
                          }`}>
                            {searchedPlayer.paymentStatus}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-y-2 text-xs">
                          <p className="text-slate-500">Playing Role:</p>
                          <p className="text-white text-right font-semibold">{searchedPlayer.playingRole}</p>
                          
                          <p className="text-slate-500">Jersey Size:</p>
                          <p className="text-white text-right font-semibold">{searchedPlayer.jerseySize}</p>

                          <p className="text-slate-500">Verification Stamp:</p>
                          <p className="text-white text-right font-mono text-[10px]">
                            {new Date(searchedPlayer.registeredAt).toLocaleDateString()}
                          </p>
                        </div>

                        {searchedPlayer.paymentStatus === 'Approved' && (
                          <div className="p-3 bg-emerald-950/30 border border-emerald-500/20 text-emerald-400 text-xs rounded-lg flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                            <span>Your payment is verified. Welcome to the VCL Season 2 drafting pool!</span>
                          </div>
                        )}

                        {searchedPlayer.paymentStatus === 'Rejected' && (
                          <div className="p-3 bg-red-950/30 border border-red-500/20 text-red-400 text-xs rounded-lg space-y-1">
                            <div className="flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 flex-shrink-0 text-red-500" />
                              <strong className="font-bold">Registration Rejected:</strong>
                            </div>
                            <p className="text-[11px] text-slate-400 pl-6 italic">
                              "{searchedPlayer.rejectionReason || 'Receipt details do not match'}"
                            </p>
                          </div>
                        )}

                        {searchedPlayer.paymentStatus === 'Pending' && (
                          <div className="p-3 bg-amber-950/30 border border-amber-500/20 text-amber-400 text-xs rounded-lg flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin text-amber-500 flex-shrink-0" />
                            <span>Payment is pending verification. Make sure you sent your receipt to the host on WhatsApp.</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-4 space-y-1">
                        <AlertTriangle className="w-8 h-8 text-slate-600 mx-auto" />
                        <p className="text-slate-400 text-xs font-bold font-display uppercase">No player found</p>
                        <p className="text-slate-500 text-[10px]">Check spelling or confirm if you submitted registration correctly.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>

            {/* VENUE MAP PLACEHOLDER */}
            <section className="max-w-4xl mx-auto px-4">
              <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-red-500" />
                    <h3 className="font-display font-black text-white text-base md:text-lg uppercase tracking-wide">
                      TOURNAMENT VENUE
                    </h3>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">Status: Awaiting Host Reveal</span>
                </div>

                <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-800 relative bg-slate-950 flex flex-col items-center justify-center text-center p-4">
                  {/* Custom Stylized Maps Vector Placeholder */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.06),transparent_60%)]" />
                  
                  <div className="relative z-10 space-y-3 max-w-sm">
                    <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center justify-center mx-auto text-red-400">
                      <Landmark className="w-6 h-6 animate-pulse" />
                    </div>
                    <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider">
                      Vishwa Cricket Grounds
                    </h4>
                    <p className="text-slate-400 text-xs font-sans leading-relaxed">
                      "To be announced by the Host." Ansh Kushwaha is coordinating with regional stadium boards to secure an elite cricket pitch with grass outfield and high-luminosity floodlights.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* QUICK FAQ AND CONTACT BANNER ROW */}
            <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
              {/* FAQ box */}
              <div 
                onClick={() => setCurrentTab('faq')}
                className="bg-slate-900/20 border border-slate-850 hover:border-amber-500/30 p-5 rounded-xl flex gap-4 cursor-pointer group transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 flex-shrink-0">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-display font-bold text-sm uppercase tracking-wide group-hover:text-amber-400">
                    Frequently Asked Questions
                  </h4>
                  <p className="text-[11px] text-slate-400 font-sans mt-1">
                    Confused about the drafts, fees, rules, or jerseys? Read answers to everything.
                  </p>
                </div>
              </div>

              {/* Rules box */}
              <div 
                onClick={() => setCurrentTab('rules')}
                className="bg-slate-900/20 border border-slate-850 hover:border-red-500/30 p-5 rounded-xl flex gap-4 cursor-pointer group transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500 flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-display font-bold text-sm uppercase tracking-wide group-hover:text-red-400">
                    Official Rules & Codex
                  </h4>
                  <p className="text-[11px] text-slate-400 font-sans mt-1">
                    Check official VCL game specifications, over limits, player draft rules.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

        {currentTab === 'register' && (
          <RegistrationForm
            tournamentInfo={tournamentInfo}
            onSuccessRegistered={() => {
              // Successfully registered, auto status check updates
            }}
          />
        )}

        {currentTab === 'rules' && (
          <RulesSection onRegisterClick={() => setCurrentTab('register')} />
        )}

        {currentTab === 'schedule' && (
          <MatchSchedule fixtures={fixtures} />
        )}

        {currentTab === 'announcements' && (
          <Announcements />
        )}

        {currentTab === 'gallery' && (
          <Gallery />
        )}

        {currentTab === 'faq' && (
          <FAQSection />
        )}

        {currentTab === 'admin' && (
          <AdminDashboard
            tournamentInfo={tournamentInfo}
            onUpdateTournamentInfo={handleUpdateTournamentInfo}
          />
        )}

      </main>

      {/* FOOTER & CONTACT US (Always visible at the bottom) */}
      <footer id="footer-contact-section" className="bg-slate-950 border-t border-slate-900 mt-20 pt-12 pb-8 px-4 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
          
          {/* Brand Col */}
          <div className="md:col-span-3 space-y-4 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="w-10 h-10 rounded-lg overflow-hidden border border-amber-500/40 p-0.5 bg-black">
                <img
                  src={tournamentInfo.logoUrl || "/assets/input_file_0.png"}
                  alt="VCL Logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="text-sm font-black text-white tracking-widest uppercase font-display leading-tight">
                  VCL Season 2
                </h4>
                <p className="text-[9px] font-mono tracking-widest text-slate-500 uppercase leading-none mt-1">
                  Vishwa Cricket League
                </p>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              "Play With Passion • Play With Pride." The leading individual-entry cricket league tournament in the region, connecting dreams, athletic skills, and competitive fire.
            </p>

            {/* COLORFUL SOCIAL MEDIA CHANNELS */}
            <div className="flex justify-center md:justify-start gap-4">
              {/* Instagram: Pink/Orange gradient style */}
              <a
                href="https://www.instagram.com/criic.vishwa?igsh=MTVsNmdveWF5anYzNw=="
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow hover:scale-110 transition-transform cursor-pointer"
                title="VCL Instagram Profile"
              >
                <Instagram className="w-5 h-5" />
              </a>

              {/* TikTok: Cyan/Red split futuristic neon style */}
              <a
                href="https://www.tiktok.com/@criic.vishwa"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 hover:text-red-400 hover:border-red-500/40 shadow hover:scale-110 transition-transform cursor-pointer"
                title="VCL TikTok Account"
              >
                <span className="font-display font-extrabold text-[13px] tracking-tighter">TikTok</span>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-2 text-center md:text-left">
            <h5 className="font-display font-bold text-white text-xs uppercase tracking-wider mb-4 border-b border-slate-900 pb-1 inline-block">
              Links
            </h5>
            <ul className="space-y-2 text-xs text-slate-400 font-semibold uppercase font-display">
              <li>
                <button onClick={() => { setCurrentTab('home'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-amber-400 cursor-pointer">
                  Homepage
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('register'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-amber-400 cursor-pointer">
                  Register
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('rules'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-amber-400 cursor-pointer">
                  Rules
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('announcements'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-amber-400 cursor-pointer">
                  Bulletins
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentTab('gallery'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-amber-400 cursor-pointer">
                  Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Core Official Contacts Column */}
          <div className="md:col-span-3 text-center md:text-left space-y-4">
            <h5 className="font-display font-bold text-white text-xs uppercase tracking-wider border-b border-slate-900 pb-1 inline-block">
              Official Contact
            </h5>
            
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Users className="w-4 h-4 text-amber-500" />
                <span className="text-slate-300">Host: <strong className="text-white">{tournamentInfo.hostName}</strong></span>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <MessageSquare className="w-4 h-4 text-emerald-500" />
                <span className="text-slate-300">WhatsApp: <strong className="text-white font-mono">{tournamentInfo.hostWhatsApp}</strong></span>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Phone className="w-4 h-4 text-red-500" />
                <span className="text-slate-300">Phone: <strong className="text-white font-mono">{tournamentInfo.hostWhatsApp}</strong></span>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span className="text-slate-300">Venue: <strong className="text-white">{tournamentInfo.venueText}</strong></span>
              </div>
            </div>
          </div>

          {/* Creator & Developer Spotlight Column */}
          <div className="md:col-span-4 text-center md:text-left space-y-4">
            <h5 className="font-display font-bold text-white text-xs uppercase tracking-wider border-b border-slate-900 pb-1 inline-block">
              Creator & Developer
            </h5>
            <div className="flex flex-col sm:flex-row items-center md:items-start gap-4 bg-slate-900/40 p-4 rounded-xl border border-slate-900 hover:border-amber-500/20 transition-all duration-300">
              <div className="relative w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-cyan-500 via-purple-500 to-amber-500 shadow-lg overflow-hidden shrink-0">
                <div className="w-full h-full rounded-full bg-black overflow-hidden">
                  <img
                    src="/assets/input_file_3.png"
                    alt="Mandip Sahani"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </div>
              <div className="space-y-2 text-center sm:text-left">
                <div>
                  <h6 className="text-white font-display font-black text-sm uppercase tracking-wider leading-none">
                    Mandip Sahani
                  </h6>
                  <p className="text-[10px] text-cyan-400 font-mono mt-1">
                    Web Developer
                  </p>
                </div>
                <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                  Crafting high-performance web applications with passion and precision.
                </p>
                <div>
                  <a
                    href="https://wa.me/9779706087797"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-300 rounded-full text-[10px] font-mono font-bold uppercase transition-all duration-300 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Copywrite */}
        <div className="border-t border-slate-900 pt-6 text-center text-[10px] text-slate-500 font-mono flex flex-col sm:flex-row items-center justify-between gap-4 max-w-7xl mx-auto">
          <p>© 2026 Vishwa Cricket League (VCL) Season 2. Play with Passion, Play with Pride.</p>
          <div className="flex items-center gap-1">
            <span>Admin managed:</span>
            <button
              onClick={() => {
                if (isAdminLoggedIn) setCurrentTab('admin');
                else setShowAdminLoginModal(true);
              }}
              className="text-amber-500 hover:underline cursor-pointer"
            >
              Control Panel Login
            </button>
          </div>
        </div>
      </footer>

      {/* QUICK FLOATING ADMIN LOGIN MODAL PORTAL */}
      {showAdminLoginModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl w-full max-w-sm p-6 relative shadow-2xl glow-red">
            {/* Close trigger */}
            <button
              onClick={() => setShowAdminLoginModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white cursor-pointer"
              id="admin-modal-close"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center justify-center mx-auto mb-3 text-red-500">
                <Settings className="w-5 h-5 animate-spin" />
              </div>
              <h3 className="font-display font-black text-white uppercase text-base tracking-wider">
                Organizer Verification
              </h3>
              <p className="text-[10px] text-slate-500">Authorized personnel lock gate.</p>
            </div>

            {/* Injected Admin login form */}
            <AdminLoginForm
              onLoginSuccess={() => {
                setIsAdminLoggedIn(true);
                setShowAdminLoginModal(false);
                setCurrentTab('admin');
              }}
            />
          </div>
        </div>
      )}

    </div>
  );
}

// Compact Verification gate helper component for modal popup
function AdminLoginForm({ onLoginSuccess }: { onLoginSuccess: () => void }) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  const handleLocalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // admin / 102938msd12
    if (user === 'admin' && pass === '102938msd12') {
      sessionStorage.setItem('vcl_admin_logged', 'true');
      window.dispatchEvent(new Event('vcl_admin_status_changed'));
      onLoginSuccess();
    } else {
      setError('Incorrect username or password.');
    }
  };

  return (
    <form onSubmit={handleLocalSubmit} className="space-y-4">
      {error && (
        <p className="text-[10px] text-red-400 bg-red-950/20 border border-red-500/30 p-2 rounded text-center">
          {error}
        </p>
      )}
      <div>
        <label className="block text-slate-400 text-[9px] font-bold uppercase tracking-wider mb-1 font-display">Username</label>
        <input
          type="text"
          required
          value={user}
          onChange={(e) => setUser(e.target.value)}
          placeholder="E.g. admin"
          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-white"
          id="modal-admin-user"
        />
      </div>
      <div>
        <label className="block text-slate-400 text-[9px] font-bold uppercase tracking-wider mb-1 font-display">Password</label>
        <input
          type="password"
          required
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="••••••••"
          className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs text-white"
          id="modal-admin-pass"
        />
      </div>
      <button
        type="submit"
        className="w-full py-2 bg-gradient-to-r from-red-500 to-crimson-600 hover:from-red-400 hover:to-crimson-500 text-white font-display font-bold text-xs uppercase rounded transition-all cursor-pointer shadow-md"
        id="modal-admin-submit"
      >
        Authenticate
      </button>
    </form>
  );
}
