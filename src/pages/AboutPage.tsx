import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function AboutPage() {
    const { t } = useTranslation();

    return (
        <div className="about-page">
            {/* Hero */}
            <section className="section-padding hero-about">
                <div className="container">
                    <div className="grid-2 align-center">
                        <div className="hero-content">
                            <div className="badge-story">
                                <span className="material-symbols-outlined">favorite</span>
                                {t('about.hero_badge')}
                            </div>
                            <h1 className="about-title">
                                {t('about.hero_title')}<span className="primary-italic">{t('about.hero_highlight')}</span>
                            </h1>
                            <p className="about-text">
                                {t('about.hero_text')}
                            </p>
                        </div>
                        <div className="about-image-wrapper">
                            <div className="about-image-bg"></div>
                            <div className="about-image">
                                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7KcWHff8odEcaQ8lucSixMY9Tmxa499GAdZ6Z4KpQC5xvuhvd8BVk8l8nSEOvwLwxKuOv2ooWqf6vZ2y6mMgA29abma9gR9nSpjAsPLjZ0g5gWTPtD9Q3Xx8l72j0IdPpapcXoFzrRJUlozxXYYSMgTf6iyJkIljjUrg--X-JVpus0P4pKyIrL4nbj0GRDJtiU0suY0_87-RGwnO7gcru4HDbQIDGGvT-W8YP6im1B9dFHYsxLRo1kF3cbXydGIDOLdieewbYRtEV" alt="About" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="section-padding bg-white">
                <div className="container">
                    <div className="mission-header text-center">
                        <h2 className="section-main-title">
                            {t('about.mission_title')}<span className="electric-text">{t('about.mission_highlight')}</span>
                        </h2>
                        <p className="mission-subtitle">
                            {t('about.mission_subtitle')}
                        </p>
                    </div>

                    <div className="grid-3 mission-grid">
                        {[
                            { icon: 'verified_user', title: t('about.mission_card1_title'), desc: t('about.mission_card1_desc'), labelClass: 'yellow' },
                            { icon: 'shield', title: t('about.mission_card2_title'), desc: t('about.mission_card2_desc'), labelClass: 'green' },
                            { icon: 'diversity_3', title: t('about.mission_card3_title'), desc: t('about.mission_card3_desc'), labelClass: 'blue' },
                        ].map((item, idx) => (
                            <div key={idx} className="mission-card">
                                <div className={`mission-icon ${item.labelClass}`}>
                                    <span className="material-symbols-outlined">{item.icon}</span>
                                </div>
                                <h3 className="card-title">{item.title}</h3>
                                <p className="card-desc">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="section-padding">
                <div className="container">
                    <h2 className="section-main-title text-center" style={{ marginBottom: '4rem' }}>
                        {t('about.how_title')}<span className="primary-text">{t('about.how_highlight')}</span>
                    </h2>

                    <div className="grid-4 how-it-works-grid">
                        {[
                            { step: '01', title: t('about.step1_title'), desc: t('about.step1_desc'), color: 'var(--sticker-yellow)' },
                            { step: '02', title: t('about.step2_title'), desc: t('about.step2_desc'), color: 'var(--sticker-pink)' },
                            { step: '03', title: t('about.step3_title'), desc: t('about.step3_desc'), color: 'var(--sticker-green)' },
                            { step: '04', title: t('about.step4_title'), desc: t('about.step4_desc'), color: 'var(--electric-blue)' },
                        ].map((item, idx) => (
                            <div key={idx} className="step-card text-center">
                                <div className="step-number" style={{ background: item.color, color: idx === 3 ? 'white' : 'black' }}>{item.step}</div>
                                <h3 className="step-title">{item.title}</h3>
                                <p className="step-desc">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="stats-container">
                <div className="container">
                    <div className="stats-section text-center">
                        <h2 className="cta-title">{t('about.cta_title')}</h2>
                        <p className="cta-subtitle">{t('about.cta_subtitle')}</p>
                        <div className="cta-buttons">
                            <Link to="/pricing" className="btn-cta white">
                                {t('about.cta_browse')}
                            </Link>
                            <Link to="/join" className="btn-cta outline">
                                {t('about.cta_join')}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default AboutPage;
