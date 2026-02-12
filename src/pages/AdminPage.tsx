import React, { useState } from 'react';
import {
  Users, Calendar, Settings, LogOut, Plus,
  Search, Edit, Trash2, Eye, Star, MapPin,
  CheckCircle, XCircle, Clock, TrendingUp, Layers,
  Phone, ExternalLink, Tag
} from 'lucide-react';
import { formatCurrency } from '../data/sampleData';
import {
  fetchTalents, fetchScenarios, fetchBookings, createScenario, deleteScenario, deleteTalent,
  fetchCategories, createCategory, updateCategory, deleteCategory,
  createTalent, updateTalent, uploadImage, getCurrentUser, signOut, fetchTalentApplications, updateApplicationStatus, updateBookingStatus, updateScenario,
  fetchSiteSettings, updateSiteSettings
} from '../services/supabaseService';
import { useNavigate } from 'react-router-dom';
// import type { Talent } from '../types';

type AdminTab = 'dashboard' | 'talents' | 'bookings' | 'applications' | 'settings' | 'scenarios' | 'categories';

const AdminPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [showAddTalentModal, setShowAddTalentModal] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [editingTalent, setEditingTalent] = useState<any>(null);
  const [showAddScenarioModal, setShowAddScenarioModal] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [editingScenario, setEditingScenario] = useState<any>(null);
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);
  interface Category {
    id: string;
    name: string;
    icon: string;
    color: string;
    description: string;
  }
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);

  // Sync preview with editingTalent
  React.useEffect(() => {
    if (editingTalent) {
      setProfilePreview(editingTalent.profileImage);
      setGalleryPreviews(editingTalent.gallery || []);
    } else {
      setProfilePreview(null);
      setGalleryPreviews([]);
    }
  }, [editingTalent, showAddTalentModal]);

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setProfilePreview(objectUrl);
    }
  };

  const handleGalleryImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newPreviews = Array.from(files).map(file => URL.createObjectURL(file));
      // Just show new ones for now, or merge? 
      // Let's show existing + new? 
      // For simplicity in this view, let's just show what will be ADDED, 
      // but users might be confused. 
      // Let's rely on the state being the source of truth for "Current View".
      // But we can't easily display "files" mixed with "URLs".
      // Let's just append to the preview list for visual feedback.
      setGalleryPreviews(prev => [...prev, ...newPreviews]);
    }
  };

  // Auth Check
  React.useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await getCurrentUser();
        if (!user) {
          navigate('/login-admin');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        navigate('/login-admin');
      }
    };
    checkAuth();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/login-admin');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  // Data State
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [talents, setTalents] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [scenarios, setScenarios] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [bookings, setBookings] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [categories, setCategories] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [applications, setApplications] = useState<any[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [settings, setSettings] = useState<any>(null);

  // Fetch Data on Load


  const loadData = React.useCallback(async () => {
    try {
      const [talentsData, scenariosData, bookingsData, categoriesData, applicationsData, settingsData] = await Promise.all([
        fetchTalents(),
        fetchScenarios(),
        fetchBookings(),
        fetchCategories(),
        fetchTalentApplications(),
        fetchSiteSettings()
      ]);
      setTalents(talentsData || []);
      setScenarios(scenariosData || []);
      setBookings(bookingsData || []);
      setCategories(categoriesData || []);
      setApplications(applicationsData || []);
      setSettings(settingsData || {});
    } catch (error) {
      console.error("Error loading data:", error);
      // Fallback to seed data if DB is empty/error (optional)
      // Check length of fetched data or fallback (using local check to avoid state dependency)
    }
  }, []);

  // Fetch Data on Load
  React.useEffect(() => {
    loadData();
  }, [loadData]);

  // Talent Handlers
  const handleDeleteTalent = async (id: string) => {
    if (confirm('Are you sure you want to delete this talent?')) {
      await deleteTalent(id);
      loadData(); // Refresh
    }
  };

  const handleCreateTalent = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    try {
      // 1. Upload Profile Image
      const profileFile = (form.querySelector('#profile-image') as HTMLInputElement).files?.[0];
      let profileUrl = '';
      if (profileFile) {
        profileUrl = await uploadImage(profileFile, 'talent-images');
      }

      // 2. Upload Gallery Images
      const galleryFiles = (form.querySelector('#gallery-images') as HTMLInputElement).files;
      const newGalleryUrls: string[] = [];
      if (galleryFiles) {
        for (let i = 0; i < galleryFiles.length; i++) {
          const url = await uploadImage(galleryFiles[i], 'talent-images');
          newGalleryUrls.push(url);
        }
      }

      // 3. Create Talent Data matching the interface
      const tags = (formData.get('tags') as string).split(',').map(t => t.trim()).filter(Boolean);

      const newTalent: any = {
        name: formData.get('name') as string,
        age: Number(formData.get('age')),
        gender: formData.get('gender') as 'male' | 'female',
        location: formData.get('location') as string,
        pricePerHour: Number(formData.get('price')),
        rating: 5.0, // Should be editable? For now keep it.
        // reviewCount: 0, // Should not reset on edit
        // isVerified: false, // Keep existing
        // isAvailableOnline: true,
        // isAvailableOffline: true,
        // profileImage: profileUrl || 'https://i.pravatar.cc/300',
        hobbies: tags.map(tag => ({ icon: 'star', name: tag })), // Default icon star
        // badges: [],
        bio: formData.get('bio') as string,
        minimumBookingHours: Number(formData.get('minBooking') || 2),
        transportCost: 'Menyesuaikan', // Default or add form input
        // totalBookingsThisWeek: 0,
        // roles: ['Talent'],
        updatedAt: new Date().toISOString()
      };

      if (profileUrl) {
        newTalent.profileImage = profileUrl;
      }

      // Handle Gallery: Merge existing (if editing) with new uploads
      if (editingTalent) {
        // If we have new uploads, append them. 
        // If we want to support deleting, we need a more complex UI that modifies 'galleryPreviews' 
        // and we submit 'galleryPreviews' (filtering out local object URLs?).
        // For now, let's just APPEND new uploads to existing gallery.
        const existingGallery = editingTalent.gallery || [];
        if (newGalleryUrls.length > 0) {
          newTalent.gallery = [...existingGallery, ...newGalleryUrls];
        } else {
          // If no new files, keep existing (updateTalent handles this by removing undefined, 
          // BUT if we want to ensure it, we can pass it explicitly or rely on omission).
          // If we want to strictly keep existing:
          // newTalent.gallery = existingGallery;
          // However, logic below relies on keys being present to update.
        }
      } else {
        if (newGalleryUrls.length > 0) {
          newTalent.gallery = newGalleryUrls;
        }
      }

      if (editingTalent) {
        await updateTalent(editingTalent.id, newTalent);
        setEditingTalent(null);
        alert('Talent berhasil diupdate!');
      } else {
        newTalent.createdAt = new Date().toISOString();
        newTalent.profileImage = profileUrl || 'https://i.pravatar.cc/300';
        newTalent.gallery = newGalleryUrls.length > 0 ? newGalleryUrls : [newTalent.profileImage];
        newTalent.reviewCount = 0;
        newTalent.isVerified = false;
        newTalent.isAvailableOnline = true;
        newTalent.isAvailableOffline = true;
        newTalent.badges = [];
        newTalent.totalBookingsThisWeek = 0;
        newTalent.roles = ['Talent'];

        await createTalent(newTalent);
        alert('Talent berhasil ditambahkan!');
      }

      setShowAddTalentModal(false);
      loadData();
    } catch (err) {
      console.error(err);
      alert('Gagal menyimpan talent: ' + (err as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  // Scenario Handlers
  const handleDeleteScenario = async (id: string) => {
    if (confirm('Are you sure you want to delete this scenario?')) {
      await deleteScenario(id);
      loadData(); // Refresh
    }
  };

  const handleCreateScenario = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const newScenario = {
      title: formData.get('title') as string,
      category: formData.get('category') as string,
      price: Number(formData.get('price') || 0),
      description: formData.get('description') as string,
      icon: 'layers'
    };

    try {
      if (editingScenario) {
        await updateScenario(editingScenario.id, newScenario);
        setEditingScenario(null);
        alert('Scenario updated successfully');
      } else {
        await createScenario(newScenario);
        alert('Scenario created successfully');
      }
      setShowAddScenarioModal(false);
      loadData();
    } catch {
      alert('Failed to save scenario');
    }
  };

  // Category Handlers
  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const newCategory = {
      name: formData.get('name') as string,
      icon: formData.get('icon') as string,
      color: formData.get('color') as string,
      description: formData.get('description') as string || '',
    };

    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, newCategory);
      } else {
        await createCategory(newCategory);
      }
      setShowAddCategoryModal(false);
      setEditingCategory(null);
      loadData();
    } catch {
      alert('Failed to save category');
    }
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setShowAddCategoryModal(true);
  };

  const handleDeleteCategory = async (id: string) => {
    if (confirm('Hapus kategori ini? Data tidak dapat dikembalikan.')) {
      try {
        await deleteCategory(id);
        loadData();
      } catch {
        alert('Failed to delete category');
      }
    }
  };

  const handleUpdateApplicationStatus = async (id: string, status: string) => {
    try {
      if (confirm(`Apakah Anda yakin ingin mengubah status menjadi ${status}?`)) {
        await updateApplicationStatus(id, status);
        loadData();
      }
    } catch (error) {
      console.error('Failed to update application status:', error);
      alert('Gagal update status aplikasi');
    }
  };

  const handleUpdateBookingStatus = async (id: string, status: string) => {
    try {
      await updateBookingStatus(id, status);
      loadData();
    } catch {
      alert('Failed to update booking status');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const newSettings = {
      site_name: formData.get('site_name') as string,
      notification_email: formData.get('notification_email') as string,
      whatsapp_number: formData.get('whatsapp_number') as string,
    };

    try {
      await updateSiteSettings(newSettings);
      alert('Settings saved successfully');
      loadData();
    } catch {
      alert('Failed to save settings');
    }
  };


  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'talents', label: 'Kelola Talent', icon: Users },
    { id: 'scenarios', label: 'Kelola Skenario', icon: Layers },
    { id: 'categories', label: 'Kelola Kategori', icon: Tag },
    { id: 'bookings', label: 'Booking', icon: Calendar, badge: bookings.filter(b => b.status === 'pending').length },
    { id: 'applications', label: 'Lamaran Talent', icon: Users, badge: applications.filter(a => a.status === 'new').length },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ];

  const stats = [
    { label: 'Total Talent', value: talents.length, icon: Users, color: '#3b82f6' },
    { label: 'Total Skenario', value: scenarios.length, icon: Layers, color: '#10b981' },
    { label: 'Total Kategori', value: categories.length, icon: Tag, color: '#8b5cf6' },
    { label: 'Booking Pending', value: bookings.filter(b => b.status === 'pending').length, icon: Clock, color: '#f59e0b' },
  ];

  const filteredTalents = talents.filter(t =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="admin-page">
      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="admin-brand">
            <div className="brand-icon">
              <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z"></path>
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-name">temenin</span>
              <span className="brand-label">Admin Panel</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(tab.id as AdminTab);
                setIsSidebarOpen(false);
              }}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
              {tab.badge && <span className="nav-badge">{tab.badge}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item logout" onClick={handleLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Header */}
        <header className="admin-header">
          <div className="header-left">
            <button className="mobile-toggle" onClick={() => setIsSidebarOpen(true)}>
              <Search size={24} />
            </button>
            <h1 className="page-title">
              {tabs.find(t => t.id === activeTab)?.label}
            </h1>
          </div>
          <div className="header-right">
            <div className="admin-profile">
              <img src="https://i.pravatar.cc/40?img=1" alt="Admin" className="admin-avatar" />
              <div className="admin-info">
                <span className="admin-name">Admin Temenin</span>
                <span className="admin-role">Super Admin</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="admin-content">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="dashboard-content">
              <div className="stats-grid">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-card">
                    <div className="stat-icon" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                      <stat.icon size={24} />
                    </div>
                    <div className="stat-info">
                      <span className="stat-value">{stat.value}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="dashboard-grid">
                <div className="dashboard-card whatsapp-card">
                  <h3 className="card-title">
                    <Phone size={18} style={{ color: '#25D366' }} />
                    Komunikasi via WhatsApp
                  </h3>
                  <div className="whatsapp-info">
                    <p className="whatsapp-description">
                      Semua chat dengan customer dilakukan melalui WhatsApp Business.
                      Pastikan untuk responsif dalam membalas pesan customer.
                    </p>
                    <div className="whatsapp-tips">
                      <div className="tip-item">
                        <CheckCircle size={16} className="tip-icon" />
                        <span>Balas pesan dalam 1 jam untuk hasil terbaik</span>
                      </div>
                      <div className="tip-item">
                        <CheckCircle size={16} className="tip-icon" />
                        <span>Gunakan template pesan untuk efisiensi</span>
                      </div>
                      <div className="tip-item">
                        <CheckCircle size={16} className="tip-icon" />
                        <span>Konfirmasi booking segera setelah pembayaran</span>
                      </div>
                    </div>
                    <a
                      href="https://web.whatsapp.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp"
                    >
                      <Phone size={18} />
                      Buka WhatsApp Web
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>

                <div className="dashboard-card">
                  <h3 className="card-title">Booking Terbaru</h3>
                  <div className="booking-list">
                    {bookings.length === 0 ? (
                      <p className="empty-state">Belum ada booking</p>
                    ) : (
                      bookings.slice(0, 5).map((booking) => (
                        <div key={booking.id} className="booking-item">
                          <div className="booking-info">
                            <span className="booking-name">{booking.user_name}</span>
                            <span className="booking-talent">→ {booking.talent_name}</span>
                          </div>
                          <div className="booking-meta">
                            <span className="booking-date">{booking.date}</span>
                            <span className={`booking-status ${booking.status}`}>{booking.status}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Talents Tab */}
          {activeTab === 'talents' && (
            <div className="talents-content">
              <div className="content-header">
                <div className="search-box">
                  <Search size={18} className="search-icon" />
                  <input
                    type="text"
                    placeholder="Cari talent..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                  />
                </div>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setEditingTalent(null);
                    setShowAddTalentModal(true);
                  }}
                >
                  <Plus size={18} />
                  Tambah Talent
                </button>
              </div>

              <div className="talents-table-container">
                <table className="talents-table">
                  <thead>
                    <tr>
                      <th>Talent</th>
                      <th>Lokasi</th>
                      <th>Rating</th>
                      <th>Harga/Jam</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTalents.map((talent) => (
                      <tr key={talent.id}>
                        <td>
                          <div className="talent-cell">
                            <img
                              src={talent.profileImage}
                              alt={talent.name}
                              className="talent-thumb"
                            />
                            <div className="talent-info">
                              <span className="talent-name">{talent.name}</span>
                              <span className="talent-age">{talent.age} tahun, {talent.gender === 'male' ? 'Pria' : 'Wanita'}</span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="location-cell">
                            <MapPin size={14} />
                            {talent.location}
                          </div>
                        </td>
                        <td>
                          <div className="rating-cell">
                            <Star size={14} className="star" />
                            {talent.rating.toFixed(2)}
                            <span className="review-count">({talent.reviewCount})</span>
                          </div>
                        </td>
                        <td className="price-cell">{formatCurrency(talent.pricePerHour)}</td>
                        <td>
                          {talent.isVerified ? (
                            <span className="status-badge verified">
                              <CheckCircle size={12} /> Verified
                            </span>
                          ) : (
                            <span className="status-badge pending">
                              <Clock size={12} /> Pending
                            </span>
                          )}
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button className="action-btn view" title="Lihat">
                              <Eye size={16} />
                            </button>
                            <button className="action-btn edit" title="Edit" onClick={() => {
                              setEditingTalent(talent);
                              setShowAddTalentModal(true);
                            }}>
                              <Edit size={16} />
                            </button>
                            <button className="action-btn delete" title="Hapus" onClick={() => handleDeleteTalent(talent.id)}>
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Scenarios Tab */}
          {activeTab === 'scenarios' && (
            <div className="scenarios-content">
              <div className="content-header">
                <div className="search-box">
                  <Search size={18} className="search-icon" />
                  <input
                    type="text"
                    placeholder="Cari skenario..."
                    className="search-input"
                  />
                </div>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setEditingScenario(null);
                    setShowAddScenarioModal(true);
                  }}
                >
                  <Plus size={18} />
                  Tambah Skenario
                </button>
              </div>

              <div className="grid-3 gap-6">
                {scenarios.map((scenario) => (
                  <div key={scenario.id} className="scenario-card-admin">
                    <div className="scenario-icon-admin">
                      <span className="material-symbols-outlined">{scenario.icon}</span>
                    </div>
                    <div className="scenario-info-admin">
                      <h4>{scenario.title}</h4>
                      <p>{scenario.category}</p>
                      <span className="price-tag">Rp {scenario.price}k / jam</span>
                    </div>
                    <div className="scenario-actions-admin">
                      <button className="action-btn-sm edit" onClick={() => {
                        setEditingScenario(scenario);
                        setShowAddScenarioModal(true);
                      }}><Edit size={14} /></button>
                      <button className="action-btn-sm delete" onClick={() => handleDeleteScenario(scenario.id)}><Trash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Categories Tab */}
          {activeTab === 'categories' && (
            <div className="categories-content">
              <div className="content-header">
                <div className="search-box">
                  <Search size={18} className="search-icon" />
                  <input
                    type="text"
                    placeholder="Cari kategori..."
                    className="search-input"
                  />
                </div>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setEditingCategory(null);
                    setShowAddCategoryModal(true);
                  }}
                >
                  <Plus size={18} />
                  Tambah Kategori
                </button>
              </div>

              <div className="categories-info-banner">
                <div className="info-icon">
                  <Tag size={20} />
                </div>
                <div className="info-text">
                  <h4>Kategori akan ditampilkan di halaman utama</h4>
                  <p>Kategori yang Anda buat akan muncul di bagian "Pick Your Vibe" pada homepage. User dapat memfilter talent berdasarkan kategori ini.</p>
                </div>
              </div>

              {categories.length === 0 ? (
                <div className="empty-categories">
                  <Tag size={48} className="empty-icon" />
                  <h3>Belum ada kategori</h3>
                  <p>Tambahkan kategori pertama untuk ditampilkan di halaman user</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      setEditingCategory(null);
                      setShowAddCategoryModal(true);
                    }}
                  >
                    <Plus size={18} />
                    Tambah Kategori
                  </button>
                </div>
              ) : (
                <div className="categories-grid">
                  {categories.map((category) => (
                    <div key={category.id} className={`category-card-admin ${category.color}`}>
                      <div className="category-icon-wrapper">
                        <span className="material-symbols-outlined">{category.icon}</span>
                      </div>
                      <div className="category-info">
                        <h4>{category.name}</h4>
                        {category.description && <p>{category.description}</p>}
                        <div className="category-meta">
                          <span className={`color-badge ${category.color}`}>{category.color}</span>
                          <span className="icon-name">{category.icon}</span>
                        </div>
                      </div>
                      <div className="category-actions">
                        <button
                          className="action-btn-sm edit"
                          title="Edit"
                          onClick={() => handleEditCategory(category)}
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          className="action-btn-sm delete"
                          title="Hapus"
                          onClick={() => handleDeleteCategory(category.id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Icon Reference */}
              <div className="icon-reference">
                <h4>📌 Referensi Icon yang tersedia:</h4>
                <div className="icon-list">
                  <code>hearing</code> <code>mood</code> <code>psychology</code> <code>explore</code>
                  <code>sports_esports</code> <code>medical_services</code> <code>map</code>
                  <code>favorite</code> <code>group</code> <code>restaurant</code> <code>movie</code>
                  <code>music_note</code> <code>fitness_center</code> <code>palette</code> <code>camera</code>
                </div>
                <p className="icon-tip">Gunakan nama icon dari <a href="https://fonts.google.com/icons" target="_blank" rel="noopener noreferrer">Google Material Symbols</a></p>
              </div>
            </div>
          )}

          {/* Bookings Tab */}
          {activeTab === 'bookings' && (
            <div className="bookings-content">
              <div className="bookings-table-container">
                <table className="bookings-table">
                  <thead>
                    <tr>
                      <th>Client</th>
                      <th>Talent</th>
                      <th>Paket</th>
                      <th>Tanggal</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking) => (
                      <tr key={booking.id}>
                        <td>
                          <div className="client-cell">
                            <span className="client-name">{booking.user_name}</span>
                            <span className="client-email">{booking.user_contact}</span>
                          </div>
                        </td>
                        <td>{booking.talent_name}</td>
                        <td className="package-cell">{booking.activity_type || '-'}</td>
                        <td>{booking.date} {booking.time}</td>
                        <td className="price-cell">{formatCurrency(booking.total_price)}</td>
                        <td>
                          <span className={`status-badge ${booking.status}`}>
                            {booking.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <a
                              href={`https://wa.me/${booking.user_contact.replace(/^0/, '62').replace(/\D/g, '')}`}
                              target="_blank"
                              className="action-btn view"
                              title="Chat WA">
                              <Phone size={16} />
                            </a>
                            {booking.status === 'pending' && (
                              <>
                                <button
                                  className="action-btn approve"
                                  title="Approve"
                                  onClick={() => handleUpdateBookingStatus(booking.id, 'confirmed')}
                                >
                                  <CheckCircle size={16} />
                                </button>
                                <button
                                  className="action-btn reject"
                                  title="Reject"
                                  onClick={() => handleUpdateBookingStatus(booking.id, 'cancelled')}
                                >
                                  <XCircle size={16} />
                                </button>
                              </>
                            )}
                            <button className="action-btn view" title="Detail">
                              <Eye size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Applications Tab */}
          {activeTab === 'applications' && (
            <div className="bookings-content">
              <div className="bookings-table-container">
                <table className="bookings-table">
                  <thead>
                    <tr>
                      <th>Nama</th>
                      <th>Kontak</th>
                      <th>Area</th>
                      <th>Minat / Vibe</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                    {applications.map((app: any) => (
                      <tr key={app.id}>
                        <td>
                          <div className="client-cell">
                            <span className="client-name">{app.name}</span>
                            <span className="client-email">{app.email}</span>
                          </div>
                        </td>
                        <td>{app.phone}</td>
                        <td>{app.city}</td>
                        <td className="package-cell">
                          {Array.isArray(app.vibes) ? app.vibes.join(', ') : app.vibes}
                        </td>
                        <td>
                          <span className={`status-badge ${app.status}`}>
                            {app.status}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <a
                              href={`https://wa.me/${app.phone.replace(/^0/, '62').replace(/\D/g, '')}?text=Halo ${app.name}, kami dari Temenin sudah menerima aplikasi Anda.`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="action-btn view"
                              title="Chat WA">
                              <Phone size={16} />
                            </a>
                            <button className="action-btn view" title="Detail">
                              <Eye size={16} />
                            </button>
                            {app.status === 'new' && (
                              <>
                                <button
                                  className="action-btn approve"
                                  title="Approve"
                                  onClick={() => handleUpdateApplicationStatus(app.id, 'approved')}
                                >
                                  <CheckCircle size={16} />
                                </button>
                                <button
                                  className="action-btn reject"
                                  title="Reject"
                                  onClick={() => handleUpdateApplicationStatus(app.id, 'rejected')}
                                >
                                  <XCircle size={16} />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="settings-content">
              <div className="settings-card">
                <h3 className="settings-title">Pengaturan Umum</h3>
                <form className="settings-form" onSubmit={handleSaveSettings}>
                  <div className="form-group">
                    <label className="form-label">Nama Platform</label>
                    <input name="site_name" type="text" className="form-input" defaultValue={settings?.site_name || "Temenin"} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Notifikasi</label>
                    <input name="notification_email" type="email" className="form-input" defaultValue={settings?.notification_email || "admin@temenin.id"} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Nomor WhatsApp Admin</label>
                    <input name="whatsapp_number" type="text" className="form-input" defaultValue={settings?.whatsapp_number || "+62 812-3456-7890"} />
                  </div>
                  <button type="submit" className="btn btn-primary">Simpan Pengaturan</button>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Add Talent Modal */}
      {showAddTalentModal && (
        <div className="modal-overlay" onClick={() => setShowAddTalentModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingTalent ? 'Edit Talent' : 'Tambah Talent Baru'}</h2>
              <button className="close-btn" onClick={() => setShowAddTalentModal(false)}>
                <XCircle size={24} />
              </button>
            </div>
            <div className="modal-body">
              <form className="talent-form" onSubmit={handleCreateTalent}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Nama Lengkap *</label>
                    <input name="name" type="text" className="form-input" placeholder="Nama talent" required defaultValue={editingTalent?.name} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Umur *</label>
                    <input name="age" type="number" className="form-input" placeholder="Umur" min="18" required defaultValue={editingTalent?.age} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Gender *</label>
                    <select name="gender" className="form-input" required defaultValue={editingTalent?.gender}>
                      <option value="">Pilih gender</option>
                      <option value="male">Pria</option>
                      <option value="female">Wanita</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Lokasi *</label>
                    <input name="location" type="text" className="form-input" placeholder="Kota/Daerah" required defaultValue={editingTalent?.location} />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Harga per Jam (Rp) *</label>
                    <input name="price" type="number" className="form-input" placeholder="Contoh: 250000" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Minimum Booking (Jam) *</label>
                    <input name="minBooking" type="number" className="form-input" placeholder="Contoh: 2" min="1" required />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Bio / Deskripsi *</label>
                  <textarea name="bio" className="form-textarea" placeholder="Deskripsi singkat tentang talent..." rows={4} required />
                </div>

                <div className="form-group">
                  <label className="form-label">Hobi & Ketertarikan</label>
                  <input name="tags" type="text" className="form-input" placeholder="Pisahkan dengan koma (contoh: Kuliner, Traveling, Fotografi)" />
                </div>

                <div className="form-group">
                  <label className="form-label">Foto Profil *</label>
                  <div className="file-upload-container">
                    {profilePreview && (
                      <div className="image-preview">
                        <img src={profilePreview} alt="Profile Preview" className="preview-thumb" />
                      </div>
                    )}
                    <div className="file-upload">
                      <input
                        type="file"
                        accept="image/*"
                        id="profile-image"
                        hidden
                        onChange={handleProfileImageChange}
                      />
                      <label htmlFor="profile-image" className="upload-btn">
                        <Plus size={20} />
                        <span>{profilePreview ? 'Ganti Foto' : 'Upload Foto'}</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Galeri Foto</label>
                  <div className="file-upload-container">
                    {galleryPreviews.length > 0 && (
                      <div className="gallery-previews">
                        {galleryPreviews.map((url, idx) => (
                          <div key={idx} className="gallery-preview-item">
                            <img src={url} alt={`Gallery ${idx}`} />
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="file-upload">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        id="gallery-images"
                        hidden
                        onChange={handleGalleryImageChange}
                      />
                      <label htmlFor="gallery-images" className="upload-btn">
                        <Plus size={20} />
                        <span>Tambah Foto Galeri</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Biaya Transportasi</label>
                  <input type="text" className="form-input" placeholder="Contoh: Menyesuaikan / Termasuk / Rp 50.000" />
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline" onClick={() => setShowAddTalentModal(false)}>
                Batal
              </button>
              <button type="submit" className="btn btn-primary" disabled={isUploading} onClick={() => {
                // Trigger form submit programmatically if needed, or rely on form onSubmit
                const form = document.querySelector('.talent-form') as HTMLFormElement;
                if (form) form.requestSubmit();
              }}>
                {isUploading ? 'Mengupload...' : 'Simpan Talent'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Scenario Modal */}
      {showAddScenarioModal && (
        <div className="modal-overlay" onClick={() => setShowAddScenarioModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingScenario ? 'Edit Skenario' : 'Tambah Skenario Baru'}</h2>
              <button className="close-btn" onClick={() => setShowAddScenarioModal(false)}>
                <XCircle size={24} />
              </button>
            </div>
            <div className="modal-body">
              <form className="scenario-form" onSubmit={handleCreateScenario}>
                <div className="form-group">
                  <label className="form-label">Nama Skenario *</label>
                  <input name="title" type="text" className="form-input" placeholder="Contoh: Movie Date" required defaultValue={editingScenario?.title} />
                </div>
                <div className="form-group">
                  <label className="form-label">Kategori *</label>
                  <select name="category" className="form-input" required defaultValue={editingScenario?.category}>
                    <option>Pilih Kategori</option>
                    <option>Conversation</option>
                    <option>Activity</option>
                    <option>Gaming</option>
                    <option>Lifestyle</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Harga Tambahan (Opsional)</label>
                  <input name="price" type="number" className="form-input" placeholder="0" defaultValue={editingScenario?.price} />
                </div>
                <div className="form-group">
                  <label className="form-label">Deskripsi</label>
                  <textarea name="description" className="form-textarea" rows={3} defaultValue={editingScenario?.description}></textarea>
                </div>
                <div className="modal-footer" style={{ marginTop: '1rem', padding: 0 }}>
                  <button type="button" className="btn btn-outline" onClick={() => setShowAddScenarioModal(false)}>
                    Batal
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingScenario ? 'Update Skenario' : 'Simpan Skenario'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Category Modal */}
      {showAddCategoryModal && (
        <div className="modal-overlay" onClick={() => { setShowAddCategoryModal(false); setEditingCategory(null); }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingCategory ? 'Edit Kategori' : 'Tambah Kategori Baru'}</h2>
              <button className="close-btn" onClick={() => { setShowAddCategoryModal(false); setEditingCategory(null); }}>
                <XCircle size={24} />
              </button>
            </div>
            <div className="modal-body">
              <form className="category-form" onSubmit={handleCreateCategory}>
                <div className="form-group">
                  <label className="form-label">Nama Kategori *</label>
                  <input
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Contoh: Listener, Gamer, Mentor"
                    defaultValue={editingCategory?.name || ''}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Nama Icon *</label>
                    <input
                      name="icon"
                      type="text"
                      className="form-input"
                      placeholder="Contoh: hearing, mood, explore"
                      defaultValue={editingCategory?.icon || ''}
                      required
                    />
                    <small className="form-hint">Gunakan nama dari Google Material Symbols</small>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Warna *</label>
                    <select
                      name="color"
                      className="form-input"
                      defaultValue={editingCategory?.color || ''}
                      required
                    >
                      <option value="">Pilih Warna</option>
                      <option value="yellow">🟡 Yellow</option>
                      <option value="pink">🩷 Pink</option>
                      <option value="green">🟢 Green</option>
                      <option value="blue">🔵 Blue</option>
                      <option value="primary">🟠 Primary (Orange)</option>
                      <option value="purple">🟣 Purple</option>
                      <option value="red">🔴 Red</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Deskripsi (Opsional)</label>
                  <textarea
                    name="description"
                    className="form-textarea"
                    rows={2}
                    placeholder="Deskripsi singkat tentang kategori ini..."
                    defaultValue={editingCategory?.description || ''}
                  ></textarea>
                </div>

                <div className="icon-preview-section">
                  <h5>Preview Icon:</h5>
                  <div className="icon-preview-grid">
                    <div className="preview-item">
                      <span className="material-symbols-outlined">hearing</span>
                      <small>hearing</small>
                    </div>
                    <div className="preview-item">
                      <span className="material-symbols-outlined">mood</span>
                      <small>mood</small>
                    </div>
                    <div className="preview-item">
                      <span className="material-symbols-outlined">psychology</span>
                      <small>psychology</small>
                    </div>
                    <div className="preview-item">
                      <span className="material-symbols-outlined">explore</span>
                      <small>explore</small>
                    </div>
                    <div className="preview-item">
                      <span className="material-symbols-outlined">sports_esports</span>
                      <small>sports_esports</small>
                    </div>
                    <div className="preview-item">
                      <span className="material-symbols-outlined">favorite</span>
                      <small>favorite</small>
                    </div>
                  </div>
                </div>

                <div className="modal-footer" style={{ marginTop: '1rem', padding: 0 }}>
                  <button type="button" className="btn btn-outline" onClick={() => { setShowAddCategoryModal(false); setEditingCategory(null); }}>
                    Batal
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingCategory ? 'Update Kategori' : 'Simpan Kategori'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .admin-page {
          display: flex;
          min-height: 100vh;
          background: var(--bg-light);
        }

        /* Sidebar */
        .admin-sidebar {
          width: 260px;
          background: var(--bg-card);
          border-right: 1px solid var(--border-light);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          z-index: 100;
        }

        .sidebar-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--border-light);
        }

        .admin-brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .brand-icon {
          width: 36px;
          height: 36px;
          color: var(--primary);
        }

        .brand-icon svg {
          width: 100%;
          height: 100%;
        }

        .brand-text {
          display: flex;
          flex-direction: column;
        }

        .brand-name {
          font-size: 1.125rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .brand-label {
          font-size: 0.6875rem;
          font-weight: 500;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .sidebar-nav {
          flex: 1;
          padding: 1rem 0.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.875rem 1rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          background: transparent;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
          width: 100%;
        }

        .nav-item:hover {
          background: rgba(79, 70, 229, 0.05);
          color: var(--primary);
        }

        .nav-item.active {
          background: rgba(79, 70, 229, 0.1);
          color: var(--primary);
          font-weight: 600;
        }

        .nav-item.logout {
          color: var(--error);
        }

        .nav-item.logout:hover {
          background: rgba(239, 68, 68, 0.1);
        }

        .nav-badge {
          margin-left: auto;
          padding: 0.125rem 0.5rem;
          background: var(--primary);
          color: white;
          font-size: 0.6875rem;
          font-weight: 700;
          border-radius: 9999px;
        }

        .sidebar-footer {
          padding: 1.5rem 1rem;
          border-top: 1px solid var(--border-light);
        }

        /* Main Content */
        .admin-main {
          flex: 1;
          margin-left: 260px;
          display: flex;
          flex-direction: column;
          width: 100%;
        }

        .mobile-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.5rem;
          margin-left: -0.5rem;
        }

        @media (max-width: 1024px) {
          .admin-sidebar {
            transform: translateX(-100%);
            transition: transform 0.3s ease;
          }

          .admin-sidebar.open {
            transform: translateX(0);
          }

          .admin-main {
            margin-left: 0;
          }

          .mobile-toggle {
            display: flex;
            align-items: center;
          }

          .sidebar-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 90;
          }
        }

        @media (max-width: 640px) {
          .admin-header {
            padding: 1rem;
          }
          
          .admin-content {
            padding: 1rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .dashboard-grid {
            grid-template-columns: 1fr;
          }

          .admin-profile .admin-info {
            display: none;
          }
        }

        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 2rem;
          background: var(--bg-card);
          border-bottom: 1px solid var(--border-light);
        }

        .page-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .admin-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .admin-avatar {
          width: 40px;
          height: 40px;
          border-radius: 9999px;
          object-fit: cover;
        }

        .admin-info {
          display: flex;
          flex-direction: column;
        }

        .admin-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .admin-role {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .admin-content {
          flex: 1;
          padding: 2rem;
        }

        /* Dashboard */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          background: var(--bg-card);
          border-radius: 0.75rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }

        .stat-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 0.75rem;
        }

        .stat-value {
          display: block;
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-primary);
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 1.5rem;
        }

        .dashboard-card {
          background: var(--bg-card);
          border-radius: 0.75rem;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }

        .card-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-light);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        /* WhatsApp Card Styles */
        .whatsapp-card {
          background: linear-gradient(135deg, #dcf8e6 0%, #fff 50%);
          border: 1px solid rgba(37, 211, 102, 0.2);
        }

        .whatsapp-info {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .whatsapp-description {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .whatsapp-tips {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding: 1rem;
          background: rgba(37, 211, 102, 0.08);
          border-radius: 0.75rem;
        }

        .tip-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-primary);
        }

        .tip-icon {
          color: #25D366;
          flex-shrink: 0;
        }

        .btn-whatsapp {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: #25D366;
          color: white;
          font-weight: 600;
          padding: 0.875rem 1.5rem;
          border-radius: 0.75rem;
          text-decoration: none;
          transition: all 0.2s ease;
          border: none;
          cursor: pointer;
          margin-top: 0.5rem;
        }

        .btn-whatsapp:hover {
          background: #128C7E;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(37, 211, 102, 0.3);
        }

        .empty-state {
          text-align: center;
          color: var(--text-secondary);
          padding: 2rem;
          font-size: 0.9rem;
        }

        .chat-list, .booking-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        /* Scenarios Admin Styles */
        .grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .scenario-card-admin {
          background: white;
          border: 1px solid var(--border-light);
          border-radius: 1rem;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
        }

        /* Image Upload Previews */
        .file-upload-container {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .image-preview {
          width: 100px;
          height: 100px;
          border-radius: 0.5rem;
          overflow: hidden;
          border: 1px solid var(--border-light);
        }

        .preview-thumb {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .gallery-previews {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .gallery-preview-item {
          width: 80px;
          height: 80px;
          border-radius: 0.5rem;
          overflow: hidden;
          border: 1px solid var(--border-light);
          position: relative;
        }

        .gallery-preview-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .scenario-icon-admin {
          width: 50px;
          height: 50px;
          background: var(--bg-light);
          border-radius: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
          color: var(--primary);
        }

        .scenario-info-admin h4 {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .scenario-info-admin p {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .price-tag {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--primary);
          background: rgba(var(--primary-rgb), 0.1);
          padding: 0.25rem 0.75rem;
          border-radius: 999px;
        }

        .scenario-actions-admin {
          margin-top: 1.5rem;
          display: flex;
          gap: 0.5rem;
        }

        .action-btn-sm {
          width: 32px;
          height: 32px;
          border-radius: 0.5rem;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .action-btn-sm.edit {
          background: #eff6ff;
          color: #3b82f6;
        }

        .action-btn-sm.delete {
          background: #fef2f2;
          color: #ef4444;
        }

          align-items: center;
          gap: 0.75rem;
        }

        .chat-avatar img {
          width: 40px;
          height: 40px;
          border-radius: 9999px;
        }

        .chat-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .chat-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .chat-preview {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .chat-status {
          font-size: 0.625rem;
          font-weight: 700;
          text-transform: uppercase;
          padding: 0.25rem 0.5rem;
          border-radius: 9999px;
        }

        .chat-status.active {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .booking-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .booking-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .booking-talent {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .booking-date {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .booking-status {
          font-size: 0.625rem;
          font-weight: 700;
          text-transform: uppercase;
        }

        .booking-status.pending {
          color: #f59e0b;
        }

        .booking-status.confirmed {
          color: #10b981;
        }

        /* Talents Content */
        .content-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .search-box {
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 0.875rem;
          color: var(--text-secondary);
        }

        .search-input {
          padding: 0.625rem 1rem 0.625rem 2.5rem;
          width: 300px;
          font-size: 0.875rem;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: 0.5rem;
          outline: none;
        }

        .search-input:focus {
          border-color: var(--primary);
        }

        /* Tables */
        .talents-table-container,
        .bookings-table-container {
          background: var(--bg-card);
          border-radius: 0.75rem;
          overflow-x: auto;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
          -webkit-overflow-scrolling: touch;
        }

        .talents-table,
        .bookings-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 800px;
        }

        .talents-table th,
        .talents-table td,
        .bookings-table th,
        .bookings-table td {
          padding: 1rem;
          text-align: left;
        }

        .talents-table th,
        .bookings-table th {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          background: var(--bg-light);
          border-bottom: 1px solid var(--border-light);
        }

        .talents-table tbody tr,
        .bookings-table tbody tr {
          border-bottom: 1px solid var(--border-light);
        }

        .talents-table tbody tr:hover,
        .bookings-table tbody tr:hover {
          background: rgba(236, 91, 19, 0.02);
        }

        .talent-cell {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .talent-thumb {
          width: 48px;
          height: 48px;
          border-radius: 0.5rem;
          object-fit: cover;
        }

        .talent-info {
          display: flex;
          flex-direction: column;
        }

        .talent-name {
          font-weight: 600;
          color: var(--text-primary);
        }

        .talent-age {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .location-cell {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .rating-cell {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .rating-cell .star {
          color: #fbbf24;
          fill: #fbbf24;
        }

        .review-count {
          font-weight: 400;
          color: var(--text-secondary);
        }

        .price-cell {
          font-weight: 600;
          color: var(--primary);
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.25rem 0.625rem;
          font-size: 0.6875rem;
          font-weight: 700;
          text-transform: uppercase;
          border-radius: 9999px;
        }

        .status-badge.verified {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .status-badge.pending {
          background: rgba(245, 158, 11, 0.1);
          color: #f59e0b;
        }

        .status-badge.active {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .status-badge.confirmed {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .status-badge.cancelled {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: var(--bg-light);
          border: none;
          border-radius: 0.375rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .action-btn.view {
          color: #3b82f6;
        }

        .action-btn.edit {
          color: #f59e0b;
        }

        .action-btn.delete {
          color: #ef4444;
        }

        .action-btn.approve {
          color: #10b981;
        }

        .action-btn.reject {
          color: #ef4444;
        }

        .action-btn:hover {
          background: var(--border-light);
        }

        /* Chats Content */
        .chats-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .chat-card {
          background: var(--bg-card);
          border-radius: 0.75rem;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }

        .chat-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border-light);
        }

        .chat-user {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .user-avatar {
          width: 48px;
          height: 48px;
          border-radius: 9999px;
          object-fit: cover;
        }

        .user-name {
          font-weight: 600;
          color: var(--text-primary);
        }

        .chat-about {
          font-size: 0.75rem;
          color: var(--primary);
        }

        .chat-card-messages {
          padding: 1rem 1.5rem;
        }

        .chat-msg {
          margin-bottom: 0.75rem;
        }

        .msg-sender {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .chat-msg.admin .msg-sender {
          color: var(--primary);
        }

        .msg-content {
          font-size: 0.875rem;
          color: var(--text-primary);
        }

        .chat-card-footer {
          display: flex;
          gap: 0.75rem;
          padding: 1rem 1.5rem;
          border-top: 1px solid var(--border-light);
        }

        .chat-card-footer .btn {
          flex: 1;
        }

        /* Settings Content */
        .settings-content {
          max-width: 600px;
        }

        .settings-card {
          background: var(--bg-card);
          border-radius: 0.75rem;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }

        .settings-title {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-light);
        }

        .settings-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        /* Modal */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 500;
          padding: 1rem;
        }

        .modal-content {
          background: var(--bg-card);
          border-radius: 1rem;
          width: 100%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          border-bottom: 1px solid var(--border-light);
        }

        .modal-header h2 {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .close-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
        }

        .close-btn:hover {
          color: var(--error);
        }

        .modal-body {
          padding: 1.5rem;
        }

        .modal-footer {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          padding: 1.5rem;
          border-top: 1px solid var(--border-light);
        }

        .talent-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .form-input,
        .form-textarea {
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          background: var(--bg-light);
          border: 1px solid var(--border-light);
          border-radius: 0.5rem;
          outline: none;
          transition: all 0.2s ease;
        }

        .form-input:focus,
        .form-textarea:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(236, 91, 19, 0.1);
        }

        .form-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .file-upload {
          display: flex;
          gap: 0.5rem;
        }

        .upload-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: var(--bg-light);
          border: 2px dashed var(--border-medium);
          border-radius: 0.5rem;
          font-size: 0.875rem;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .upload-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        /* Client Cell */
        .client-cell {
          display: flex;
          flex-direction: column;
        }

        .client-name {
          font-weight: 600;
          color: var(--text-primary);
        }

        .client-email {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .package-cell {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--primary);
        }

        /* Categories Admin Styles */
        .categories-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .categories-info-banner {
          display: flex;
          gap: 1rem;
          padding: 1rem 1.25rem;
          background: linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 100%);
          border: 1px solid #bae6fd;
          border-radius: 0.75rem;
        }

        .categories-info-banner .info-icon {
          width: 40px;
          height: 40px;
          background: #0ea5e9;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .categories-info-banner .info-text h4 {
          font-size: 0.9rem;
          font-weight: 600;
          color: #0369a1;
          margin-bottom: 0.25rem;
        }

        .categories-info-banner .info-text p {
          font-size: 0.8rem;
          color: #0284c7;
          line-height: 1.5;
        }

        .empty-categories {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 2rem;
          background: var(--bg-card);
          border-radius: 1rem;
          text-align: center;
        }

        .empty-categories .empty-icon {
          color: var(--text-light);
          margin-bottom: 1rem;
        }

        .empty-categories h3 {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .empty-categories p {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1rem;
        }

        .category-card-admin {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1.25rem;
          background: var(--bg-card);
          border-radius: 0.75rem;
          border: 1px solid var(--border-light);
          transition: all 0.2s ease;
        }

        .category-card-admin:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transform: translateY(-2px);
        }

        .category-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-light);
          flex-shrink: 0;
        }

        .category-card-admin.yellow .category-icon-wrapper {
          background: #fef3c7;
          color: #d97706;
        }

        .category-card-admin.pink .category-icon-wrapper {
          background: #fce7f3;
          color: #db2777;
        }

        .category-card-admin.green .category-icon-wrapper {
          background: #d1fae5;
          color: #059669;
        }

        .category-card-admin.blue .category-icon-wrapper {
          background: #dbeafe;
          color: #2563eb;
        }

        .category-card-admin.primary .category-icon-wrapper {
          background: rgba(236, 91, 19, 0.1);
          color: var(--primary);
        }

        .category-card-admin.purple .category-icon-wrapper {
          background: #ede9fe;
          color: #7c3aed;
        }

        .category-card-admin.red .category-icon-wrapper {
          background: #fee2e2;
          color: #dc2626;
        }

        .category-info {
          flex: 1;
          min-width: 0;
        }

        .category-info h4 {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .category-info p {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .category-meta {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .color-badge {
          font-size: 0.65rem;
          font-weight: 600;
          padding: 0.2rem 0.5rem;
          border-radius: 999px;
          text-transform: capitalize;
        }

        .color-badge.yellow { background: #fef3c7; color: #92400e; }
        .color-badge.pink { background: #fce7f3; color: #9d174d; }
        .color-badge.green { background: #d1fae5; color: #065f46; }
        .color-badge.blue { background: #dbeafe; color: #1e40af; }
        .color-badge.primary { background: rgba(236, 91, 19, 0.1); color: var(--primary); }
        .color-badge.purple { background: #ede9fe; color: #5b21b6; }
        .color-badge.red { background: #fee2e2; color: #991b1b; }

        .icon-name {
          font-size: 0.65rem;
          font-weight: 500;
          padding: 0.2rem 0.5rem;
          background: var(--bg-light);
          color: var(--text-secondary);
          border-radius: 999px;
        }

        .category-actions {
          display: flex;
          gap: 0.5rem;
        }

        .icon-reference {
          padding: 1.25rem;
          background: var(--bg-card);
          border-radius: 0.75rem;
          border: 1px dashed var(--border-medium);
          margin-top: 1rem;
        }

        .icon-reference h4 {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.75rem;
        }

        .icon-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
        }

        .icon-list code {
          font-size: 0.75rem;
          padding: 0.25rem 0.5rem;
          background: var(--bg-light);
          border-radius: 0.25rem;
          color: var(--text-secondary);
        }

        .icon-tip {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .icon-tip a {
          color: var(--primary);
          text-decoration: none;
        }

        .icon-tip a:hover {
          text-decoration: underline;
        }

        /* Category Modal Styles */
        .form-hint {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-top: 0.25rem;
          display: block;
        }

        .icon-preview-section {
          padding: 1rem;
          background: var(--bg-light);
          border-radius: 0.5rem;
          margin-top: 0.5rem;
        }

        .icon-preview-section h5 {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
        }

        .icon-preview-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 0.5rem;
        }

        .preview-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
          padding: 0.5rem;
          background: white;
          border-radius: 0.5rem;
        }

        .preview-item .material-symbols-outlined {
          font-size: 1.5rem;
          color: var(--primary);
        }

        .preview-item small {
          font-size: 0.6rem;
          color: var(--text-secondary);
        }

        @media (max-width: 640px) {
          .icon-preview-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default AdminPage;
