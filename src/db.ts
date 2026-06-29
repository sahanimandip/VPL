import { Registration, TournamentInfo, Rule, GalleryPhoto, Announcement, MatchFixture } from './types';

const STORAGE_KEYS = {
  REGISTRATIONS: 'vcl_s2_registrations',
  TOURNAMENT_INFO: 'vcl_s2_tournament_info',
  RULES: 'vcl_s2_rules',
  GALLERY: 'vcl_s2_gallery',
  ANNOUNCEMENTS: 'vcl_s2_announcements',
  FAQ: 'vcl_s2_faq',
  MATCH_FIXTURES: 'vcl_s2_match_fixtures'
};

const DEFAULT_TOURNAMENT_INFO: TournamentInfo = {
  startDateText: "To be announced by the Host",
  venueText: "To be announced by the Host",
  registrationFee: 100,
  esewaNumber: "9702346350",
  esewaAccountName: "Ans Kumar Kushwaha",
  countdownDate: "", // empty means "To be announced"
  hostName: "Ansh Kushwaha",
  hostWhatsApp: "+977 9826284784"
};

const DEFAULT_RULES: Rule[] = [
  {
    id: 'r1',
    title: 'Individual Player Eligibility',
    content: 'Open to all cricket players. Participants must submit their real name, date of birth, and contact information. Only one registration is allowed per player.'
  },
  {
    id: 'r2',
    title: 'Match Format',
    content: 'The tournament will follow standard T20 rules. Semi-professional matches conducted under ICC regulations with seasoned district-level umpires.'
  },
  {
    id: 'r3',
    title: 'Jersey and Kit',
    content: 'Every registered player will receive an official VCL Season 2 Jersey as part of their participation. Players must bring their own personal safety gear (helmet, pads, gloves, etc.).'
  },
  {
    id: 'r4',
    title: 'Player Draft & Selection',
    content: 'All individually registered players will be placed into a draft pool. Captains will select balanced teams based on player roles, batting hands, and bowling styles to ensure competitive and fair matches.'
  },
  {
    id: 'r5',
    title: 'Code of Conduct',
    content: 'Zero tolerance for unsportsmanlike behavior, verbal abuse, or physical altercations. Players must respect the decision of the umpires and VCL organizers at all times.'
  }
];

const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    title: 'VCL Season 2 Registration is Live!',
    content: 'We are thrilled to announce that registration for the most awaited cricket event, Vishwa Cricket League (VCL) Season 2, is officially open! Scan the eSewa QR code, register, download your PDF receipt, and send it to us via WhatsApp to secure your slot!',
    date: '2026-06-25',
    important: true
  },
  {
    id: 'a2',
    title: 'Jersey Design Unveiling Soon',
    content: 'The executive committee is finalizing the premium VCL Season 2 custom jerseys. Registered players will get to select their jersey sizes and customized player names next week. Stay tuned!',
    date: '2026-06-28',
    important: false
  }
];

const DEFAULT_MATCH_FIXTURES: MatchFixture[] = [
  {
    id: 'f1',
    matchNumber: 1,
    teamA: 'Birgunj Warriors',
    teamB: 'Kalaiya Kings',
    date: '2026-07-15',
    time: '10:00 AM',
    venue: 'Vishwa Cricket Ground, Birgunj',
    status: 'Upcoming',
    result: 'Inaugural Match'
  },
  {
    id: 'f2',
    matchNumber: 2,
    teamA: 'Hetauda Hurricanes',
    teamB: 'Pokhara Rhinos',
    date: '2026-07-15',
    time: '02:00 PM',
    venue: 'Vishwa Cricket Ground, Birgunj',
    status: 'Upcoming',
    result: 'Group Stage'
  }
];

const DEFAULT_GALLERY: GalleryPhoto[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=1200',
    caption: 'VCL Season 1 Championship Match - Winning Moment',
    uploadedAt: '2026-06-20'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1608245365846-9f44be19c72e?auto=format&fit=crop&q=80&w=1200',
    caption: 'Best Batsman of Season 1 playing a classical cover drive',
    uploadedAt: '2026-06-21'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1540747737956-37872404a831?auto=format&fit=crop&q=80&w=1200',
    caption: 'Vishwa Cricket Ground illuminated by spectacular floodlights',
    uploadedAt: '2026-06-22'
  }
];

// Seed data for registrations so the Admin Dashboard is not empty
const SEED_REGISTRATIONS: Registration[] = [
  {
    id: 'VCL2-73941',
    fullName: 'Rahul Sharma',
    fatherName: 'Manoj Sharma',
    email: 'rahul.sharma@gmail.com',
    dob: '2004-05-15',
    age: 22,
    fullAddress: 'Birgunj-12, Parsa',
    district: 'Parsa',
    contactNumber: '+977 9812345678',
    whatsAppNumber: '+977 9812345678',
    playingRole: 'All-rounder',
    battingHand: 'Right-handed',
    bowlingStyle: 'Right-arm Medium',
    jerseySize: 'L',
    emergencyContact: '+977 9801234567',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400',
    citizenshipUrl: '',
    paymentScreenshotUrl: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&q=80&w=400',
    paymentStatus: 'Approved',
    registeredAt: '2026-06-28T14:30:00Z'
  },
  {
    id: 'VCL2-28401',
    fullName: 'Kiran Adhikari',
    fatherName: 'Ganesh Adhikari',
    email: 'kiran.adhikari@yahoo.com',
    dob: '2001-11-20',
    age: 24,
    fullAddress: 'Hetauda-4, Makwanpur',
    district: 'Makwanpur',
    contactNumber: '+977 9845678901',
    whatsAppNumber: '+977 9845678901',
    playingRole: 'Batsman',
    battingHand: 'Left-handed',
    bowlingStyle: 'Right-arm Off Break',
    jerseySize: 'M',
    emergencyContact: '+977 9812233445',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    citizenshipUrl: '',
    paymentScreenshotUrl: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&q=80&w=400',
    paymentStatus: 'Pending',
    registeredAt: '2026-06-29T08:15:00Z'
  },
  {
    id: 'VCL2-84910',
    fullName: 'Saurav Kushwaha',
    fatherName: 'Ramesh Kushwaha',
    dob: '2006-03-10',
    age: 20,
    fullAddress: 'Kalaiya-3, Bara',
    district: 'Bara',
    contactNumber: '+977 9808765432',
    whatsAppNumber: '+977 9808765432',
    playingRole: 'Wicketkeeper',
    battingHand: 'Right-handed',
    bowlingStyle: 'None',
    jerseySize: 'XL',
    emergencyContact: '+977 9811122233',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    citizenshipUrl: '',
    paymentScreenshotUrl: 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?auto=format&fit=crop&q=80&w=400',
    paymentStatus: 'Pending',
    registeredAt: '2026-06-29T09:20:00Z'
  }
];

export const VCLDatabase = {
  // Tournaments Info
  getTournamentInfo(): TournamentInfo {
    const data = localStorage.getItem(STORAGE_KEYS.TOURNAMENT_INFO);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.TOURNAMENT_INFO, JSON.stringify(DEFAULT_TOURNAMENT_INFO));
      return DEFAULT_TOURNAMENT_INFO;
    }
    return JSON.parse(data);
  },

  updateTournamentInfo(info: TournamentInfo): void {
    localStorage.setItem(STORAGE_KEYS.TOURNAMENT_INFO, JSON.stringify(info));
  },

  // Registrations
  getRegistrations(): Registration[] {
    const data = localStorage.getItem(STORAGE_KEYS.REGISTRATIONS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(SEED_REGISTRATIONS));
      return SEED_REGISTRATIONS;
    }
    return JSON.parse(data);
  },

  saveRegistration(reg: Registration): void {
    const regs = this.getRegistrations();
    // Check if duplicate ID or if we are updating
    const index = regs.findIndex(r => r.id === reg.id);
    if (index >= 0) {
      regs[index] = reg;
    } else {
      regs.unshift(reg); // Add to beginning
    }
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(regs));
  },

  deleteRegistration(id: string): void {
    const regs = this.getRegistrations();
    const filtered = regs.filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEYS.REGISTRATIONS, JSON.stringify(filtered));
  },

  // Rules
  getRules(): Rule[] {
    const data = localStorage.getItem(STORAGE_KEYS.RULES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.RULES, JSON.stringify(DEFAULT_RULES));
      return DEFAULT_RULES;
    }
    return JSON.parse(data);
  },

  saveRules(rules: Rule[]): void {
    localStorage.setItem(STORAGE_KEYS.RULES, JSON.stringify(rules));
  },

  // Gallery
  getGalleryPhotos(): GalleryPhoto[] {
    const data = localStorage.getItem(STORAGE_KEYS.GALLERY);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(DEFAULT_GALLERY));
      return DEFAULT_GALLERY;
    }
    return JSON.parse(data);
  },

  saveGalleryPhoto(photo: Omit<GalleryPhoto, 'id' | 'uploadedAt'>): void {
    const photos = this.getGalleryPhotos();
    const newPhoto: GalleryPhoto = {
      ...photo,
      id: 'g_' + Math.random().toString(36).substr(2, 9),
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    photos.unshift(newPhoto);
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(photos));
  },

  deleteGalleryPhoto(id: string): void {
    const photos = this.getGalleryPhotos();
    const filtered = photos.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(filtered));
  },

  // Announcements
  getAnnouncements(): Announcement[] {
    const data = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(DEFAULT_ANNOUNCEMENTS));
      return DEFAULT_ANNOUNCEMENTS;
    }
    return JSON.parse(data);
  },

  saveAnnouncement(ann: Omit<Announcement, 'id' | 'date'>): void {
    const anns = this.getAnnouncements();
    const newAnn: Announcement = {
      ...ann,
      id: 'a_' + Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0]
    };
    anns.unshift(newAnn);
    localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(anns));
  },

  deleteAnnouncement(id: string): void {
    const anns = this.getAnnouncements();
    const filtered = anns.filter(a => a.id !== id);
    localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(filtered));
  },

  // Match Fixtures
  getMatchFixtures(): MatchFixture[] {
    const data = localStorage.getItem(STORAGE_KEYS.MATCH_FIXTURES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.MATCH_FIXTURES, JSON.stringify(DEFAULT_MATCH_FIXTURES));
      return DEFAULT_MATCH_FIXTURES;
    }
    return JSON.parse(data);
  },

  saveMatchFixture(fixture: MatchFixture): void {
    const fixtures = this.getMatchFixtures();
    const index = fixtures.findIndex(f => f.id === fixture.id);
    if (index >= 0) {
      fixtures[index] = fixture;
    } else {
      fixtures.push(fixture);
    }
    // Sort matches by matchNumber
    fixtures.sort((a, b) => a.matchNumber - b.matchNumber);
    localStorage.setItem(STORAGE_KEYS.MATCH_FIXTURES, JSON.stringify(fixtures));
  },

  deleteMatchFixture(id: string): void {
    const fixtures = this.getMatchFixtures();
    const filtered = fixtures.filter(f => f.id !== id);
    localStorage.setItem(STORAGE_KEYS.MATCH_FIXTURES, JSON.stringify(filtered));
  }
};
