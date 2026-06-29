export interface Registration {
  id: string; // Unique Registration ID (e.g., VCL2-XXXXX)
  fullName: string;
  fatherName: string;
  email?: string;
  dob: string;
  age: number;
  fullAddress: string;
  district: string;
  contactNumber: string;
  whatsAppNumber: string;
  playingRole: 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicketkeeper';
  battingHand: 'Right-handed' | 'Left-handed';
  bowlingStyle: string;
  jerseySize: 'S' | 'M' | 'L' | 'XL' | 'XXL';
  emergencyContact: string;
  photoUrl: string; // Base64 passport photo
  citizenshipUrl?: string; // Base64 ID photo
  paymentScreenshotUrl: string; // Base64 payment screenshot
  paymentStatus: 'Pending' | 'Approved' | 'Rejected';
  registeredAt: string; // Date string
  rejectionReason?: string;
}

export interface TournamentInfo {
  startDateText: string; // E.g., "To be announced by the Host"
  venueText: string; // E.g., "To be announced by the Host"
  registrationFee: number; // 100
  esewaNumber: string; // 9702346350
  esewaAccountName: string; // Ans Kumar Kushwaha
  countdownDate?: string; // Optional target date for countdown if set (YYYY-MM-DD)
  hostName: string; // Ansh Kushwaha
  hostWhatsApp: string; // +977 9826284784
  logoUrl?: string; // Optional custom base64 logo
  hostPhotoUrl?: string; // Optional custom base64 host photo
  esewaQrUrl?: string; // Optional custom base64 eSewa QR code
}

export interface Rule {
  id: string;
  title: string;
  content: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  uploadedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  important: boolean;
}

export interface Sponsor {
  id: string;
  name: string;
  logoUrl: string;
}

export interface MatchFixture {
  id: string;
  matchNumber: number;
  teamA: string;
  teamB: string;
  date: string; // YYYY-MM-DD or custom text
  time: string; // HH:MM or custom text
  venue: string;
  status: 'Upcoming' | 'Live' | 'Completed' | 'Delayed';
  result?: string;
}

