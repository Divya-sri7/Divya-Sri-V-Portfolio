import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FooterProps {
  email?: string;
  linkedin?: string;
  github?: string;
}

export const Footer: React.FC<FooterProps> = ({
  email = 'divyasriv2310@gmail.com',
  linkedin = 'https://www.linkedin.com/in/divyasri-vadivel',
  github = 'https://github.com/Divya-sri7',
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/50 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Subtitle */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-text-primary tracking-tight">
              Divya Sri V
            </h3>
            <p className="text-xs sm:text-sm text-text-secondary mt-1">
              B.E. Computer Science &amp; Engineering Student | Aspiring App Developer
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl border border-border bg-surface text-text-secondary hover:text-primary hover:border-primary/40 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl border border-border bg-surface text-text-secondary hover:text-primary hover:border-primary/40 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${email}`}
              aria-label="Email"
              className="p-2.5 rounded-xl border border-border bg-surface text-text-secondary hover:text-primary hover:border-primary/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-8 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-secondary">
          <p>© {currentYear} Divya Sri V. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#home" className="hover:text-primary transition-colors">
              Back to Top
            </a>
            <span>•</span>
            <Link to="/admin/dashboard" className="hover:text-primary transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
