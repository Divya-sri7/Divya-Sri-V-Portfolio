import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { InternshipData } from '../types';
import { SectionHeading } from '../components/SectionHeading';

interface ExperienceProps {
  internships: InternshipData[];
}

export const Experience: React.FC<ExperienceProps> = ({ internships }) => {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Work &amp; Internships"
          title="Practical Experience"
          description="Hands-on industry internships applying mobile engineering, full-stack development, and data visualization."
        />

        {/* Timeline Container */}
        <div className="relative border-l-2 border-border ml-4 sm:ml-8 md:ml-12 pl-6 sm:pl-8 space-y-12">
          {internships.map((internship, index) => (
            <motion.div
              key={internship._id || index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline marker node */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-7 h-7 rounded-full bg-surface border-2 border-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                <Briefcase className="w-3.5 h-3.5 text-primary group-hover:text-white" />
              </div>

              {/* Experience Card */}
              <div className="glass-card p-6 sm:p-7 rounded-2xl group-hover:border-primary/40 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-text-primary">
                      {internship.role}
                    </h3>
                    <p className="text-base font-semibold text-primary">
                      {internship.company}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-surface-light border border-border text-text-secondary">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      <span>{internship.duration}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-secondary/10 text-secondary border border-secondary/20">
                      {internship.mode}
                    </span>
                  </div>
                </div>

                {internship.location && (
                  <p className="text-xs text-text-secondary flex items-center gap-1 mb-4">
                    <MapPin className="w-3.5 h-3.5 text-text-secondary" />
                    <span>{internship.location}</span>
                  </p>
                )}

                {internship.project && (
                  <div className="mb-4 inline-block px-3 py-1 rounded-lg text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                    Project: {internship.project}
                  </div>
                )}

                {/* Responsibilities */}
                {internship.description && internship.description.length > 0 && (
                  <ul className="space-y-2 mt-3">
                    {internship.description.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-text-secondary leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Technologies */}
                {internship.technologies && internship.technologies.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-border flex flex-wrap gap-2">
                    {internship.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-surface-light border border-border text-text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
