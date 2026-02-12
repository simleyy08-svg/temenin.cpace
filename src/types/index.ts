// Talent Types
export interface Talent {
    id: string;
    name: string;
    age: number;
    gender: 'male' | 'female';
    location: string;
    rating: number;
    reviewCount: number;
    pricePerHour: number;
    isVerified: boolean;
    isAvailableOnline: boolean;
    isAvailableOffline: boolean;
    profileImage: string;
    gallery: string[];
    hobbies: Hobby[];
    badges?: Badge[];
    bio: string;
    minimumBookingHours: number;
    transportCost: string;
    totalBookingsThisWeek: number;
    roles: string[];
    createdAt: string;
    updatedAt: string;
}

export interface Hobby {
    icon: string;
    name: string;
}

export interface Badge {
    id: string;
    icon: string;
    name: string;
    color: string;
}

// Chat Types
export interface Message {
    id: string;
    senderId: string;
    senderType: 'user' | 'admin';
    content: string;
    timestamp: string;
    isRead: boolean;
}

export interface Chat {
    id: string;
    userId: string;
    userName: string;
    talentId: string;
    talentName: string;
    messages: Message[];
    status: 'pending' | 'active' | 'completed' | 'cancelled';
    createdAt: string;
    updatedAt: string;
}

// Booking Types
export interface Booking {
    id: string;
    userId: string;
    userName: string;
    userEmail: string;
    userPhone: string;
    talentId: string;
    talentName: string;
    packageType: 'regular' | 'premium' | 'full';
    date: string;
    duration: number;
    location: string;
    notes: string;
    totalPrice: number;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    paymentStatus: 'pending' | 'paid' | 'refunded';
    createdAt: string;
    updatedAt: string;
}

// Package Types
export interface Package {
    id: string;
    name: string;
    price: number;
    priceLabel: string;
    description: string;
    features: string[];
    isPopular?: boolean;
    isAddOn?: boolean;
}

// User Types
export interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    avatar?: string;
    createdAt: string;
}

// Admin Types
export interface Admin {
    id: string;
    name: string;
    email: string;
    role: 'super_admin' | 'admin';
}

// Review Types
export interface Review {
    id: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    talentId: string;
    rating: number;
    comment: string;
    createdAt: string;
}

// Location Filter
export interface Location {
    id: string;
    name: string;
    count?: number;
}

// API Response Types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

// Form Types
export interface TalentFormData {
    name: string;
    age: number;
    gender: 'male' | 'female';
    location: string;
    pricePerHour: number;
    bio: string;
    hobbies: string[];
    minimumBookingHours: number;
    transportCost: string;
    profileImage: File | null;
    gallery: File[];
}

export interface BookingFormData {
    name: string;
    email: string;
    phone: string;
    date: string;
    duration: number;
    packageType: 'regular' | 'premium' | 'full';
    location: string;
    notes: string;
}
