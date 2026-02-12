import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { createTalentApplication } from '../services/supabaseService';
import SEO from '../components/SEO';

function JoinTalentPage() {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        city: '',
        vibeTypes: [] as string[],
        about: '',
        experience: '',
    });

    const vibeOptions = [
        { id: 'listener', i18nKey: 'listener', icon: 'hearing', color: 'yellow' },
        { id: 'joker', i18nKey: 'joker', icon: 'mood', color: 'pink' },
        { id: 'mentor', i18nKey: 'mentor', icon: 'psychology', color: 'blue' },
        { id: 'adventurer', i18nKey: 'adventurous', icon: 'explore', color: 'green' },
        { id: 'medical', i18nKey: 'medical', icon: 'medical_services', color: 'green' },
        { id: 'guide', i18nKey: 'guide', icon: 'map', color: 'yellow' },
        { id: 'gamer', i18nKey: 'gamer', icon: 'sports_esports', color: 'primary' },
    ];

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleVibeToggle = (id: string) => {
        setFormData(prev => ({
            ...prev,
            vibeTypes: prev.vibeTypes.includes(id)
                ? prev.vibeTypes.filter(v => v !== id)
                : [...prev.vibeTypes, id]
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // 1. Save to Database
            await createTalentApplication({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                city: formData.city || 'Indonesia', // Default if not in form
                vibeTypes: formData.vibeTypes,
                about: formData.about,
                experience: formData.experience
            });

            // 2. Format the WhatsApp message (as backup/notification)
            const message = `Halo Admin, saya tertarik mendaftar sebagai MINTRA (Talent) di Temenin.id! 🚀%0A%0A` +
                `*Nama:* ${formData.name}%0A` +
                `*Email:* ${formData.email}%0A` +
                `*No. HP:* ${formData.phone}%0A` +
                `*Vibes:* ${formData.vibeTypes.join(', ')}%0A` +
                `*Tentang Saya:* ${formData.about}%0A%0A` +
                `Data sudah saya submit di website. Mohon infonya untuk proses selanjutnya. Terima kasih!`;

            // 3. Redirect to WhatsApp or Success Page
            if (confirm('Lamaran berhasil dikirim! Lanjutkan ke WhatsApp untuk konfirmasi cepat?')) {
                window.open(`https://wa.me/6282299778844?text=${message}`, '_blank');
            } else {
                alert("Lamaran terkirim! Admin akan menghubungi Anda.");
                // Reset form
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    city: '',
                    vibeTypes: [],
                    about: '',
                    experience: '',
                });
            }
        } catch (error) {
            console.error(error);
            alert('Gagal mengirim lamaran. Silakan coba lagi atau hubungi via WhatsApp langsung.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div>
            <SEO
                title="Daftar Jadi Mitra Talent | Temenin.id"
                description="Gabung menjadi mitra talent di Temenin.id. Dapatkan penghasilan tambahan hingga 3 Juta/bulan dengan menjadi teman curhat, gaming buddy, atau tour guide."
                keywords="daftar mitra temenin, lowongan talent, kerja sampingan online, paid friendship indonesia, loker freelance 2026"
            />
            {/* Hero */}
            <section style={{ padding: '5rem 0 3rem' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--sticker-green)', color: 'black', padding: '0.625rem 1.25rem', borderRadius: '9999px', fontSize: '0.875rem', fontWeight: 800, transform: 'rotate(-2deg)', marginBottom: '1.5rem', border: '2px solid black', boxShadow: '3px 3px 0 black' }}>
                                <span className="material-symbols-outlined">rocket_launch</span>
                                {t('join.hero_badge')}
                            </div>
                            <h1 style={{ fontSize: '3.5rem', fontWeight: 900, lineHeight: 1.1, marginBottom: '1.5rem' }}>
                                {t('join.hero_title')}<span style={{ color: 'var(--primary)', fontStyle: 'italic' }}>{t('join.hero_highlight')}</span>
                            </h1>
                            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.8, fontWeight: 500, marginBottom: '2rem' }}>
                                {t('join.hero_subtitle')}
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {[
                                    { icon: 'payments', text: t('join.perk1') },
                                    { icon: 'schedule', text: t('join.perk2') },
                                    { icon: 'diversity_3', text: t('join.perk3') },
                                ].map((item, idx) => (
                                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                        <div style={{ width: '2.5rem', height: '2.5rem', background: 'var(--coral-light)', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                                            <span className="material-symbols-outlined">{item.icon}</span>
                                        </div>
                                        <span style={{ fontWeight: 700 }}>{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Application Form */}
                        <div style={{ background: 'white', borderRadius: '2.5rem', padding: '2.5rem', border: '4px solid var(--primary)', boxShadow: '0 25px 50px -12px rgba(255,127,80,0.2)' }}>
                            <h2 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '1.5rem' }}>{t('join.form_title')}</h2>

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.5rem' }}>{t('join.form_name')}</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder={t('join.form_name')}
                                        style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: '1rem', border: '2px solid var(--border-light)', fontSize: '0.875rem', outline: 'none' }}
                                        required
                                    />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.5rem' }}>{t('join.form_email')}</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            placeholder="email@example.com"
                                            style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: '1rem', border: '2px solid var(--border-light)', fontSize: '0.875rem', outline: 'none' }}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.5rem' }}>{t('join.form_phone')}</label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            placeholder="+62..."
                                            style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: '1rem', border: '2px solid var(--border-light)', fontSize: '0.875rem', outline: 'none' }}
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.75rem' }}>{t('join.form_vibe')}</label>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        {vibeOptions.map((vibe) => (
                                            <button
                                                key={vibe.id}
                                                type="button"
                                                onClick={() => handleVibeToggle(vibe.id)}
                                                className={`sticker-tag ${formData.vibeTypes.includes(vibe.id) ? vibe.color : ''}`}
                                                style={{
                                                    opacity: formData.vibeTypes.includes(vibe.id) ? 1 : 0.5,
                                                    background: formData.vibeTypes.includes(vibe.id) ? undefined : '#f1f5f9',
                                                    borderColor: formData.vibeTypes.includes(vibe.id) ? 'black' : '#e2e8f0',
                                                    boxShadow: formData.vibeTypes.includes(vibe.id) ? '3px 3px 0 black' : 'none'
                                                }}
                                            >
                                                <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>{vibe.icon}</span>
                                                {t(`home.vibe_types.${vibe.i18nKey}`)}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.5rem' }}>{t('join.form_about')}</label>
                                    <textarea
                                        value={formData.about}
                                        onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                                        placeholder={t('join.form_about_placeholder')}
                                        rows={4}
                                        style={{ width: '100%', padding: '0.875rem 1rem', borderRadius: '1rem', border: '2px solid var(--border-light)', fontSize: '0.875rem', outline: 'none', resize: 'none' }}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    style={{ width: '100%', padding: '1.25rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '1rem', fontWeight: 900, fontSize: '1.125rem', cursor: 'pointer', boxShadow: '0 12px 30px rgba(255,127,80,0.3)' }}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Mengirim...' : t('join.form_submit')}
                                </button>

                                <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                    {t('join.form_agree')}
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Join Us Details */}
            <section className="section-padding">
                <div className="container">
                    <div className="text-center-mb">
                        <h2 className="section-title">Kenapa Gabung jadi <span style={{ color: 'var(--primary)' }}>Mitra?</span></h2>
                        <p className="section-subtitle">Bukan sekadar cari uang jajan, tapi pengalaman bermakna.</p>
                    </div>
                    <div className="grid-3">
                        <div className="card" style={{ padding: '2rem' }}>
                            <div className="icon-box" style={{ background: 'var(--coral-light)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                                <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>payments</span>
                            </div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Penghasilan Fleksibel</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Tentukan tarifmu sendiri. Kami hanya mengenakan biaya admin kecil. Semakin aktif, semakin cuan.</p>
                        </div>
                        <div className="card" style={{ padding: '2rem' }}>
                            <div className="icon-box" style={{ background: 'var(--blue-light)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--electric-blue)' }}>
                                <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>verified_user</span>
                            </div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Keamanan Terjamin</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Kami memverifikasi identitas pengguna. Tombol darurat dan tracking lokasi tersedia saat sesi berlangsung.</p>
                        </div>
                        <div className="card" style={{ padding: '2rem' }}>
                            <div className="icon-box" style={{ background: '#dcfce7', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: '#16a34a' }}>
                                <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>group_add</span>
                            </div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Komunitas Positif</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Gabung dengan ratusan mitra lain. Ikuti gathering bulanan dan sharing session untuk upgrade skill komunikasimu.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Steps to Join */}
            <section className="section-padding" style={{ background: 'var(--background-light)' }}>
                <div className="container">
                    <div className="grid-2 gap-40" style={{ alignItems: 'center' }}>
                        <div>
                            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200" alt="Join process" style={{ width: '100%', borderRadius: '2rem', border: '8px solid white', transform: 'rotate(2deg)', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
                        </div>
                        <div>
                            <h2 className="section-title">Langkah Mudah <br />Jadi <span style={{ color: 'var(--primary)' }}>Bintang</span></h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '2rem' }}>
                                <div style={{ display: 'flex', gap: '1.5rem' }}>
                                    <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--border-medium)' }}>01</div>
                                    <div>
                                        <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 800 }}>Isi Formulir</h4>
                                        <p style={{ color: 'var(--text-secondary)' }}>Lengkapi data diri di atas. Ceritakan keunikanmu yang bikin orang nyaman.</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '1.5rem' }}>
                                    <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--border-medium)' }}>02</div>
                                    <div>
                                        <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 800 }}>Wawancara & Vibe Check</h4>
                                        <p style={{ color: 'var(--text-secondary)' }}>Tim kami akan ngobrol santai via video call untuk memastikan vibemu asik dan aman.</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '1.5rem' }}>
                                    <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--border-medium)' }}>03</div>
                                    <div>
                                        <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 800 }}>Training Singkat</h4>
                                        <p style={{ color: 'var(--text-secondary)' }}>Pelajari SOP keamanan dan tips pelayanan prima dari modul online kami.</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '1.5rem' }}>
                                    <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--primary)' }}>04</div>
                                    <div>
                                        <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 800 }}>Mulai Cuan!</h4>
                                        <p style={{ color: 'var(--text-secondary)' }}>Profilmu tayang, dan kamu siap menerima pesanan pertamamu.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={{ padding: '0 1.5rem', margin: '4rem 0 6rem' }}>
                <div className="container">
                    <div className="stats-section">
                        <div style={{ position: 'relative', zIndex: 10, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4rem', textAlign: 'center' }}>
                            <div>
                                <div style={{ fontSize: '3rem', fontWeight: 900 }}>500+</div>
                                <p style={{ fontSize: '1rem', fontWeight: 700, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{t('join.stat_active')}</p>
                            </div>
                            <div>
                                <div style={{ fontSize: '3rem', fontWeight: 900 }}>Rp 3M+</div>
                                <p style={{ fontSize: '1rem', fontWeight: 700, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{t('join.stat_earnings')}</p>
                            </div>
                            <div>
                                <div style={{ fontSize: '3rem', fontWeight: 900 }}>4.8★</div>
                                <p style={{ fontSize: '1rem', fontWeight: 700, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{t('join.stat_satisfaction')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default JoinTalentPage;
