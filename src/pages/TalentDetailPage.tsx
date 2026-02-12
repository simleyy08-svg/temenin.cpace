import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { createBooking, fetchTalentById } from '../services/supabaseService';
import { formatCurrency } from '../data/sampleData';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { talents as sampleTalents } from '../data/sampleData';

type InteractionMode = 'video' | 'online' | 'offline';

// Keep local data as fallback
const companionsData: any[] = [
  { id: '1', name: 'Aria Putri', rating: 4.9, reviews: 128, price: 75, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDf2xTyeA8UZbRn3raHZ158kVcqXkmRspAjP7FjCB-QkHE7vadiKOB_8yIRTC8kr1eZsbzcs-exyP6pBYldvgr54SL3O-XSe1tfcgkxf7UiUQb462A8o5gmDxXqN397wj1Yq0XiE6Eext-PkN_ffZvPZFCXmdmHJcs_oYOGDJ5y7XOwRVouDeJYSZUGyAdSbyRONRKxsML3D01fVJBpuUmjM7itqabBLzYH528YU04h0cPZaV9AqNBL3u71k-GDyUYNsDFqe7TWj4Yb', tags: [{ i18nKey: 'listener', icon: 'hearing', color: 'yellow' }, { i18nKey: 'empathetic', icon: 'favorite', color: 'pink', isSpecial: true }], modes: ['online', 'offline'], bio: "Professional listener and friendly companion." },
  { id: '2', name: 'Bimo Setiadi', rating: 4.8, reviews: 95, price: 75, image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3aERxzAzoLLKhaEvBJkbz320exTJhnYUmVcvh2zSDaVRFday3SOQ1Gp9z4oTQu-1PWkjmExDcT9x4BAPSzLKPp5WLLgKbVCAEo7W1lMJAXhvG19WdEIZBe94qrMvUr9BfYkllqvcvtniy3saOzESH5-Sk4o9ISK47VKnK8d33g7D_ruMCgdgefSe0xiP9CmsYWi8GUf5SCbIEWjyLLDWaCmCrpfjqmgte-InBWs73dR_JHUFsnl_zdrRGJy4geyggltDx6kTAqgdd', tags: [{ i18nKey: 'joker', icon: 'mood', color: 'pink' }, { i18nKey: 'gamer', icon: 'sports_esports', color: 'primary' }], modes: ['video', 'online'], bio: "Your dedicated gaming partner." },
];

const scenarios = [
  { id: 1, i18nKey: 'talks', icon: 'chat_bubble', color: 'var(--coral-light)', iconColor: 'var(--primary)' },
  { id: 2, i18nKey: 'cafe', icon: 'local_cafe', color: 'var(--blue-light)', iconColor: 'var(--electric-blue)' },
];

const reviewsData = [
  { id: 1, name: 'Kevin W.', date: '2 days ago', rating: 5, text: '"Aria is such an amazing listener. I felt heard for the first time in months. Our cafe hop was the highlight of my week."' },
];

const modeConfig: Record<InteractionMode, { label: string; icon: string }> = {
  video: { label: 'Video Call', icon: 'video_camera_front' },
  online: { label: 'Online / Voice', icon: 'headset_mic' },
  offline: { label: 'Meetup (Offline)', icon: 'handshake' },
};

function TalentDetailPage() {
  const { id } = useParams();
  const { t } = useTranslation();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [companion, setCompanion] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Debug: Log navigation to this page
  useEffect(() => {
    console.log(`TalentDetailPage mounted with ID: ${id}`);
  }, [id]);

  useEffect(() => {
    const loadTalent = async () => {
      setLoading(true);
      try {
        if (!id) return;

        let dbTalent = null;
        try {
          dbTalent = await fetchTalentById(id);
        } catch (dbError) {
          console.warn("Failed to fetch from DB (likely invalid UUID or network error):", dbError);
        }

        if (dbTalent) {
          // Normalize DB data to UI expected format
          setCompanion({
            ...dbTalent,
            id: dbTalent.id,
            name: dbTalent.name,
            rating: dbTalent.rating || 5.0,
            reviews: dbTalent.reviewCount || 0,
            price: dbTalent.pricePerHour || 50,
            image: dbTalent.profileImage || 'https://i.pravatar.cc/300',
            roles: dbTalent.roles || ['Talent'],
            tags: dbTalent.tags || (Array.isArray(dbTalent.hobbies) ? dbTalent.hobbies : []).map((h: any) => {
              if (typeof h === 'string') {
                return { name: h, i18nKey: h, icon: 'star', color: 'blue' };
              }
              return {
                i18nKey: h?.name || 'unknown',
                name: h?.name || 'Unknown',
                icon: h?.icon || 'star',
                color: 'blue'
              };
            }),
            gallery: Array.isArray(dbTalent.gallery) ? dbTalent.gallery : [],
            modes: ['offline', 'online'], // Default for DB talents
            bio: dbTalent.bio || 'No bio available'
          });
          console.log("Talent loaded from DB:", dbTalent);
        } else {
          // 2. Fallback to sample data (numeric ID check or string match)
          console.log("Checking fallback data for ID:", id);
          const localTalent = companionsData.find(c => c.id === id) ||
            sampleTalents.find(t => String(t.id) === id);

          if (localTalent) {
            setCompanion({
              ...localTalent,
              // Ensure tags exist
              tags: localTalent.tags || localTalent.roles?.map((r: string) => ({ name: r, icon: 'star', color: 'blue' })) || [],
              modes: localTalent.modes || ['offline', 'online']
            });
            console.log("Talent loaded from Local:", localTalent);
          }
        }
      } catch (err) {
        console.error("Critical error in loadTalent:", err);
      } finally {
        setLoading(false);
      }
    };
    loadTalent();
  }, [id]);

  // MOVED HOOKS UP to adhere to Rules of Hooks, avoiding crashes
  const [manualMode, setManualMode] = useState<InteractionMode | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingData, setBookingData] = useState({
    name: '',
    contact: '', // WA
    date: new Date().toISOString().split('T')[0], // Default to today
    time: '10:00',
    duration: 2, // hours
    notes: '',
    scenario: 'Deep Talk Session (1 hr)' // Default scenario
  });
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);

  // Helper to generate next 7 days
  const getNext7Days = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push({
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }), // e.g., Mon
        dateNum: d.getDate(), // e.g., 15
        fullDate: d.toISOString().split('T')[0] // 2023-10-15
      });
    }
    return days;
  };
  const weekDays = getNext7Days();
  const timeSlots = ['10:00', '14:00', '19:00'];

  // Derived variables (safe to call even if companion is null)
  const firstName = companion ? (companion.name || 'Talent').split(' ')[0] : '';
  const availableModes = (companion && companion.modes && companion.modes.length > 0) ? companion.modes : ['offline', 'online'];
  const selectedMode = (manualMode && availableModes.includes(manualMode))
    ? manualMode
    : availableModes[0];

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsBookingSubmitting(true);

    try {
      const totalPrice = bookingData.duration * companion.price;

      const { id } = await createBooking({
        user_name: bookingData.name,
        user_contact: bookingData.contact,
        talent_id: companion.id,
        talent_name: companion.name,
        date: bookingData.date,
        time: bookingData.time,
        duration: bookingData.duration,
        total_price: totalPrice * 1000, // stored as full number
        activity_type: selectedMode,
        notes: `Scenario: ${bookingData.scenario}. Note: ${bookingData.notes}`
      });

      // Prepare WA Message
      const waMessage = `Halo Admin, saya sudah request booking via website.%0A%0A` +
        `*ID Booking:* ${id.slice(0, 8)}...%0A` +
        `*Talent:* ${companion.name}%0A` +
        `*Paket:* ${selectedMode}%0A` +
        `*Skenario:* ${bookingData.scenario}%0A` +
        `*Tanggal:* ${bookingData.date} jam ${bookingData.time}%0A` +
        `*Durasi:* ${bookingData.duration} jam%0A` +
        `*Total:* ${formatCurrency(totalPrice * 1000)}%0A%0A` +
        `Mohon konfirmasinya ya! 🙏`;

      setShowBookingModal(false);

      if (confirm('Booking berhasil dibuat! Lanjutkan ke WhatsApp untuk pembayaran?')) {
        window.open(`https://wa.me/6282299778844?text=${waMessage}`, '_blank');
      } else {
        alert('Booking pending! Admin akan segera menghubungi Anda via WhatsApp.');
      }

    } catch (error) {
      console.error(error);
      alert('Gagal membuat booking. Silakan coba lagi.');
    } finally {
      setIsBookingSubmitting(false);
    }
  };

  return (
    <div className="talent-detail-page section-padding">
      <div className="container">

        {loading && (
          <div className="text-center p-10">
            <h2>Loading Talent Data...</h2>
            <p>Please wait while we fetch the details.</p>
          </div>
        )}

        {!loading && !companion && (
          <div className="text-center p-10">
            <h2>Talent Not Found</h2>
            <p>We could not find a talent with ID: {id}</p>
            <p>Try going back to the <Link to="/talents">Talents List</Link></p>
          </div>
        )}

        {/* MAIN CONTENT - Only render if companion exists */}
        {!loading && companion && (
          <>
            {/* Breadcrumb */}
            <div className="breadcrumb">
              <Link to="/">{t('detail.breadcrumb_home')}</Link>
              <span className="material-symbols-outlined icon">chevron_right</span>
              <Link to="/pricing">{t('detail.breadcrumb_companions')}</Link>
              <span className="material-symbols-outlined icon">chevron_right</span>
              <span className="current">{companion.name}</span>
            </div>

            <div className="grid-main-sidebar align-start">
              {/* Main Content */}
              <div className="main-content-flow">
                {/* Profile Header Block */}
                <div className="profile-header-card">
                  <div className="grid-2 gap-40">
                    {/* Image */}
                    <div className="profile-image-container">
                      <img src={companion.image} alt={companion.name} className="profile-image" />
                    </div>

                    {/* Info */}
                    <div className="profile-info-content">
                      <div className="info-top">
                        <div className="badge-group">
                          <span className="badge badge-available">{t('detail.available')}</span>
                          <span className="badge badge-top">{t('detail.top_rated')}</span>
                        </div>
                        <h1 className="talent-name">{companion.name}</h1>
                        <div className="talent-stats">
                          <div className="rating-box">
                            <span className="material-symbols-outlined star fill-1">star</span>
                            <span>{companion.rating}</span>
                          </div>
                          <span className="review-count">{companion.reviews} Reviews</span>
                        </div>
                        <p className="talent-quote">{companion.bio || t(`detail.companions.${companion.id}.quote`, "Let's hang out!")}</p>
                      </div>

                      <div className="vibe-tags-section">
                        <p className="label">{t('detail.my_vibe_tags')}</p>
                        <div className="tags-flex">
                          {(companion.tags || []).map((tag: any, idx: number) => (
                            <span key={idx} className={`sticker-tag ${tag.color || 'blue'}`}>
                              <span className="material-symbols-outlined icon">{tag.icon}</span>
                              {tag.isSpecial
                                ? t(`detail.companions.${companion.id}.tag2`, tag.name)
                                : (tag.name || t(`home.vibe_types.${tag.i18nKey}`))}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Gallery Section - Replaces Video */}
                {companion.gallery && companion.gallery.length > 0 && (
                  <section className="detail-section">
                    <h3 className="section-title-small">Galeri Foto</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
                      {companion.gallery.map((img: string, idx: number) => (
                        <div key={idx} className="gallery-item" style={{
                          borderRadius: '1rem',
                          overflow: 'hidden',
                          aspectRatio: '1',
                          cursor: 'pointer',
                          border: '1px solid var(--border-light)'
                        }}>
                          <img src={img} alt={`Gallery ${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* About Text */}
                <section className="detail-section">
                  <h3 className="section-title-small">{t('detail.about_me')}</h3>
                  <div className="about-card">
                    {(Array.isArray(companion.about) ? companion.about : [companion.about || companion.bio || '']).map((para: string, idx: number) => (
                      <p key={idx} className="about-paragraph">{para}</p>
                    ))}
                  </div>
                </section>

                {/* Scenarios Grid */}
                <section className="detail-section">
                  <h3 className="section-title-small">{t('detail.scenarios_offer')}</h3>
                  <div className="grid-2 gap-20">
                    {scenarios.map((scenario) => (
                      <div key={scenario.id} className="scenario-offer-card">
                        <div className="icon-box" style={{ background: scenario.color, color: scenario.iconColor }}>
                          <span className="material-symbols-outlined">{scenario.icon}</span>
                        </div>
                        <h4 className="title">
                          {scenario.i18nKey === 'talks' ? 'Deep Talk' :
                            scenario.i18nKey === 'cafe' ? 'Cafe Hopping' : 'Gaming Session'}
                        </h4>
                        <p className="desc">
                          {scenario.i18nKey === 'talks' ? t('home.scenario_subtitle') :
                            scenario.i18nKey === 'cafe' ? 'Explore the best local cafes and aesthetic spots.' :
                              'Rank up together in your favorite competitive games.'}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Reviews Block */}
                <section className="detail-section">
                  <div className="section-header-row">
                    <h3 className="section-title-small">{t('detail.what_others_say')}</h3>
                    <button className="view-all-btn">{t('detail.view_all')}</button>
                  </div>
                  <div className="reviews-stack">
                    {reviewsData.map((review) => (
                      <div key={review.id} className="review-item-card">
                        <div className="review-header">
                          <div className="user-info">
                            <div className="avatar-placeholder"></div>
                            <div>
                              <p className="user-name">{review.name}</p>
                              <p className="review-date">{review.date}</p>
                            </div>
                          </div>
                          <div className="rating-stars">
                            {[...Array(review.rating)].map((_, i) => (
                              <span key={i} className="material-symbols-outlined fill-1 star">star</span>
                            ))}
                          </div>
                        </div>
                        <p className="review-text">{review.text}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Sidebar Area */}
              <div className="booking-sidebar-container">
                <div className="booking-sticky-card">
                  <div className="pricing-header">
                    <p className="label">{t('detail.hourly_rate')}</p>
                    <div className="price-display">
                      <span className="value">Rp {companion.price}k</span>
                      <span className="unit">/hr</span>
                    </div>
                  </div>

                  {/* Interaction Mode Selection */}
                  <div className="booking-options">
                    <p className="option-group-label" style={{ fontWeight: '800', fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Choose Interaction Mode</p>
                    <div className="option-grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${availableModes.length}, 1fr)`, gap: '0.5rem', marginBottom: '1.5rem' }}>
                      {availableModes.map((mode: InteractionMode) => (
                        <button
                          key={mode}
                          className={`option-btn ${selectedMode === mode ? 'selected' : ''}`}
                          onClick={() => setManualMode(mode)}
                          style={{
                            background: selectedMode === mode ? 'white' : '#f8fafc',
                            border: selectedMode === mode ? '2px solid var(--primary)' : '1px solid var(--border-light)',
                            borderRadius: '0.75rem',
                            padding: '0.75rem 0.5rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.5rem',
                            cursor: 'pointer',
                            color: selectedMode === mode ? 'var(--primary)' : 'inherit',
                            boxShadow: selectedMode === mode ? '0 4px 12px rgba(255,127,80,0.15)' : 'none',
                            transition: 'all 0.2s'
                          }}
                        >
                          <span className="material-symbols-outlined icon" style={{ fontSize: '1.5rem' }}>{modeConfig[mode].icon}</span>
                          <span style={{ fontSize: '0.75rem', fontWeight: 900 }}>{modeConfig[mode].label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="selection-area">
                    <p className="selection-label">{t('detail.select_date_time')}</p>
                    <div className="calendar-mini">
                      {weekDays.map((day, idx) => (
                        <div key={idx} className="day-name">{day.dayName}</div>
                      ))}
                      {weekDays.map((date, idx) => (
                        <button
                          key={idx}
                          className={`date-btn ${bookingData.date === date.fullDate ? 'active' : ''}`}
                          onClick={() => setBookingData({ ...bookingData, date: date.fullDate })}
                        >
                          {date.dateNum}
                        </button>
                      ))}
                    </div>
                    <div className="time-slots">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          className={`time-btn ${bookingData.time === time ? 'active' : ''}`}
                          onClick={() => setBookingData({ ...bookingData, time })}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="scenario-selection">
                    <p className="selection-label">{t('detail.choose_scenario')}</p>
                    <select
                      className="custom-select"
                      value={bookingData.scenario}
                      onChange={(e) => setBookingData({ ...bookingData, scenario: e.target.value })}
                    >
                      <option>Deep Talk Session (1 hr)</option>
                      <option>Cafe Hopping (2 hrs)</option>
                      <option>Virtual Study Buddy (1 hr)</option>
                    </select>
                  </div>

                  <div className="action-buttons">
                    <button
                      onClick={() => setShowBookingModal(true)}
                      className="primary-book-btn"
                      style={{
                        width: '100%',
                        background: 'var(--primary)',
                        color: 'white',
                        padding: '1rem',
                        borderRadius: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        border: 'none',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      <span className="material-symbols-outlined">event_available</span>
                      Book via Website
                    </button>
                    <a
                      href={`https://wa.me/6282299778844?text=Halo Admin, saya ingin tanya-tanya dulu tentang talent ${firstName}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'block',
                        textAlign: 'center',
                        marginTop: '0.75rem',
                        color: 'var(--text-secondary)',
                        fontSize: '0.875rem',
                        textDecoration: 'none'
                      }}
                    >
                      Chat Admin (Tanya Dulu)
                    </a>
                    <p className="guarantee-text">{t('detail.guarantee')}</p>
                  </div>
                </div>

                {/* Verification Card */}
                <div className="verification-badge-card">
                  <div className="icon">
                    <span className="material-symbols-outlined">verified_user</span>
                  </div>
                  <div className="content">
                    <p className="title">{t('detail.verified_companion')}</p>
                    <p className="desc">{t('detail.verified_desc', { name: firstName })}</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Mobile Sticky Action Bar */}
      {!loading && companion && (
        <div className="mobile-action-bar">
          <div className="mobile-price">
            <span className="label">Start from</span>
            <span className="value">Rp {companion.price}k<span style={{ fontSize: '0.85rem', color: '#64748b' }}>/hr</span></span>
          </div>
          <a
            href={`https://wa.me/6282299778844?text=Halo Admin, saya ingin booking talent ${firstName}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-book-btn"
          >
            <span className="material-symbols-outlined">support_agent</span>
            Chat Admin
          </a>
        </div>
      )}

      {/* Simple Booking Modal */}
      {!loading && companion && showBookingModal && (
        <div className="modal-overlay" onClick={() => setShowBookingModal(false)} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
        }}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{
            background: 'white', padding: '2rem', borderRadius: '1.5rem', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto'
          }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Booking {companion.name}</h2>
            <form onSubmit={handleBookingSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

              <div>
                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Nama Pemesan</label>
                <input
                  type="text"
                  value={bookingData.name}
                  onChange={e => setBookingData({ ...bookingData, name: e.target.value })}
                  required
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1' }}
                  placeholder="Nama Anda"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>WhatsApp (Aktif)</label>
                <input
                  type="tel"
                  value={bookingData.contact}
                  onChange={e => setBookingData({ ...bookingData, contact: e.target.value })}
                  required
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1' }}
                  placeholder="0812..."
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Tanggal</label>
                  <input
                    type="date"
                    value={bookingData.date}
                    onChange={e => setBookingData({ ...bookingData, date: e.target.value })}
                    required
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Jam</label>
                  <input
                    type="time"
                    value={bookingData.time}
                    onChange={e => setBookingData({ ...bookingData, time: e.target.value })}
                    required
                    style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Durasi (Jam)</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={bookingData.duration}
                  onChange={e => setBookingData({ ...bookingData, duration: parseInt(e.target.value) })}
                  required
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Total Estimasi</label>
                <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--primary)' }}>
                  {formatCurrency(bookingData.duration * companion.price * 1000)}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  style={{ flex: 1, padding: '1rem', borderRadius: '0.75rem', border: '1px solid #cbd5e1', background: 'white', cursor: 'pointer', fontWeight: 600 }}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isBookingSubmitting}
                  style={{ flex: 1, padding: '1rem', borderRadius: '0.75rem', border: 'none', background: 'var(--primary)', color: 'white', cursor: 'pointer', fontWeight: 700 }}
                >
                  {isBookingSubmitting ? 'Memproses...' : 'Booking Sekarang'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div >
  );
}

export default TalentDetailPage;
