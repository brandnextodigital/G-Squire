import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// G Square Multi-Project Pages
import GSquareLandingPage from './pages/GSquareLandingPage';
import Template2LandingPage from './components/template2/Template2LandingPage';
import ProjectThankYou from './pages/ProjectThankYou';

const standaloneSlug = import.meta.env.VITE_STANDALONE_PROJECT;

function App() {
  if (standaloneSlug) {
    return (
      <Router>
        <div className="min-h-screen bg-white">
          <Routes>
            <Route path="/" element={<Template2LandingPage forcedSlug={standaloneSlug} />} />
            <Route path={`/${standaloneSlug}`} element={<Template2LandingPage forcedSlug={standaloneSlug} />} />
            <Route path="/thank-you" element={<ProjectThankYou forcedSlug={standaloneSlug} />} />
            <Route path="/:projectSlug/thank-you" element={<ProjectThankYou forcedSlug={standaloneSlug} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Routes>
          {/* Root page: Blank as requested */}
          <Route path="/" element={<div className="min-h-screen bg-white" />} />

          {/* Project 1: G Square Blue Hills (Template 2) */}
          <Route path="/blue-hills" element={<Template2LandingPage forcedSlug="blue-hills" />} />
          {/* Safety Backup: G Square Blue Hills (Original Template 1 - Untouched) */}
          <Route path="/blue-hills-classic" element={<GSquareLandingPage forcedSlug="blue-hills" />} />

          {/* Project 2: G Square Artistic Enclave (Template 2) */}
          <Route path="/artistic-enclave" element={<Template2LandingPage forcedSlug="artistic-enclave" />} />

          {/* Project 3: G Square TVS (Temple View Square) (Template 2) */}
          <Route path="/tvs" element={<Template2LandingPage forcedSlug="tvs" />} />

          {/* Project 4: G Square Vaigai Crest (Template 2) */}
          <Route path="/vaigai-crest" element={<Template2LandingPage forcedSlug="vaigai-crest" />} />

          {/* Project 5: G Square Golden Acre (Template 2) */}
          <Route path="/golden-acre" element={<Template2LandingPage forcedSlug="golden-acre" />} />

          {/* Project 6: G Square Supremee (Template 2) */}
          <Route path="/supremee" element={<Template2LandingPage forcedSlug="supremee" />} />

          {/* Project 7: G Square Nandana (Template 2) */}
          <Route path="/nandana" element={<Template2LandingPage forcedSlug="nandana" />} />

          {/* Project 8: G Square Pearl County (Template 2) */}
          <Route path="/pearl-county" element={<Template2LandingPage forcedSlug="pearl-county" />} />

          {/* Project 9: G Square The Residency (Template 2) */}
          <Route path="/the-residency" element={<Template2LandingPage forcedSlug="the-residency" />} />

          {/* Thank You Routes */}
          <Route path="/:projectSlug/thank-you" element={<ProjectThankYou />} />
          <Route path="/thank-you" element={<ProjectThankYou />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
