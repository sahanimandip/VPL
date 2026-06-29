import React, { useState, useEffect } from 'react';
import { User, Shield, Phone, MapPin, Award, CheckCircle2, Upload, AlertTriangle, FileText, Send } from 'lucide-react';
import { VCLDatabase } from '../db';
import { Registration, TournamentInfo } from '../types';
import ReceiptPDF from './ReceiptPDF';

interface RegistrationFormProps {
  tournamentInfo: TournamentInfo;
  onSuccessRegistered: (reg: Registration) => void;
}

export default function RegistrationForm({ tournamentInfo, onSuccessRegistered }: RegistrationFormProps) {
  // Form State
  const [fullName, setFullName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [age, setAge] = useState<number>(0);
  const [fullAddress, setFullAddress] = useState('');
  const [district, setDistrict] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [whatsAppNumber, setWhatsAppNumber] = useState('');
  
  // Cricket Info
  const [playingRole, setPlayingRole] = useState<'Batsman' | 'Bowler' | 'All-rounder' | 'Wicketkeeper'>('Batsman');
  const [battingHand, setBattingHand] = useState<'Right-handed' | 'Left-handed'>('Right-handed');
  const [bowlingStyle, setBowlingStyle] = useState('');
  const [jerseySize, setJerseySize] = useState<'S' | 'M' | 'L' | 'XL' | 'XXL'>('M');
  
  // Additional Info
  const [emergencyContact, setEmergencyContact] = useState('');
  
  // File Uploads (Base64 strings)
  const [photoUrl, setPhotoUrl] = useState('');
  const [citizenshipUrl, setCitizenshipUrl] = useState('');
  const [paymentScreenshotUrl, setPaymentScreenshotUrl] = useState('');
  
  // File name helpers for UI feedback
  const [photoName, setPhotoName] = useState('');
  const [citizenshipName, setCitizenshipName] = useState('');
  const [paymentName, setPaymentName] = useState('');

  // Agreement State
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successRegistration, setSuccessRegistration] = useState<Registration | null>(null);

  // Auto age calculation when DOB changes
  useEffect(() => {
    if (dob) {
      const birthDate = new Date(dob);
      const today = new Date();
      let calculatedAge = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
      }
      setAge(calculatedAge >= 0 ? calculatedAge : 0);
    } else {
      setAge(0);
    }
  }, [dob]);

  // File to Base64 helper
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (base64: string) => void,
    nameSetter: (name: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setErrorMsg(`File ${file.name} is too large. Max size allowed is 2MB.`);
      return;
    }

    nameSetter(file.name);
    setErrorMsg('');

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setter(reader.result as string);
    };
    reader.onerror = (error) => {
      console.error("FileReader error: ", error);
    };
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Pre-validations
    if (!photoUrl) {
      setErrorMsg('Passport size photo is required.');
      return;
    }
    if (!paymentScreenshotUrl) {
      setErrorMsg('eSewa payment verification screenshot is required.');
      return;
    }
    if (!agreeTerms) {
      setErrorMsg('You must accept the Terms and Conditions to register.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Generate a Unique Registration ID
      const randNum = Math.floor(10000 + Math.random() * 90000); // 5 digit unique code
      const regId = `VCL2-${randNum}`;

      const newReg: Registration = {
        id: regId,
        fullName,
        fatherName,
        email: email || undefined,
        dob,
        age,
        fullAddress,
        district,
        contactNumber,
        whatsAppNumber,
        playingRole,
        battingHand,
        bowlingStyle: bowlingStyle || 'None',
        jerseySize,
        emergencyContact,
        photoUrl,
        citizenshipUrl: citizenshipUrl || undefined,
        paymentScreenshotUrl,
        paymentStatus: 'Pending',
        registeredAt: new Date().toISOString()
      };

      // Save to localStorage DB
      VCLDatabase.saveRegistration(newReg);

      // Trigger standard notification for admin views
      window.dispatchEvent(new Event('vcl_registrations_updated'));

      setSuccessRegistration(newReg);
      onSuccessRegistered(newReg);
    } catch (err) {
      setErrorMsg('An error occurred during submission. Please try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // WhatsApp Submission Action
  const handleWhatsAppShare = () => {
    if (!successRegistration) return;
    
    const prefilledMessage = `Hello VCL Organizers,
I have completed my registration for VCL Season 2 (Vishwa Cricket League).
Registration ID: ${successRegistration.id}
Please find my registration PDF attached for verification.
Thank you.`;

    const whatsappUrl = `https://wa.me/${tournamentInfo.hostWhatsApp.replace(/\s+/g, '')}?text=${encodeURIComponent(prefilledMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  // Render Success Receipt state
  if (successRegistration) {
    return (
      <div className="max-w-xl mx-auto py-10 px-4">
        <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-6 md:p-8 text-center relative overflow-hidden glow-gold">
          {/* Success Badge */}
          <div className="w-16 h-16 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-amber-500/30 animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <h2 className="text-2xl md:text-3xl font-black font-display text-white uppercase tracking-wider">
            REGISTRATION SUBMITTED!
          </h2>
          <p className="text-xs text-slate-400 font-mono tracking-widest uppercase mt-1">
            Registration ID: <span className="text-amber-400 font-extrabold">{successRegistration.id}</span>
          </p>

          <p className="text-xs md:text-sm text-slate-300 mt-4 leading-relaxed font-sans">
            Congratulations, <strong className="text-white">{successRegistration.fullName}</strong>! Your registration is recorded. To complete the process, follow these 2 simple steps:
          </p>

          {/* Guidelines steps */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 my-6 text-left space-y-3 text-xs md:text-sm">
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500 text-black font-mono font-bold flex items-center justify-center text-xs">
                1
              </span>
              <p className="text-slate-300 font-sans">
                Download your official <strong className="text-white">Registration PDF Receipt</strong> using the golden button below.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500 text-white font-mono font-bold flex items-center justify-center text-xs">
                2
              </span>
              <p className="text-slate-300 font-sans">
                Click the <strong className="text-white">Send via WhatsApp</strong> button to open WhatsApp and message the tournament organizers. Please attach the downloaded PDF receipt to your chat.
              </p>
            </div>
          </div>

          {/* Action Row */}
          <div className="space-y-4">
            <ReceiptPDF registration={successRegistration} tournamentInfo={tournamentInfo} />

            <button
              onClick={handleWhatsAppShare}
              id="whatsapp-share-btn"
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-display font-bold rounded-lg transition-all duration-300 shadow-[0_4px_15px_rgba(16,185,129,0.3)] w-full max-w-sm mx-auto cursor-pointer"
            >
              <Send className="w-5 h-5" />
              Send Registration via WhatsApp
            </button>
          </div>

          <p className="text-[11px] text-slate-500 font-sans mt-6">
            Organizer Host: Ansh Kushwaha ({tournamentInfo.hostWhatsApp})
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Form Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-4xl font-black font-display text-white uppercase tracking-tight">
          PLAYER <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-500">REGISTRATION</span>
        </h2>
        <p className="text-xs md:text-sm text-slate-400 font-sans mt-2">
          VCL Season 2 Individual Player Entrance. Complete all required fields honestly.
        </p>
      </div>

      {errorMsg && (
        <div className="mb-6 p-4 bg-red-950/30 border border-red-500/40 text-red-400 text-xs md:text-sm rounded-xl flex items-center gap-2.5">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 text-red-500" />
          <span className="font-medium font-sans">{errorMsg}</span>
        </div>
      )}

      {/* Registration Core Form */}
      <form onSubmit={handleRegisterSubmit} className="space-y-8 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl glass-card">
        
        {/* Section 1: Personal Profile */}
        <div className="space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <User className="w-5 h-5 text-red-500" />
            <h3 className="font-display font-black text-white text-base md:text-lg uppercase tracking-wide">
              1. Personal Information
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Passport Photo Upload */}
            <div className="md:col-span-2">
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Upload Passport-size Photo <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="w-24 h-28 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden shadow-inner relative">
                  {photoUrl ? (
                    <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <User className="w-10 h-10 text-slate-700" />
                  )}
                </div>
                <div className="w-full">
                  <div className="relative border border-dashed border-slate-800 hover:border-amber-500/50 bg-slate-950/60 p-4 rounded-xl text-center group cursor-pointer transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, setPhotoUrl, setPhotoName)}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      id="photo-file-input"
                    />
                    <Upload className="w-5 h-5 text-slate-500 group-hover:text-amber-500 mx-auto mb-1 transition-colors" />
                    <p className="text-[11px] text-slate-400 font-semibold font-display uppercase tracking-wider">
                      {photoName ? `Selected: ${photoName}` : "Choose Image (Max 2MB)"}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">JPEG, PNG, WEBP files supported</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="E.g., Ansh Kushwaha"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white font-medium focus:border-red-500/80 focus:outline-none transition-colors"
                id="input-fullname"
              />
            </div>

            {/* Father's Name */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Father's Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={fatherName}
                onChange={(e) => setFatherName(e.target.value)}
                placeholder="Enter father's name"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white font-medium focus:border-red-500/80 focus:outline-none transition-colors"
                id="input-fathername"
              />
            </div>

            {/* Email Address (Optional) */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Email Address <span className="text-slate-500 font-normal">(Optional)</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E.g., email@example.com"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white font-medium focus:border-red-500/80 focus:outline-none transition-colors"
                id="input-email"
              />
            </div>

            {/* Date of Birth & Calculated Age */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  Date of Birth <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs md:text-sm text-white font-medium focus:border-red-500/80 focus:outline-none transition-colors"
                  id="input-dob"
                />
              </div>
              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  Age <span className="text-slate-500">(Auto)</span>
                </label>
                <div className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs md:text-sm text-amber-400 font-mono font-bold">
                  {age ? `${age} Years Old` : 'Choose DOB'}
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Full Address <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={fullAddress}
                onChange={(e) => setFullAddress(e.target.value)}
                placeholder="Street address, ward, town"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white font-medium focus:border-red-500/80 focus:outline-none transition-colors"
                id="input-address"
              />
            </div>

            {/* District */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                District <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="E.g., Parsa, Bara, Makwanpur"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white font-medium focus:border-red-500/80 focus:outline-none transition-colors"
                id="input-district"
              />
            </div>

            {/* Contact Number */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Contact Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                placeholder="Primary phone number"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white font-mono font-medium focus:border-red-500/80 focus:outline-none transition-colors"
                id="input-contact"
              />
            </div>

            {/* WhatsApp Number */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                WhatsApp Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={whatsAppNumber}
                onChange={(e) => setWhatsAppNumber(e.target.value)}
                placeholder="WhatsApp number"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white font-mono font-medium focus:border-red-500/80 focus:outline-none transition-colors"
                id="input-whatsapp"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Cricket Information */}
        <div className="space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="font-display font-black text-white text-base md:text-lg uppercase tracking-wide">
              2. Cricket Profiles
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Playing Role */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Playing Role <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={playingRole}
                onChange={(e) => setPlayingRole(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-xs md:text-sm text-white font-medium focus:border-amber-500/80 focus:outline-none transition-colors cursor-pointer"
                id="input-playingrole"
              >
                <option value="Batsman">Batsman</option>
                <option value="Bowler">Bowler</option>
                <option value="All-rounder">All-rounder</option>
                <option value="Wicketkeeper">Wicketkeeper</option>
              </select>
            </div>

            {/* Batting Hand */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Batting Hand <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={battingHand}
                onChange={(e) => setBattingHand(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-xs md:text-sm text-white font-medium focus:border-amber-500/80 focus:outline-none transition-colors cursor-pointer"
                id="input-battinghand"
              >
                <option value="Right-handed">Right-handed</option>
                <option value="Left-handed">Left-handed</option>
              </select>
            </div>

            {/* Bowling Style */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Bowling Style <span className="text-slate-500">(E.g., Right-arm Fast, Off Break)</span>
              </label>
              <input
                type="text"
                value={bowlingStyle}
                onChange={(e) => setBowlingStyle(e.target.value)}
                placeholder="E.g., Right-arm Fast-medium, Left-arm Spin"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white font-medium focus:border-amber-500/80 focus:outline-none transition-colors"
                id="input-bowlingstyle"
              />
            </div>

            {/* Jersey Size */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Jersey Size <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={jerseySize}
                onChange={(e) => setJerseySize(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2.5 text-xs md:text-sm text-white font-medium focus:border-amber-500/80 focus:outline-none transition-colors cursor-pointer"
                id="input-jerseysize"
              >
                <option value="S">S (Small)</option>
                <option value="M">M (Medium)</option>
                <option value="L">L (Large)</option>
                <option value="XL">XL (Extra Large)</option>
                <option value="XXL">XXL (Double Extra Large)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Additional & Emergency Contacts */}
        <div className="space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <Phone className="w-5 h-5 text-emerald-500" />
            <h3 className="font-display font-black text-white text-base md:text-lg uppercase tracking-wide">
              3. Verification & Emergencies
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Emergency Contact Number */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Emergency Contact Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
                placeholder="Family relative's phone number"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white font-mono font-medium focus:border-amber-500/80 focus:outline-none transition-colors"
                id="input-emergency"
              />
            </div>

            {/* Citizenship ID Upload (Optional) */}
            <div>
              <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Citizenship / ID Upload <span className="text-slate-500 font-normal">(Optional)</span>
              </label>
              <div className="relative border border-dashed border-slate-800 hover:border-amber-500/50 bg-slate-950/60 p-3.5 rounded-lg text-center group cursor-pointer transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e, setCitizenshipUrl, setCitizenshipName)}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  id="citizenship-file-input"
                />
                <Upload className="w-4 h-4 text-slate-500 group-hover:text-amber-500 mx-auto mb-1 transition-colors" />
                <p className="text-[10px] text-slate-400 font-semibold font-display uppercase tracking-wider">
                  {citizenshipName ? `Selected: ${citizenshipName}` : "Choose Front Image"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Registration Fee & Payment */}
        <div className="space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <FileText className="w-5 h-5 text-amber-500" />
            <h3 className="font-display font-black text-white text-base md:text-lg uppercase tracking-wide">
              4. Payment & QR Verification
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-slate-950/80 p-5 rounded-2xl border border-slate-800">
            {/* Left QR Image display (Image 3) */}
            <div className="md:col-span-5 flex flex-col items-center border-b md:border-b-0 md:border-r border-slate-800 pb-6 md:pb-0 md:pr-6">
              <span className="text-[10px] text-amber-500 font-black tracking-widest uppercase mb-2 font-display">
                Official eSewa QR Code
              </span>
              <div className="w-44 bg-white p-2 rounded-xl border-2 border-amber-500/40 shadow-xl overflow-hidden">
                <img
                  src={tournamentInfo.esewaQrUrl || "/assets/input_file_2.png"}
                  alt="eSewa QR Code"
                  className="w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-[9px] text-slate-500 font-mono mt-2 uppercase font-medium">
                Scan or Save to Pay
              </span>
            </div>

            {/* Right Instructions / screenshot upload */}
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-1">
                <span className="inline-block px-2.5 py-0.5 bg-amber-500/15 border border-amber-500/30 text-amber-400 rounded font-mono font-bold text-[11px] uppercase tracking-wider">
                  Registration Fee: Rs. {tournamentInfo.registrationFee} Only
                </span>
                <p className="text-white text-sm font-bold font-display mt-1">eSewa Account Details:</p>
                <div className="text-xs space-y-1 font-sans text-slate-300 bg-slate-900/50 p-3 rounded-lg border border-slate-900">
                  <p>• Account Name: <strong className="text-white">{tournamentInfo.esewaAccountName}</strong></p>
                  <p>• eSewa Number: <strong className="text-amber-400 font-mono font-bold">{tournamentInfo.esewaNumber}</strong></p>
                </div>
              </div>

              {/* Upload screenshot */}
              <div>
                <label className="block text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  Upload Payment Screenshot <span className="text-red-500">*</span>
                </label>
                <div className="relative border border-dashed border-red-500/40 hover:border-red-500 bg-red-950/5 p-4 rounded-xl text-center group cursor-pointer transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    required
                    onChange={(e) => handleFileChange(e, setPaymentScreenshotUrl, setPaymentName)}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    id="payment-file-input"
                  />
                  <Upload className="w-5 h-5 text-red-400 group-hover:text-red-500 mx-auto mb-1 transition-colors" />
                  <p className="text-[11px] text-red-400 font-bold font-display uppercase tracking-wider">
                    {paymentName ? `Selected: ${paymentName}` : "Choose Screenshot receipt"}
                  </p>
                  <p className="text-[9px] text-slate-500 mt-0.5">Required for backend human verification</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 5: Terms and Conditions */}
        <div className="p-5 bg-slate-950/40 border border-slate-800 rounded-xl space-y-3">
          <h4 className="font-display font-black text-white text-sm uppercase tracking-wide border-b border-slate-800/60 pb-1">
            Terms & Conditions
          </h4>
          <div className="text-[10px] md:text-xs text-slate-400 leading-relaxed max-h-24 overflow-y-auto pr-2 space-y-1 font-sans no-scrollbar">
            <p>1. By registering, you confirm that all entered details (Name, DOB, Contacts, etc.) are authentic and real.</p>
            <p>2. Registration fees (Rs. 100) are strictly non-refundable under any circumstances.</p>
            <p>3. Uploading deceptive screenshots or false details will lead to immediate ban and blacklisting from all VCL activities.</p>
            <p>4. You agree to follow the official ICC regulations and VCL committee code of conduct on and off the field.</p>
            <p>5. VCL organizers hold the right to draft players into teams autoritatively to maintain competitive gameplay.</p>
          </div>
          <div className="flex items-center gap-2.5 pt-2">
            <input
              type="checkbox"
              required
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              id="agree-terms-checkbox"
              className="w-4.5 h-4.5 rounded border-slate-800 bg-slate-950 text-red-500 focus:ring-red-500 cursor-pointer"
            />
            <label htmlFor="agree-terms-checkbox" className="text-xs text-slate-300 font-medium cursor-pointer select-none">
              I agree to the Terms and Conditions of Vishwa Cricket League Season 2.
            </label>
          </div>
        </div>

        {/* Submit trigger */}
        <button
          type="submit"
          disabled={isSubmitting}
          id="registration-submit-btn"
          className="w-full py-4 bg-gradient-to-r from-red-500 to-crimson-600 hover:from-red-400 hover:to-crimson-500 text-white font-display font-black text-sm tracking-widest rounded-xl transition-all duration-300 glow-button-red uppercase cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? "Processing Details..." : "Submit Registration"}
        </button>

      </form>
    </div>
  );
}
