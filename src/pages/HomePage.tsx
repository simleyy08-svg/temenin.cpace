import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEO from '../components/SEO';

interface Scenario {
  id: number;
  title: string;
  tag: string;
  tagColor: string;
  price: string;
  unit: string;
  desc: string;
  image: string;
  large?: boolean;
}


import { fetchTalents, fetchScenarios } from '../services/supabaseService';
import { useEffect } from 'react';

const vibeTypes = [
  { id: 1, name: 'listener', icon: 'hearing', color: 'yellow' },
  { id: 2, name: 'joker', icon: 'mood', color: 'pink' },
  { id: 3, name: 'mentor', icon: 'psychology', color: 'green' },
  { id: 4, name: 'adventurous', icon: 'explore', color: 'blue' },
  { id: 5, name: 'gamer', icon: 'sports_esports', color: 'primary' },
  { id: 6, name: 'medical', icon: 'medical_services', color: 'green' },
  { id: 7, name: 'guide', icon: 'map', color: 'yellow' },
];

function HomePage() {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<'all' | 'talks'>('all');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [talents, setTalents] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [scenarios, setScenarios] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [dbTalents, dbScenarios] = await Promise.all([
          fetchTalents(),
          fetchScenarios()
        ]);

        if (dbTalents && dbTalents.length > 0) {
          // Map DB talent to UI structure
          const formattedDbTalents = dbTalents.map((dt: any) => ({
            ...dt,
            rating: dt.rating || 5.0,
            roles: dt.roles || ['Talent'],
            bio: dt.bio || 'Available for booking'
          }));
          setTalents(formattedDbTalents);
        } else {
          setTalents([]);
        }

        if (dbScenarios && dbScenarios.length > 0) {
          // Map DB scenarios if needed
          const formattedScenarios = dbScenarios.map((s: any) => ({
            ...s,
            tag: s.tag || s.category || 'Vibe', // fallback
            tagColor: s.tagColor || 'var(--primary)', // fallback
            price: s.price ? `Rp ${s.price}k` : 'Free', // Format currency if needed, DB stores number
            unit: s.unit || '/ session',
            desc: s.description,
            // Use s.image if available (DB doesn't have image column yet for scenarios, maybe use icon or placeholder)
            image: s.image || 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=1200'
          }));
          setScenarios(formattedScenarios);
        }

      } catch (err) {
        console.error("Failed to load data", err);
      }
    };
    loadData();
  }, []);

  return (
    <div>
      <SEO
        title="Temenin | Jasa Sewa Teman Curhat & Jalan Terbaik 2026"
        description="Temukan teman sewaan profesional, jasa curhat, dan pendamping wisata terpercaya di Indonesia. Platform aman, verified, dan trending di 2026."
        keywords="sewa teman 2026, jasa teman curhat, friend rental indonesia, jasa pacar sewaan, teman jalan jakarta, mental health support indonesia, introvert friendly service"
      />
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="grid">
            <div className="hero-content">
              <div className="tag">
                <span className="material-symbols-outlined">celebration</span>
                {t('home.hero_tag')}
              </div>
              <h1>
                {t('home.hero_title')}<span className="italic">{t('home.hero_italic')}</span>{t('home.hero_title_end')}
              </h1>
              <p>
                {t('home.hero_subtitle')}
              </p>
              <div className="buttons">
                <Link to="/talents" className="btn btn-primary">{t('home.explore_btn')}</Link>
                <Link to="/about" className="btn btn-secondary">{t('home.how_it_works')}</Link>
              </div>
            </div>
            <div className="image-wrapper">
              <div className="main-image">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7KcWHff8odEcaQ8lucSixMY9Tmxa499GAdZ6Z4KpQC5xvuhvd8BVk8l8nSEOvwLwxKuOv2ooWqf6vZ2y6mMgA29abma9gR9nSpjAsPLjZ0g5gWTPtD9Q3Xx8l72j0IdPpapcXoFzrRJUlozxXYYSMgTf6iyJkIljjUrg--X-JVpus0P4pKyIrL4nbj0GRDJtiU0suY0_87-RGwnO7gcru4HDbQIDGGvT-W8YP6im1B9dFHYsxLRo1kF3cbXydGIDOLdieewbYRtEV" alt="Hero" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Companions */}
      <section className="section-padding">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t('home.trending_title')}</h2>
            <div className="carousel-controls desktop-only">
              <button className="carousel-btn">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="carousel-btn">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>

          <div className="carousel-container no-scrollbar trending-carousel">
            {talents.map((talent) => (
              <Link
                to={`/talent/${talent.id}`}
                key={talent.id}
                className="vibe-card"
                style={{
                  minWidth: '260px',
                  maxWidth: '280px',
                  flex: '0 0 auto',
                  textDecoration: 'none',
                  color: 'inherit'
                }}
              >
                <div className="image">
                  <img src={talent.profileImage} alt={talent.name} />
                  <div className="overlay">
                    <div className="type-badge" style={{ color: 'var(--primary)', borderColor: 'var(--coral-light)' }}>
                      {talent.roles[0]}
                    </div>
                  </div>
                </div>
                <div className="content">
                  <div className="header-row">
                    <h4 style={{ margin: 0 }}>{talent.name}</h4>
                    <div className="rating">
                      <span className="material-symbols-outlined fill-1" style={{ fontSize: '1.2rem' }}>star</span> {talent.rating}
                    </div>
                  </div>
                  <p style={{ margin: '0.5rem 0' }}>{talent.bio}</p>
                  <div className="book-btn" style={{ textAlign: 'center' }}>{t('home.book_btn')}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pick Your Vibe */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center-mb">
            <h2 className="section-main-title">
              {t('home.vibe_title')}<span className="vibe-highlight">{t('home.vibe_highlight')}</span>
            </h2>
            <p className="section-subtitle">{t('home.vibe_subtitle')}</p>
          </div>

          {/* Vibe Type Tags */}
          <div className="vibe-tags">
            {vibeTypes.map((vibe) => (
              <Link to={`/talents?vibe=${vibe.name}`} key={vibe.id} className={`sticker-tag ${vibe.color}`} style={{ textDecoration: 'none' }}>
                <span className="material-symbols-outlined">{vibe.icon}</span>
                {t(`home.vibe_types.${vibe.name}`)}
              </Link>
            ))}
          </div>

          {/* Vibe Cards Grid */}
          <div className="grid-4">
            {talents.slice(0, 4).map((talent) => (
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
                  <p>{talent.bio}</p>
                  <div className="book-btn">{t('home.book_btn')}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Choose Your Scenario */}
      <section className="section-padding scenario-section">
        <div className="container">
          <div className="scenario-header">
            <div className="scenario-title-group">
              <h2 className="scenario-main-title">
                {t('home.scenario_title')}<span className="primary-text">{t('home.scenario_highlight')}</span>
              </h2>
              <p className="scenario-subtitle">{t('home.scenario_subtitle')}</p>
            </div>
            <div className="scenario-btn-group desktop-only">
              <button
                className={`btn-action ${activeCategory === 'all' ? 'primary' : 'outline'}`}
                onClick={() => setActiveCategory('all')}
              >
                {t('home.scenario_btn_all')}
              </button>
              <button
                className={`btn-action ${activeCategory === 'talks' ? 'primary' : 'outline'}`}
                onClick={() => setActiveCategory('talks')}
              >
                {t('home.scenario_btn_talks')}
              </button>
            </div>
          </div>

          {/* Scenario Grid */}
          <div className="grid-2">
            {scenarios
              .filter((scenario) => {
                if (activeCategory === 'all') return true;
                if (activeCategory === 'talks') return scenario.tag === 'Chill Vibe';
                return true;
              })
              .map((scenario: Scenario) => (
                <Link to={`/service/${scenario.id}`} key={scenario.id} className={`scenario-card ${scenario.large ? 'large' : ''}`}>
                  <div className="bg" style={{ backgroundImage: `url(${scenario.image})` }}></div>
                  <div className="overlay"></div>
                  <div className="content">
                    <span className="tag" style={{ background: scenario.tagColor }}>{scenario.tag}</span>
                    <h3>{scenario.title}</h3>
                    <p>{scenario.desc}</p>
                    <div className="card-footer">
                      <p className="price">{scenario.price} <span>{scenario.unit}</span></p>
                      <button className="book-btn">{t('home.book_session')}</button>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>


    </div>
  );
}

export default HomePage;
