import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Building2 } from 'lucide-react';
import { CertificationData } from '../types';
import { SectionHeading } from '../components/SectionHeading';

interface CertificationsProps {
  certifications: CertificationData[];
}

export const Certifications: React.FC<CertificationsProps> = ({ certifications }) => {
  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Verified Credentials"
          title="Certifications &amp; Courses"
          description="Recognized credentials from premier technical institutes and industry leaders."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert._id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card p-6 rounded-2xl flex flex-col justify-between group hover:border-primary/40 hover:-translate-y-1 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                  {cert.score && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {cert.score}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-text-primary group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>

                {cert.organization && (
                  <p className="mt-1 text-xs font-semibold text-secondary flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{cert.organization}</span>
                  </p>
                )}

                {cert.description && (
                  <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                    {cert.description}
                  </p>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-xs text-text-secondary">
                <span className="flex items-center gap-1 text-primary">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Completion</span>
                </span>
                {cert.year && <span>{cert.year}</span>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
