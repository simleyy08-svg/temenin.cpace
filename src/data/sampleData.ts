import type { Talent, Package, Location, Chat, Booking } from '../types';

export const ADMIN_PHONE = "6282299778844";

// Sample Talents Data
export const talents: Talent[] = [
    {
        id: '1',
        name: 'Adisti Rahma',
        age: 24,
        gender: 'female',
        location: 'Jakarta Selatan',
        rating: 5.0,
        reviewCount: 156,
        pricePerHour: 250000,
        isVerified: true,
        profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
            'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?w=400&h=400&fit=crop',
            'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop',
            'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=400&h=400&fit=crop',
            'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
        ],
        hobbies: [
            { icon: 'restaurant', name: 'Kulineran (Cafe Hopping)' },
            { icon: 'movie', name: 'Movie Marathon' },
            { icon: 'groups', name: 'Networking Profesional' },
            { icon: 'music_note', name: 'Konser & Festival Musik' },
        ],
        badges: [
            { id: 'medical', icon: 'medical_services', name: 'Medical Assist', color: 'var(--sticker-green)' },
            { id: 'english', icon: 'translate', name: 'English Fluent', color: 'var(--electric-blue)' }
        ],
        bio: 'Halo! Saya Adisti, pendamping profesional dengan spesialisasi di bidang medis dan dukungan emosional. Saya memiliki pengalaman mendampingi pasien rawat jalan dan sangat sabar dalam mendengarkan cerita serta memberikan dukungan (curhat). Saya percaya bahwa kehadiran yang tulus dapat meringankan beban hari-hari Anda.',
        minimumBookingHours: 2,
        transportCost: 'Menyesuaikan',
        isAvailableOnline: true,
        isAvailableOffline: true,
        totalBookingsThisWeek: 14,
        roles: ['Medis', 'Curhat', 'Profesional'],
        createdAt: '2026-01-15T00:00:00Z',
        updatedAt: '2026-01-20T00:00:00Z',
    },
    {
        id: '2',
        name: 'Budi Santoso',
        age: 27,
        gender: 'male',
        location: 'Bandung',
        rating: 4.95,
        reviewCount: 89,
        pricePerHour: 200000,
        isVerified: false,
        profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
            'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
        ],
        hobbies: [
            { icon: 'sports_basketball', name: 'Basketball' },
            { icon: 'flight', name: 'Traveling' },
            { icon: 'photo_camera', name: 'Photography' },
        ],
        bio: 'Hai! Saya Budi, seorang penggiat outdoor dan fotografer. Jika Anda butuh teman untuk hiking demi keamanan dan dokumentasi, atau sekadar teman olahraga untuk motivasi tambahan, saya siap menemani aktivitas fisik Anda dengan penuh energi.',
        minimumBookingHours: 2,
        transportCost: 'Termasuk dalam kota',
        isAvailableOnline: true,
        isAvailableOffline: true,
        totalBookingsThisWeek: 8,
        roles: ['Hobi', 'Fotografi', 'Hiking'],
        createdAt: '2026-01-10T00:00:00Z',
        updatedAt: '2026-01-20T00:00:00Z',
    },
    {
        id: '3',
        name: 'Clara Shinta',
        age: 25,
        gender: 'female',
        location: 'Jakarta Pusat',
        rating: 4.98,
        reviewCount: 203,
        pricePerHour: 300000,
        isVerified: true,
        profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
            'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
        ],
        hobbies: [
            { icon: 'palette', name: 'Seni & Desain' },
            { icon: 'local_cafe', name: 'Coffee Enthusiast' },
            { icon: 'auto_stories', name: 'Book Club' },
        ],
        badges: [
            { id: 'guide', icon: 'map', name: 'Local Guide', color: 'var(--sticker-yellow)' },
            { id: 'english', icon: 'translate', name: 'English Fluent', color: 'var(--electric-blue)' }
        ],
        bio: 'Halo! Saya Clara, desainer grafis yang siap menemani Anda untuk diskusi kreatif, teman ke museum, atau sekadar teman ngobrol yang inspiratif tentang tren desain global.',
        minimumBookingHours: 2,
        transportCost: 'Menyesuaikan',
        isAvailableOnline: true,
        isAvailableOffline: true,
        totalBookingsThisWeek: 18,
        roles: ['Desain', 'Tour Guide', 'Curhat'],
        createdAt: '2026-01-05T00:00:00Z',
        updatedAt: '2026-01-20T00:00:00Z',
    },
    {
        id: '9',
        name: 'Siti Aminah',
        age: 32,
        gender: 'female',
        location: 'Jakarta Selatan',
        rating: 5.0,
        reviewCount: 42,
        pricePerHour: 150000,
        isVerified: true,
        profileImage: 'https://images.unsplash.com/photo-1559839734-2b71f1e598c6?w=400&h=500&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1559839734-2b71f1e598c6?w=400&h=400&fit=crop',
        ],
        hobbies: [
            { icon: 'health_and_safety', name: 'Healthy Lifestyle' },
            { icon: 'volunteer_activism', name: 'Social Work' },
        ],
        badges: [
            { id: 'medical', icon: 'medical_services', name: 'Medical Professional', color: 'var(--sticker-green)' },
        ],
        bio: 'Saya mantan perawat yang kini mendedikasikan waktu sebagai pendamping medis profesional. Siap menemani Anda ke Rumah Sakit, membantu administrasi, hingga memastikan Anda pulang dengan nyaman dan aman.',
        minimumBookingHours: 3,
        transportCost: 'Menyesuaikan',
        isAvailableOnline: false,
        isAvailableOffline: true,
        totalBookingsThisWeek: 6,
        roles: ['Medis', 'Profesional'],
        createdAt: '2026-01-20T00:00:00Z',
        updatedAt: '2026-01-25T00:00:00Z',
    },
    {
        id: '4',
        name: 'Dimas Anggara',
        age: 28,
        gender: 'male',
        location: 'Surabaya',
        rating: 4.90,
        reviewCount: 67,
        pricePerHour: 180000,
        isVerified: false,
        profileImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=500&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
        ],
        hobbies: [
            { icon: 'fitness_center', name: 'Gym & Fitness' },
            { icon: 'sports_tennis', name: 'Tennis' },
            { icon: 'restaurant', name: 'Fine Dining' },
        ],
        bio: 'Hai semua! Saya Dimas, instruktur fitness dan partner aktivitas fisik. Cocok untuk Anda yang butuh teman lari pagi, gym, atau pendamping ke event olahraga.',
        minimumBookingHours: 2,
        transportCost: 'Gratis dalam kota',
        isAvailableOnline: true,
        isAvailableOffline: true,
        totalBookingsThisWeek: 5,
        roles: ['Hobi', 'Fitness', 'Profesional'],
        createdAt: '2026-01-12T00:00:00Z',
        updatedAt: '2026-01-20T00:00:00Z',
    },
    {
        id: '5',
        name: 'Eka Putri',
        age: 23,
        gender: 'female',
        location: 'Bali',
        rating: 5.0,
        reviewCount: 145,
        pricePerHour: 350000,
        isVerified: true,
        profileImage: 'https://images.unsplash.com/photo-1524638431109-93d95c968f03?w=400&h=500&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1524638431109-93d95c968f03?w=400&h=500&fit=crop',
            'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=400&fit=crop',
        ],
        hobbies: [
            { icon: 'beach_access', name: 'Beach Activities' },
            { icon: 'surfing', name: 'Surfing' },
            { icon: 'self_improvement', name: 'Yoga & Meditation' },
        ],
        bio: 'Halo! Saya Eka, spesialis pendamping wisata dan tour guide di Bali. Mari jelajahi sisi otentik pulau dewata bersama pendamping lokal yang terpercaya.',
        minimumBookingHours: 3,
        transportCost: 'Motor/Mobil tersedia',
        isAvailableOnline: true,
        isAvailableOffline: true,
        totalBookingsThisWeek: 22,
        roles: ['Tour Guide', 'Hobi', 'Translate'],
        createdAt: '2026-01-08T00:00:00Z',
        updatedAt: '2026-01-20T00:00:00Z',
    },
    {
        id: '6',
        name: 'Fajar Siddiq',
        age: 26,
        gender: 'male',
        location: 'Yogyakarta',
        rating: 4.85,
        reviewCount: 92,
        pricePerHour: 150000,
        isVerified: false,
        profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
        ],
        hobbies: [
            { icon: 'history_edu', name: 'Sejarah & Budaya' },
            { icon: 'temple_buddhist', name: 'Heritage Sites' },
            { icon: 'two_wheeler', name: 'Motor Tour' },
        ],
        bio: 'Halo! Saya Fajar, pendamping khusus sejarah dan warisan budaya di Yogyakarta. Mari belajar sambil berjalan mengunjungi situs-situs bersejarah.',
        minimumBookingHours: 2,
        transportCost: 'Termasuk motor',
        isAvailableOnline: true,
        isAvailableOffline: true,
        totalBookingsThisWeek: 11,
        roles: ['Pendidikan', 'Tour Guide', 'Hobi'],
        createdAt: '2026-01-14T00:00:00Z',
        updatedAt: '2026-01-20T00:00:00Z',
    },
    {
        id: '7',
        name: 'Gisella',
        age: 24,
        gender: 'female',
        location: 'Medan',
        rating: 4.92,
        reviewCount: 78,
        pricePerHour: 200000,
        isVerified: true,
        profileImage: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=500&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=400&fit=crop',
        ],
        hobbies: [
            { icon: 'restaurant', name: 'Kuliner Medan' },
            { icon: 'shopping_bag', name: 'Shopping' },
            { icon: 'nightlife', name: 'Nightlife' },
        ],
        bio: 'Hai! Saya Gisella, pendengar setia yang siap menemani Anda berwisata kuliner atau sekadar teman ngobrol untuk berbagi beban pikiran (curhat).',
        minimumBookingHours: 2,
        transportCost: 'Menyesuaikan',
        isAvailableOnline: true,
        isAvailableOffline: true,
        totalBookingsThisWeek: 9,
        roles: ['Curhat', 'Kuliner', 'Hobi'],
        createdAt: '2026-01-11T00:00:00Z',
        updatedAt: '2026-01-20T00:00:00Z',
    },
    {
        id: '8',
        name: 'Hendra',
        age: 29,
        gender: 'male',
        location: 'Jakarta Barat',
        rating: 4.97,
        reviewCount: 134,
        pricePerHour: 275000,
        isVerified: true,
        profileImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
        ],
        hobbies: [
            { icon: 'business_center', name: 'Business Networking' },
            { icon: 'golf_course', name: 'Golf' },
            { icon: 'wine_bar', name: 'Wine Tasting' },
        ],
        bio: 'Halo! Saya Hendra, konsultan bisnis yang bisa menjadi teman diskusi profesional, pendamping meeting, atau tour guide korporat selama Anda di Jakarta.',
        minimumBookingHours: 2,
        transportCost: 'Termasuk',
        isAvailableOnline: true,
        isAvailableOffline: true,
        totalBookingsThisWeek: 16,
        roles: ['Bisnis', 'Profesional', 'Translate'],
        createdAt: '2026-01-07T00:00:00Z',
        updatedAt: '2026-01-20T00:00:00Z',
    },
];

// Packages Data
export const packages: Package[] = [
    {
        id: 'virtual',
        name: 'PAKET VIRTUAL (VIDCAL)',
        price: 100000,
        priceLabel: '/jam',
        description: 'Pendampingan online via video call',
        features: [
            'Video Call Private 1-on-1',
            'Bebas Pilih Platform (WA/Zoom)',
            'Teman Ngobrol Interaktif',
            'Curhat & Diskusi Santai',
        ],
    },
    {
        id: 'regular',
        name: 'PAKET REGULER',
        price: 150000,
        priceLabel: '/jam',
        description: 'Paket dasar untuk pertemuan singkat',
        features: [
            'Durasi 1-2 Jam (Offline)',
            'Tempat Pertemuan Publik',
            'Kategori Talent Standar',
        ],
        isPopular: false,
    },
    {
        id: 'premium',
        name: 'PREMIUM/VIP',
        price: 350000,
        priceLabel: '/3jam',
        description: 'Paket terpopuler dengan fitur lengkap',
        features: [
            'Durasi hingga 4 Jam',
            'Talent Top-Tier Pilihan',
            'Prioritas Booking',
            'Konsultasi Kostum',
        ],
        isPopular: true,
    },
    {
        id: 'full',
        name: 'PAKET LENGKAP',
        price: 750000,
        priceLabel: '/hari',
        description: 'Pendampingan seharian penuh',
        features: [
            'Pendampingan Full Day',
            'Dokumentasi Dasar',
            'Akses Multi-Event',
            'Layanan Prioritas 24/7',
        ],
        isPopular: false,
    },
    {
        id: 'addons',
        name: 'ADD-ONS',
        price: 50000,
        priceLabel: 'mulai dari',
        description: 'Tambahan layanan sesuai kebutuhan',
        features: [
            'Overtime per Jam',
            'Transportasi Khusus',
            'Request Dresscode',
            'Dokumentasi Pro',
        ],
        isAddOn: true,
    },
];

// Locations Data
export const locations: Location[] = [
    { id: 'all', name: 'Semua Kota', count: talents.length },
    { id: 'jakarta', name: 'Jakarta', count: 3 },
    { id: 'bandung', name: 'Bandung', count: 1 },
    { id: 'surabaya', name: 'Surabaya', count: 1 },
    { id: 'bali', name: 'Bali', count: 1 },
    { id: 'yogyakarta', name: 'Yogyakarta', count: 1 },
    { id: 'medan', name: 'Medan', count: 1 },
];

// Sample Chats Data
export const sampleChats: Chat[] = [
    {
        id: 'chat-1',
        userId: 'user-1',
        userName: 'Ahmad Rizky',
        talentId: '1',
        talentName: 'Adisti Rahma',
        messages: [
            {
                id: 'msg-1',
                senderId: 'user-1',
                senderType: 'user',
                content: 'Halo admin, saya tertarik dengan talent Adisti Rahma untuk acara dinner networking hari Sabtu depan.',
                timestamp: '2026-01-20T10:30:00Z',
                isRead: true,
            },
            {
                id: 'msg-2',
                senderId: 'admin-1',
                senderType: 'admin',
                content: 'Halo Kak Ahmad! Terima kasih sudah menghubungi Temenin. Untuk booking Kak Adisti pada hari Sabtu, boleh info jam berapa dan lokasinya dimana ya?',
                timestamp: '2026-01-20T10:35:00Z',
                isRead: true,
            },
            {
                id: 'msg-3',
                senderId: 'user-1',
                senderType: 'user',
                content: 'Jam 7 malam di restoran The Garden, SCBD. Durasi sekitar 3 jam.',
                timestamp: '2026-01-20T10:40:00Z',
                isRead: true,
            },
            {
                id: 'msg-4',
                senderId: 'admin-1',
                senderType: 'admin',
                content: 'Baik Kak! Saya cek dulu ketersediaan Kak Adisti ya. Untuk paket 3 jam, kami sarankan Paket Premium dengan harga Rp 350.000. Sudah termasuk konsultasi dresscode. Apakah Kakak berkenan?',
                timestamp: '2026-01-20T10:45:00Z',
                isRead: false,
            },
        ],
        status: 'active',
        createdAt: '2026-01-20T10:30:00Z',
        updatedAt: '2026-01-20T10:45:00Z',
    },
    {
        id: 'chat-2',
        userId: 'user-2',
        userName: 'Sinta Dewi',
        talentId: '5',
        talentName: 'Eka Putri',
        messages: [
            {
                id: 'msg-5',
                senderId: 'user-2',
                senderType: 'user',
                content: 'Hi admin, saya mau tanya soal talent Eka di Bali. Apakah bisa untuk full day tour?',
                timestamp: '2026-01-21T09:00:00Z',
                isRead: true,
            },
            {
                id: 'msg-6',
                senderId: 'admin-1',
                senderType: 'admin',
                content: 'Halo Kak Sinta! Tentu bisa. Kak Eka available untuk full day tour. Untuk tanggal berapa ya Kak?',
                timestamp: '2026-01-21T09:10:00Z',
                isRead: false,
            },
        ],
        status: 'active',
        createdAt: '2026-01-21T09:00:00Z',
        updatedAt: '2026-01-21T09:10:00Z',
    },
];

// Sample Bookings Data
export const sampleBookings: Booking[] = [
    {
        id: 'booking-1',
        userId: 'user-1',
        userName: 'Ahmad Rizky',
        userEmail: 'ahmad@email.com',
        userPhone: '081234567890',
        talentId: '1',
        talentName: 'Adisti Rahma',
        packageType: 'premium',
        date: '2026-01-27',
        duration: 3,
        location: 'The Garden Restaurant, SCBD',
        notes: 'Acara dinner networking dengan klien',
        totalPrice: 350000,
        status: 'confirmed',
        paymentStatus: 'paid',
        createdAt: '2026-01-20T10:45:00Z',
        updatedAt: '2026-01-20T15:00:00Z',
    },
    {
        id: 'booking-2',
        userId: 'user-3',
        userName: 'Rina Wati',
        userEmail: 'rina@email.com',
        userPhone: '082345678901',
        talentId: '3',
        talentName: 'Clara Shinta',
        packageType: 'regular',
        date: '2026-01-25',
        duration: 2,
        location: 'Starbucks Reserve, Jakarta',
        notes: 'Teman ngobrol untuk meeting santai',
        totalPrice: 300000,
        status: 'pending',
        paymentStatus: 'pending',
        createdAt: '2026-01-21T14:00:00Z',
        updatedAt: '2026-01-21T14:00:00Z',
    },
];

// Helper function to get talent by ID
export const getTalentById = (id: string): Talent | undefined => {
    return talents.find(talent => talent.id === id);
};

// Helper function to filter talents by location
export const filterTalentsByLocation = (locationId: string): Talent[] => {
    if (locationId === 'all') return talents;

    const locationMap: { [key: string]: string[] } = {
        'jakarta': ['Jakarta Selatan', 'Jakarta Pusat', 'Jakarta Barat'],
        'bandung': ['Bandung'],
        'surabaya': ['Surabaya'],
        'bali': ['Bali'],
        'yogyakarta': ['Yogyakarta'],
        'medan': ['Medan'],
    };

    const matchingLocations = locationMap[locationId] || [];
    return talents.filter(talent => matchingLocations.includes(talent.location));
};

// Helper function to search talents
export const searchTalents = (query: string): Talent[] => {
    const lowerQuery = query.toLowerCase();
    return talents.filter(talent =>
        talent.name.toLowerCase().includes(lowerQuery) ||
        talent.location.toLowerCase().includes(lowerQuery) ||
        talent.hobbies.some(hobby => hobby.name.toLowerCase().includes(lowerQuery))
    );
};

// Helper function to format currency
export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

// Helper function to format date
export const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

// Helper function to format time
export const formatTime = (dateString: string): string => {
    return new Date(dateString).toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
    });
};
