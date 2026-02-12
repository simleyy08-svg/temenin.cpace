import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function ContactPage() {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(t('contact.form_success'));
    };

    return (
        <div>
            {/* Hero */}
            <section style={{ padding: '5rem 0 3rem', textAlign: 'center' }}>
                <div className="container">
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--blue-light)', color: 'var(--electric-blue)', padding: '0.625rem 1.25rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 800, transform: 'rotate(-2deg)', marginBottom: '1.5rem' }}>
                        <span className="material-symbols-outlined">waving_hand</span>
                        {t('contact.hero_badge')}
                    </div>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '1rem' }}>
                        {t('contact.hero_title')}<span style={{ color: 'var(--primary)', fontStyle: 'italic' }}>{t('contact.hero_highlight')}</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontWeight: 500 }}>
                        {t('contact.hero_subtitle')}
                    </p>
                </div>
            </section>

            {/* Contact Section */}
            <section style={{ padding: '2rem 0 6rem' }}>
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Info */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div className="contact-card">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div className="contact-icon coral">
                                        <span className="material-symbols-outlined">mail</span>
                                    </div>
                                    <div>
                                        <p className="card-label">{t('contact.card_email')}</p>
                                        <a href="mailto:hello@temenin.id" className="card-link">hello@temenin.id</a>
                                    </div>
                                </div>
                            </div>

                            <div className="contact-card">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div className="contact-icon blue">
                                        <span className="material-symbols-outlined">chat</span>
                                    </div>
                                    <div>
                                        <p className="card-label">{t('contact.card_chat')}</p>
                                        <p className="card-desc">{t('contact.card_chat_desc')}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="contact-card">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                    <div className="contact-icon green">
                                        <span className="material-symbols-outlined">location_on</span>
                                    </div>
                                    <div>
                                        <p className="card-label">{t('contact.card_office')}</p>
                                        <p className="card-desc">Jakarta, Indonesia</p>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div style={{ marginTop: '1rem' }}>
                                <p className="social-label">Follow Us</p>
                                <div style={{ display: 'flex', gap: '0.75rem' }}>
                                    {['alternate_email', 'forum', 'videocam'].map((icon, idx) => (
                                        <div key={idx} className="social-icon">
                                            <span className="material-symbols-outlined">{icon}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="form-container">
                            <h2 className="form-title">{t('contact.form_title')}</h2>

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>{t('contact.form_name')}</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder={t('contact.form_name')}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>{t('contact.form_email')}</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>{t('contact.form_subject')}</label>
                                    <select
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        className="form-select"
                                        required
                                    >
                                        <option value="">{t('contact.subjects.placeholder')}</option>
                                        <option value="general">{t('contact.subjects.general')}</option>
                                        <option value="booking">{t('contact.subjects.booking')}</option>
                                        <option value="companion">{t('contact.subjects.companion')}</option>
                                        <option value="feedback">{t('contact.subjects.feedback')}</option>
                                        <option value="partnership">{t('contact.subjects.partnership')}</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>{t('contact.form_message')}</label>
                                    <textarea
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder={t('contact.form_message') + "..."}
                                        rows={5}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="form-submit"
                                >
                                    <span className="material-symbols-outlined">send</span>
                                    {t('contact.form_submit')}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ContactPage;
