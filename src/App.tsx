import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { AuthModal } from './components/AuthModals';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCourses from './components/FeaturedCourses';
import About from './components/About';
import Features from './components/Features';
import Dashboard from './components/Dashboard';
import Statistics from './components/Statistics';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Contact from './components/Contact';
import Footer from './components/Footer';

function AppContent() {
  const [authModal, setAuthModal] = useState<'login' | 'register' | null>(null);

  const openLogin = () => setAuthModal('login');
  const openRegister = () => setAuthModal('register');
  const closeAuth = () => setAuthModal(null);

  return (
    <div className="min-h-screen" style={{ fontFamily: 'Inter, sans-serif' }}>
      {authModal && (
        <AuthModal
          mode={authModal}
          onClose={closeAuth}
          onSwitch={(mode) => setAuthModal(mode)}
        />
      )}

      <Navbar onLoginClick={openLogin} onRegisterClick={openRegister} />
      <Hero onRegisterClick={openRegister} />
      <FeaturedCourses onLoginRequired={openLogin} />
      <About />
      <Features />
      <Dashboard onLoginRequired={openLogin} />
      <Statistics />
      <Testimonials onLoginRequired={openLogin} />
      <FAQ />
      <Newsletter />
      <Contact />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
