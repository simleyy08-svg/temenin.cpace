import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import TalentDetailPage from './pages/TalentDetailPage';
import PricingPage from './pages/PricingPage';
import AdminPage from './pages/AdminPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import FAQPage from './pages/FAQPage';
import TestimonialsPage from './pages/TestimonialsPage';
import JoinTalentPage from './pages/JoinTalentPage';
import ChatPage from './pages/ChatPage';
import CategoryDetailPage from './pages/CategoryDetailPage';
import TermsModal from './components/TermsModal';
import './index.css';

// Layout wrapper to conditionally show Header/Footer
function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');
  const isChatPage = location.pathname.startsWith('/chat');
  const isLoginPage = location.pathname === '/login-admin';

  return (
    <div className="app-layout">
      {!isAdminPage && !isChatPage && !isLoginPage && <Header />}
      <main className={`main-content ${isAdminPage ? 'admin-layout' : (isChatPage ? 'chat-layout' : '')} ${isLoginPage ? 'login-layout' : ''}`}>
        {children}
      </main>
      {!isAdminPage && !isLoginPage && <TermsModal />}
      {!isAdminPage && !isChatPage && !isLoginPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/talent/:id" element={<TalentDetailPage />} />
          <Route path="/talents" element={<PricingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/join" element={<JoinTalentPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/service/:slug" element={<CategoryDetailPage />} />
          <Route path="/login-admin" element={<AdminLoginPage />} />
          <Route path="/admin/*" element={<AdminPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
