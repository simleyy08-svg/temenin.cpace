import { useTranslation } from 'react-i18next';

function PrivacyPage() {
    const { t } = useTranslation();
    const sections = t('privacy.sections', { returnObjects: true }) as Array<{ title: string, content: string }>;

    return (
        <div>
            {/* Hero */}
            <section style={{ padding: '5rem 0 3rem', textAlign: 'center' }}>
                <div className="container">
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--sticker-green)', color: 'black', padding: '0.625rem 1.25rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 800, border: '2px solid black', boxShadow: '3px 3px 0 black', marginBottom: '1.5rem' }}>
                        <span className="material-symbols-outlined">shield</span>
                        {t('privacy.hero_badge')}
                    </div>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '1rem' }}>
                        {t('privacy.hero_title')}<span style={{ color: 'var(--electric-blue)', fontStyle: 'italic' }}>{t('privacy.hero_highlight')}</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
                        {t('privacy.hero_subtitle')}
                    </p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-light)', marginTop: '1rem' }}>{t('privacy.last_updated')}</p>
                </div>
            </section>

            {/* Content */}
            <section style={{ padding: '2rem 0 6rem' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        {sections.map((section, idx) => (
                            <div key={idx} style={{ background: 'white', borderRadius: '2rem', padding: '2rem', border: '1px solid var(--border-light)' }}>
                                <h2 style={{ fontSize: '1.25rem', fontWeight: 900, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <span style={{ width: '2rem', height: '2rem', background: 'var(--electric-blue)', color: 'white', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem', fontWeight: 900 }}>{idx + 1}</span>
                                    {section.title}
                                </h2>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontWeight: 500 }}>{section.content}</p>
                            </div>
                        ))}
                    </div>

                    {/* Contact */}
                    <div style={{ marginTop: '3rem', background: 'var(--blue-light)', borderRadius: '2rem', padding: '2rem', textAlign: 'center' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 900, marginBottom: '0.75rem' }}>{t('privacy.cta_title')}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '1rem' }}>{t('privacy.cta_subtitle')}</p>
                        <a href="mailto:privacy@temenin.id" style={{ color: 'var(--electric-blue)', fontWeight: 900 }}>privacy@temenin.id</a>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default PrivacyPage;
