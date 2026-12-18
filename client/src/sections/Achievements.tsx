import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Sparkles, Building2 } from 'lucide-react';
import { AchievementData } from '../types';
import { SectionHeading } from '../components/SectionHeading';

interface AchievementsProps {
  achievements: AchievementData[];
}

export const Achievements: React.FC<AchievementsProps> = ({ achievements }) => {
  return (
    <section id="achievements" className="py-20 bg-surface/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Honors &amp; Recognition"
          title="Key Achievements"
          description="Competitive milestones, hackathons, and mathematical competitions."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={item._id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="glass-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between group hover:border-amber-500/40 hover:shadow-glow transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {index === 0 ? <Trophy className="w-6 h-6" /> : <Award className="w-6 h-6" />}
                  </div>
                  {item.year && (
                    <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-surface-light border border-border text-text-secondary">
                      {item.year}
                    </span>
                  )}
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
                  <Sparkles className="w-3 h-3" />
                  <span>{item.award}</span>
                </div>

                <h3 className="text-xl font-bold text-text-primary group-hover:text-amber-400 transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs font-semibold text-secondary flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{item.organization}</span>
                </p>

                {item.description && (
                  <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                    {item.description}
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
