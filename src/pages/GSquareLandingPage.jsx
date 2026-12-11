import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProjectBySlug, projectsData } from '../data/projectsData';
import GSquareHeader from '../components/gsquare/GSquareHeader';
import GSquareHero from '../components/gsquare/GSquareHero';
import GSquareAbout from '../components/gsquare/GSquareAbout';
import GSquareHighlights from '../components/gsquare/GSquareHighlights';
import GSquarePricing from '../components/gsquare/GSquarePricing';
import GSquareOffer from '../components/gsquare/GSquareOffer';
import GSquareFeatures from '../components/gsquare/GSquareFeatures';
import GSquareAmenities from '../components/gsquare/GSquareAmenities';
import GSquareWalkthrough from '../components/gsquare/GSquareWalkthrough';
import GSquareGallery from '../components/gsquare/GSquareGallery';
import GSquareLocation from '../components/gsquare/GSquareLocation';
import GSquareTestimonials from '../components/gsquare/GSquareTestimonials';
import GSquareContact from '../components/gsquare/GSquareContact';
import GSquareFooter from '../components/gsquare/GSquareFooter';
import GSquarePreloader from '../components/gsquare/GSquarePreloader';
import GSquareFloatingBar from '../components/gsquare/GSquareFloatingBar';
import GSquareFloatingWhatsApp from '../components/gsquare/GSquareFloatingWhatsApp';
import GSquareModal from '../components/gsquare/GSquareModal';
import Template2LandingPage from '../components/template2/Template2LandingPage';
import { injectProjectGtm } from '../utils/gtm';

const GSquareLandingPage = ({ forcedSlug }) => {
  const params = useParams();
  const navigate = useNavigate();
  const slug = forcedSlug || params.projectSlug || 'blue-hills';
  const project = getProjectBySlug(slug) || projectsData['blue-hills'];

  // If project is configured for Template 2 (Radiance / Everbloom style)
  if (project?.template === 2) {
    return <Template2LandingPage project={project} />;
  }

  const [modalOpen, setModalOpen] = useState(false);
  const [modalAction, setModalAction] = useState('Download Brochure');

  useEffect(() => {
    if (project) {
      injectProjectGtm(project.gtmId);
      document.title = `${project.name} | ${project.approval} Plots in ${project.city}`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', `${project.name} - ${project.heroDesc} Starting from ${project.startingPrice}`);
      }
    }

    // Point 4, 12, 13: Smooth Section Reach Animation on Scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [project]);

  const handleOpenModal = (action = 'Enquire Now') => {
    setModalAction(action);
    setModalOpen(true);
  };

  const handleSuccessLead = (projectName) => {
    // Optionally redirect to thank-you or keep inline
    // navigate(`/${project.slug}/thank-you`);
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 text-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Project Not Found</h1>
          <p className="text-gray-500 mt-2">The requested project landing page does not exist.</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 px-6 py-2.5 rounded-lg bg-blue-900 text-white font-bold text-xs uppercase"
          >
            Go to Project Directory
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col font-sans selection:bg-amber-500 selection:text-white pb-20 sm:pb-0">
      {/* Luxury Minimal Preloader with Project Logo */}
      <GSquarePreloader project={project} />

      {/* Header */}
      <GSquareHeader project={project} onOpenModal={handleOpenModal} />

      {/* Main Sections */}
      <main className="flex-1">
        <GSquareHero
          project={project}
          onOpenModal={handleOpenModal}
          onSuccessLead={handleSuccessLead}
        />
        <div className="reveal-on-scroll">
          <GSquareAbout project={project} onOpenModal={handleOpenModal} />
        </div>
        <div className="reveal-on-scroll">
          <GSquareHighlights project={project} onOpenModal={handleOpenModal} />
        </div>
        <div className="reveal-on-scroll">
          <GSquarePricing project={project} onOpenModal={handleOpenModal} />
        </div>
        <div className="reveal-on-scroll">
          <GSquareOffer project={project} onOpenModal={handleOpenModal} />
        </div>
        {/* Salient Features & Infrastructure - hidden as requested */}
        {/* <div className="reveal-on-scroll">
          <GSquareFeatures project={project} />
        </div> */}
        <div className="reveal-on-scroll">
          <GSquareAmenities project={project} onOpenModal={handleOpenModal} />
        </div>
        <div className="reveal-on-scroll">
          <GSquareWalkthrough project={project} onOpenModal={handleOpenModal} />
        </div>
        <div className="reveal-on-scroll">
          <GSquareGallery project={project} onOpenModal={handleOpenModal} />
        </div>
        <div className="reveal-on-scroll">
          <GSquareLocation project={project} onOpenModal={handleOpenModal} />
        </div>
        <div className="reveal-on-scroll">
          <GSquareTestimonials project={project} />
        </div>
        <div className="reveal-on-scroll">
          <GSquareContact
            project={project}
            onSuccessLead={handleSuccessLead}
          />
        </div>
      </main>

      {/* Footer */}
      <GSquareFooter project={project} onOpenModal={handleOpenModal} />

      {/* Point 17: Premium Floating WhatsApp Button */}
      <GSquareFloatingWhatsApp project={project} />

      {/* Mobile Sticky Floating CTA Bar */}
      <GSquareFloatingBar project={project} onOpenModal={handleOpenModal} />

      {/* Modal Popup */}
      <GSquareModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        project={project}
        initialAction={modalAction}
        onSuccessLead={handleSuccessLead}
      />
    </div>
  );
};

export default GSquareLandingPage;
