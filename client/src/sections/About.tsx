import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Briefcase, Award, Trophy, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { ProfileData } from '../types';
import { SectionHeading } from '../components/SectionHeading';

interface AboutProps {
  profile?: ProfileData | null;
}

export const About: React.FC<AboutProps> = ({ profile }) => {
  const summaryText =
    profile?.summary ||
    'I’m Divya Sri V, a B.E. Computer Science and Engineering student and aspiring App Developer with a strong passion for technology and innovation. I am interested in software development, artificial intelligence, and problem-solving, with hands-on experience gained through academic projects and internships. I am eager to learn new technologies, contribute effectively to dynamic teams, and continuously grow while creating meaningful solutions and making a positive impact in the tech industry.';

  const stats = [
    { label: 'Projects', value: '4+', icon: FolderGit2, color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' },
    { label: 'Internships', value: '3', icon: Briefcase, color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' },
    { label: 'Certifications', value: '5', icon: Award, color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
    { label: 'Achievements', value: '3', icon: Trophy, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
  ];

  return (
    <section id="about" className="py-20 bg-surface/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="About Me"
          title="Engineering Solutions with Curiosity &amp; Purpose"
          description="A glimpse into my background, academic path, and passion for software craftsmanship."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Description & Current Status */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card p-6 md:p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <span>Professional Overview</span>
              </h3>
              <p className="text-text-secondary leading-relaxed text-base md:text-lg">
                {summaryText}
              </p>
            </div>

            {/* "Currently" Pursuit Card */}
            <div className="p-6 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5 backdrop-blur-md">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Current Focus
                  </span>
                  <h4 className="text-lg font-bold text-text-primary mt-1">
                    Pursuing B.E. in Computer Science and Engineering (2024–2028)
                  </h4>
                  <p className="text-sm text-text-secondary mt-1 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-secondary" />
                    <span>Dr. N.G.P Institute of Technology, Coimbatore</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Key Statistics Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + idx * 0.1 }}
                  className="glass-card p-6 rounded-2xl flex flex-col justify-between"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border mb-4 ${stat.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-3xl md:text-4xl font-extrabold text-text-primary">
                      {stat.value}
                    </div>
                    <div className="text-sm font-medium text-text-secondary mt-1">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
