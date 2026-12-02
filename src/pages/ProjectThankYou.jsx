import React from 'react';
import { useParams } from 'react-router-dom';
import { getProjectBySlug, projectsData } from '../data/projectsData';
import { CheckCircle2, Download, Phone, MessageCircle } from 'lucide-react';

const ProjectThankYou = ({ forcedSlug }) => {
  const { projectSlug } = useParams();
  const project = getProjectBySlug(forcedSlug || projectSlug) || projectsData['artistic-enclave'];
  const accent = project?.theme?.accent || '#0284c7';
  const primary = project?.theme?.primary || '#0C2340';

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 font-sans"
      style={{ background: `linear-gradient(135deg, ${project?.theme?.surface || '#f8fafc'} 0%, #ffffff 100%)` }}
    >
      <div className="max-w-lg w-full bg-white rounded-3xl shadow-[0_24px_60px_rgba(12,35,64,0.12)] p-7 sm:p-10 border border-gray-100 text-center space-y-6">

        {/* Project Logo */}
        {project?.assets?.logo && (
          <div className="flex justify-center pb-2 border-b border-gray-100">
            <img
              src={project.assets.logo}
              alt={project.name}
              className="h-12 sm:h-14 object-contain"
            />
          </div>
        )}

        {/* Success Icon */}
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-inner"
          style={{ backgroundColor: '#ecfdf5', color: '#059669' }}
        >
          <CheckCircle2 size={42} strokeWidth={2.2} />
        </div>

        {/* Heading & Copy */}
        <div className="space-y-2">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-700 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
            Enquiry Received
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight pt-1" style={{ color: primary }}>
            Thank You!
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed max-w-sm mx-auto">
            Your enquiry for <strong style={{ color: primary }}>{project.name}</strong> has been received successfully. Our Property Advisor will connect with you shortly.
          </p>
        </div>

        {/* Official Project Brochure Card */}
        {project?.assets?.brochure && (
          <div
            className="p-5 rounded-2xl text-left border"
            style={{
              backgroundColor: project?.theme?.surface || '#f8fafc',
              borderColor: project?.theme?.borderLine || '#e2e8f0'
            }}
          >
            <div className="text-sm font-bold" style={{ color: primary }}>Official Project Brochure</div>
            <div className="text-xs text-gray-600 mt-0.5">
              Includes layout plan, plot dimensions, pricing sheet, and full amenity details.
            </div>
            <a
              href={project.assets.brochure}
              download
              className="mt-4 w-full py-3.5 px-5 rounded-xl font-bold text-xs uppercase tracking-widest text-white flex items-center justify-center gap-2.5 shadow-md hover:opacity-95 hover:-translate-y-0.5 transition-all duration-200"
              style={{ backgroundColor: accent }}
            >
              <Download size={16} />
              <span>Download PDF Brochure</span>
            </a>
          </div>
        )}

        {/* Direct Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <a
            href={`tel:${project.phone}`}
            className="py-3.5 px-4 rounded-xl border-2 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-gray-50 transition-all duration-200 shadow-xs"
            style={{ borderColor: primary, color: primary }}
          >
            <Phone size={15} />
            <span>Call Now</span>
          </a>

          <a
            href={`https://wa.me/${project.whatsapp}?text=${encodeURIComponent(
              `Hi, I have submitted an enquiry for ${project.name}. Please connect with me.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="py-3.5 px-4 rounded-xl bg-[#10b981] hover:bg-[#059669] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-200 shadow-md"
          >
            <MessageCircle size={15} />
            <span>WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};

export default ProjectThankYou;
