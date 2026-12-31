import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import Redirect from './components/Redirect/Redirect';
import Home from './pages/Home';
import Publications from './pages/Publications';
import Presentation from './pages/Presentation';
import Experiences from './pages/Experiences';
import Awards from './pages/Awards';
import CV from './pages/CV';
import { PreferencesProvider } from './services/PreferencesService';

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <PreferencesProvider>
      <ScrollToTop />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="publications" element={<Publications />} />
          <Route path="publications/slides" element={<Presentation />} />
          <Route path="experience" element={<Experiences />} />
          <Route path="awards" element={<Awards />} />
          <Route path="CV" element={<CV />} />
          <Route path="cv" element={<CV />} />
          <Route
            path="il-datasets-data"
            element={<Redirect loc="https://huggingface.co/collections/NathanGavenski/imitation-learning-datasets-6542982072defaf65937432d" />}
          />
          <Route path="il-datasets-video" element={<Redirect loc="https://youtu.be/-6tT29QOJ-k" />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </PreferencesProvider>
  );
}

export default App;
