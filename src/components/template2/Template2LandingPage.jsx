import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProjectBySlug, projectsData } from '../../data/projectsData';
import { captureTrackingParams } from '../../utils/submitLead';
import { injectProjectGtm } from '../../utils/gtm';

// Template 2 Styles
import './template2.css';

// Template 2 Components (Everbloom / Radiance Luxury Architecture)
import Navbar from './Navbar';
import Hero from './Hero';
import AboutUs from './AboutUs';
import ProjectHighlights from './ProjectHighlights';
import PricingTable from './PricingTable';
import PartnerBadges from './PartnerBadges';
import Rooms from './Rooms';
import AmenitiesIconGrid from './AmenitiesIconGrid';
import LocationHighlights from './LocationHighlights';
import Gallery from './Gallery';
import Testimonials from './Testimonials';
import EnquirySection from './EnquirySection';

const Template2LandingPage = ({ forcedSlug, project: directProject }) => {
  const params = useParams();
  const slug = forcedSlug || params.projectSlug || 'artistic-enclave';
  const project = directProject || getProjectBySlug(slug) || projectsData['artistic-enclave'];

  useEffect(() => {
    captureTrackingParams();
    if (project) {
      injectProjectGtm(project.gtmId);
      document.title = `${project.name} | ${project.approval || "DTCP Approved"} Plots in ${project.city}`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', `${project.name} - ${project.heroDesc} Starting from ${project.startingPrice}`);
      }
    }

    // Intersection Observer for scroll animations (Everbloom fade up)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    const animatedElements = document.querySelectorAll('.template2-root .animate-fade-up');
    animatedElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [project]);

  // Dynamic Brand Colors matching project identity (Two Blues from Logo or Project Theme)
  const brandNavy = project?.theme?.primary || '#0C2340';
  const brandBlue = project?.theme?.accent || '#0284c7';
  const brandTint = project?.theme?.surface || '#f0f7ff';

  return (
    <div 
      className="template2-root min-h-screen bg-white"
      style={{
        '--t2-brand-navy': brandNavy,
        '--t2-brand-blue': brandBlue,
        '--t2-brand-color': brandBlue,
        '--t2-brand-dark': brandNavy,
        '--t2-brand-tint': brandTint,
        '--t2-navy': brandNavy,
        '--t2-blue': brandBlue
      }}
    >
      <Navbar project={project} />
      <main>
        <Hero project={project} />
        <AboutUs project={project} />
        <ProjectHighlights project={project} />
        {['blue-hills', 'artistic-enclave', 'vaigai-crest', 'tvs'].includes(project?.slug) && (
          <PartnerBadges />
        )}
        <PricingTable project={project} />
        <Rooms project={project} />
        <AmenitiesIconGrid project={project} />
        <LocationHighlights project={project} />
        <Gallery project={project} />
        <Testimonials project={project} />
        <EnquirySection project={project} />
      </main>
    </div>
  );
};

export default Template2LandingPage;
