import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Registration, TournamentInfo } from '../types';
import { Download, Loader2 } from 'lucide-react';

interface ReceiptPDFProps {
  registration: Registration;
  tournamentInfo: TournamentInfo;
  onDownloadComplete?: () => void;
}

export default function ReceiptPDF({ registration, tournamentInfo, onDownloadComplete }: ReceiptPDFProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const receiptRef = useRef<HTMLDivElement>(null);

  const generatePDF = async () => {
    if (!receiptRef.current) return;
    setIsGenerating(true);

    try {
      // Force temporary styling visibility for capturing
      const element = receiptRef.current;
      const originalStyle = element.style.display;
      element.style.display = 'block';

      // Create canvas from HTML element with high scale for crisp PDF quality
      const canvas = await html2canvas(element, {
        scale: 2, // Retinal display quality
        useCORS: true, // Allow cross-origin images (e.g., Unsplash/Cloudinary)
        backgroundColor: '#030712', // Match the slate-950 dark background
        logging: false
      });

      element.style.display = originalStyle;

      const imgData = canvas.toDataURL('image/png');
      
      // Calculate layout sizes
      const pdfWidth = 210; // A4 size width in mm
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      const pdf = new jsPDF({
        orientation: pdfHeight > pdfWidth ? 'portrait' : 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`VCL2_Registration_${registration.id}.pdf`);

      if (onDownloadComplete) {
        onDownloadComplete();
      }
    } catch (error) {
      console.error("Error generating PDF:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Action Trigger Button */}
      <button
        onClick={generatePDF}
        disabled={isGenerating}
        id={`download-pdf-btn-${registration.id}`}
        className="relative overflow-hidden group flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-500 to-yellow-600 text-black font-display font-semibold rounded-lg hover:from-amber-400 hover:to-yellow-500 transition-all duration-300 glow-button-gold w-full max-w-sm cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Generating PDF...
          </>
        ) : (
          <>
            <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
            Download Registration PDF
          </>
        )}
      </button>

      {/* Actual Certificate Receipt Node (Offscreen or hidden, rendered with strict styles for capturing) */}
      <div className="absolute left-[-9999px] top-[-9999px]">
        <div
          ref={receiptRef}
          style={{ width: '800px', padding: '40px', fontFamily: '"Outfit", sans-serif', backgroundColor: '#030712', color: '#ffffff', borderColor: 'rgba(245, 158, 11, 0.8)' }}
          className="relative border-4 rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Subtle Decorative Golden/Red Stadium Lights Overlay */}
          <div className="absolute top-0 right-0 w-80 h-80 blur-[100px] pointer-events-none rounded-full" style={{ backgroundColor: 'rgba(220, 38, 38, 0.1)' }} />
          <div className="absolute bottom-0 left-0 w-80 h-80 blur-[100px] pointer-events-none rounded-full" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }} />
          
          {/* Diagonal Watermark Logo */}
          <div className="absolute inset-0 flex items-center justify-center opacity-3 pointer-events-none select-none">
            <span className="text-[120px] font-black tracking-widest rotate-[-25deg]" style={{ color: 'rgba(255, 255, 255, 0.05)' }}>VCL SEASON 2</span>
          </div>

          {/* Certificate Border Accents */}
          <div className="absolute inset-2 border pointer-events-none rounded-xl" style={{ borderColor: '#1e293b' }} />

          {/* Header Layout */}
          <div className="flex justify-between items-center border-b-2 pb-6 relative z-10" style={{ borderColor: '#1e293b' }}>
            <div className="flex items-center gap-4">
              {/* VCL LOGO (Image 1) */}
              <div className="w-16 h-16 rounded-xl border p-1 flex items-center justify-center overflow-hidden" style={{ backgroundColor: '#000000', borderColor: 'rgba(245, 158, 11, 0.4)' }}>
                <img
                  src={tournamentInfo.logoUrl || "/assets/input_file_0.png"}
                  alt="VCL Logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-wider uppercase font-display" style={{ color: '#fbbf24' }}>
                  Vishwa Cricket League
                </h1>
                <p className="text-xs tracking-widest font-medium uppercase font-display" style={{ color: '#ef4444' }}>
                  Season 2 • Play With Passion • Play With Pride
                </p>
                <p className="text-[10px] font-mono mt-0.5" style={{ color: '#94a3b8' }}>
                  Host: {tournamentInfo.hostName}
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="inline-block px-3 py-1 border rounded-full text-[10px] font-mono tracking-wider font-semibold uppercase mb-1" style={{ backgroundColor: 'rgba(69, 10, 10, 0.6)', borderColor: 'rgba(153, 27, 27, 0.4)', color: '#f87171' }}>
                Official Receipt
              </span>
              <p className="text-[10px] font-mono" style={{ color: '#94a3b8' }}>ID: {registration.id}</p>
              <p className="text-[10px] font-mono mt-0.5" style={{ color: '#94a3b8' }}>
                Date: {new Date(registration.registeredAt).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Registration Info Core Panel */}
          <div className="grid grid-cols-12 gap-6 mt-8 relative z-10">
            {/* Left Column: Details */}
            <div className="col-span-8 space-y-4">
              <h2 className="text-sm font-semibold tracking-wider uppercase font-display border-b pb-1" style={{ color: '#f59e0b', borderColor: 'rgba(30, 41, 59, 0.6)' }}>
                Player Profile
              </h2>
              
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                <div>
                  <p className="font-medium" style={{ color: '#64748b' }}>Full Name</p>
                  <p className="font-semibold text-sm" style={{ color: '#ffffff' }}>{registration.fullName}</p>
                </div>
                <div>
                  <p className="font-medium" style={{ color: '#64748b' }}>Father's Name</p>
                  <p className="font-semibold text-sm" style={{ color: '#ffffff' }}>{registration.fatherName}</p>
                </div>
                <div>
                  <p className="font-medium" style={{ color: '#64748b' }}>Date of Birth</p>
                  <p className="font-medium" style={{ color: '#ffffff' }}>{registration.dob}</p>
                </div>
                <div>
                  <p className="font-medium" style={{ color: '#64748b' }}>Age</p>
                  <p className="font-medium" style={{ color: '#ffffff' }}>{registration.age} Years</p>
                </div>
                <div className="col-span-2">
                  <p className="font-medium" style={{ color: '#64748b' }}>Full Address</p>
                  <p className="font-medium" style={{ color: '#ffffff' }}>{registration.fullAddress} ({registration.district} District)</p>
                </div>
                <div>
                  <p className="font-medium" style={{ color: '#64748b' }}>Contact Number</p>
                  <p className="font-mono font-medium" style={{ color: '#ffffff' }}>{registration.contactNumber}</p>
                </div>
                <div>
                  <p className="font-medium" style={{ color: '#64748b' }}>WhatsApp Number</p>
                  <p className="font-mono font-medium" style={{ color: '#ffffff' }}>{registration.whatsAppNumber}</p>
                </div>
              </div>

              <h2 className="text-sm font-semibold tracking-wider uppercase font-display border-b pb-1 pt-2" style={{ color: '#f59e0b', borderColor: 'rgba(30, 41, 59, 0.6)' }}>
                Cricket Information
              </h2>
              
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                <div>
                  <p className="font-medium" style={{ color: '#64748b' }}>Playing Role</p>
                  <p className="font-semibold" style={{ color: '#34d399' }}>{registration.playingRole}</p>
                </div>
                <div>
                  <p className="font-medium" style={{ color: '#64748b' }}>Batting Hand</p>
                  <p className="font-medium" style={{ color: '#ffffff' }}>{registration.battingHand}</p>
                </div>
                <div>
                  <p className="font-medium" style={{ color: '#64748b' }}>Bowling Style</p>
                  <p className="font-medium" style={{ color: '#ffffff' }}>{registration.bowlingStyle || 'N/A'}</p>
                </div>
                <div>
                  <p className="font-medium" style={{ color: '#64748b' }}>Jersey Size</p>
                  <p className="font-semibold tracking-wider font-mono" style={{ color: '#f87171' }}>{registration.jerseySize}</p>
                </div>
              </div>
            </div>

            {/* Right Column: Passport Photo & Payment Verification */}
            <div className="col-span-4 flex flex-col items-center justify-between pl-6 space-y-4 border-l" style={{ borderColor: 'rgba(30, 41, 59, 0.6)' }}>
              {/* Passport Photo */}
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: '#64748b' }}>
                  Passport Size Photo
                </span>
                <div className="w-28 h-36 rounded-lg overflow-hidden flex items-center justify-center shadow-lg relative border-2" style={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }}>
                  {registration.photoUrl ? (
                    <img
                      src={registration.photoUrl}
                      alt="Player"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-[10px] text-center px-2" style={{ color: '#64748b' }}>No Photo Provided</div>
                  )}
                </div>
              </div>

              {/* Scannable Verification QR Code (using Registration ID) */}
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 p-1 rounded-md shadow-md flex items-center justify-center border" style={{ backgroundColor: '#ffffff', borderColor: '#1e293b' }}>
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(registration.id)}`}
                    alt="Scan Registration Verification"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="text-[9px] font-mono tracking-wider mt-1.5 uppercase font-medium" style={{ color: '#64748b' }}>
                  Scan to Verify ID
                </span>
              </div>
            </div>
          </div>

          {/* Footer Area with QR, Fee Stamp & Organizer Sign-off */}
          <div className="border-t mt-8 pt-6 flex justify-between items-end relative z-10 text-xs" style={{ borderColor: 'rgba(30, 41, 59, 0.6)' }}>
            {/* Payment Details Block */}
            <div className="space-y-1">
              <p className="font-medium uppercase tracking-wider text-[10px]" style={{ color: '#64748b' }}>Payment Information</p>
              <div className="flex items-center gap-3 px-3 py-1.5 border rounded-lg" style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)', borderColor: '#1e293b' }}>
                <div>
                  <p className="text-[9px] font-medium" style={{ color: '#94a3b8' }}>eSewa Account Name</p>
                  <p className="text-[11px] font-semibold font-mono" style={{ color: '#ffffff' }}>{tournamentInfo.esewaAccountName}</p>
                </div>
                <div className="h-6 mx-1 border-l" style={{ borderColor: '#1e293b' }} />
                <div>
                  <p className="text-[9px] font-medium" style={{ color: '#94a3b8' }}>Fee Paid</p>
                  <p className="text-[11px] font-black font-mono" style={{ color: '#fbbf24' }}>Rs. {tournamentInfo.registrationFee}</p>
                </div>
                <div className="h-6 mx-1 border-l" style={{ borderColor: '#1e293b' }} />
                <div>
                  <p className="text-[9px] font-medium" style={{ color: '#94a3b8' }}>Status</p>
                  <p className="text-[10px] font-black uppercase" style={{
                    color: registration.paymentStatus === 'Approved' ? '#34d399' :
                           registration.paymentStatus === 'Rejected' ? '#f87171' : '#f59e0b'
                  }}>
                    {registration.paymentStatus}
                  </p>
                </div>
              </div>
            </div>

            {/* Signature Area */}
            <div className="text-right flex flex-col items-end">
              <div className="h-10 flex items-end justify-center select-none italic font-display text-sm tracking-wide font-medium mr-4" style={{ color: 'rgba(245, 158, 11, 0.8)' }}>
                {tournamentInfo.hostName}
              </div>
              <div className="w-40 border-t my-1" style={{ borderColor: 'rgba(51, 65, 85, 0.8)' }} />
              <p className="text-[10px] font-semibold uppercase tracking-wider pr-4" style={{ color: '#64748b' }}>
                Tournament Director / Host
              </p>
            </div>
          </div>

          {/* Warning Message */}
          <div className="mt-6 text-center text-[9px] font-mono tracking-wide relative z-10 py-1 rounded border" style={{ backgroundColor: 'rgba(15, 23, 42, 0.4)', borderColor: '#0f172a', color: '#64748b' }}>
            This is an official tournament registration receipt for VCL Season 2. Please attach this document to your WhatsApp submission.
          </div>
        </div>
      </div>
    </div>
  );
}
