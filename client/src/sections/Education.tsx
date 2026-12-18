import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { EducationData } from '../types';
import { SectionHeading } from '../components/SectionHeading';

interface EducationProps {
  education: EducationData[];
}

export const Education: React.FC<EducationProps> = ({ education }) => {
  return (
    <section id="education" className="py-20 bg-surface/30 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Academic Background"
          title="Education"
          description="Consistent academic excellence spanning foundational schooling through engineering degree."
        />

        <div className="relative border-l-2 border-border ml-4 sm:ml-8 md:ml-12 pl-6 sm:pl-8 space-y-10">
          {education.map((item, index) => (
            <motion.div
              key={item._id || index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-7 h-7 rounded-full bg-surface border-2 border-secondary flex items-center justify-center group-hover:scale-110 group-hover:bg-secondary transition-all duration-300">
                <GraduationCap className="w-3.5 h-3.5 text-secondary group-hover:text-black" />
              </div>

              {/* Card */}
              <div className="glass-card p-6 rounded-2xl group-hover:border-secondary/40 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold text-text-primary">
                    {item.institution}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-surface-light border border-border text-text-secondary self-start sm:self-auto">
                    <Calendar className="w-3.5 h-3.5 text-secondary" />
                    <span>{item.year}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3 flex-wrap mt-1">
                  <p className="text-base font-semibold text-primary">
                    {item.degree}
                  </p>
                  {item.score && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <Award className="w-3 h-3" />
                      <span>Score: {item.score}</span>
                    </span>
                  )}
                </div>

                {item.location && (
                  <p className="text-xs text-text-secondary flex items-center gap-1.5 mt-3">
                    <MapPin className="w-3.5 h-3.5 text-secondary" />
                    <span>{item.location}</span>
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
