import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// G Square Multi-Project Pages
import GSquareLandingPage from './pages/GSquareLandingPage';
import Template2LandingPage from './components/template2/Template2LandingPage';
import ProjectThankYou from './pages/ProjectThankYou';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Routes>
          {/* Root page: Blank as requested */}
          <Route path="/" element={<div className="min-h-screen bg-white" />} />

          {/* Project 1: G Square Blue Hills (Template 2 - Client Finalized Luxury Architecture) */}
          <Route path="/blue-hills" element={<Template2LandingPage forcedSlug="blue-hills" />} />
          <Route path="/g-square-blue-hills" element={<Template2LandingPage forcedSlug="blue-hills" />} />
          <Route path="/blue-hills-template2" element={<Template2LandingPage forcedSlug="blue-hills" />} />

          {/* Safety Backup: G Square Blue Hills (Original Template 1 - Untouched & Protected) */}
          <Route path="/blue-hills-classic" element={<GSquareLandingPage forcedSlug="blue-hills" />} />
          <Route path="/blue-hills-v1" element={<GSquareLandingPage forcedSlug="blue-hills" />} />

          {/* Project 2: G Square Artistic Enclave (Template 2) */}
          <Route path="/artistic-enclave" element={<Template2LandingPage forcedSlug="artistic-enclave" />} />
          <Route path="/g-square-artistic-enclave" element={<Template2LandingPage forcedSlug="artistic-enclave" />} />
          <Route path="/template-2" element={<Template2LandingPage forcedSlug="artistic-enclave" />} />
          <Route path="/template2" element={<Template2LandingPage forcedSlug="artistic-enclave" />} />

          {/* Project 3: G Square TVS (Temple View Square) (Template 2) */}
          <Route path="/tvs" element={<Template2LandingPage forcedSlug="tvs" />} />
          <Route path="/temple-view-square" element={<Template2LandingPage forcedSlug="tvs" />} />
          <Route path="/g-square-tvs" element={<Template2LandingPage forcedSlug="tvs" />} />
          <Route path="/g-square-temple-view-square" element={<Template2LandingPage forcedSlug="tvs" />} />

          {/* Project 4: G Square Vaigai Crest (Template 2) */}
          <Route path="/vaigai-crest" element={<Template2LandingPage forcedSlug="vaigai-crest" />} />
          <Route path="/g-square-vaigai-crest" element={<Template2LandingPage forcedSlug="vaigai-crest" />} />
          <Route path="/vaigaicrest" element={<Template2LandingPage forcedSlug="vaigai-crest" />} />

          {/* Dynamic Project Route */}
          <Route path="/project/:projectSlug" element={<GSquareLandingPage />} />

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
