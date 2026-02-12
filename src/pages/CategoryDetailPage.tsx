import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';

type InteractionMode = 'video' | 'online' | 'offline';

interface Scenario {
  id: string;
  title: string;
  tagMain: string;
  tagSecondary: string;
  price: number;
  rating: number;
  desc: string;
  longDesc: string[];
  includes: { icon: string; text: string; color: string }[];
  safety: string[];
  image: string;
  modes: InteractionMode[]; // Supported modes for this scenario
}

const scenarios: Scenario[] = [
  {
    id: '1',
    title: 'The Ultimate Gaming Duo',
    tagMain: 'Digital Buddy',
    tagSecondary: 'Gaming',
    price: 75,
    rating: 4.9,
    desc: 'Dominate the lobby, rank up, or just enjoy a casual session with a partner who actually knows the meta.',
    longDesc: [
      'Tired of solo queuing into toxic lobbies? Our Gaming Duo experience pairs you with skilled, friendly specialists who match your energy.',
      'This isn\'t just about winning; it\'s about the banter and the shared excitement of a clutch play.'
    ],
    includes: [
      { icon: 'headset_mic', text: 'Voice Chat Support', color: 'yellow' },
      { icon: 'sports_esports', text: 'Meta Strategy Coaching', color: 'pink' },
      { icon: 'video_call', text: 'Screen Share Sessions', color: 'green' },
      { icon: 'schedule', text: 'Flexible Play Hours', color: 'blue' }
    ],
    safety: [
      'All sessions are conducted within our secure gaming servers.',
      'Anonymous voice masking available upon request.',
      'Strict zero-tolerance policy for toxic behavior.'
    ],
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200',
    modes: ['online', 'video']
  },
  {
    id: '2',
    title: 'Quiet Walk in the Park',
    tagMain: 'Chill Vibe',
    tagSecondary: 'Outdoor',
    price: 50,
    rating: 4.8,
    desc: 'Sometimes you just need to walk and talk with someone who genuinely listens.',
    longDesc: [
      'Take a break from the digital world and enjoy the simple pleasure of a peaceful walk.',
      'Our companions are excellent listeners and conversationalists who adapt to your energy.'
    ],
    includes: [
      { icon: 'directions_walk', text: 'Nature Walk', color: 'green' },
      { icon: 'chat', text: 'Deep Conversation', color: 'yellow' }
    ],
    safety: [
      'Public outdoor locations only.',
      'GPS tracking active during session.'
    ],
    image: 'https://images.unsplash.com/photo-1551632892-0eff8970828a?q=80&w=1200',
    modes: ['offline']
  },
  {
    id: '3',
    title: 'Cafe Hopping & Cinema Nights',
    tagMain: 'Social Outing',
    tagSecondary: 'Food & Fun',
    price: 120,
    rating: 4.9,
    desc: 'Find your perfect plus-one for adventures around the city.',
    longDesc: [
      'Never eat alone or watch a movie by yourself again!',
      'Our companions love exploring new cafes and catching the latest films.'
    ],
    includes: [
      { icon: 'local_cafe', text: 'Cafe Tours', color: 'pink' },
      { icon: 'movie', text: 'Cinema Buddy', color: 'blue' }
    ],
    safety: [
      'Public venues only.',
      'Check-in system for safety.'
    ],
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1600',
    modes: ['offline']
  },
];

const specialists = [
  { id: 1, name: 'Aria Putri', rating: 4.9, type: 'The Good Listener', typeColor: 'var(--primary)', desc: '"Top-tier support in MOBA and a great listener for those late-night grind sessions."', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDf2xTyeA8UZbRn3raHZ158kVcqXkmRspAjP7FjCB-QkHE7vadiKOB_8yIRTC8kr1eZsbzcs-exyP6pBYldvgr54SL3O-XSe1tfcgkxf7UiUQb462A8o5gmDxXqN397wj1Yq0XiE6Eext-PkN_ffZvPZFCXmdnHJcs_oYOGDJ5y7XOwRVouDeJYSZUGyAdSbyRONRKxsML3D01fVJBpuUmjM7itqabBLzYH528YU04h0cPZaV9AqNBL3u71k-GDyUYNsDFqe7TWj4Yb' },
  { id: 2, name: 'Bimo Setiadi', rating: 4.8, type: 'The Joker', typeColor: 'var(--sticker-pink)', desc: '"FPS enthusiast. I\'ll take the lead while making sure you\'re laughing the whole time."', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3aERxzAzoLLKhaEvBJkbz320exTJhnYUmVcvh2zSDaVRFday3SOQ1Gp9z4oTQu-1PWkjmExDcT9x4BAPSzLKPp5WLLgKbVCAEo7W1lMJAXhvG19WdEIZBe94qrMvUr9BfYkllqvcvtniy3saOzESH5-Sk4o9ISK47VKnK8d33g7D_ruMCgdgefSe0xiP9CmsYWi8GUf5SCbIEWjyLLDWaCmCrpfjqmgte-InBWs73dR_JHUFsnl_zdrRGJy4geyggltDx6kTAqgdd' },
  { id: 3, name: 'Dian K.', rating: 5.0, type: 'Pro Gamer', typeColor: 'var(--electric-blue)', desc: '"Tactical mastermind for strategy games. Let\'s build the ultimate base together."', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmtGEG9jwU8j-NGVqrzdmPmZCIakCBeCBxJ3Ywc0ej_ENybVyhaNsQdANOWcif8sYTF9wNCNQ5ifGUPjkIOxlNsLx_w-VShAs662m1z7gIcWLgV92tGg8EwEi6n4xQt9yMtl6MQCdGkGxPFWDLw7Kr-EvR8ftrVepopnq51nUuYxEe115aLuS67bTLHaW0NbjDjHhN6O6yJ2j6nCVDXCuV1l4PEOh9tt0Xas7UwPSY7__80Aqchy2H2VZ5ywMDZPby5eU7eCqoPR3' },
  { id: 4, name: 'Raka Malik', rating: 4.7, type: 'Adventurous', typeColor: 'var(--sticker-green)', desc: '"Open-world explorer. I know every secret spot and easter egg in your favorite games."', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA72uLAlS58V0GAqVwqLhYg8DlBpK_pZzLWWF_kJFq1kKdypum1dnaqJi53TiE2YUw8HWrLmL6kzEPyUJsYN_8v8gOTU4B56-suzOSqIdR2vponqBUMZE1OvJ_ZnlXvewty73YeR-zN8swsOtE7VpeT7VfLs2U4_U6GC_lxRx_pTAVXa4sukcCamUDUlTOkT_lPH6C0lZ0APk4H4Msj97qS8kedPhniP9OpKVks2KLlCeApnjnSAT-iEjDp0WpRWrzHpQt1GnJpKp6c' },
];

const stickerColors: Record<string, string> = {
  yellow: 'var(--sticker-yellow)',
  pink: 'var(--sticker-pink)',
  green: 'var(--sticker-green)',
  blue: 'var(--blue-light)',
};

const modeConfig = {
  video: { label: 'Video Call', icon: 'video_camera_front' },
  online: { label: 'Online / Voice', icon: 'headset_mic' },
  offline: { label: 'Meetup (Offline)', icon: 'handshake' },
};

function CategoryDetailPage() {
  const { slug } = useParams();
  const scenario = scenarios.find(s => s.id === slug) || scenarios[0];

  // Initialize with manual selection state
  const [manualMode, setManualMode] = useState<InteractionMode | null>(null);

  // Compute effective mode: valid manual selection OR default to first available
  const selectedMode = (manualMode && scenario.modes.includes(manualMode))
    ? manualMode
    : scenario.modes[0];

  return (
    <div>
      {/* Hero Banner */}
      <section className="category-detail-hero">
        <div className="container">
          <div className="category-hero-card">
            <div className="category-hero-bg" style={{ backgroundImage: `url(${scenario.image})` }}></div>
            <div className="category-hero-overlay"></div>
            <div className="category-hero-content">
              <div className="category-tags">
                <span className="category-tag primary">{scenario.tagMain}</span>
                <span className="category-tag secondary">{scenario.tagSecondary}</span>
              </div>
              <h1 className="category-title">{scenario.title}</h1>
              <p className="category-desc">{scenario.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="category-content-section">
        <div className="container">
          <div className="grid-main-sidebar">
            {/* Left Content */}
            <div className="category-section-col">
              {/* What to Expect */}
              <div>
                <h2 className="category-subsection-title">
                  <span className="material-symbols-outlined icon icon-primary">description</span>
                  What to Expect
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {scenario.longDesc.map((para, idx) => (
                    <p key={idx} className="category-text-para">{para}</p>
                  ))}
                </div>
              </div>

              {/* What's Included */}
              <div>
                <h2 className="category-subsection-title">
                  <span className="material-symbols-outlined icon icon-blue">inventory_2</span>
                  What's Included
                </h2>
                <div className="category-includes-grid">
                  {scenario.includes.map((item, idx) => (
                    <div key={idx} className="category-include-card" style={{ background: stickerColors[item.color] }}>
                      <span className="material-symbols-outlined" style={{ fontSize: '1.5rem' }}>{item.icon}</span>
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Safety Protocols */}
              <div className="category-safety-box">
                <h2 className="category-subsection-title">
                  <span className="material-symbols-outlined icon icon-green">verified_user</span>
                  Safety Protocols
                </h2>
                <ul className="category-safety-list">
                  {scenario.safety.map((item, idx) => (
                    <li key={idx} className="category-safety-item">
                      <span className="material-symbols-outlined">check_circle</span>
                      <p>{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Booking Sidebar */}
            <div>
              <div className="category-sidebar-card">
                <div className="category-price-header">
                  <div>
                    <p className="category-price-label">Price starting from</p>
                    <h3 className="category-price-value">Rp {scenario.price}k<span className="category-price-unit"> / session</span></h3>
                  </div>
                  <div className="rating-box">
                    <span className="material-symbols-outlined star fill-1" style={{ fontSize: '0.875rem' }}>star</span>
                    <span style={{ fontSize: '0.875rem' }}>{scenario.rating}</span>
                  </div>
                </div>

                {/* Interaction Mode Selection */}
                <div className="booking-options">
                  <p className="option-group-label">Available Methods</p>
                  <div className="option-grid" style={{ gridTemplateColumns: `repeat(${scenario.modes.length}, 1fr)` }}>
                    {scenario.modes.map((mode) => (
                      <button
                        key={mode}
                        className={`option-btn ${selectedMode === mode ? 'selected' : ''}`}
                        onClick={() => setManualMode(mode)}
                      >
                        <span className="material-symbols-outlined icon">{modeConfig[mode].icon}</span>
                        <span>{modeConfig[mode].label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="category-sidebar-actions">
                  <div className="category-feature-row">
                    <span className="material-symbols-outlined icon">calendar_month</span>
                    <span>Check Availability</span>
                  </div>
                </div>

                <a
                  href={`https://wa.me/6282299778844?text=Halo Admin, saya tertarik dengan skenario ${scenario.title} (${selectedMode === 'offline' ? 'Meetup' : 'Online'}).`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="category-book-btn"
                  style={{ textDecoration: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
                >
                  <span className="material-symbols-outlined">support_agent</span>
                  Chat Admin to Book
                </a>
                <p className="category-note">Instant confirmation for selected slots</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Specialists */}
      <section className="category-specialists-section">
        <div className="container">
          <div className="category-specialists-header">
            <div>
              <h2>Meet the <span style={{ color: 'var(--electric-blue)' }}>Specialists</span></h2>
              <p className="sub">Pro gamers who prioritize your fun over their K/D ratio.</p>
            </div>
            <button className="view-all-btn">
              View All <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

          <div className="grid-4">
            {specialists.map((spec) => (
              <Link to={`/talent/${spec.id}`} key={spec.id} className="vibe-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="image">
                  <img src={spec.image} alt={spec.name} />
                  <div className="overlay">
                    <div className="type-badge" style={{ color: spec.typeColor, borderColor: `${spec.typeColor}20` }}>{spec.type}</div>
                    <button className="play-btn"><span className="material-symbols-outlined">play_circle</span></button>
                  </div>
                </div>
                <div className="content">
                  <div className="header-row">
                    <h4>{spec.name}</h4>
                    <div className="rating">
                      <span className="material-symbols-outlined fill-1">star</span> {spec.rating}
                    </div>
                  </div>
                  <p>{spec.desc}</p>
                  <button className="book-btn">Detail</button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CategoryDetailPage;
