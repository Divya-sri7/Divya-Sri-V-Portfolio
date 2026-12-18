import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code,
  Terminal,
  Coffee,
  Palette,
  Atom,
  Layers,
  Smartphone,
  Database,
  Server,
  BarChart2,
  PieChart,
  TrendingUp,
  Cpu,
  Zap,
  Award,
  Users,
  CheckCircle2,
  Clock,
  Compass,
  MessageSquare,
} from 'lucide-react';
import { SkillData } from '../types';
import { SectionHeading } from '../components/SectionHeading';

interface SkillsProps {
  skills: SkillData[];
}

export const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Programming',
    'Web Development',
    'Mobile Development',
    'Database',
    'Data & Analytics',
    'Computer Science',
    'Soft Skills',
  ];

  // Helper to resolve an icon component by name or fallback
  const getIcon = (name: string) => {
    const map: Record<string, any> = {
      Java: Coffee,
      JavaScript: Code,
      'React.js': Atom,
      'Express.js': Server,
      'Node.js': Terminal,
      HTML: Code,
      CSS: Palette,
      'Full Stack': Layers,
      Flutter: Smartphone,
      MySQL: Database,
      MongoDB: Server,
      Firebase: Database,
      'Data Analytics': BarChart2,
      'Power BI': PieChart,
      DAX: TrendingUp,
      'Data Structures and Algorithms': Cpu,
      'Quick Learner': Zap,
      Leadership: Award,
      Teamwork: Users,
      'Problem Solving': CheckCircle2,
      'Time Management': Clock,
      Adaptability: Compass,
      Communication: MessageSquare,
    };

    if (map[name]) {
      const Comp = map[name];
      return <Comp className="w-5 h-5" />;
    }
    return <Code className="w-5 h-5" />;
  };

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Technical Competencies"
          title="Skills &amp; Technologies"
          description="A breakdown of programming languages, tools, frameworks, and foundational competencies."
        />

        {/* Category Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-glow'
                  : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-surface-light border border-border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <AnimatePresence>
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill._id || skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-4 rounded-xl flex items-center gap-3.5 group hover:border-primary/40 hover:-translate-y-1 transition-all"
              >
                <div className="p-2.5 rounded-lg bg-surface-light text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                  {getIcon(skill.name)}
                </div>
                <div className="overflow-hidden">
                  <h4 className="font-semibold text-sm text-text-primary truncate">
                    {skill.name}
                  </h4>
                  <span className="text-[11px] text-text-secondary block truncate">
                    {skill.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
