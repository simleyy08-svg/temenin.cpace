import { supabase } from '../lib/supabase';
// import type { Talent } from '../types';

// AUTH
export const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });
    if (error) throw error;
    return data;
};

export const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
};

export const getCurrentUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
};

// TALENTS
/* eslint-disable @typescript-eslint/no-explicit-any */
const mapTalentFromDB = (data: any) => ({
    ...data,
    pricePerHour: data.price_per_hour,
    reviewCount: data.review_count,
    isVerified: data.is_verified,
    isAvailableOnline: data.is_available_online,
    isAvailableOffline: data.is_available_offline,
    profileImage: data.profile_image,
    minimumBookingHours: data.minimum_booking_hours,
    transportCost: data.transport_cost,
    totalBookingsThisWeek: data.total_bookings_this_week,
});

export const fetchTalents = async () => {
    const { data, error } = await supabase
        .from('talents')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data?.map(mapTalentFromDB);
};

export const fetchTalentById = async (id: string) => {
    const { data, error } = await supabase
        .from('talents')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        // Silently fail if not found (might return null) or throw
        // Ideally throw if network error, return null if not found
        // But for now let's just match fetchTalents behavior
        // If error is PGRST116 (0 rows), return null
        if (error.code === 'PGRST116') return null;
        throw error;
    }
    return mapTalentFromDB(data);
};

// STORAGE (Image Upload)
export const uploadImage = async (file: File, bucket: string = 'article-images') => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(filePath, file);

    if (uploadError) {
        throw uploadError;
    }

    const { data } = supabase.storage
        .from(bucket)
        .getPublicUrl(filePath);

    return data.publicUrl;
};

export const createTalent = async (talent: Record<string, any>) => {
    const dbTalent = {
        name: talent.name,
        age: talent.age,
        gender: talent.gender,
        location: talent.location,
        price_per_hour: talent.pricePerHour,
        rating: talent.rating,
        review_count: talent.reviewCount,
        is_verified: talent.isVerified,
        is_available_online: talent.isAvailableOnline,
        is_available_offline: talent.isAvailableOffline,
        profile_image: talent.profileImage,
        gallery: talent.gallery,
        hobbies: talent.hobbies,
        badges: talent.badges,
        bio: talent.bio,
        minimum_booking_hours: talent.minimumBookingHours,
        transport_cost: talent.transportCost,
        total_bookings_this_week: talent.totalBookingsThisWeek,
        roles: talent.roles,
    };

    const { data, error } = await supabase
        .from('talents')
        .insert([dbTalent])
        .select()
        .single();

    if (error) throw error;
    return mapTalentFromDB(data);
};

export const deleteTalent = async (id: string) => {
    const { error } = await supabase
        .from('talents')
        .delete()
        .eq('id', id);

    if (error) throw error;
};

export const updateTalent = async (id: string, talent: Record<string, any>) => {
    const dbTalent = {
        name: talent.name,
        age: talent.age,
        gender: talent.gender,
        location: talent.location,
        price_per_hour: talent.pricePerHour,
        rating: talent.rating,
        review_count: talent.reviewCount,
        is_verified: talent.isVerified,
        is_available_online: talent.isAvailableOnline,
        is_available_offline: talent.isAvailableOffline,
        profile_image: talent.profileImage,
        gallery: talent.gallery,
        hobbies: talent.hobbies,
        badges: talent.badges,
        bio: talent.bio,
        minimum_booking_hours: talent.minimumBookingHours,
        transport_cost: talent.transportCost,
        total_bookings_this_week: talent.totalBookingsThisWeek,
        roles: talent.roles,
        updated_at: new Date().toISOString(),
    };

    // Remove undefined keys to avoid overriding with null/undefined if partial update
    Object.keys(dbTalent).forEach(key => (dbTalent as any)[key] === undefined && delete (dbTalent as any)[key]);

    const { data, error } = await supabase
        .from('talents')
        .update(dbTalent)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return mapTalentFromDB(data);
};

// SCENARIOS
export const fetchScenarios = async () => {
    const { data, error } = await supabase
        .from('scenarios')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
};

export const createScenario = async (scenario: Record<string, unknown>) => {
    const { data, error } = await supabase
        .from('scenarios')
        .insert([scenario])
        .select()
        .single();

    if (error) throw error;
    return data;
};

export const deleteScenario = async (id: string) => {
    const { error } = await supabase
        .from('scenarios')
        .delete()
        .eq('id', id);

    if (error) throw error;
};

// BOOKINGS
export const fetchBookings = async () => {
    const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
};

export const updateBookingStatus = async (id: string, status: string) => {
    const { error } = await supabase
        .from('bookings')
        .update({ status })
        .eq('id', id);

    if (error) throw error;
};

// CATEGORIES (Vibe Types)
export const fetchCategories = async () => {
    const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
};

export const createCategory = async (category: {
    name: string;
    icon: string;
    color: string;
    description?: string;
}) => {
    const { data, error } = await supabase
        .from('categories')
        .insert([category])
        .select()
        .single();

    if (error) throw error;
    return data;
};

export const updateCategory = async (id: string, category: {
    name?: string;
    icon?: string;
    color?: string;
    description?: string;
}) => {
    const { data, error } = await supabase
        .from('categories')
        .update(category)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return data;
};

export const deleteCategory = async (id: string) => {
    const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id);

    if (error) throw error;
};

// Update Scenario with more fields
export const updateScenario = async (id: string, scenario: {
    title?: string;
    category?: string;
    tag?: string;
    tagColor?: string;
    price?: number;
    unit?: string;
    description?: string;
    icon?: string;
    image?: string;
    large?: boolean;
}) => {
    const { data, error } = await supabase
        .from('scenarios')
        .update(scenario)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return data;
};



// TALENT APPLICATIONS
export const createTalentApplication = async (application: {
    name: string;
    email: string;
    phone: string;
    city: string;
    vibeTypes: string[];
    about: string;
    experience?: string;
}) => {
    const { data, error } = await supabase
        .from('talent_applications')
        .insert([{
            name: application.name,
            email: application.email,
            phone: application.phone,
            city: application.city,
            vibes: application.vibeTypes,
            about: application.about,
            experience: application.experience,
            status: 'new'
        }])
        .select()
        .single();

    if (error) throw error;
    return data;
};

export const fetchTalentApplications = async () => {
    const { data, error } = await supabase
        .from('talent_applications')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
};

export const updateApplicationStatus = async (id: string, status: string) => {
    const { error } = await supabase
        .from('talent_applications')
        .update({ status })
        .eq('id', id);

    if (error) throw error;
};

// CREATE BOOKING
export const createBooking = async (booking: {
    user_name: string;
    user_contact: string; // WA Number
    talent_id: string;
    talent_name: string;
    date: string;
    time: string;
    duration: number;
    total_price: number;
    activity_type?: string;
    notes?: string;
}) => {
    const { data, error } = await supabase
        .from('bookings')
        .insert([{
            ...booking,
            status: 'pending'
        }])
        .select()
        .single();

    if (error) throw error;
    return data;
};

// SITE SETTINGS
export const fetchSiteSettings = async () => {
    const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .single();

    if (error) {
        if (error.code === 'PGRST116') return {
            site_name: 'Temenin',
            notification_email: 'admin@temenin.id',
            whatsapp_number: '+62 812-3456-7890'
        };
        throw error;
    }
    return data;
};

export const updateSiteSettings = async (settings: {
    site_name?: string;
    notification_email?: string;
    whatsapp_number?: string;
}) => {
    const { data, error } = await supabase
        .from('site_settings')
        .update(settings)
        .eq('id', 1)
        .select()
        .single();
    if (error) throw error;
    return data;
};
