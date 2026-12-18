import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import {
  ProfileData,
  ProjectData,
  SkillData,
  InternshipData,
  EducationData,
  AchievementData,
  CertificationData,
} from '../types';
import { Navbar } from '../components/Navbar';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Skills } from '../sections/Skills';
import { Projects } from '../sections/Projects';
import { Experience } from '../sections/Experience';
import { Achievements } from '../sections/Achievements';
import { Certifications } from '../sections/Certifications';
import { Education } from '../sections/Education';
import { ResumeCTA } from '../sections/ResumeCTA';
import { Contact } from '../sections/Contact';
import { Footer } from '../components/Footer';
import { ScrollToTop } from '../components/ScrollToTop';
import { ResumeModal } from '../components/ResumeModal';
import { Loader2 } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [skills, setSkills] = useState<SkillData[]>([]);
  const [internships, setInternships] = useState<InternshipData[]>([]);
  const [education, setEducation] = useState<EducationData[]>([]);
  const [achievements, setAchievements] = useState<AchievementData[]>([]);
  const [certifications, setCertifications] = useState<CertificationData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          profileRes,
          projectsRes,
          skillsRes,
          internshipsRes,
          educationRes,
          achievementsRes,
          certificationsRes,
        ] = await Promise.all([
          api.getProfile().catch(() => ({ profile: null as any })),
          api.getProjects().catch(() => ({ projects: [] })),
          api.getSkills().catch(() => ({ skills: [] })),
          api.getInternships().catch(() => ({ internships: [] })),
          api.getEducation().catch(() => ({ education: [] })),
          api.getAchievements().catch(() => ({ achievements: [] })),
          api.getCertifications().catch(() => ({ certifications: [] })),
        ]);

        if (profileRes.profile) setProfile(profileRes.profile);
        setProjects(projectsRes.projects || []);
        setSkills(skillsRes.skills || []);
        setInternships(internshipsRes.internships || []);
        setEducation(educationRes.education || []);
        setAchievements(achievementsRes.achievements || []);
        setCertifications(certificationsRes.certifications || []);
      } catch (err) {
        console.error('Failed to load portfolio details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-text-primary gap-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white text-2xl font-bold font-mono shadow-glow animate-pulse">
            D
          </div>
          <Loader2 className="w-8 h-8 text-secondary animate-spin absolute -bottom-2 -right-2" />
        </div>
        <p className="text-sm font-medium text-text-secondary animate-pulse">
          Loading Divya Sri V Portfolio...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col selection:bg-primary selection:text-white">
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main className="flex-grow">
        <Hero profile={profile} onOpenResume={() => setResumeOpen(true)} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Experience internships={internships} />
        <Achievements achievements={achievements} />
        <Certifications certifications={certifications} />
        <Education education={education} />
        <ResumeCTA onOpenResume={() => setResumeOpen(true)} linkedinUrl={profile?.linkedin} />
        <Contact profile={profile} />
      </main>
      <Footer
        email={profile?.email}
        linkedin={profile?.linkedin}
        github={profile?.github}
      />
      <ScrollToTop />
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        profile={profile}
        education={education}
        internships={internships}
        projects={projects}
        skills={skills}
        certifications={certifications}
        achievements={achievements}
      />
    </div>
  );
};
