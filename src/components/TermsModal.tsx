import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';

const TermsModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!mounted) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMounted(true);
    }
    // Always show modal for now as per request
    const timer = setTimeout(() => setIsOpen(true), 1000);
    return () => clearTimeout(timer);
  }, [mounted]);

  useEffect(() => {
    if (isOpen) {
      // Lock body scroll prevents mobile address bar jumping
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const handleAccept = () => {
    localStorage.setItem('temenin_terms_accepted', 'true');
    setIsOpen(false);
  };

  if (!mounted || !isOpen) return null;

  return ReactDOM.createPortal(
    <div className="terms-overlay-fixed">
      <div className="terms-card-centered">

        {/* Header */}
        <div className="terms-head">
          <div className="t-icon">
            <span className="material-symbols-outlined">gavel</span>
          </div>
          <h2>Syarat & Ketentuan</h2>
        </div>

        {/* Scrollable Body */}
        <div className="terms-content-scroll">
          <p className="t-intro">
            Selamat datang di Temenin! Mohon setujui ketentuan berikut.
          </p>

          <div className="t-item">
            <h4>1. Platform Penghubung</h4>
            <p>Kami hanya menghubungkan User dan Talent. Interaksi di luar platform adalah tanggung jawab pribadi.</p>
          </div>

          <div className="t-item">
            <h4>2. Larangan Keras</h4>
            <p>Dilarang melakukan tindakan asusila, kekerasan, atau ilegal (Online & Offline).</p>
          </div>

          <div className="t-item">
            <h4>3. Pembatalan</h4>
            <p>Non-refundable jika dibatalkan kurang dari 24 jam.</p>
          </div>

          <div className="t-item">
            <h4>4. Privasi & Keamanan</h4>
            <p>Kerahasiaan data terjamin. Pertemuan offline wajib di tempat publik terbuka.</p>
          </div>

          <div className="t-item">
            <h4>5. Usia</h4>
            <p>Wajib minimal 18 tahun.</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="terms-foot">
          <button className="t-btn-agree" onClick={handleAccept}>
            Saya Setuju
          </button>
        </div>

      </div>

      <style>{`
        /* 1. OVERLAY: Fixed, Top Layer, Flex Centering */
        .terms-overlay-fixed {
          position: fixed !important;
          inset: 0 !important; /* top:0, right:0, bottom:0, left:0 */
          z-index: 2147483647 !important; /* Max z-index */
          background-color: rgba(0, 0, 0, 0.75) !important;
          backdrop-filter: blur(5px);
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 16px !important;
          overscroll-behavior: contain;
        }

        /* 2. CARD: Responsive Width, Max Height, Safe Area */
        .terms-card-centered {
          background-color: #ffffff !important;
          width: 100% !important;
          max-width: 360px !important; /* Optimal mobile width */
          max-height: 80vh !important; /* Leave space for bars */
          border-radius: 20px !important;
          display: flex !important;
          flex-direction: column !important;
          box-shadow: 0 20px 50px rgba(0,0,0,0.5) !important;
          overflow: hidden !important;
          position: relative !important;
          animation: simpleFadeIn 0.3s ease-out;
        }

        /* 3. INNER LAYOUT */
        .terms-head {
          flex-shrink: 0;
          text-align: center;
          padding: 24px 20px 10px;
          background: white;
        }

        .t-icon {
          width: 48px;
          height: 48px;
          background: #fff1f2;
          color: #e11d48;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 10px;
        }
        .t-icon span { font-size: 24px; }

        .terms-head h2 {
          font-size: 18px;
          color: #0f172a;
          margin: 0;
          font-weight: 800;
        }

        .terms-content-scroll {
          flex: 1;
          overflow-y: auto !important;
          -webkit-overflow-scrolling: touch;
          padding: 0 20px;
        }

        .t-intro {
          font-size: 13px;
          color: #64748b;
          text-align: center;
          margin-bottom: 20px;
          line-height: 1.4;
        }

        .t-item {
          margin-bottom: 16px;
        }

        .t-item h4 {
          font-size: 14px;
          color: #0f172a;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .t-item p {
          font-size: 13px;
          color: #475569;
          line-height: 1.4;
          margin: 0;
        }

        .terms-foot {
          flex-shrink: 0;
          padding: 16px 20px 20px;
          background: white;
          border-top: 1px solid #f1f5f9;
        }

        .t-btn-agree {
          width: 100%;
          background: #ff7f50; /* Primary */
          color: white;
          border: none;
          padding: 14px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
        }
        
        .t-btn-agree:active {
          opacity: 0.9;
          transform: scale(0.98);
        }

        @keyframes simpleFadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>,
    document.body
  );
};

export default TermsModal;
