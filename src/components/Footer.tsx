import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

function Footer() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes('@')) {
      alert('Masukkan email yang valid');
      return;
    }

    setIsLoading(true);

    // Simulate API call (you can replace with actual Supabase call later)
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      setEmail('');

      // Reset after 5 seconds
      setTimeout(() => setIsSubscribed(false), 5000);
    }, 1000);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="grid-4 footer-grid">
          {/* Logo & Description */}
          <div className="footer-brand">
            <div className="logo-group">
              <div className="logo-box">
                <span className="material-symbols-outlined icon">rocket_launch</span>
              </div>
              <h2 className="brand-name">Temenin.id</h2>
            </div>
            <p className="brand-desc">
              {t('footer.brand_desc')}
            </p>
            <div className="social-links">
              <a href="https://instagram.com/temenin.id" target="_blank" rel="noopener noreferrer" className="social-icon">
                <span className="material-symbols-outlined">photo_camera</span>
              </a>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="social-icon">
                <span className="material-symbols-outlined">chat</span>
              </a>
            </div>
          </div>

          {/* Layanan - Services */}
          <div className="footer-links">
            <h4>Layanan</h4>
            <ul>
              <li><Link to="/talents">Cari Teman</Link></li>
              <li><Link to="/join">Jadi Buddy</Link></li>
              <li><Link to="/privacy">Protokol Keamanan</Link></li>
              <li><Link to="/pricing">Harga</Link></li>
            </ul>
          </div>

          {/* Tentang - About */}
          <div className="footer-links">
            <h4>Tentang</h4>
            <ul>
              <li><Link to="/about">Cerita Kami</Link></li>
              <li><Link to="/contact">Hubungi Kami</Link></li>
              <li><Link to="/terms">Syarat & Ketentuan</Link></li>
              <li><Link to="/privacy">Kebijakan Privasi</Link></li>
            </ul>
          </div>

          {/* Stay Updated - Newsletter */}
          <div className="footer-newsletter">
            <h4>Tetap Terupdate</h4>
            <p>Dapatkan info vibe terbaru dan promo spesial.</p>

            {isSubscribed ? (
              <div className="newsletter-success">
                <span className="material-symbols-outlined">check_circle</span>
                <span>Terima kasih! Anda sudah terdaftar.</span>
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                <input
                  type="email"
                  placeholder="email@contoh.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="send-btn" disabled={isLoading}>
                  {isLoading ? (
                    <span className="material-symbols-outlined spinning">progress_activity</span>
                  ) : (
                    <span className="material-symbols-outlined">send</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="footer-bottom">
          <p>© 2026 Temenin.id — Dirancang untuk Koneksi</p>
          <div className="footer-bottom-links">
            <Link to="/terms">Syarat</Link>
            <span>•</span>
            <Link to="/privacy">Privasi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
