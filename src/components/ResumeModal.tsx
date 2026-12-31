import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO, EDUCATION_DATA, SKILLS_DATA, INTERNSHIPS_DATA, PROJECTS_DATA, CERTIFICATIONS_DATA, ACHIEVEMENTS_DATA } from '../data/portfolioData';
import { X, Printer, Copy, Check, Mail, MapPin, Linkedin, Github, Phone } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const textContent = `
${PERSONAL_INFO.name}
${PERSONAL_INFO.title}
Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone} | Location: ${PERSONAL_INFO.location}
LinkedIn: ${PERSONAL_INFO.linkedin}
GitHub: ${PERSONAL_INFO.github}

PROFILE SUMMARY
${PERSONAL_INFO.aboutBio}

EDUCATION
${EDUCATION_DATA.map((e) => `- ${e.degree}, ${e.institution} (${e.period}) | ${e.scoreLabel}: ${e.score}`).join('\n')}

TECHNICAL SKILLS
- Programming & Core: C, Python, Data Structures, DBMS, Operating Systems, Computer Networks
- AI / ML & Tools: TensorFlow, Scikit-Learn, Computer Vision, Deep Learning, Google Cloud, Vertex AI, Git, GitHub, VS Code

INTERNSHIPS & EXPERIENCE
${INTERNSHIPS_DATA.map((i) => `
${i.role} - ${i.company} ${i.collaboration ? `(${i.collaboration})` : ''} [${i.period}]
Location: ${i.location}
${i.achievements.map((a) => `  * ${a}`).join('\n')}`).join('\n')}

FEATURED PROJECTS
${PROJECTS_DATA.map((p) => `
${p.title} (${p.category})
Technologies: ${p.technologies.join(', ')}
${p.description}
${p.extendedDetails.map((d) => `  * ${d}`).join('\n')}`).join('\n')}

LEADERSHIP & ACTIVITIES
${ACHIEVEMENTS_DATA.map((a) => `- ${a.title} (${a.category})`).join('\n')}

CERTIFICATIONS
${CERTIFICATIONS_DATA.map((c) => `- ${c.title} - ${c.issuer} (${c.year})${c.certificateId ? ` [ID: ${c.certificateId}]` : ''}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto print:p-0 print:bg-white"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl glass-panel-glow rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden bg-[#0a0f24] my-6 max-h-[92vh] flex flex-col print:max-h-none print:my-0 print:border-0 print:shadow-none print:rounded-none"
      >
        {/* Modal Top Bar */}
        <div className="p-4 sm:px-8 sm:py-5 border-b border-slate-800 flex items-center justify-between gap-4 bg-slate-950/80 print:hidden">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <h2 id="resume-modal-title" className="text-base sm:text-lg font-bold text-white uppercase tracking-wide">
              Official Curriculum Vitae
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
              <span>{copied ? 'COPIED' : 'COPY TEXT'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold text-white bg-blue-600 hover:bg-blue-500 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Printer size={13} />
              <span>PRINT / SAVE PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-2 cursor-pointer"
              aria-label="Close resume modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Resume Sheet Content (Printable styling) */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 flex-1 bg-white text-slate-900 selection:bg-blue-200 print:overflow-visible">
          {/* Header */}
          <div className="border-b-2 border-slate-900 pb-5">
            <h1 className="text-3xl font-extrabold tracking-tight uppercase text-slate-950">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm font-bold text-blue-700 tracking-wider uppercase mt-1">
              {PERSONAL_INFO.title}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-slate-600 font-mono">
              <span className="flex items-center gap-1">
                <Mail size={12} /> {PERSONAL_INFO.email}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Phone size={12} /> {PERSONAL_INFO.phone}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin size={12} /> {PERSONAL_INFO.location}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-y-1.5 gap-x-5 text-xs font-mono">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline flex items-center gap-1.5 break-all"
              >
                <Linkedin size={12} className="shrink-0" />
                <span>{PERSONAL_INFO.linkedin}</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline flex items-center gap-1.5 break-all"
              >
                <Github size={12} className="shrink-0" />
                <span>{PERSONAL_INFO.github}</span>
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-900 font-bold border-b border-slate-200 pb-1 mb-2">
              PROFESSIONAL SUMMARY
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {PERSONAL_INFO.aboutBio}
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-900 font-bold border-b border-slate-200 pb-1 mb-3">
              EDUCATION
            </h3>
            <div className="space-y-3">
              {EDUCATION_DATA.map((edu) => (
                <div key={edu.id} className="text-xs sm:text-sm">
                  <div className="flex justify-between items-baseline font-bold text-slate-900">
                    <span>{edu.degree} — {edu.institution}</span>
                    <span className="font-mono text-xs text-slate-600">{edu.period}</span>
                  </div>
                  <div className="text-xs text-slate-600 flex justify-between mt-0.5">
                    <span>{edu.field}</span>
                    <span className="font-semibold text-blue-800">{edu.scoreLabel}: {edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-900 font-bold border-b border-slate-200 pb-1 mb-3">
              TECHNICAL SKILLS
            </h3>
            <div className="space-y-1.5 text-xs sm:text-sm text-slate-700">
              <div>
                <span className="font-bold text-slate-900">Programming Languages & Core: </span>
                <span>C, Python, Data Structures, DBMS, Operating Systems, Computer Networks</span>
              </div>
              <div>
                <span className="font-bold text-slate-900">AI / ML & Cloud Tools: </span>
                <span>TensorFlow, Scikit-Learn, Computer Vision, Deep Learning, Google Cloud, Vertex AI, Git, GitHub, VS Code</span>
              </div>
            </div>
          </div>

          {/* Internships & Experience */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-900 font-bold border-b border-slate-200 pb-1 mb-3">
              INTERNSHIPS & INDUSTRIAL EXPERIENCE
            </h3>
            <div className="space-y-4">
              {INTERNSHIPS_DATA.map((intern) => (
                <div key={intern.id} className="text-xs sm:text-sm">
                  <div className="flex justify-between items-baseline font-bold text-slate-900">
                    <span>
                      {intern.role} — {intern.company}
                      {intern.collaboration && <span className="font-normal text-slate-600"> ({intern.collaboration})</span>}
                    </span>
                    <span className="font-mono text-xs text-slate-600">{intern.period} | {intern.location}</span>
                  </div>
                  <p className="text-xs text-slate-600 italic mt-0.5">{intern.description}</p>
                  <ul className="list-disc list-inside mt-2 space-y-1 text-xs text-slate-700">
                    {intern.achievements.map((ach, aIdx) => (
                      <li key={aIdx}>{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Projects */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-900 font-bold border-b border-slate-200 pb-1 mb-3">
              FEATURED PROJECTS
            </h3>
            <div className="space-y-4">
              {PROJECTS_DATA.map((proj) => (
                <div key={proj.id} className="text-xs sm:text-sm">
                  <div className="flex justify-between items-baseline font-bold text-slate-900">
                    <span>{proj.title}</span>
                    <span className="font-mono text-xs text-slate-500 font-normal">{proj.category}</span>
                  </div>
                  <p className="text-[11px] font-mono text-blue-700 mb-1">
                    Tech: {proj.technologies.join(' • ')}
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">{proj.description}</p>
                  <ul className="list-disc list-inside mt-1.5 space-y-0.5 text-xs text-slate-600">
                    {proj.extendedDetails.slice(0, 3).map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership & Activities */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-900 font-bold border-b border-slate-200 pb-1 mb-2.5">
              LEADERSHIP & ACTIVITIES
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {ACHIEVEMENTS_DATA.map((ach) => (
                <li key={ach.id}>
                  <span className="font-bold text-slate-900">{ach.title}</span>: {ach.description}
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-900 font-bold border-b border-slate-200 pb-1 mb-2.5">
              CERTIFICATIONS
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {CERTIFICATIONS_DATA.map((cert) => (
                <li key={cert.id} className="flex flex-wrap justify-between gap-x-4">
                  <span>
                    <span className="font-bold text-slate-900">{cert.title}</span> — {cert.issuer}
                    {cert.certificateId ? (
                      <span className="font-mono text-[11px] text-slate-500"> (ID: {cert.certificateId})</span>
                    ) : null}
                  </span>
                  <span className="font-mono text-slate-600">{cert.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
