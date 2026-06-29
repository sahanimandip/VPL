import React, { useState, useEffect } from 'react';
import { 
  Lock, UserCheck, ShieldAlert, Check, X, FileSpreadsheet, Eye, 
  Trash2, Plus, Calendar, Megaphone, Image as ImageIcon, Award, 
  BookOpen, HelpCircle, Save, Download, RefreshCw 
} from 'lucide-react';
import { VCLDatabase } from '../db';
import { Registration, TournamentInfo, Rule, GalleryPhoto, Announcement, MatchFixture } from '../types';

interface AdminDashboardProps {
  tournamentInfo: TournamentInfo;
  onUpdateTournamentInfo: (info: TournamentInfo) => void;
}

export default function AdminDashboard({ tournamentInfo, onUpdateTournamentInfo }: AdminDashboardProps) {
  // Login State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Tab State
  const [activeTab, setActiveTab] = useState<'players' | 'settings' | 'gallery' | 'announcements' | 'schedule'>('players');

  // Database States
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [rules, setRules] = useState<Rule[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [gallery, setGallery] = useState<GalleryPhoto[]>([]);
  const [fixtures, setFixtures] = useState<MatchFixture[]>([]);

  // Form states for Match Fixtures
  const [newMatchNumber, setNewMatchNumber] = useState<number>(1);
  const [newTeamA, setNewTeamA] = useState('');
  const [newTeamB, setNewTeamB] = useState('');
  const [newMatchDate, setNewMatchDate] = useState('');
  const [newMatchTime, setNewMatchTime] = useState('');
  const [newMatchVenue, setNewMatchVenue] = useState('Vishwa Cricket Ground, Birgunj');
  const [newMatchStatus, setNewMatchStatus] = useState<MatchFixture['status']>('Upcoming');
  const [newMatchResult, setNewMatchResult] = useState('');
  const [editingFixtureId, setEditingFixtureId] = useState<string | null>(null);

  // Filter/Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Form inputs for managing settings
  const [startDateText, setStartDateText] = useState(tournamentInfo.startDateText);
  const [venueText, setVenueText] = useState(tournamentInfo.venueText);
  const [esewaNumber, setEsewaNumber] = useState(tournamentInfo.esewaNumber);
  const [esewaAccountName, setEsewaAccountName] = useState(tournamentInfo.esewaAccountName);
  const [registrationFee, setRegistrationFee] = useState(tournamentInfo.registrationFee);
  const [countdownDate, setCountdownDate] = useState(tournamentInfo.countdownDate || '');
  const [hostName, setHostName] = useState(tournamentInfo.hostName || "Ansh Kushwaha");
  const [hostWhatsApp, setHostWhatsApp] = useState(tournamentInfo.hostWhatsApp || "+977 9826284784");

  // Dynamic Base64 state for uploaded assets
  const [logoUrl, setLogoUrl] = useState(tournamentInfo.logoUrl || '');
  const [hostPhotoUrl, setHostPhotoUrl] = useState(tournamentInfo.hostPhotoUrl || '');
  const [esewaQrUrl, setEsewaQrUrl] = useState(tournamentInfo.esewaQrUrl || '');

  // Form inputs for additions
  const [newRuleTitle, setNewRuleTitle] = useState('');
  const [newRuleContent, setNewRuleContent] = useState('');
  const [newAnnTitle, setNewAnnTitle] = useState('');
  const [newAnnContent, setNewAnnContent] = useState('');
  const [newAnnImportant, setNewAnnImportant] = useState(false);
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCaption, setNewPhotoCaption] = useState('');
  const [galleryFileBase64, setGalleryFileBase64] = useState('');
  const [galleryFileName, setGalleryFileName] = useState('');

  // Image compressor to stay safely under localStorage quota (max width/height, medium quality JPEG)
  const compressImage = (base64Str: string, maxWidth = 800, maxHeight = 800): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.7)); // 0.7 Quality handles size/clarity beautifully
        } else {
          resolve(base64Str);
        }
      };
      img.onerror = () => resolve(base64Str);
    });
  };

  const handleLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64 = reader.result as string;
      const compressed = await compressImage(base64, 400, 400);
      setLogoUrl(compressed);
    };
  };

  const handleHostPhotoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64 = reader.result as string;
      const compressed = await compressImage(base64, 600, 600);
      setHostPhotoUrl(compressed);
    };
  };

  const handleEsewaQrFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64 = reader.result as string;
      const compressed = await compressImage(base64, 500, 500);
      setEsewaQrUrl(compressed);
    };
  };

  const handleGalleryFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64 = reader.result as string;
      const compressed = await compressImage(base64, 1000, 1000);
      setGalleryFileBase64(compressed);
      setGalleryFileName(file.name);
    };
  };

  // Photo Viewer Modal
  const [viewingReg, setViewingReg] = useState<Registration | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectInput, setShowRejectInput] = useState(false);

  // Check login on mount
  useEffect(() => {
    const adminSession = sessionStorage.getItem('vcl_admin_logged');
    if (adminSession === 'true') {
      setIsLoggedIn(true);
    }
    loadData();
  }, []);

  const loadData = () => {
    setRegistrations(VCLDatabase.getRegistrations());
    setRules(VCLDatabase.getRules());
    setAnnouncements(VCLDatabase.getAnnouncements());
    setGallery(VCLDatabase.getGalleryPhotos());
    const currentFixtures = VCLDatabase.getMatchFixtures();
    setFixtures(currentFixtures);
    if (!editingFixtureId) {
      setNewMatchNumber((currentFixtures.length > 0 ? Math.max(...currentFixtures.map(f => f.matchNumber)) : 0) + 1);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    // REQUIRED CREDENTIALS: admin / 102938msd12
    if (username === 'admin' && password === '102938msd12') {
      setIsLoggedIn(true);
      sessionStorage.setItem('vcl_admin_logged', 'true');
      // Custom event to trigger navbar status
      window.dispatchEvent(new Event('vcl_admin_status_changed'));
    } else {
      setLoginError('Incorrect Username or Password. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('vcl_admin_logged');
    window.dispatchEvent(new Event('vcl_admin_status_changed'));
  };

  // Registration Actions
  const handleApproveStatus = (id: string) => {
    const reg = registrations.find(r => r.id === id);
    if (reg) {
      const updatedReg: Registration = { ...reg, paymentStatus: 'Approved', rejectionReason: undefined };
      VCLDatabase.saveRegistration(updatedReg);
      loadData();
      if (viewingReg?.id === id) setViewingReg(updatedReg);
    }
  };

  const handleRejectStatus = (id: string) => {
    if (!rejectionReason.trim()) {
      alert('Please provide a reason for rejection.');
      return;
    }
    const reg = registrations.find(r => r.id === id);
    if (reg) {
      const updatedReg: Registration = { 
        ...reg, 
        paymentStatus: 'Rejected', 
        rejectionReason: rejectionReason 
      };
      VCLDatabase.saveRegistration(updatedReg);
      loadData();
      setViewingReg(updatedReg);
      setRejectionReason('');
      setShowRejectInput(false);
    }
  };

  const handleDeletePlayer = (id: string) => {
    if (window.confirm("Are you sure you want to permanently delete this player registration?")) {
      VCLDatabase.deleteRegistration(id);
      loadData();
      setViewingReg(null);
    }
  };

  // Tournament Info Action
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedInfo: TournamentInfo = {
      ...tournamentInfo,
      startDateText,
      venueText,
      esewaNumber,
      esewaAccountName,
      registrationFee,
      countdownDate: countdownDate || undefined,
      hostName,
      hostWhatsApp,
      logoUrl: logoUrl || undefined,
      hostPhotoUrl: hostPhotoUrl || undefined,
      esewaQrUrl: esewaQrUrl || undefined
    };
    VCLDatabase.updateTournamentInfo(updatedInfo);
    onUpdateTournamentInfo(updatedInfo);
    alert('Tournament settings updated successfully!');
  };

  // Rules Actions
  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleTitle.trim() || !newRuleContent.trim()) return;
    const newRule: Rule = {
      id: 'r_' + Math.random().toString(36).substr(2, 9),
      title: newRuleTitle,
      content: newRuleContent
    };
    const updatedRules = [...rules, newRule];
    VCLDatabase.saveRules(updatedRules);
    setRules(updatedRules);
    setNewRuleTitle('');
    setNewRuleContent('');
    alert('Rule added successfully!');
  };

  const handleDeleteRule = (id: string) => {
    const updatedRules = rules.filter(r => r.id !== id);
    VCLDatabase.saveRules(updatedRules);
    setRules(updatedRules);
  };

  // Gallery Actions
  const handleAddGalleryPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    const url = galleryFileBase64 || newPhotoUrl.trim() || 'https://images.unsplash.com/photo-1540747737956-37872404a831?auto=format&fit=crop&q=80&w=1200';
    VCLDatabase.saveGalleryPhoto({
      url,
      caption: newPhotoCaption
    });
    setNewPhotoUrl('');
    setNewPhotoCaption('');
    setGalleryFileBase64('');
    setGalleryFileName('');
    loadData();
    window.dispatchEvent(new Event('vcl_gallery_updated'));
    alert('Photo added to gallery!');
  };

  const handleDeletePhoto = (id: string) => {
    VCLDatabase.deleteGalleryPhoto(id);
    loadData();
    window.dispatchEvent(new Event('vcl_gallery_updated'));
  };

  // Announcement Actions
  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnTitle.trim() || !newAnnContent.trim()) return;
    VCLDatabase.saveAnnouncement({
      title: newAnnTitle,
      content: newAnnContent,
      important: newAnnImportant
    });
    setNewAnnTitle('');
    setNewAnnContent('');
    setNewAnnImportant(false);
    loadData();
    window.dispatchEvent(new Event('vcl_announcements_updated'));
    alert('Announcement broadcasted!');
  };

  const handleDeleteAnnouncement = (id: string) => {
    VCLDatabase.deleteAnnouncement(id);
    loadData();
    window.dispatchEvent(new Event('vcl_announcements_updated'));
  };

  // Match Fixture Actions
  const handleSaveFixture = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamA.trim() || !newTeamB.trim() || !newMatchDate.trim() || !newMatchTime.trim()) {
      alert('Please fill in Team A, Team B, Date, and Time.');
      return;
    }

    const fixtureData: MatchFixture = {
      id: editingFixtureId || 'f_' + Date.now().toString(36),
      matchNumber: Number(newMatchNumber),
      teamA: newTeamA.trim(),
      teamB: newTeamB.trim(),
      date: newMatchDate.trim(),
      time: newMatchTime.trim(),
      venue: newMatchVenue.trim(),
      status: newMatchStatus,
      result: newMatchResult.trim() || undefined
    };

    VCLDatabase.saveMatchFixture(fixtureData);
    
    // Reset form
    setNewTeamA('');
    setNewTeamB('');
    setNewMatchDate('');
    setNewMatchTime('');
    setNewMatchVenue('Vishwa Cricket Ground, Birgunj');
    setNewMatchStatus('Upcoming');
    setNewMatchResult('');
    setEditingFixtureId(null);
    
    // Reload
    loadData();
    window.dispatchEvent(new Event('vcl_fixtures_updated'));
    alert(editingFixtureId ? 'Fixture updated successfully!' : 'New Match scheduled successfully!');
  };

  const handleEditFixture = (fixture: MatchFixture) => {
    setEditingFixtureId(fixture.id);
    setNewMatchNumber(fixture.matchNumber);
    setNewTeamA(fixture.teamA);
    setNewTeamB(fixture.teamB);
    setNewMatchDate(fixture.date);
    setNewMatchTime(fixture.time);
    setNewMatchVenue(fixture.venue);
    setNewMatchStatus(fixture.status);
    setNewMatchResult(fixture.result || '');
  };

  const handleDeleteFixture = (id: string) => {
    if (confirm('Are you sure you want to delete this match fixture?')) {
      VCLDatabase.deleteMatchFixture(id);
      loadData();
      window.dispatchEvent(new Event('vcl_fixtures_updated'));
    }
  };

  const handleCancelFixtureEdit = () => {
    setEditingFixtureId(null);
    setNewTeamA('');
    setNewTeamB('');
    setNewMatchDate('');
    setNewMatchTime('');
    setNewMatchVenue('Vishwa Cricket Ground, Birgunj');
    setNewMatchStatus('Upcoming');
    setNewMatchResult('');
    const currentFixtures = VCLDatabase.getMatchFixtures();
    setNewMatchNumber((currentFixtures.length > 0 ? Math.max(...currentFixtures.map(f => f.matchNumber)) : 0) + 1);
  };

  // Export to Excel (CSV format)
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Registration ID,Full Name,Father's Name,Age,DOB,Address,District,Contact,WhatsApp,Role,Batting Hand,Bowling Style,Jersey Size,Payment Status,Date Registered\n";
    
    registrations.forEach(r => {
      csvContent += `"${r.id}","${r.fullName}","${r.fatherName}",${r.age},"${r.dob}","${r.fullAddress}","${r.district}","${r.contactNumber}","${r.whatsAppNumber}","${r.playingRole}","${r.battingHand}","${r.bowlingStyle}","${r.jerseySize}","${r.paymentStatus}","${r.registeredAt}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "VCL_Season_2_Players_List.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Search and Filter Logic
  const filteredPlayers = registrations.filter(player => {
    const matchesSearch = 
      player.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      player.whatsAppNumber.includes(searchQuery);

    const matchesRole = roleFilter === 'All' || player.playingRole === roleFilter;
    const matchesStatus = statusFilter === 'All' || player.paymentStatus === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  // Render Login Gate
  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto py-16 px-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden glow-red">
          {/* Cover light */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-[100px] rounded-full" />
          
          <div className="text-center mb-6">
            <div className="w-14 h-14 bg-red-950/60 border border-red-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-red-500">
              <Lock className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-xl md:text-2xl font-black font-display text-white uppercase tracking-wider">
              Secure Organizer Gate
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Enter credentials to access the VCL Season 2 Admin Portal.
            </p>
          </div>

          {loginError && (
            <div className="p-3 mb-4 bg-red-950/40 border border-red-500/30 text-red-400 text-xs rounded-lg font-sans">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5 font-display">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white focus:border-red-500/80 focus:outline-none"
                id="admin-username-input"
              />
            </div>

            <div>
              <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5 font-display">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white focus:border-red-500/80 focus:outline-none"
                id="admin-password-input"
              />
            </div>

            <button
              type="submit"
              id="admin-login-submit"
              className="w-full py-3 bg-gradient-to-r from-red-500 to-crimson-600 hover:from-red-400 hover:to-crimson-500 text-white font-display font-bold text-xs tracking-wider uppercase rounded-lg transition-all duration-300 glow-button-red cursor-pointer"
            >
              Verify Credentials
            </button>
          </form>

          <p className="text-[10px] text-center text-slate-600 font-mono mt-6">
            Authorized Personnel Only
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl md:text-3xl font-black font-display text-white uppercase tracking-wider">
              ORGANIZER CONTROL ROOM
            </h1>
            <span className="px-2 py-0.5 bg-red-950/60 border border-red-500/40 text-red-400 font-mono font-bold text-[9px] uppercase rounded">
              Secure
            </span>
          </div>
          <p className="text-xs text-slate-400 font-sans mt-1">
            Welcome, Host <strong className="text-white">Ansh Kushwaha</strong>. Oversee player verification, rules, media, and broadcasts.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-xs font-bold text-slate-300 hover:text-amber-400 rounded-lg transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
            Export to Excel
          </button>
          <button
            onClick={handleLogout}
            id="admin-logout-btn"
            className="px-3.5 py-2 bg-red-950/30 border border-red-900/50 hover:bg-red-950/60 text-xs font-bold text-red-400 rounded-lg transition-all cursor-pointer"
          >
            Lock Session
          </button>
        </div>
      </div>

      {/* Tabs Layout Row */}
      <div className="flex flex-wrap gap-2 bg-slate-900/40 border border-slate-800 p-1.5 rounded-xl mb-6 max-w-3xl">
        <button
          onClick={() => setActiveTab('players')}
          className={`flex-1 min-w-[100px] py-2 text-center text-xs font-bold uppercase font-display rounded-lg tracking-wider transition-all cursor-pointer ${
            activeTab === 'players' ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow font-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          Player Pool
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex-1 min-w-[150px] py-2 text-center text-xs font-bold uppercase font-display rounded-lg tracking-wider transition-all cursor-pointer ${
            activeTab === 'settings' ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow font-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          Tournament & Rules
        </button>
        <button
          onClick={() => setActiveTab('schedule')}
          className={`flex-1 min-w-[100px] py-2 text-center text-xs font-bold uppercase font-display rounded-lg tracking-wider transition-all cursor-pointer ${
            activeTab === 'schedule' ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow font-black' : 'text-slate-400 hover:text-white'
          }`}
          id="admin-tab-schedule"
        >
          Schedule
        </button>
        <button
          onClick={() => setActiveTab('gallery')}
          className={`flex-1 min-w-[100px] py-2 text-center text-xs font-bold uppercase font-display rounded-lg tracking-wider transition-all cursor-pointer ${
            activeTab === 'gallery' ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow font-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          Gallery Media
        </button>
        <button
          onClick={() => setActiveTab('announcements')}
          className={`flex-1 min-w-[100px] py-2 text-center text-xs font-bold uppercase font-display rounded-lg tracking-wider transition-all cursor-pointer ${
            activeTab === 'announcements' ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow font-black' : 'text-slate-400 hover:text-white'
          }`}
        >
          Bulletins
        </button>
      </div>

      {/* Dynamic Tab Renderings */}
      
      {/* Tab 1: Players List */}
      {activeTab === 'players' && (
        <div className="space-y-6">
          {/* Search/Filters Block */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-900/20 p-4 rounded-xl border border-slate-800">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-display">
                Search Players
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Name, Reg ID, Phone, District..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-display">
                Role Filter
              </label>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-white cursor-pointer"
              >
                <option value="All">All Roles</option>
                <option value="Batsman">Batsman</option>
                <option value="Bowler">Bowler</option>
                <option value="All-rounder">All-rounder</option>
                <option value="Wicketkeeper">Wicketkeeper</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5 font-display">
                Payment Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-2 text-xs text-white cursor-pointer"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Registrations List Grid */}
          {filteredPlayers.length === 0 ? (
            <div className="text-center py-16 bg-slate-900/10 border border-slate-800 rounded-xl">
              <ShieldAlert className="w-10 h-10 text-slate-700 mx-auto mb-2" />
              <p className="text-slate-400 font-display font-bold uppercase text-sm">No registrations match filters</p>
              <p className="text-slate-500 text-xs mt-1">Try adjusting your filters or search keywords.</p>
            </div>
          ) : (
            <div className="overflow-x-auto bg-slate-900/30 rounded-xl border border-slate-800/80">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950 text-[10px] text-slate-500 font-bold uppercase tracking-wider font-display">
                    <th className="p-4">Reg ID</th>
                    <th className="p-4">Player Details</th>
                    <th className="p-4">Cricket Profile</th>
                    <th className="p-4">Contact Info</th>
                    <th className="p-4">District</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900 text-xs text-slate-300">
                  {filteredPlayers.map((player) => (
                    <tr key={player.id} className="hover:bg-slate-900/30 transition-colors">
                      <td className="p-4 font-mono font-bold text-amber-500">{player.id}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded bg-slate-950 overflow-hidden border border-slate-800">
                            {player.photoUrl ? (
                              <img src={player.photoUrl} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            ) : (
                              <div className="text-[9px] text-slate-600 text-center flex items-center justify-center h-full">No Pic</div>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-white font-display text-sm leading-tight">{player.fullName}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">Father: {player.fatherName}</p>
                            <p className="text-[10px] text-slate-500 font-mono">DOB: {player.dob} ({player.age} yrs)</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="space-y-0.5">
                          <p className="text-white font-semibold">
                            Role: <span className="text-emerald-400">{player.playingRole}</span>
                          </p>
                          <p className="text-[10px] text-slate-400">Batting: {player.battingHand}</p>
                          <p className="text-[10px] text-slate-500 font-mono">Jersey: {player.jerseySize}</p>
                        </div>
                      </td>
                      <td className="p-4 font-mono">
                        <p className="text-white">{player.contactNumber}</p>
                        <p className="text-[10px] text-slate-500">WhatsApp: {player.whatsAppNumber}</p>
                      </td>
                      <td className="p-4 font-medium text-slate-300">{player.district}</td>
                      <td className="p-4 text-center">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          player.paymentStatus === 'Approved' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900' :
                          player.paymentStatus === 'Rejected' ? 'bg-red-950 text-red-400 border border-red-900' :
                          'bg-amber-950 text-amber-400 border border-amber-900'
                        }`}>
                          {player.paymentStatus}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => { setViewingReg(player); setShowRejectInput(false); }}
                            className="p-1.5 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white rounded transition-colors cursor-pointer"
                            title="Verify Receipt & Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          
                          {player.paymentStatus === 'Pending' && (
                            <>
                              <button
                                onClick={() => handleApproveStatus(player.id)}
                                className="p-1.5 bg-emerald-950 text-emerald-400 border border-emerald-900 hover:bg-emerald-900 hover:text-white rounded transition-colors cursor-pointer"
                                title="Approve Registration"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => { setViewingReg(player); setShowRejectInput(true); }}
                                className="p-1.5 bg-red-950 text-red-400 border border-red-900 hover:bg-red-900 hover:text-white rounded transition-colors cursor-pointer"
                                title="Reject Registration"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}

                          <button
                            onClick={() => handleDeletePlayer(player.id)}
                            className="p-1.5 bg-slate-950 text-red-500 hover:bg-red-900 hover:text-white rounded transition-colors cursor-pointer"
                            title="Delete Permanently"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Tournament Info & Rules Settings */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Tournament Global Configuration Card */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Award className="w-5 h-5 text-amber-500" />
              <h2 className="font-display font-black text-white text-base md:text-lg uppercase tracking-wide">
                1. Tournament Details
              </h2>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Start Date Headline
                  </label>
                  <input
                    type="text"
                    required
                    value={startDateText}
                    onChange={(e) => setStartDateText(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Venue Location
                  </label>
                  <input
                    type="text"
                    required
                    value={venueText}
                    onChange={(e) => setVenueText(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Chief Organizer / Host Name
                  </label>
                  <input
                    type="text"
                    required
                    value={hostName}
                    onChange={(e) => setHostName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Host WhatsApp / Contact No
                  </label>
                  <input
                    type="text"
                    required
                    value={hostWhatsApp}
                    onChange={(e) => setHostWhatsApp(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    eSewa Account Name
                  </label>
                  <input
                    type="text"
                    required
                    value={esewaAccountName}
                    onChange={(e) => setEsewaAccountName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    eSewa Number
                  </label>
                  <input
                    type="text"
                    required
                    value={esewaNumber}
                    onChange={(e) => setEsewaNumber(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Fee Amount (Rs.)
                  </label>
                  <input
                    type="number"
                    required
                    value={registrationFee}
                    onChange={(e) => setRegistrationFee(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Set Live Countdown Target <span className="text-slate-500 font-normal">(Optional: YYYY-MM-DD format)</span>
                </label>
                <input
                  type="date"
                  value={countdownDate}
                  onChange={(e) => setCountdownDate(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                />
              </div>

              {/* BRANDING UPLOADS SUB-SECTION */}
              <div className="border-t border-slate-800 pt-4 space-y-4">
                <h3 className="text-xs font-bold font-display uppercase tracking-wider text-amber-500">
                  Custom Tournament Assets (Logo, Host & QR Code)
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Custom Logo Upload */}
                  <div className="space-y-1.5">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tournament Logo</span>
                    <div className="relative border border-slate-800 bg-slate-950 p-2 rounded-lg flex flex-col items-center justify-center text-center aspect-square overflow-hidden group">
                      {logoUrl ? (
                        <>
                          <img src={logoUrl} alt="Logo Preview" className="w-16 h-16 object-contain mb-1" referrerPolicy="no-referrer" />
                          <button
                            type="button"
                            onClick={() => setLogoUrl('')}
                            className="text-[9px] text-red-500 hover:underline font-bold uppercase cursor-pointer"
                          >
                            Reset Default
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="text-[10px] text-slate-500 mb-1 font-sans">Standard Logo</span>
                          <label className="px-2 py-1 bg-slate-900 border border-slate-800 text-slate-300 rounded text-[9px] font-bold uppercase cursor-pointer hover:border-amber-500/50">
                            Upload File
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleLogoFileChange}
                              className="hidden"
                            />
                          </label>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Custom Host Photo Upload */}
                  <div className="space-y-1.5">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Host/Organizer Photo</span>
                    <div className="relative border border-slate-800 bg-slate-950 p-2 rounded-lg flex flex-col items-center justify-center text-center aspect-square overflow-hidden group">
                      {hostPhotoUrl ? (
                        <>
                          <img src={hostPhotoUrl} alt="Host Preview" className="w-16 h-16 object-cover rounded-full mb-1" referrerPolicy="no-referrer" />
                          <button
                            type="button"
                            onClick={() => setHostPhotoUrl('')}
                            className="text-[9px] text-red-500 hover:underline font-bold uppercase cursor-pointer"
                          >
                            Reset Default
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="text-[10px] text-slate-500 mb-1 font-sans">Standard Ansh Photo</span>
                          <label className="px-2 py-1 bg-slate-900 border border-slate-800 text-slate-300 rounded text-[9px] font-bold uppercase cursor-pointer hover:border-amber-500/50">
                            Upload File
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleHostPhotoFileChange}
                              className="hidden"
                            />
                          </label>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Custom eSewa QR Upload */}
                  <div className="space-y-1.5">
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">eSewa QR Code</span>
                    <div className="relative border border-slate-800 bg-slate-950 p-2 rounded-lg flex flex-col items-center justify-center text-center aspect-square overflow-hidden group">
                      {esewaQrUrl ? (
                        <>
                          <img src={esewaQrUrl} alt="eSewa QR Preview" className="w-16 h-16 object-contain mb-1" referrerPolicy="no-referrer" />
                          <button
                            type="button"
                            onClick={() => setEsewaQrUrl('')}
                            className="text-[9px] text-red-500 hover:underline font-bold uppercase cursor-pointer"
                          >
                            Reset Default
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="text-[10px] text-slate-500 mb-1 font-sans">Standard QR</span>
                          <label className="px-2 py-1 bg-slate-900 border border-slate-800 text-slate-300 rounded text-[9px] font-bold uppercase cursor-pointer hover:border-amber-500/50">
                            Upload File
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleEsewaQrFileChange}
                              className="hidden"
                            />
                          </label>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-display font-black text-xs tracking-wider uppercase rounded-lg hover:from-amber-400 hover:to-yellow-500 cursor-pointer"
              >
                Save General Settings
              </button>
            </form>
          </div>

          {/* Rules Management Card */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <BookOpen className="w-5 h-5 text-red-500" />
              <h2 className="font-display font-black text-white text-base md:text-lg uppercase tracking-wide">
                2. Rules & Drafting Guidelines
              </h2>
            </div>

            {/* Current rules list */}
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2 no-scrollbar">
              {rules.map((rule) => (
                <div key={rule.id} className="p-3 bg-slate-950 border border-slate-800/80 rounded-lg flex items-start justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-white font-display uppercase tracking-wider">{rule.title}</h4>
                    <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{rule.content}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteRule(rule.id)}
                    className="p-1 hover:text-red-500 transition-colors cursor-pointer"
                    title="Delete Rule"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Rule adding form */}
            <form onSubmit={handleAddRule} className="space-y-3 bg-slate-950 p-4 border border-slate-800 rounded-xl">
              <h3 className="text-xs font-bold uppercase text-amber-500 font-display">Add Custom Rule</h3>
              <div>
                <input
                  type="text"
                  required
                  placeholder="Rule Title"
                  value={newRuleTitle}
                  onChange={(e) => setNewRuleTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <textarea
                  required
                  placeholder="Rule details and codex rules..."
                  rows={2}
                  value={newRuleContent}
                  onChange={(e) => setNewRuleContent(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-xs text-white resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-1.5 bg-red-950 text-red-400 border border-red-900/50 hover:bg-red-900 hover:text-white rounded text-xs font-bold uppercase transition-all cursor-pointer"
              >
                Deploy Rule
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Tab 3: Gallery Media Management */}
      {activeTab === 'gallery' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Gallery addition panel */}
          <div className="lg:col-span-1 bg-slate-900/40 border border-slate-800 rounded-xl p-6 h-fit space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <ImageIcon className="w-5 h-5 text-amber-500" />
              <h2 className="font-display font-black text-white text-base uppercase tracking-wider">
                Upload Season Media
              </h2>
            </div>

            <form onSubmit={handleAddGalleryPhoto} className="space-y-4">
              <div>
                <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Upload Image File <span className="text-amber-500 font-extrabold">(Mobile Friendly)</span>
                </label>
                <div className="relative border border-dashed border-slate-800 hover:border-amber-500/50 bg-slate-950/60 p-4 rounded-xl text-center group cursor-pointer transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleGalleryFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    id="gallery-file-input"
                  />
                  <ImageIcon className="w-6 h-6 text-slate-500 group-hover:text-amber-500 mx-auto mb-1.5 transition-colors" />
                  <p className="text-xs text-slate-400 font-bold font-display uppercase tracking-wider">
                    {galleryFileName ? `Selected: ${galleryFileName}` : "Take Photo or Browse Library"}
                  </p>
                  <p className="text-[9px] text-slate-500 mt-1 font-sans">Camera uploads will be compressed automatically.</p>
                </div>
              </div>

              {!galleryFileBase64 && (
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Or Paste Photo URL <span className="text-slate-500">(Optional)</span>
                  </label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={newPhotoUrl}
                    onChange={(e) => setNewPhotoUrl(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
              )}

              {galleryFileBase64 && (
                <div className="border border-slate-800 p-2 rounded-lg bg-slate-950 flex flex-col items-center">
                  <span className="text-[9px] text-slate-500 uppercase font-mono font-bold mb-1">Image Preview</span>
                  <img src={galleryFileBase64} alt="Gallery Preview" className="h-28 object-contain rounded border border-slate-800" referrerPolicy="no-referrer" />
                  <button
                    type="button"
                    onClick={() => { setGalleryFileBase64(''); setGalleryFileName(''); }}
                    className="text-[9px] text-red-500 font-bold uppercase mt-1.5 hover:underline cursor-pointer"
                  >
                    Remove Selection
                  </button>
                </div>
              )}

              <div>
                <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Media Caption / Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="Caption describing match or venue"
                  value={newPhotoCaption}
                  onChange={(e) => setNewPhotoCaption(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-display font-black text-xs tracking-wider uppercase rounded-lg hover:from-amber-400 hover:to-yellow-500 cursor-pointer shadow-lg"
              >
                Publish Image
              </button>
            </form>
          </div>

          {/* Gallery Listing Grid */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-display">Active Gallery Media</h2>
            {gallery.length === 0 ? (
              <p className="text-xs text-slate-500 bg-slate-900/10 p-6 text-center border rounded-xl border-slate-800">No photos uploaded.</p>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {gallery.map((photo) => (
                  <div key={photo.id} className="bg-slate-950 p-3 border border-slate-800 rounded-xl relative group">
                    <div className="aspect-video bg-slate-900 rounded overflow-hidden relative">
                      <img src={photo.url} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      
                      <button
                        onClick={() => handleDeletePhoto(photo.id)}
                        className="absolute top-2 right-2 w-7 h-7 bg-black/80 border border-slate-800 hover:text-red-500 rounded-full flex items-center justify-center text-slate-400 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-white font-medium mt-2 truncate">{photo.caption}</p>
                    <p className="text-[9px] text-slate-500 font-mono">{photo.uploadedAt}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: Announcements/Bulletins Broadcast */}
      {activeTab === 'announcements' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add announcements */}
          <div className="lg:col-span-1 bg-slate-900/40 border border-slate-800 rounded-xl p-6 h-fit space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Megaphone className="w-5 h-5 text-red-500" />
              <h2 className="font-display font-black text-white text-base uppercase tracking-wider">
                Broadcast Bulletin
              </h2>
            </div>

            <form onSubmit={handleAddAnnouncement} className="space-y-4">
              <div>
                <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Announcement Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="Headline announcement"
                  value={newAnnTitle}
                  onChange={(e) => setNewAnnTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Message Content
                </label>
                <textarea
                  required
                  placeholder="Enter details..."
                  rows={4}
                  value={newAnnContent}
                  onChange={(e) => setNewAnnContent(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white resize-none"
                />
              </div>

              <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <input
                  type="checkbox"
                  checked={newAnnImportant}
                  onChange={(e) => setNewAnnImportant(e.target.checked)}
                  id="checkbox-important-ann"
                  className="w-4 h-4 text-red-500 rounded cursor-pointer"
                />
                <label htmlFor="checkbox-important-ann" className="text-xs text-slate-300 font-medium cursor-pointer">
                  Mark as Important (Glowing Red alert)
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-gradient-to-r from-red-500 to-crimson-600 text-white font-display font-black text-xs tracking-wider uppercase rounded-lg hover:from-red-400 hover:to-crimson-500 transition-all cursor-pointer shadow-md"
              >
                Send Broadcast
              </button>
            </form>
          </div>

          {/* Announcements list */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-display">Active Bulletins</h2>
            {announcements.length === 0 ? (
              <p className="text-xs text-slate-500 bg-slate-900/10 p-6 text-center border rounded-xl border-slate-800">No active announcements.</p>
            ) : (
              <div className="space-y-3">
                {announcements.map((ann) => (
                  <div key={ann.id} className={`p-4 rounded-xl border flex items-start justify-between gap-4 ${
                    ann.important ? 'bg-red-950/10 border-red-500/30' : 'bg-slate-950 border-slate-800'
                  }`}>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">{ann.title}</h4>
                        {ann.important && (
                          <span className="px-1.5 py-0.2 bg-red-600 text-white font-mono font-bold text-[8px] uppercase rounded">
                            Alert
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 leading-relaxed whitespace-pre-line">{ann.content}</p>
                      <p className="text-[9px] text-slate-500 font-mono mt-2">Broadcasted on {ann.date}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteAnnouncement(ann.id)}
                      className="p-1 hover:text-red-500 transition-colors cursor-pointer"
                      title="Remove Bulletin"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 5: Schedule / Matches Manager */}
      {activeTab === 'schedule' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add/Edit Fixture Form */}
          <div className="lg:col-span-1 bg-slate-900/40 border border-slate-800 rounded-xl p-6 h-fit space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Calendar className="w-5 h-5 text-amber-500" />
              <h2 className="font-display font-black text-white text-base uppercase tracking-wider">
                {editingFixtureId ? 'Edit Match Fixture' : 'Schedule New Match'}
              </h2>
            </div>

            <form onSubmit={handleSaveFixture} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Match Number
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={newMatchNumber}
                    onChange={(e) => setNewMatchNumber(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Status
                  </label>
                  <select
                    value={newMatchStatus}
                    onChange={(e) => setNewMatchStatus(e.target.value as MatchFixture['status'])}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  >
                    <option value="Upcoming">Upcoming</option>
                    <option value="Live">Live</option>
                    <option value="Completed">Completed</option>
                    <option value="Delayed">Delayed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Team A (Home)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Birgunj Warriors"
                  value={newTeamA}
                  onChange={(e) => setNewTeamA(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Team B (Away)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kalaiya Kings"
                  value={newTeamB}
                  onChange={(e) => setNewTeamB(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Match Date
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2026-07-15"
                    value={newMatchDate}
                    onChange={(e) => setNewMatchDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    Match Time
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 10:00 AM"
                    value={newMatchTime}
                    onChange={(e) => setNewMatchTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Venue / Location
                </label>
                <input
                  type="text"
                  required
                  value={newMatchVenue}
                  onChange={(e) => setNewMatchVenue(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  Result or Match Info (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Birgunj Warriors won by 4 wickets"
                  value={newMatchResult}
                  onChange={(e) => setNewMatchResult(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2 bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-display font-black text-xs tracking-wider uppercase rounded-lg hover:from-amber-400 hover:to-yellow-500 transition-all cursor-pointer shadow-md"
                >
                  {editingFixtureId ? 'Update Fixture' : 'Schedule Match'}
                </button>
                {editingFixtureId && (
                  <button
                    type="button"
                    onClick={handleCancelFixtureEdit}
                    className="px-4 py-2 bg-slate-850 hover:bg-slate-800 border border-slate-800 text-slate-300 font-display font-bold text-xs uppercase rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Fixtures List view */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-display">VCL Matches & Fixtures ({fixtures.length})</h2>
            {fixtures.length === 0 ? (
              <p className="text-xs text-slate-500 bg-slate-900/10 p-6 text-center border rounded-xl border-slate-800">No matches scheduled yet.</p>
            ) : (
              <div className="space-y-3">
                {fixtures.map((fixture) => (
                  <div key={fixture.id} className="p-4 bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-amber-500 uppercase tracking-widest bg-amber-500/5 px-1.5 py-0.2 border border-amber-500/10 rounded">
                          Match #{fixture.matchNumber}
                        </span>
                        <span className={`px-2 py-0.2 rounded text-[9px] font-mono tracking-wider font-bold uppercase ${
                          fixture.status === 'Live' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 animate-pulse' :
                          fixture.status === 'Completed' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/30' :
                          fixture.status === 'Delayed' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                          'bg-red-500/10 text-red-400 border border-red-500/30'
                        }`}>
                          {fixture.status}
                        </span>
                      </div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wider font-display pt-1">
                        {fixture.teamA} <span className="text-red-500 font-bold px-1 text-[10px]">vs</span> {fixture.teamB}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-mono">
                        Date: {fixture.date} | Time: {fixture.time} | Venue: {fixture.venue}
                      </p>
                      {fixture.result && (
                        <p className="text-[10px] text-amber-400 bg-amber-500/5 border border-amber-500/10 rounded-lg p-1 px-2 mt-1 inline-block">
                          <strong>Note:</strong> {fixture.result}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                      <button
                        onClick={() => handleEditFixture(fixture)}
                        className="p-1.5 bg-slate-900 border border-slate-800 hover:border-amber-500/30 text-slate-400 hover:text-amber-400 rounded transition-colors cursor-pointer"
                        title="Edit Fixture"
                      >
                        <Save className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteFixture(fixture.id)}
                        className="p-1.5 bg-slate-900 border border-slate-800 hover:border-red-500/30 text-slate-400 hover:text-red-500 rounded transition-colors cursor-pointer"
                        title="Delete Fixture"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Verification / Photo Viewer / Rejection Modal */}
      {viewingReg && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-950 border border-slate-800 w-full max-w-4xl rounded-2xl p-6 shadow-2xl relative my-8">
            {/* Modal Close */}
            <button
              onClick={() => { setViewingReg(null); setShowRejectInput(false); }}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Title */}
            <div className="border-b border-slate-900 pb-3 mb-6">
              <p className="text-[10px] font-mono text-amber-500 font-black uppercase">Receipt and Upload Audit</p>
              <h2 className="text-xl font-bold font-display text-white uppercase mt-0.5">
                Player ID Verification: <span className="text-amber-400 font-mono">{viewingReg.id}</span>
              </h2>
            </div>

            {/* Verification Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Left Details */}
              <div className="md:col-span-5 space-y-4">
                <div className="bg-slate-900/60 p-4 border border-slate-900 rounded-xl space-y-3 text-xs">
                  <h3 className="font-display font-bold text-amber-500 uppercase border-b border-slate-800 pb-1">Player Profile</h3>
                  <div className="grid grid-cols-2 gap-y-2">
                    <p className="text-slate-500">Full Name:</p>
                    <p className="text-white font-bold text-right">{viewingReg.fullName}</p>
                    <p className="text-slate-500">Father's Name:</p>
                    <p className="text-white font-semibold text-right">{viewingReg.fatherName}</p>
                    <p className="text-slate-500">DOB (Age):</p>
                    <p className="text-white text-right">{viewingReg.dob} ({viewingReg.age} yrs)</p>
                    <p className="text-slate-500">Address:</p>
                    <p className="text-white text-right truncate" title={viewingReg.fullAddress}>{viewingReg.fullAddress}</p>
                    <p className="text-slate-500">District:</p>
                    <p className="text-white text-right">{viewingReg.district}</p>
                    <p className="text-slate-500">Contact No:</p>
                    <p className="text-white text-right font-mono">{viewingReg.contactNumber}</p>
                    <p className="text-slate-500">WhatsApp No:</p>
                    <p className="text-white text-right font-mono">{viewingReg.whatsAppNumber}</p>
                  </div>
                </div>

                <div className="bg-slate-900/60 p-4 border border-slate-900 rounded-xl space-y-3 text-xs">
                  <h3 className="font-display font-bold text-amber-500 uppercase border-b border-slate-800 pb-1">Cricket Profile</h3>
                  <div className="grid grid-cols-2 gap-y-2">
                    <p className="text-slate-500">Playing Role:</p>
                    <p className="text-emerald-400 font-bold text-right">{viewingReg.playingRole}</p>
                    <p className="text-slate-500">Batting Hand:</p>
                    <p className="text-white text-right">{viewingReg.battingHand}</p>
                    <p className="text-slate-500">Bowling Style:</p>
                    <p className="text-white text-right">{viewingReg.bowlingStyle}</p>
                    <p className="text-slate-500">Jersey Size:</p>
                    <p className="text-red-400 font-bold text-right tracking-wider">{viewingReg.jerseySize}</p>
                    <p className="text-slate-500">Emergency:</p>
                    <p className="text-white text-right font-mono">{viewingReg.emergencyContact}</p>
                  </div>
                </div>

                {/* Verification Status Banner */}
                <div className={`p-3 rounded-lg border text-xs text-center font-bold uppercase tracking-wider ${
                  viewingReg.paymentStatus === 'Approved' ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400' :
                  viewingReg.paymentStatus === 'Rejected' ? 'bg-red-950/40 border-red-500/30 text-red-400' :
                  'bg-amber-950/40 border-amber-500/30 text-amber-400'
                }`}>
                  Current Status: {viewingReg.paymentStatus}
                  {viewingReg.rejectionReason && (
                    <p className="text-[10px] text-slate-400 lowercase italic normal-case font-normal mt-1">
                      Reason: "{viewingReg.rejectionReason}"
                    </p>
                  )}
                </div>
              </div>

              {/* Right Media Uploads Viewers */}
              <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Passport photo */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Passport size Photo</span>
                  <div className="aspect-square bg-slate-900 border border-slate-800 rounded-lg overflow-hidden flex items-center justify-center">
                    {viewingReg.photoUrl ? (
                      <img src={viewingReg.photoUrl} alt="Player Profile" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    ) : (
                      <span className="text-[11px] text-slate-600">No Photo</span>
                    )}
                  </div>
                </div>

                {/* eSewa Payment screenshot */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">eSewa Payment Screenshot</span>
                  <div className="aspect-square bg-slate-900 border border-slate-800 rounded-lg overflow-hidden flex items-center justify-center relative group">
                    {viewingReg.paymentScreenshotUrl ? (
                      <img src={viewingReg.paymentScreenshotUrl} alt="Payment screenshot" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    ) : (
                      <span className="text-[11px] text-slate-600">No Receipt</span>
                    )}
                    <a
                      href={viewingReg.paymentScreenshotUrl}
                      download={`VCL2_Payment_${viewingReg.id}.png`}
                      className="absolute bottom-2 right-2 px-2.5 py-1 bg-black/80 text-[10px] text-amber-400 rounded-md border border-slate-800 hover:text-white"
                      referrerPolicy="no-referrer"
                    >
                      Download
                    </a>
                  </div>
                </div>

                {/* Citizenship photo */}
                {viewingReg.citizenshipUrl && (
                  <div className="space-y-1 sm:col-span-2">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Citizenship / National ID Card</span>
                    <div className="aspect-video bg-slate-900 border border-slate-800 rounded-lg overflow-hidden flex items-center justify-center relative">
                      <img src={viewingReg.citizenshipUrl} alt="ID card" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                      <a
                        href={viewingReg.citizenshipUrl}
                        download={`VCL2_ID_${viewingReg.id}.png`}
                        className="absolute bottom-2 right-2 px-2.5 py-1 bg-black/80 text-[10px] text-amber-400 rounded-md border border-slate-800 hover:text-white"
                        referrerPolicy="no-referrer"
                      >
                        Download
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Rejection Input field */}
            {showRejectInput && (
              <div className="bg-slate-900/60 p-4 border border-red-500/20 rounded-xl my-4 space-y-2.5">
                <label className="block text-red-400 text-xs font-bold uppercase font-display">Provide Rejection Reason</label>
                <input
                  type="text"
                  placeholder="E.g., Payment screenshot is blurry/invalid or Player under aged"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded px-3.5 py-2 text-xs text-white"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => handleRejectStatus(viewingReg.id)}
                    className="px-4 py-1.5 bg-red-600 text-white rounded text-xs font-bold uppercase hover:bg-red-500 cursor-pointer"
                  >
                    Confirm Rejection
                  </button>
                  <button
                    onClick={() => setShowRejectInput(false)}
                    className="px-4 py-1.5 bg-slate-850 text-slate-300 rounded text-xs font-semibold uppercase hover:bg-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Action Bottom Row inside modal */}
            <div className="border-t border-slate-900/60 pt-4 mt-6 flex justify-between items-center gap-4">
              <p className="text-[10px] text-slate-500 font-mono">ID: {viewingReg.id}</p>

              <div className="flex gap-2">
                {viewingReg.paymentStatus === 'Pending' && !showRejectInput && (
                  <>
                    <button
                      onClick={() => handleApproveStatus(viewingReg.id)}
                      className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-display font-bold text-xs uppercase rounded-lg shadow cursor-pointer"
                    >
                      Approve Player
                    </button>
                    <button
                      onClick={() => setShowRejectInput(true)}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-red-400 hover:text-red-300 border border-red-900/30 font-display font-bold text-xs uppercase rounded-lg cursor-pointer"
                    >
                      Reject Player
                    </button>
                  </>
                )}
                
                <button
                  onClick={() => { setViewingReg(null); setShowRejectInput(false); }}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-display font-bold text-xs uppercase rounded-lg cursor-pointer"
                >
                  Close Audit
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
