/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Games from './pages/Games';
import GameDetail from './pages/GameDetail';
import News from './pages/News';
import Careers from './pages/Careers';
import ScrollToTop from './components/ScrollToTop';

// Simple placeholder components for other routes
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="pt-40 pb-20 max-w-7xl mx-auto px-6 min-h-screen">
    <h1 className="text-6xl md:text-8xl font-display font-black uppercase tracking-tighter mb-8">{title}</h1>
    <p className="text-xl text-white/40 font-medium uppercase tracking-widest leading-relaxed max-w-2xl">
      This page is currently under development. Stay tuned to the Rockstar Newswire for official updates regarding our latest projects and studio announcements.
    </p>
  </div>
);

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/games" element={<Games />} />
      <Route path="/games/:id" element={<GameDetail />} />
      <Route path="/news" element={<News />} />
      <Route path="/videos" element={<PlaceholderPage title="Videos" />} />
      <Route path="/downloads" element={<PlaceholderPage title="Downloads" />} />
      <Route path="/support" element={<PlaceholderPage title="Support" />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="*" element={<PlaceholderPage title="404 Not Found" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <AppRoutes />
      </Layout>
    </Router>
  );
}
