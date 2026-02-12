import { Link } from 'react-router-dom';

const testimonials = [
    { id: 1, name: 'Kevin W.', location: 'Jakarta', rating: 5, text: '"Aria is such an amazing listener. I felt heard for the first time in months. Our cafe hop was the highlight of my week."', companion: 'Aria Putri', scenario: 'Cafe Hopping', image: '' },
    { id: 2, name: 'Sarah M.', location: 'Bandung', rating: 5, text: '"Bimo made our gaming session absolutely hilarious! We didn\'t win every match, but I had the most fun I\'ve had in ages."', companion: 'Bimo Setiadi', scenario: 'Gaming Duo', image: '' },
    { id: 3, name: 'Andi P.', location: 'Surabaya', rating: 5, text: '"Dian helped me navigate a really tough career decision. Her insights were invaluable. Worth every rupiah!"', companion: 'Dian K.', scenario: 'Deep Talk', image: '' },
    { id: 4, name: 'Lisa T.', location: 'Jakarta', rating: 5, text: '"I was nervous about my first booking, but Raka made everything so easy and fun. We explored amazing hidden gems in the city!"', companion: 'Raka Malik', scenario: 'City Walk', image: '' },
    { id: 5, name: 'Budi H.', location: 'Yogyakarta', rating: 5, text: '"Finally found someone who gets my love for indie films. Our cinema night was perfect - great company, great conversation!"', companion: 'Aria Putri', scenario: 'Cinema Night', image: '' },
    { id: 6, name: 'Maya R.', location: 'Jakarta', rating: 5, text: '"As an introvert, having a companion for social events is a game-changer. Bimo is the perfect plus-one!"', companion: 'Bimo Setiadi', scenario: 'Social Event', image: '' },
];

function TestimonialsPage() {
    return (
        <div className="testimonials-page">
            {/* Hero */}
            <section className="section-padding hero-testimonials text-center">
                <div className="container">
                    <div className="badge-testimonials">
                        <span className="material-symbols-outlined">favorite</span>
                        Real Stories
                    </div>
                    <h1 className="testimonials-title">
                        What People <span className="primary-italic">Say</span>
                    </h1>
                    <p className="testimonials-subtitle">
                        Hear from our community of happy users who found meaningful connections.
                    </p>
                </div>
            </section>

            {/* Stats */}
            <section className="stats-summary-section">
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div className="grid-3 stats-summary-grid">
                        <div className="summary-item card">
                            <div className="val primary">4.9★</div>
                            <p className="lbl">Average Rating</p>
                        </div>
                        <div className="summary-item card">
                            <div className="val blue">50k+</div>
                            <p className="lbl">Happy Matches</p>
                        </div>
                        <div className="summary-item card">
                            <div className="val green">98%</div>
                            <p className="lbl">Would Book Again</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="section-padding">
                <div className="container">
                    <div className="grid-3 testimonials-grid">
                        {testimonials.map((t) => (
                            <div key={t.id} className="testimonial-card">
                                {/* Header */}
                                <div className="card-header">
                                    <div className="user-info">
                                        <div className="avatar">
                                            {t.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="user-name">{t.name}</p>
                                            <p className="user-loc">{t.location}</p>
                                        </div>
                                    </div>
                                    <div className="stars">
                                        {[...Array(t.rating)].map((_, i) => (
                                            <span key={i} className="material-symbols-outlined fill-1 star">star</span>
                                        ))}
                                    </div>
                                </div>

                                {/* Text */}
                                <p className="testimonial-text">{t.text}</p>

                                {/* Footer */}
                                <div className="card-footer-tags">
                                    <span className="tag-companion">{t.companion}</span>
                                    <span className="tag-scenario">{t.scenario}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="stats-container">
                <div className="container">
                    <div className="stats-section text-center">
                        <h2 className="cta-title">Ready to create your own story?</h2>
                        <p className="cta-subtitle">Join thousands of happy users and find your perfect companion today.</p>
                        <Link to="/pricing" className="btn-cta white">
                            Start Exploring
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default TestimonialsPage;
