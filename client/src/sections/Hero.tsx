import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, Mail, ArrowRight, FileText, Sparkles, Terminal } from 'lucide-react';
import { ProfileData } from '../types';

interface HeroProps {
  profile?: ProfileData | null;
  onOpenResume?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, onOpenResume }) => {
  const linkedinUrl = profile?.linkedin || 'https://www.linkedin.com/in/divyasri-vadivel';
  const githubUrl = profile?.github || 'https://github.com/Divya-sri7';
  const emailUrl = profile?.email ? `mailto:${profile.email}` : 'mailto:divyasriv2310@gmail.com';

  const floatingBadges = [
    { label: 'Flutter', color: 'from-blue-500/20 to-cyan-500/20 text-cyan-400 border-cyan-500/30', top: '-top-4', left: 'left-6' },
    { label: 'React', color: 'from-cyan-500/20 to-blue-600/20 text-blue-400 border-blue-500/30', top: 'top-16', right: '-right-4' },
    { label: 'Firebase', color: 'from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30', bottom: 'bottom-24', left: '-left-6' },
    { label: 'AI', color: 'from-purple-500/20 to-indigo-500/20 text-purple-400 border-purple-500/30', bottom: '-bottom-3', right: 'right-12' },
    { label: 'IoT', color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30', top: 'top-1/2', right: '-right-8' },
  ];

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background radial ambient glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-primary/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Introduction & CTAs */}
          <div className="lg:col-span-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface-light border border-border text-primary shadow-sm mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent animate-spin-slow" />
              <span>Aspiring App Developer &amp; Software Developer</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-text-primary tracking-tight leading-[1.15]"
            >
              Hi, I&apos;m <br />
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Divya Sri V
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 text-lg font-medium text-primary/90"
            >
              B.E. Computer Science &amp; Engineering Student
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-3 text-base md:text-lg text-text-secondary max-w-xl leading-relaxed"
            >
              Passionate about building intelligent, user-focused applications and exploring the possibilities of AI, mobile development, and modern web technologies.
            </motion.p>

            {/* Call to Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                id="hero-view-projects-btn"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-primary text-white hover:bg-primary-hover shadow-glow transition-all duration-200"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                id="hero-view-resume-btn"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-surface border border-border text-text-primary hover:bg-surface-light hover:border-primary/40 transition-all duration-200"
              >
                <FileText className="w-4 h-4 text-primary" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                id="hero-contact-me-btn"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-surface-light/60 hover:bg-surface-light border border-transparent hover:border-border text-text-secondary hover:text-text-primary transition-all duration-200"
              >
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-8 flex items-center gap-4 pt-6 border-t border-border/60"
            >
              <span className="text-xs uppercase tracking-wider font-semibold text-text-secondary">
                Connect:
              </span>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-social-linkedin"
                aria-label="Divya Sri V LinkedIn"
                className="p-2.5 rounded-xl border border-border bg-surface hover:bg-primary/10 hover:border-primary/40 hover:text-primary text-text-secondary transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-social-github"
                aria-label="Divya Sri V GitHub"
                className="p-2.5 rounded-xl border border-border bg-surface hover:bg-primary/10 hover:border-primary/40 hover:text-primary text-text-secondary transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={emailUrl}
                id="hero-social-email"
                aria-label="Email Divya Sri V"
                className="p-2.5 rounded-xl border border-border bg-surface hover:bg-primary/10 hover:border-primary/40 hover:text-primary text-text-secondary transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Code Window Developer Visual + Floating Tech Chips */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              
              {/* Floating tech badges */}
              {floatingBadges.map((badge, idx) => (
                <motion.div
                  key={badge.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + idx * 0.1, duration: 0.4 }}
                  className={`absolute z-20 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold backdrop-blur-md border shadow-lg bg-surface/90 animate-float ${badge.color} ${badge.top || ''} ${badge.bottom || ''} ${badge.left || ''} ${badge.right || ''}`}
                  style={{ animationDelay: `${idx * 1.2}s` }}
                >
                  #{badge.label}
                </motion.div>
              ))}

              {/* Code window visual card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative rounded-2xl overflow-hidden border border-border bg-surface/90 shadow-2xl backdrop-blur-xl"
              >
                {/* Window header */}
                <div className="px-4 py-3 bg-surface-light border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-text-secondary">
                    <Terminal className="w-3.5 h-3.5 text-primary" />
                    <span>developer.config.ts</span>
                  </div>
                  <div className="w-10" />
                </div>

                {/* Window code content */}
                <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-text-secondary">
                  <p className="text-purple-400">const <span className="text-cyan-400">developer</span> = &#123;</p>
                  <p className="pl-4">name: <span className="text-emerald-400">&apos;Divya Sri V&apos;</span>,</p>
                  <p className="pl-4">education: <span className="text-emerald-400">&apos;B.E. CSE (2024–2028)&apos;</span>,</p>
                  <p className="pl-4">institution: <span className="text-emerald-400">&apos;Dr. NGP IT, Coimbatore&apos;</span>,</p>
                  <p className="pl-4">focus: [</p>
                  <p className="pl-8 text-amber-300">&apos;Mobile Apps&apos;,</p>
                  <p className="pl-8 text-amber-300">&apos;Full-Stack Development&apos;,</p>
                  <p className="pl-8 text-amber-300">&apos;AI &amp; IoT Systems&apos;</p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">currentInterests: &#123;</p>
                  <p className="pl-8">flutter: <span className="text-blue-400">true</span>,</p>
                  <p className="pl-8">machineLearning: <span className="text-blue-400">true</span>,</p>
                  <p className="pl-8">problemSolving: <span className="text-blue-400">true</span></p>
                  <p className="pl-4">&#125;,</p>
                  <p className="pl-4 text-secondary">readyToInnovate: () =&gt; <span className="text-emerald-400">&apos;Always&apos;</span></p>
                  <p className="text-purple-400">&#125;;</p>
                </div>

                {/* Status bar */}
                <div className="px-4 py-2 bg-surface-light/50 border-t border-border flex items-center justify-between text-[11px] font-mono text-text-secondary">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    Available for Placements &amp; Projects
                  </span>
                  <span>UTF-8</span>
                </div>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
