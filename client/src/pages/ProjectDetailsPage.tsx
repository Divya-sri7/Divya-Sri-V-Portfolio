import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { ProjectData } from '../types';
import { ArrowLeft, ExternalLink, Github, CheckCircle2, AlertCircle, Lightbulb, Sparkles, Loader2 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const ProjectDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<ProjectData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      if (!slug) return;
      try {
        setLoading(true);
        const data = await api.getProjectBySlug(slug);
        setProject(data.project);
      } catch (err) {
        setError((err as Error).message || 'Project not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-text-primary gap-4">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <p className="text-sm text-text-secondary">Loading project details...</p>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-text-primary p-4">
        <h2 className="text-2xl font-bold mb-2">Project Not Found</h2>
        <p className="text-text-secondary mb-6">{error || "The project you're looking for does not exist."}</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-hover shadow-glow"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col">
      <Navbar />
      <main className="flex-grow pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-primary mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all projects</span>
          </Link>

          {/* Header */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{project.category}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-text-primary tracking-tight">
              {project.title}
            </h1>
          </div>

          {/* Banner */}
          {project.image ? (
            <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-border mb-10 bg-black/20">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-full h-44 rounded-2xl bg-gradient-to-r from-primary/15 via-surface to-secondary/15 border border-border flex items-center justify-center p-8 text-center mb-10">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                  Engineering Project
                </span>
                <h3 className="text-xl font-bold text-text-primary mt-1">
                  {project.title}
                </h3>
              </div>
            </div>
          )}

          {/* Description */}
          <div className="glass-card p-6 sm:p-8 rounded-2xl mb-8">
            <h2 className="text-lg font-bold text-text-primary mb-3">Overview</h2>
            <p className="text-text-secondary text-base sm:text-lg leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Technologies */}
          <div className="glass-card p-6 sm:p-8 rounded-2xl mb-8">
            <h2 className="text-lg font-bold text-text-primary mb-4">Technologies &amp; Tools</h2>
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium bg-surface-light border border-border text-text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Features */}
          {project.features && project.features.length > 0 && (
            <div className="glass-card p-6 sm:p-8 rounded-2xl mb-8">
              <h2 className="text-lg font-bold text-text-primary mb-4">Key Features &amp; Modules</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-light/40 border border-border text-sm text-text-primary"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Challenges & Solution */}
          {(project.challenges || project.solution) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {project.challenges && (
                <div className="p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-sm uppercase tracking-wider mb-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>Technical Challenge</span>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {project.challenges}
                  </p>
                </div>
              )}
              {project.solution && (
                <div className="p-6 rounded-2xl border border-secondary/20 bg-secondary/5">
                  <div className="flex items-center gap-2 text-secondary font-bold text-sm uppercase tracking-wider mb-2">
                    <Lightbulb className="w-4 h-4" />
                    <span>Engineering Solution</span>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Links */}
          {(project.githubUrl || project.liveUrl) && (
            <div className="flex items-center gap-4 flex-wrap pt-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-surface border border-border hover:bg-surface-light text-text-primary transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-primary text-white hover:bg-primary-hover shadow-glow transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live Demo</span>
                </a>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};
