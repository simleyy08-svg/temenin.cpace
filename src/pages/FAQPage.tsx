import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function FAQPage() {
    const { t } = useTranslation();
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    // Get the FAQ items from translations
    const faqItems = t('faq.items', { returnObjects: true }) as Array<{ q: string, a: string }>;

    return (
        <div className="faq-page">
            {/* Hero */}
            <section className="section-padding text-center">
                <div className="container">
                    <div className="badge-story" style={{ background: 'var(--sticker-yellow)', color: 'black', border: '2px solid black', boxShadow: '3px 3px 0 black' }}>
                        <span className="material-symbols-outlined">help</span>
                        {t('faq.hero_badge')}
                    </div>
                    <h1 className="about-title">
                        {t('faq.hero_title')}<span className="primary-italic">{t('faq.hero_highlight')}</span>
                    </h1>
                    <p className="about-text" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        {t('faq.hero_subtitle')}
                    </p>
                </div>
            </section>

            {/* FAQ List */}
            <section className="section-padding" style={{ padding: '0 0 6rem' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div className="faq-list">
                        {faqItems.map((faq, idx) => (
                            <div
                                key={idx}
                                className={`faq-item ${openIndex === idx ? 'open' : ''}`}
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                                    className="faq-question"
                                >
                                    <span>{faq.q}</span>
                                    <span className="material-symbols-outlined icon">
                                        expand_more
                                    </span>
                                </button>
                                <div className="faq-answer">
                                    <p>{faq.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="stats-container">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div className="stats-section text-center">
                        <div className="cta-icon">
                            <span className="material-symbols-outlined">chat</span>
                        </div>
                        <h3 className="cta-title">{t('faq.cta_title')}</h3>
                        <p className="cta-subtitle">{t('faq.cta_subtitle')}</p>
                        <a href="mailto:hello@temenin.id" className="btn-cta white">
                            <span className="material-symbols-outlined">mail</span>
                            {t('faq.cta_contact')}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default FAQPage;
