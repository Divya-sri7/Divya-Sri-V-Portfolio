import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowUpRight, FolderGit2 } from 'lucide-react';
import { ProjectData } from '../types';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectModal } from '../components/ProjectModal';

interface ProjectsProps {
  projects: ProjectData[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState<ProjectData | null>(null);

  const categories = ['All', 'AI', 'Mobile', 'Web', 'IoT', 'Data Analytics'];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.description.toLowerCase().includes(search.toLowerCase()) ||
      project.technologies.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-20 bg-surface/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Featured Portfolio Work"
          title="Engineered Projects"
          description="Explore real applications spanning AI systems, Mobile applications, IoT automation, and Data Analytics dashboards."
        />

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Category Tabs */}
          <div className="flex items-center flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-glow'
                    : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-surface-light border border-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects or tech..."
              id="projects-search-input"
              className="w-full pl-10 pr-4 py-2 rounded-xl text-sm bg-surface border border-border text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center glass-card rounded-2xl max-w-md mx-auto">
            <FolderGit2 className="w-12 h-12 text-text-secondary mx-auto mb-3 opacity-50" />
            <h4 className="text-lg font-bold text-text-primary">No projects found</h4>
            <p className="text-sm text-text-secondary mt-1">
              Try adjusting your search criteria or category filter.
            </p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project._id || project.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setActiveModalProject(project)}
                  className="glass-card rounded-2xl overflow-hidden cursor-pointer group flex flex-col justify-between p-6 sm:p-7 hover:border-primary/50 hover:shadow-glow transition-all"
                >
                  <div>
                    {/* Header: Category Badge and Arrow icon */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                        {project.category}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-surface-light flex items-center justify-center text-text-secondary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-text-primary group-hover:text-primary transition-colors duration-200">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-3 text-sm sm:text-base text-text-secondary line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features Snippet */}
                    {project.features && project.features.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.features.slice(0, 3).map((f, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-medium text-text-secondary bg-surface-light/60 px-2.5 py-1 rounded-md"
                          >
                            ✓ {f}
                          </span>
                        ))}
                        {project.features.length > 3 && (
                          <span className="text-[11px] font-medium text-primary px-2 py-1">
                            +{project.features.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Tech stack pills */}
                  <div className="mt-6 pt-5 border-t border-border flex flex-wrap items-center gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-surface-light border border-border text-text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Modal for project full view */}
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      </div>
    </section>
  );
};
