import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProjectBySlug, projectsData } from '../data/projectsData';
import { CheckCircle2, Download, ArrowLeft, Phone, MessageCircle } from 'lucide-react';

const ProjectThankYou = () => {
  const { projectSlug } = useParams();
  const project = getProjectBySlug(projectSlug) || projectsData['artistic-enclave'];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 font-sans">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-200 text-center space-y-6">
        
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 size={44} />
        </div>

        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Enquiry Received
          </span>
          <h1 className="text-2xl font-black text-gray-900 mt-3">
            Thank You!
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
            Your enquiry for <strong>{project.name}</strong> has been received successfully. Our Property Advisor will connect with you within 15 minutes.
          </p>
        </div>

        {/* Brochure Download */}
        {project.assets.brochure && (
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-left">
            <div className="text-xs font-bold text-gray-900">Official Project Brochure</div>
            <div className="text-[11px] text-gray-600 mt-0.5">Includes layout plan, pricing sheet, and full amenity details.</div>
            <a
              href={project.assets.brochure}
              download
              className="mt-3 w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white flex items-center justify-center gap-2 shadow-xs transition-all"
              style={{ backgroundColor: project.theme.accent }}
            >
              <Download size={14} />
              <span>Download PDF Brochure</span>
            </a>
          </div>
        )}

        {/* Instant Assistance */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <a
            href={`tel:${project.phone}`}
            className="flex-1 py-2.5 px-3 rounded-xl border border-gray-300 text-gray-800 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-gray-50 transition-colors"
          >
            <Phone size={14} className="text-amber-500" />
            <span>Call Now</span>
          </a>

          <a
            href={`https://wa.me/${project.whatsapp}?text=${encodeURIComponent(
              `Hi, I have submitted an enquiry for ${project.name}. Please connect with me.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
          >
            <MessageCircle size={14} />
            <span>WhatsApp</span>
          </a>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <Link
            to={`/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to {project.name} Landing Page</span>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ProjectThankYou;
