import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, AlertCircle, Lightbulb, Sparkles } from 'lucide-react';
import { ProjectData } from '../types';

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-background/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto"
        >
          {/* Header */}
          <div className="p-6 border-b border-border flex items-start justify-between gap-4 bg-surface-light/40">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{project.category}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-text-primary">
                {project.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-xl text-text-secondary hover:text-text-primary hover:bg-surface border border-border transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto space-y-6">
            {/* Project Image Banner or Minimal Aesthetic Banner */}
            {project.image ? (
              <div className="w-full h-64 rounded-xl overflow-hidden border border-border bg-black/20">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-full h-36 rounded-xl bg-gradient-to-r from-primary/10 via-surface-light to-secondary/10 border border-border flex items-center justify-center p-6 text-center">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                    Category: {project.category}
                  </span>
                  <p className="text-sm text-text-secondary">
                    Architected &amp; Developed by Divya Sri V
                  </p>
                </div>
              </div>
            )}

            {/* Description */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-text-secondary mb-2">
                Description
              </h4>
              <p className="text-text-primary leading-relaxed text-base">
                {project.description}
              </p>
            </div>

            {/* Technologies */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-text-secondary mb-2.5">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-surface-light border border-border text-text-primary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-text-secondary mb-3">
                  Key Features &amp; Modules
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-light/40 border border-border/60 text-sm text-text-primary"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Challenges & Solution if present */}
            {(project.challenges || project.solution) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {project.challenges && (
                  <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
                    <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs uppercase tracking-wider mb-2">
                      <AlertCircle className="w-4 h-4" />
                      <span>Engineering Challenge</span>
                    </div>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {project.challenges}
                    </p>
                  </div>
                )}
                {project.solution && (
                  <div className="p-4 rounded-xl border border-secondary/20 bg-secondary/5">
                    <div className="flex items-center gap-2 text-secondary font-semibold text-xs uppercase tracking-wider mb-2">
                      <Lightbulb className="w-4 h-4" />
                      <span>Implemented Solution</span>
                    </div>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer Action Links */}
          <div className="p-6 border-t border-border bg-surface-light/30 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-surface border border-border hover:bg-surface-light text-text-primary transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-primary text-white hover:bg-primary-hover shadow-glow transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Project Demo</span>
                </a>
              ) : null}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-surface-light hover:bg-border text-text-secondary hover:text-text-primary transition-colors ml-auto"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
