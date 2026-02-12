import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { talents, formatCurrency } from '../data/sampleData';
import SEO from '../components/SEO';

const vibeTypes = [
  { id: 1, name: 'filter_all', icon: 'apps', color: 'primary' },
  { id: 2, name: 'listener', icon: 'hearing', color: 'yellow' },
  { id: 3, name: 'joker', icon: 'mood', color: 'pink' },
  { id: 4, name: 'mentor', icon: 'psychology', color: 'blue' },
  { id: 5, name: 'adventurous', icon: 'explore', color: 'green' },
  { id: 6, name: 'medical', icon: 'medical_services', color: 'green' },
  { id: 7, name: 'guide', icon: 'map', color: 'yellow' },
  { id: 8, name: 'gamer', icon: 'sports_esports', color: 'primary' },
];

const vibeKeywords: Record<string, string[]> = {
  'listener': ['Curhat', 'Listener', 'Pendengar'],
  'joker': ['Humor', 'Joker', 'Fun', 'Hobi'],
  'mentor': ['Profesional', 'Bisnis', 'Mentor', 'Pendidikan'],
  'adventurous': ['Hiking', 'Adventure', 'Travel', 'Tour Guide'],
  'medical': ['Medis'],
  'guide': ['Tour Guide', 'Guide', 'Lokal'],
  'gamer': ['Gamer', 'Gaming', 'Hobi'],
};

function PricingPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [activeVibe, setActiveVibe] = useState('filter_all');

  useEffect(() => {
    const vibe = searchParams.get('vibe');
    if (vibe && vibe !== activeVibe) {
      setActiveVibe(vibe);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filteredTalents = activeVibe === 'filter_all'
    ? talents
    : talents.filter(talent => {
      const keywords = vibeKeywords[activeVibe] || [activeVibe];

      // Search in Roles
      const roleMatch = talent.roles.some(role =>
        keywords.some(k => role.toLowerCase().includes(k.toLowerCase()))
      );

      // Search in Badges
      const badgeMatch = talent.badges && talent.badges.some(badge =>
        keywords.some(k => badge.id.toLowerCase().includes(k.toLowerCase()) || badge.name.toLowerCase().includes(k.toLowerCase()))
      );

      // Search in Bio (fallback)
      const bioMatch = keywords.some(k => talent.bio.toLowerCase().includes(k.toLowerCase()));

      return roleMatch || badgeMatch || bioMatch;
    });

  return (
    <div className="pricing-page">
      {/* Hero */}
      <SEO
        title="Daftar Harga & Profil Mitra | Temenin.id"
        description="Jelajahi profil mitra profesional Temenin.id. Berbagai pilihan karakter: listener, gamer, mentor, dan guide. Harga transparan mulai 50 ribuan."
        keywords="daftar harga sewa teman, profil mitra temenin, biaya jasa curhat, tarif teman jalan, katalog talent indonesia"
      />
      <section className="section-padding text-center">
        <div className="container">
          <div className="badge-story" style={{ background: 'var(--blue-light)', color: 'var(--electric-blue)' }}>
            <span className="material-symbols-outlined">groups</span>
            {t('pricing.hero_badge')}
          </div>
          <h1 className="about-title">
            {t('pricing.hero_title')}<span className="primary-italic">{t('pricing.hero_highlight')}</span>
          </h1>
          <p className="about-text" style={{ maxWidth: '600px', margin: '0 auto' }}>
            {t('pricing.hero_subtitle')}
          </p>
        </div>
      </section>

      {/* Filter Tags */}
      <section style={{ padding: '0 0 4rem' }}>
        <div className="container">
          <div className="vibe-tags">
            {vibeTypes.map((vibe) => (
              <button
                key={vibe.id}
                className={`sticker-tag ${vibe.color}`}
                style={{ opacity: activeVibe === vibe.name ? 1 : 0.6, cursor: 'pointer' }}
                onClick={() => setActiveVibe(vibe.name)}
              >
                <span className="material-symbols-outlined">{vibe.icon}</span>
                {vibe.name === 'filter_all' ? t('pricing.filter_all') : t(`home.vibe_types.${vibe.name}`)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Companions Grid */}
      <section className="section-padding" style={{ background: '#fff' }}>
        <div className="container">
          <div className="grid-4">
            {filteredTalents.map((talent) => (
              <Link to={`/talent/${talent.id}`} key={talent.id} className="vibe-card">
                <div className="image">
                  <img src={talent.profileImage} alt={talent.name} />
                  <div className="overlay">
                    <div className="type-badge" style={{ color: 'var(--primary)', borderColor: 'var(--coral-light)' }}>
                      {talent.roles[0]}
                    </div>
                    <div className="play-btn"><span className="material-symbols-outlined">play_circle</span></div>
                  </div>
                </div>
                <div className="content">
                  <div className="header-row">
                    <h4>{talent.name}</h4>
                    <div className="rating">
                      <span className="material-symbols-outlined fill-1">star</span> {talent.rating}
                    </div>
                  </div>

                  {/* Specialization Badges */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                    {talent.badges?.map(badge => (
                      <div key={badge.id} className="spec-badge" title={badge.name}>
                        <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: badge.color }}>{badge.icon}</span>
                        <span>{badge.name}</span>
                      </div>
                    ))}
                  </div>

                  <p>{talent.bio}</p>
                  <div className="price-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--primary)', fontStyle: 'italic' }}>
                      {formatCurrency(talent.pricePerHour)}
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8' }}>/jam</span>
                    </span>
                  </div>
                  <div className="book-btn">{t('home.book_btn')}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="stats-container">
        <div className="container">
          <div className="stats-section text-center">
            <h2 className="cta-title">{t('pricing.cta_title')}</h2>
            <p className="cta-subtitle">{t('pricing.cta_subtitle')}</p>
            <Link to="/contact" className="btn-cta white">
              <span className="material-symbols-outlined">chat</span>
              {t('pricing.cta_contact')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PricingPage;
