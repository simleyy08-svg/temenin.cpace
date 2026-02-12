import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            "nav": {
                "playground": "Home",
                "companions": "Talents",
                "safespace": "About Us",
                "vibecheck": "FAQ",
                "join_now": "Join Now",
                "terms": "Terms",
                "search_placeholder": "Find your vibe..."
            },
            "home": {
                "hero_tag": "Vibe with Real People",
                "hero_title": "Life is ",
                "hero_italic": "Better",
                "hero_title_end": " Together.",
                "hero_subtitle": "Break the routine. Find your partner-in-crime for gaming, movie nights, or just a soulful chat. Real connections, verified vibes.",
                "explore_btn": "Start Exploring",
                "how_it_works": "See How It Works",
                "trending_title": "🔥 Trending Talents",
                "vibe_title": "Pick Your ",
                "vibe_highlight": "Vibe",
                "vibe_subtitle": "Which character personality suits your mood today?",
                "vibe_types": {
                    "listener": "The Good Listener",
                    "joker": "The Joker",
                    "mentor": "The Wise Mentor",
                    "adventurous": "Adventurous Soul",
                    "gamer": "Pro Gamer",
                    "medical": "Medical Assist",
                    "guide": "Local Guide"
                },
                "scenario_title": "Choose Your ",
                "scenario_highlight": "Scenario",
                "scenario_subtitle": "Real experiences, real connection, real fun.",
                "scenario_btn_all": "All Experiences",
                "scenario_btn_talks": "Deep Talks",
                "book_btn": "Detail",
                "book_session": "Detail",
                "stats": {
                    "verified": "Verified Humans",
                    "support": "Vibe Support",
                    "matches": "Happy Matches"
                }
            },
            "about": {
                "hero_badge": "Our Story",
                "hero_title": "Engineered for ",
                "hero_highlight": "Connection",
                "hero_text": "Temenin.id was born from a simple belief: everyone deserves genuine human connection. In a world of endless scrolling and shallow interactions, we're building a platform for real relationships.",
                "mission_title": "Our ",
                "mission_highlight": "Mission",
                "mission_subtitle": "We connect lonely hearts and restless spirits through shared adventures and honest conversations. Our platform brings together verified companions who are passionate about creating meaningful experiences.",
                "mission_card1_title": "100% Verified",
                "mission_card1_desc": "Every companion goes through our rigorous vibe check and background verification.",
                "mission_card2_title": "Safe & Secure",
                "mission_card2_desc": "Your safety is our priority. All sessions are monitored and protected.",
                "mission_card3_title": "Real Connection",
                "mission_card3_desc": "No algorithms, just genuine human connection tailored to your needs.",
                "how_title": "How It ",
                "how_highlight": "Works",
                "step1_title": "Browse Companions",
                "step1_desc": "Explore our diverse pool of verified companions and find your vibe.",
                "step2_title": "Pick Your Scenario",
                "step2_desc": "Choose from gaming, cafe hopping, deep talks, or create your own.",
                "step3_title": "Book a Session",
                "step3_desc": "Select your preferred time and confirm your booking securely.",
                "step4_title": "Enjoy & Rate",
                "step4_desc": "Have an amazing time and share your experience with the community.",
                "cta_title": "Ready to find your vibe?",
                "cta_subtitle": "Join thousands of happy users who found their perfect companion.",
                "cta_browse": "Browse Companions",
                "cta_join": "Become a Buddy"
            },
            "pricing": {
                "hero_badge": "Find Your Perfect Match",
                "hero_title": "Browse ",
                "hero_highlight": "Companions",
                "hero_subtitle": "Discover amazing people who match your vibe and are ready to accompany you on your next adventure.",
                "filter_all": "All Vibes",
                "cta_title": "Can't find your vibe?",
                "cta_subtitle": "Tell us what you're looking for and we'll match you with the perfect companion.",
                "cta_contact": "Contact Us",
                "companions": [
                    { "desc": "\"I'm here to offer a safe space for your stories. Whether it's a rough day or a big dream.\"" },
                    { "desc": "\"Life's too short to be serious! Guaranteeing 3 genuine laughs per session.\"" },
                    { "desc": "\"Love helping others navigate through their career and life hurdles over a quiet lunch.\"" },
                    { "desc": "\"Always down for an unplanned city walk or trying that weird new fusion restaurant.\"" }
                ]
            },
            "faq": {
                "hero_badge": "Got Questions?",
                "hero_title": "Frequently Asked ",
                "hero_highlight": "Questions",
                "hero_subtitle": "Everything you need to know about Temenin.id. Can't find what you're looking for? Reach out to our team!",
                "cta_title": "Still have questions?",
                "cta_subtitle": "Our team is here to help you 24/7. Don't hesitate to reach out!",
                "cta_contact": "Contact Support",
                "items": [
                    { "q": "What is Temenin.id?", "a": "Temenin.id is a platform that connects you with verified companions for various activities like gaming, cafe hopping, deep conversations, movie nights, and more. We prioritize genuine human connection and safety." },
                    { "q": "How do I book a companion?", "a": "Simply browse our companions, select one that matches your vibe, choose your preferred scenario and time slot, then confirm your booking. Payment is processed securely through our platform." },
                    { "q": "Are all companions verified?", "a": "Yes! Every companion on our platform goes through a rigorous verification process including identity check, background verification, and our internal \"vibe check\" to ensure they meet our community standards." },
                    { "q": "What scenarios are available?", "a": "We offer diverse scenarios including Gaming Sessions, Cafe Hopping, Cinema Nights, Park Walks, Deep Talk Sessions, Study Buddies, and more. You can also request custom scenarios." },
                    { "q": "How is pricing determined?", "a": "Pricing varies by companion and scenario, typically ranging from Rp 50k to Rp 150k per session/hour. Each companion sets their own rates based on their expertise and the type of activity." },
                    { "q": "What if I'm not satisfied?", "a": "We offer a 100% money-back guarantee if you're not satisfied with your experience. Your safety and satisfaction are our top priorities." },
                    { "q": "How do I become a companion?", "a": "Visit our \"Join as Buddy\" page to apply. We review all applications carefully and only accept candidates who pass our verification and vibe check process." }
                ]
            },
            "contact": {
                "hero_badge": "We'd Love to Hear From You",
                "hero_title": "Get in ",
                "hero_highlight": "Touch",
                "hero_subtitle": "Have a question, feedback, or just want to say hi? We're here for you 24/7!",
                "card_email": "Email Us",
                "card_chat": "Live Chat",
                "card_chat_desc": "Available 24/7 on our platform",
                "card_office": "Office",
                "form_title": "Send a Message",
                "form_name": "Name",
                "form_email": "Email",
                "form_subject": "Subject",
                "form_message": "Message",
                "form_submit": "Send Message",
                "form_success": "Message sent! We'll get back to you within 24 hours.",
                "subjects": {
                    "placeholder": "Select a topic",
                    "general": "General Inquiry",
                    "booking": "Booking Issue",
                    "companion": "Become a Companion",
                    "feedback": "Feedback",
                    "partnership": "Partnership"
                }
            },
            "privacy": {
                "hero_badge": "Your Privacy Matters",
                "hero_title": "Privacy ",
                "hero_highlight": "Policy",
                "hero_subtitle": "We're committed to protecting your privacy and being transparent about how we handle your data.",
                "last_updated": "Last updated: January 2024",
                "cta_title": "Questions about your privacy?",
                "cta_subtitle": "Contact our privacy team anytime.",
                "sections": [
                    { "title": "Information We Collect", "content": "We collect information you provide directly to us, such as when you create an account, book a companion, make a payment, or contact us for support. This includes your name, email address, phone number, payment information, and communication preferences." },
                    { "title": "How We Use Your Information", "content": "We use the information we collect to provide, maintain, and improve our services, process transactions, send you technical notices and support messages, and respond to your comments and questions." },
                    { "title": "Information Sharing", "content": "We do not sell your personal information. We may share your information with companions you book (limited to what's necessary), service providers who assist our operations, and when required by law." },
                    { "title": "Data Security", "content": "We implement industry-standard security measures to protect your personal information. All payment transactions are encrypted using SSL technology. We regularly review our security practices to ensure your data remains safe." },
                    { "title": "Your Rights", "content": "You have the right to access, update, or delete your personal information at any time. You can also opt out of marketing communications. Contact us at privacy@temenin.id to exercise these rights." },
                    { "title": "Cookies", "content": "We use cookies and similar technologies to enhance your experience, analyze usage patterns, and deliver personalized content. You can control cookie preferences through your browser settings." }
                ]
            },
            "terms": {
                "hero_badge": "Legal Stuff",
                "hero_title": "Terms of ",
                "hero_highlight": "Service",
                "hero_subtitle": "Please read these terms carefully before using Temenin.id platform.",
                "last_updated": "Last updated: January 2024",
                "cta_title": "Have questions about our terms?",
                "cta_subtitle": "Our legal team is happy to clarify.",
                "sections": [
                    { "title": "Acceptance of Terms", "content": "By accessing or using Temenin.id, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform." },
                    { "title": "User Accounts", "content": "You must be at least 18 years old to use our services. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account." },
                    { "title": "Booking & Payments", "content": "All bookings are subject to companion availability. Payments are processed securely through our platform. Cancellation policies vary by companion and are displayed at the time of booking." },
                    { "title": "User Conduct", "content": "Users must treat companions with respect and dignity. Harassment, discrimination, or inappropriate behavior will result in immediate account termination. All interactions should remain professional and within agreed-upon boundaries." },
                    { "title": "Companion Standards", "content": "All companions are verified and must adhere to our community guidelines. Companions are independent contractors, not employees of Temenin.id. We facilitate connections but are not responsible for individual companion actions." },
                    { "title": "Refunds & Disputes", "content": "We offer a satisfaction guarantee for all bookings. If you're unhappy with your experience, contact us within 24 hours for a review. Refunds are processed on a case-by-case basis." },
                    { "title": "Limitation of Liability", "content": "Temenin.id provides a platform for connection. We are not liable for any damages arising from user interactions. Users engage with companions at their own risk." },
                    { "title": "Changes to Terms", "content": "We reserve the right to modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the new terms." }
                ]
            },
            "join": {
                "hero_badge": "Join Our Team",
                "hero_title": "Become a ",
                "hero_highlight": "Buddy",
                "hero_subtitle": "Join our community of verified companions and get paid to do what you love - connect with amazing people, share experiences, and make a difference.",
                "perk1": "Earn up to Rp 3M+ per month",
                "perk2": "Flexible hours, work when you want",
                "perk3": "Meet interesting people daily",
                "form_title": "Apply Now",
                "form_name": "Full Name",
                "form_email": "Email",
                "form_phone": "Phone",
                "form_vibe": "Your Vibe Types",
                "form_about": "Tell us about yourself",
                "form_about_placeholder": "What makes you a great companion?",
                "form_submit": "Submit Application",
                "form_success": "Application submitted! We'll review your profile and get back to you soon.",
                "form_agree": "By applying, you agree to our Terms of Service and Privacy Policy.",
                "stat_active": "Active Buddies",
                "stat_earnings": "Avg. Monthly Earnings",
                "stat_satisfaction": "Buddy Satisfaction"
            },
            "footer": {
                "brand_desc": "Connecting lonely hearts and restless spirits through shared adventures and honest conversations.",
                "playbook": "Playbook",
                "p_vibe": "Find Your Vibe",
                "p_join": "Become a Buddy",
                "p_safety": "Safety Protocols",
                "p_pricing": "Pricing",
                "about": "About",
                "a_story": "Our Story",
                "a_press": "Press Kit",
                "a_careers": "Careers",
                "a_privacy": "Privacy Hub",
                "stay_updated": "Stay Updated",
                "newsletter_desc": "Get the latest vibe checks and events.",
                "copyright": "© 2024 Temenin.id — Engineered for Connection"
            },
            "detail": {
                "breadcrumb_home": "Home",
                "breadcrumb_companions": "Companions",
                "available": "Available Now",
                "top_rated": "Top Rated",
                "my_vibe_tags": "My Vibe Tags",
                "meet": "Meet",
                "watch_intro": "Watch {{name}}'s Introduction",
                "intro_text": "\"Hi, I'm {{name}}. Let's talk about anything under the sun...\"",
                "about_me": "About Me",
                "scenarios_offer": "Scenarios I Offer",
                "what_others_say": "What Others Say",
                "view_all": "View All",
                "hourly_rate": "Hourly Rate",
                "select_date_time": "Select Date & Time",
                "choose_scenario": "Choose Scenario",
                "book_hangout": "Book a Hangout",
                "message": "Message",
                "guarantee": "Safe payment & 100% money-back guarantee",
                "verified_companion": "Verified Companion",
                "verified_desc": "{{name}} has passed our internal vibe check and background verification.",
                "companions": {
                    "1": {
                        "quote": "\"Connecting hearts through deep conversations and quiet moments. Let's find your sanctuary together.\"",
                        "about": ["Hello! I'm a psychology graduate who loves the intersection of deep human connection and simple joys. My days are spent exploring hidden cafes and listening to the stories people often keep to themselves.", "I believe everyone deserves a safe space to be heard without judgment. Whether you need to vent about your workday, discuss a new philosophy book, or just need a partner to wander through the park in comfortable silence, I'm here for you."],
                        "tag1": "The Good Listener",
                        "tag2": "Empathetic"
                    },
                    "2": {
                        "quote": "\"Life's too short to be serious! Guaranteeing 3 genuine laughs per session.\"",
                        "about": ["Hey there! I'm Bimo, your go-to guy for good vibes and endless laughter. I believe humor is the best medicine.", "Whether you need a gaming buddy or someone to watch comedy shows with, I'm your person!"],
                        "tag1": "The Joker",
                        "tag2": "Pro Gamer"
                    }
                }
            }
        }
    },
    id: {
        translation: {
            "nav": {
                "playground": "Beranda",
                "companions": "Talents",
                "safespace": "About Us",
                "vibecheck": "FAQ",
                "join_now": "Join Sekarang",
                "terms": "S&K",
                "search_placeholder": "Cari vibemu..."
            },
            "home": {
                "hero_tag": "Anti-Lonely Club ✌️",
                "hero_title": "Hidup itu ",
                "hero_italic": "Lebih Baik",
                "hero_title_end": " Bersama.",
                "hero_subtitle": "Skip the drama. Temukan Your Fineshyt di sini. Support system buat Healing, Deep Talk, atau sekadar Nongkrong Kalcer. 100% Green Flag humans only.",
                "explore_btn": "Gaspol Explore",
                "how_it_works": "Spill Caranya",
                "trending_title": "🔥 The Finest Talents",
                "vibe_title": "Choose Your ",
                "vibe_highlight": "Char",
                "vibe_subtitle": "Lagi mood yang gimana hari ini? Kita punya semuanya.",
                "vibe_types": {
                    "listener": "Tempat Curhat (Comfort Place)",
                    "joker": "Mood Booster (Full Senyum)",
                    "mentor": "Mentor (Anti-Gatekeep)",
                    "adventurous": "Travel Bestie (Healing)",
                    "gamer": "Pro Player (Jago Carry)",
                    "medical": "Caregiver (Siaga 1)",
                    "guide": "Local Guide (Akurat)"
                },
                "scenario_title": "Pilih ",
                "scenario_highlight": "Skenario Lo",
                "scenario_subtitle": "Whatever the mood, kita punya temannya. Let's make moments happen.",
                "scenario_btn_all": "Semua Experience",
                "scenario_btn_talks": "Deep Talk",
                "book_btn": "Lihat Detail",
                "book_session": "Gas Booking",
                "stats": {
                    "verified": "Real People (No Bots)",
                    "support": "Vibe Support",
                    "matches": "Happy Hangouts"
                }
            },
            "about": {
                "hero_badge": "Our Lore",
                "hero_title": "Curated for ",
                "hero_highlight": "Real Connection",
                "hero_text": "Temenin.id lahir karena kita capek sama dunia yang full faking it. We believe everyone deserves a Safe Space. No judgement, just pure vibes.",
                "mission_title": "Our ",
                "mission_highlight": "Vission",
                "mission_subtitle": "Kita di sini buat basmi rasa kesepian. No Cringe, Pure Connection. Kita connect-in lo sama orang-orang yang Frekuensi-nya sama.",
                "mission_card1_title": "100% Terverifikasi",
                "mission_card1_desc": "Setiap pendamping melewati pemeriksaan vibe dan verifikasi latar belakang yang ketat.",
                "mission_card2_title": "Aman & Terjamin",
                "mission_card2_desc": "Keamanan Anda adalah prioritas kami. Semua sesi dipantau dan dilindungi.",
                "mission_card3_title": "Koneksi Nyata",
                "mission_card3_desc": "Tanpa algoritma, hanya koneksi manusia asli yang disesuaikan dengan kebutuhan Anda.",
                "how_title": "Cara ",
                "how_highlight": "Kerja",
                "step1_title": "Cari Pendamping",
                "step1_desc": "Jelajahi beragam pendamping terverifikasi dan temukan yang cocok.",
                "step2_title": "Pilih Skenario",
                "step2_desc": "Pilih mulai dari main bareng, ngopi, curhat, atau buat acaramu sendiri.",
                "step3_title": "Pesan Sesi",
                "step3_desc": "Pilih waktu yang diinginkan dan konfirmasi pesanan dengan aman.",
                "step4_title": "Nikmati & Beri Rating",
                "step4_desc": "Bersenang-senanglah dan bagikan pengalamanmu dengan komunitas.",
                "cta_title": "Siap menemukan vibemu?",
                "cta_subtitle": "Bergabunglah dengan ribuan pengguna bahagia yang menemukan pendamping sempurna.",
                "cta_browse": "Cari Pendamping",
                "cta_join": "Jadi Partner"
            },
            "pricing": {
                "hero_badge": "Temukan Pasangan Sempurnamu",
                "hero_title": "Cari ",
                "hero_highlight": "Companions",
                "hero_subtitle": "Temukan orang-olah hebat yang cocok dengan vibemu dan siap menemanimu dalam petualangan berikutnya.",
                "filter_all": "Semua Vibe",
                "cta_title": "Tidak menemukan vibemu?",
                "cta_subtitle": "Beri tahu kami apa yang Anda cari dan kami akan mencocokkan Anda dengan pendamping yang sempurna.",
                "cta_contact": "Hubungi Kami",
                "companions": [
                    { "desc": "\"Saya di sini untuk menawarkan ruang aman untuk cerita Anda. Baik itu hari yang berat atau mimpi besar.\"" },
                    { "desc": "\"Hidup terlalu singkat untuk serius! Menjamin 3 tawa tulus per sesi.\"" },
                    { "desc": "\"Senang membantu orang lain menavigasi rintangan karir dan hidup mereka sambil makan siang santai.\"" },
                    { "desc": "\"Selalu siap untuk jalan-jalan kota yang tidak direncanakan atau mencoba restoran fusion baru yang unik.\"" }
                ]
            },
            "faq": {
                "hero_badge": "Ada Pertanyaan?",
                "hero_title": "Pertanyaan yang ",
                "hero_highlight": "Sering Diajukan",
                "hero_subtitle": "Semua yang perlu Anda ketahui tentang Temenin.id. Tidak dapat menemukan apa yang Anda cari? Hubungi tim kami!",
                "cta_title": "Masih punya pertanyaan?",
                "cta_subtitle": "Tim kami di sini untuk membantu Anda 24/7. Jangan ragu untuk menghubungi!",
                "cta_contact": "Hubungi Bantuan",
                "items": [
                    { "q": "Apa itu Temenin.id?", "a": "Temenin.id adalah platform yang menghubungkan Anda dengan pendamping terverifikasi untuk berbagai aktivitas seperti main bareng, ngopi, curhat mendalam, nonton bareng, dan banyak lagi. Kami mengutamakan koneksi antar manusia yang tulus dan keamanan." },
                    { "q": "Bagaimana cara memesan pendamping?", "a": "Cukup cari pendamping kami, pilih yang cocok dengan vibemu, pilih skenario dan slot waktu yang Anda inginkan, lalu konfirmasi pesanan Anda. Pembayaran diproses dengan aman melalui platform kami." },
                    { "q": "Apakah semua pendamping terverifikasi?", "a": "Ya! Setiap pendamping di platform kami melewati proses verifikasi yang ketat termasuk pengecekan identitas, verifikasi latar belakang, dan \"pemeriksaan vibe\" internal kami untuk memastikan mereka memenuhi standar komunitas kami." },
                    { "q": "Skenario apa saja yang tersedia?", "a": "Kami menawarkan beragam skenario termasuk Sesi Main Bareng, Ngopi, Nonton Bareng, Jalan-jalan di Taman, Sesi Curhat, Teman Belajar, dan banyak lagi. Anda juga dapat meminta skenario khusus." },
                    { "q": "Bagaimana penentuan harganya?", "a": "Harga bervariasi tergantung pendamping dan skenario, biasanya berkisar antara Rp 50rb hingga Rp 150rb per sesi/jam. Setiap pendamping menetapkan tarif mereka sendiri berdasarkan keahlian dan jenis aktivitasnya." },
                    { "q": "Bagaimana jika saya tidak puas?", "a": "Kami menawarkan jaminan uang kembali 100% jika Anda tidak puas dengan pengalaman Anda. Keamanan dan kepuasan Anda adalah prioritas utama kami." },
                    { "q": "Bagaimana cara menjadi pendamping?", "a": "Kunjungi halaman \"Jadi Buddy\" untuk mendaftar. Kami meninjau semua aplikasi dengan cermat dan hanya menerima kandidat yang lolos proses verifikasi dan pemeriksaan vibe kami." }
                ]
            },
            "contact": {
                "hero_badge": "Kami Ingin Mendengar Dari Anda",
                "hero_title": "Hubungi ",
                "hero_highlight": "Kami",
                "hero_subtitle": "Punya pertanyaan, feedback, atau sekadar ingin menyapa? Kami di sini untuk Anda 24/7!",
                "card_email": "Email Kami",
                "card_chat": "Chat Langsung",
                "card_chat_desc": "Tersedia 24/7 di platform kami",
                "card_office": "Kantor",
                "form_title": "Kirim Pesan",
                "form_name": "Nama",
                "form_email": "Email",
                "form_subject": "Subjek",
                "form_message": "Pesan",
                "form_submit": "Kirim Pesan",
                "form_success": "Pesan terkirim! Kami akan menghubungi Anda kembali dalam 24 jam.",
                "subjects": {
                    "placeholder": "Pilih topik",
                    "general": "Pertanyaan Umum",
                    "booking": "Masalah Pemesanan",
                    "companion": "Menjadi Pendamping",
                    "feedback": "Saran & Kritik",
                    "partnership": "Kerjasama"
                }
            },
            "privacy": {
                "hero_badge": "Privasi Anda Penting",
                "hero_title": "Kebijakan ",
                "hero_highlight": "Privasi",
                "hero_subtitle": "Kami berkomitmen untuk melindungi privasi Anda dan transparan tentang cara kami menangani data Anda.",
                "last_updated": "Terakhir diperbarui: Januari 2024",
                "cta_title": "Pertanyaan tentang privasi Anda?",
                "cta_subtitle": "Hubungi tim privasi kami kapan saja.",
                "sections": [
                    { "title": "Informasi yang Kami Kumpulkan", "content": "Kami mengumpulkan informasi yang Anda berikan langsung kepada kami, seperti saat Anda membuat akun, memesan pendamping, melakukan pembayaran, atau menghubungi kami untuk bantuan. Ini termasuk nama, alamat email, nomor telepon, informasi pembayaran, dan preferensi komunikasi Anda." },
                    { "title": "Bagaimana Kami Menggunakan Informasi Anda", "content": "Kami menggunakan informasi yang kami kumpulkan untuk menyediakan, memelihara, dan meningkatkan layanan kami, memproses transaksi, mengirimkan pemberitahuan teknis dan pesan bantuan, serta menanggapi komentar dan pertanyaan Anda." },
                    { "title": "Berbagi Informasi", "content": "Kami tidak menjual informasi pribadi Anda. Kami dapat berbagi informasi Anda dengan pendamping yang Anda pesan (terbatas pada apa yang diperlukan), penyedia layanan yang membantu operasional kami, dan jika diwajibkan oleh hukum." },
                    { "title": "Keamanan Data", "content": "Kami menerapkan langkah-langkah keamanan standar industri untuk melindungi informasi pribadi Anda. Semua transaksi pembayaran dienkripsi menggunakan teknologi SSL. Kami secara teratur meninjau praktik keamanan kami untuk memastikan data Anda tetap aman." },
                    { "title": "Hak-hak Anda", "content": "Anda memiliki hak untuk mengakses, memperbarui, atau menghapus informasi pribadi Anda kapan saja. Anda juga dapat memilih untuk tidak menerima komunikasi pemasaran. Hubungi kami di privacy@temenin.id untuk menggunakan hak-hak ini." },
                    { "title": "Cookies", "content": "Kami menggunakan cookies dan teknologi serupa untuk meningkatkan pengalaman Anda, menganalisis pola penggunaan, dan memberikan konten yang dipersonalisasi. Anda dapat mengontrol preferensi cookie melalui pengaturan browser Anda." }
                ]
            },
            "terms": {
                "hero_badge": "Hal-hal Legal",
                "hero_title": "Ketentuan ",
                "hero_highlight": "Layanan",
                "hero_subtitle": "Harap baca ketentuan ini dengan cermat sebelum menggunakan platform Temenin.id.",
                "last_updated": "Terakhir diperbarui: Januari 2024",
                "cta_title": "Punya pertanyaan tentang ketentuan kami?",
                "cta_subtitle": "Tim legal kami dengan senang hati menjelaskan.",
                "sections": [
                    { "title": "Penerimaan Ketentuan", "content": "Dengan mengakses atau menggunakan Temenin.id, Anda setuju untuk terikat oleh Ketentuan Layanan ini. Jika Anda tidak setuju dengan ketentuan ini, harap jangan gunakan platform kami." },
                    { "title": "Akun Pengguna", "content": "Anda harus berusia minimal 18 tahun untuk menggunakan layanan kami. Anda bertanggung jawab untuk menjaga kerahasiaan kredensial akun Anda dan untuk semua aktivitas di bawah akun Anda." },
                    { "title": "Pemesanan & Pembayaran", "content": "Semua pemesanan tergantung pada ketersediaan pendamping. Pembayaran diproses dengan aman melalui platform kami. Kebijakan pembatalan bervariasi tergantung pendamping dan ditampilkan pada saat pemesanan." },
                    { "title": "Perilaku Pengguna", "content": "Pengguna harus memperlakukan pendamping dengan hormat dan bermartabat. Pelecehan, diskriminasi, atau perilaku tidak pantas akan mengakibatkan penghentian akun segera. Semua interaksi harus tetap profesional dan dalam batas yang disepakati." },
                    { "title": "Standar Pendamping", "content": "Semua pendamping terverifikasi dan harus mematuhi pedoman komunitas kami. Pendamping adalah kontraktor independen, bukan karyawan Temenin.id. Kami memfasilitasi koneksi tetapi tidak bertanggung jawab atas tindakan pendamping individu." },
                    { "title": "Pengembalian Dana & Perselisihan", "content": "Kami menawarkan jaminan kepuasan untuk semua pemesanan. Jika Anda tidak puas dengan pengalaman Anda, hubungi kami dalam waktu 24 jam untuk peninjauan. Pengembalian dana diproses berdasarkan kasus per kasus." },
                    { "title": "Batasan Tanggung Jawab", "content": "Temenin.id menyediakan platform untuk koneksi. Kami tidak bertanggung jawab atas kerugian yang timbul dari interaksi pengguna. Pengguna berinteraksi dengan pendamping atas risiko mereka sendiri." },
                    { "title": "Perubahan Ketentuan", "content": "Kami berhak untuk mengubah ketentuan ini kapan saja. Penggunaan platform yang berkelanjutan setelah perubahan merupakan penerimaan terhadap ketentuan baru." }
                ]
            },
            "join": {
                "hero_badge": "Join the Squad",
                "hero_title": "Jadi ",
                "hero_highlight": "Buddy",
                "hero_subtitle": "Gabung komunitas kita dan jadiin ini Side Hustle paling Sabi tahun ini. Get paid for being you!",
                "perk1": "Cuan up to Rp 3jt+ / bulan",
                "perk2": "Kerja Fleksibel (No Pressure)",
                "perk3": "Networking Sultan",
                "form_title": "Join The Club",
                "form_name": "Nama Panggilan",
                "form_email": "Email Aktif",
                "form_phone": "No. WhatsApp",
                "form_vibe": "Tipe Vibes Kamu",
                "form_about": "Ceritain Dikit Tentang Kamu",
                "form_about_placeholder": "Kenapa kamu bakal jadi companion yang asik?",
                "form_submit": "Submit Application",
                "form_success": "Lamaran terkirim! Kita bakal review profil kamu dan kabarin secepatnya.",
                "form_agree": "Dengan apply, kamu setuju sama Terms of Service & Privacy Policy kita.",
                "stat_active": "Active Buddies",
                "stat_earnings": "Avg. Monthly Earnings",
                "stat_satisfaction": "Buddy Satisfaction"
            },
            "footer": {
                "brand_desc": "Connecting lonely hearts dan restless spirits lewat adventure bareng dan honest conversations.",
                "playbook": "Playambook",
                "p_vibe": "Cari Vibemu",
                "p_join": "Jadi Buddy",
                "p_safety": "Protokol Keamanan",
                "p_pricing": "Harga",
                "about": "Tentang",
                "a_story": "Cerita Kami",
                "a_press": "Kit Pers",
                "a_careers": "Karir",
                "a_privacy": "Pusat Privasi",
                "stay_updated": "Tetap Terupdate",
                "newsletter_desc": "Dapatkan info vibe terbaru dan acara.",
                "copyright": "© 2024 Temenin.id — Dirancang untuk Koneksi"
            },
            "detail": {
                "breadcrumb_home": "Beranda",
                "breadcrumb_companions": "Pendamping",
                "available": "Tersedia Sekarang",
                "top_rated": "Rating Tertinggi",
                "my_vibe_tags": "Tag Vibe Saya",
                "meet": "Kenalan dengan",
                "watch_intro": "Tonton Perkenalan {{name}}",
                "intro_text": "\"Hai, saya {{name}}. Mari mengobrol tentang apa saja di bawah terik matahari...\"",
                "about_me": "Tentang Saya",
                "scenarios_offer": "Skenario yang Saya Tawarkan",
                "what_others_say": "Apa Kata Mereka",
                "view_all": "Lihat Semua",
                "hourly_rate": "Harga per Jam",
                "select_date_time": "Pilih Tanggal & Waktu",
                "choose_scenario": "Pilih Skenario",
                "book_hangout": "Ajak Jalan",
                "message": "Pesan",
                "guarantee": "Pembayaran aman & jaminan uang kembali 100%",
                "verified_companion": "Pendamping Terverifikasi",
                "verified_desc": "{{name}} telah lolos pemeriksaan vibe internal dan verifikasi latar belakang kami.",
                "companions": {
                    "1": {
                        "quote": "\"Menghubungkan hati melalui percakapan mendalam dan momen tenang. Mari temukan tempat perlindunganmu bersama.\"",
                        "about": ["Halo! Saya lulusan psikologi yang mencintai titik temu antara koneksi manusia yang mendalam dan kegembiraan sederhana. Hari-hari saya dihabiskan dengan menjelajahi kafe tersembunyi dan mendengarkan cerita yang sering disimpan orang sendiri.", "Saya percaya setiap orang berhak mendapatkan ruang aman untuk didengar tanpa penghakiman. Apakah Anda perlu mencurahkan isi hati tentang hari kerja Anda, mendiskusikan buku filosofi baru, atau hanya butuh teman untuk berkeliling taman dalam keheningan yang nyaman, saya di sini untuk Anda."],
                        "tag1": "Pendengar yang Baik",
                        "tag2": "Empati"
                    },
                    "2": {
                        "quote": "\"Hidup terlalu singkat untuk serius! Menjamin 3 tawa tulus per sesi.\"",
                        "about": ["Halo di sana! Saya Bimo, orang yang tepat untuk vibe positif dan tawa tanpa henti. Saya percaya humor adalah obat terbaik.", "Apakah Anda butuh teman main bareng atau seseorang untuk menonton acara komedi bersama, saya orangnya!"],
                        "tag1": "Si Tukang Humor",
                        "tag2": "Gamer Pro"
                    }
                }
            }
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'id',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
