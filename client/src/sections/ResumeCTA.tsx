import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Linkedin, Sparkles } from 'lucide-react';

interface ResumeCTAProps {
  onOpenResume?: () => void;
  linkedinUrl?: string;
}

export const ResumeCTA: React.FC<ResumeCTAProps> = ({
  onOpenResume,
  linkedinUrl = 'https://www.linkedin.com/in/divyasri-vadivel',
}) => {
  return (
    <section className="py-16 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl p-8 sm:p-12 overflow-hidden border border-primary/30 bg-gradient-to-r from-primary/10 via-surface to-secondary/10 shadow-glow text-center"
        >
          {/* Decorative ambient elements */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Resume &amp; Qualifications</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary tracking-tight">
              Want to know more about my work?
            </h2>

            <p className="mt-4 text-base sm:text-lg text-text-secondary leading-relaxed">
              View my updated resume for detailed academic coursework, engineering projects, and technical skills or connect on LinkedIn.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenResume}
                id="cta-view-resume-btn"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-primary text-white hover:bg-primary-hover shadow-glow transition-all duration-200"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </button>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="cta-view-linkedin-btn"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold bg-surface border border-border text-text-primary hover:bg-surface-light hover:border-primary/40 transition-all duration-200"
              >
                <Linkedin className="w-4 h-4 text-blue-400" />
                <span>View LinkedIn</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
