import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import InstallPrompt from './components/InstallPrompt';
import MobileNav from './components/MobileNav';
import OfflineIndicator from './components/OfflineIndicator';
import Home from './pages/Home';
import Course from './pages/Course';
import Profile from './pages/Profile';
import Progress from './pages/Progress';
import Support from './pages/Support';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container mx-auto px-4 py-8 pb-20 md:pb-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/course" element={<Course />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/support" element={<Support />} />
          </Routes>
        </main>
        <Footer />
        <InstallPrompt />
        <MobileNav />
        <OfflineIndicator />
      </div>
    </Router>
  );
}

export default App;
