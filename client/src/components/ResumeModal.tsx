import React, { useEffect } from 'react';
import { X, Eye } from 'lucide-react';
import {
  ProfileData,
  ProjectData,
  SkillData,
  InternshipData,
  EducationData,
  AchievementData,
  CertificationData,
} from '../types';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile?: ProfileData | null;
  education?: EducationData[];
  internships?: InternshipData[];
  projects?: ProjectData[];
  skills?: SkillData[];
  certifications?: CertificationData[];
  achievements?: AchievementData[];
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  profile,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const email = profile?.email || 'divyasriv2310@gmail.com';
  const linkedin = profile?.linkedin || 'https://www.linkedin.com/in/divyasri-vadivel';
  const github = profile?.github || 'https://github.com/Divya-sri7';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-border bg-surface shadow-2xl overflow-hidden select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header (View-Only, No Download) */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-surface-light/60 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="text-sm sm:text-base font-bold text-text-primary">
              Divya Sri V — Resume
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary/15 text-primary border border-primary/25">
              <Eye className="w-3 h-3" />
              View Only
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume viewer"
            className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-light transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Resume Sheet */}
        <div className="overflow-y-auto p-3 sm:p-8 bg-slate-950/50">
          <div
            className="mx-auto max-w-[800px] bg-white text-black rounded-lg shadow-xl px-6 py-7 sm:px-11 sm:py-9 space-y-4 leading-snug"
            style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}
          >
            {/* Header */}
            <header className="text-center pb-1">
              <h1 className="text-2xl sm:text-[28px] font-bold tracking-wide text-black">
                DIVYA SRI V
              </h1>
              <p className="text-xs sm:text-[13px] font-bold text-black mt-0.5">
                Flutter App Developer | AI Enthusiast
              </p>
              <p className="text-[11px] sm:text-xs text-slate-900 mt-1">
                7397079131 &loz; Manaparai, Tamil Nadu - 621302
              </p>
              <p className="text-[11px] sm:text-xs mt-0.5 text-blue-700">
                <a href={`mailto:${email}`} className="hover:underline">
                  {email}
                </a>
                <span className="text-slate-800"> &loz; </span>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  LinkedIn
                </a>
                <span className="text-slate-800"> &loz; </span>
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  GitHub
                </a>
                <span className="text-slate-800"> &loz; </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="hover:underline text-blue-700"
                >
                  Portfolio
                </button>
              </p>
            </header>

            {/* SUMMARY */}
            <section>
              <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wide border-b border-black pb-0.5 mb-1.5">
                SUMMARY
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-900 leading-relaxed">
                B.E. Computer Science and Engineering student with internship experience in Flutter and MERN Stack development. Skilled in
                mobile and web application development, data analytics. Interested in building innovative software solutions.
              </p>
            </section>

            {/* EDUCATION */}
            <section>
              <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wide border-b border-black pb-0.5 mb-1.5">
                EDUCATION
              </h2>
              <div className="space-y-1.5 text-[11px] sm:text-xs">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold">Dr. N.G.P. Institute of Technology, Coimbatore</span>
                    <span className="shrink-0">2024 &ndash; Present</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 italic">
                    <span>B.E. Computer Science and Engineering</span>
                    <span className="shrink-0">CGPA: 8.75/10</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold">Lakshmi Matric Hr. Sec. School, Manapparai</span>
                    <span className="shrink-0">2023 &ndash; 2024</span>
                  </div>
                  <p>HSC: 91.17%</p>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold">Lakshmi Matric Hr. Sec. School, Manapparai</span>
                    <span className="shrink-0">2021 &ndash; 2022</span>
                  </div>
                  <p>SSLC: 96.4%</p>
                </div>
              </div>
            </section>

            {/* TECHNICAL SKILLS */}
            <section>
              <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wide border-b border-black pb-0.5 mb-1.5">
                TECHNICAL SKILLS
              </h2>
              <div className="grid grid-cols-[115px_1fr] sm:grid-cols-[135px_1fr] gap-y-0.5 text-[11px] sm:text-xs">
                <span className="font-bold">Languages</span>
                <span>Java, JavaScript, Dart, HTML, CSS, SQL</span>
                <span className="font-bold">Frameworks</span>
                <span>Flutter, React.js, Node.js, Express.js</span>
                <span className="font-bold">Databases</span>
                <span>MySQL, Firebase, Supabase</span>
                <span className="font-bold">Tools</span>
                <span>Git, GitHub, Power BI, REST APIs, VS Code</span>
                <span className="font-bold">Core Concepts</span>
                <span>DSA, OOP, Full Stack Development, Data Analytics</span>
              </div>
            </section>

            {/* PROFESSIONAL EXPERIENCE */}
            <section>
              <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wide border-b border-black pb-0.5 mb-1.5">
                PROFESSIONAL EXPERIENCE
              </h2>
              <div className="space-y-2 text-[11px] sm:text-xs">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold">Flutter App Developer Intern</span>
                    <span className="shrink-0">June 29, 2026 &ndash; Present</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span>Terabite Global Solutions</span>
                    <span className="italic shrink-0">Bangalore, Karnataka</span>
                  </div>
                  <ul className="list-disc pl-5 mt-0.5 space-y-0.5">
                    <li>
                      Implementing cross-platform mobile applications using Flutter and Dart, integrating 4 key components: Firebase, REST
                      APIs, UI development, and application testing.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold">MERN Stack Developer Intern</span>
                    <span className="shrink-0">May 2026</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span>EtherInfotech</span>
                    <span className="italic shrink-0">Coimbatore, Tamil Nadu</span>
                  </div>
                  <ul className="list-disc pl-5 mt-0.5 space-y-0.5">
                    <li>
                      Executed a Daily Expense Tracker with 4 core operations: expense creation, editing, deletion, and categorization using
                      MongoDB, Express.js, React.js, and Node.js.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* PROJECTS */}
            <section>
              <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wide border-b border-black pb-0.5 mb-1.5">
                PROJECTS
              </h2>
              <div className="space-y-2 text-[11px] sm:text-xs">
                <div>
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <span className="font-bold">IoT-Based Automated Gardening System</span>
                    <span className="italic">NodeMCU, ESP8266, Blynk</span>
                  </div>
                  <ul className="list-disc pl-5 mt-0.5">
                    <li>
                      Engineered an IoT-based system monitoring 4 environmental parameters and automating irrigation when soil moisture falls
                      below 30%.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <span className="font-bold">AI-Powered Digital Leave Approval System</span>
                    <span className="italic">Flutter, Firebase, AI</span>
                  </div>
                  <ul className="list-disc pl-5 mt-0.5">
                    <li>
                      Architected an AI-powered leave management platform featuring attendance prediction, leave reason suggestions, chatbot,
                      and Firebase integration.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <span className="font-bold">Smart CGPA Calculator</span>
                    <span className="italic">HTML, Tailwind CSS, TypeScript, Supabase</span>
                  </div>
                  <ul className="list-disc pl-5 mt-0.5">
                    <li>
                      Designed a responsive academic platform supporting SGPA/CGPA calculation, semester tracking, student/staff
                      authentication, and performance analysis.
                    </li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <span className="font-bold">
                      Sales Analysis Dashboard (Microsoft Elevate Intern &mdash; Dec 2025 &ndash; Jan 2026)
                    </span>
                    <span className="italic">Power BI, Excel, DAX</span>
                  </div>
                  <ul className="list-disc pl-5 mt-0.5">
                    <li>
                      Constructed an interactive dashboard incorporating data cleaning, KPI tracking, DAX calculations, and regional sales
                      visualizations.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* ACHIEVEMENTS */}
            <section>
              <h2 className="text-xs sm:text-[13px] font-bold uppercase tracking-wide border-b border-black pb-0.5 mb-1.5">
                ACHIEVEMENTS
              </h2>
              <ul className="list-disc pl-5 space-y-1 text-[11px] sm:text-xs">
                <li>
                  <span className="font-bold">TNWISE 2026:</span> Special Mention Award and{' '}
                  <span className="font-bold">Rs.10,000 cash prize</span> for Smart Agriculture and Rural Innovation (TANCAM).
                </li>
                <li>
                  <span className="font-bold">BIT HACKATHON 2025:</span> Participated in Season 1 and Season 2;{' '}
                  <span className="font-bold">Ramanujan Mathematical Competition:</span> Cleared up to Level 3.
                </li>
                <li>
                  <span className="font-bold">NPTEL:</span> Cloud Computing (Elite + Silver, 76%) and Introduction to IoT (Elite + Silver, 75%).
                </li>
                <li>
                  <span className="font-bold">CERTIFICATIONS:</span> Deloitte Data Analytics Job Simulation, Microsoft Power BI, IIT Bombay Spoken Tutorial (HTML
                  87.50%, Python), ServiceNow Virtual Internship, and AI Traineeship.
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
