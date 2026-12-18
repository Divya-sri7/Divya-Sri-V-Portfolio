import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import {
  ProfileData,
  ProjectData,
  SkillData,
  InternshipData,
  EducationData,
  AchievementData,
  CertificationData,
  ContactMessageData,
} from '../../types';
import {
  LayoutDashboard,
  User,
  FolderGit2,
  Cpu,
  Briefcase,
  GraduationCap,
  Trophy,
  Award,
  FileDown,
  MessageSquare,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Upload,
  Eye,
  RefreshCw,
  Search,
} from 'lucide-react';
import { ThemeToggle } from '../../components/ThemeToggle';

type ActiveTab =
  | 'overview'
  | 'profile'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'education'
  | 'achievements'
  | 'certifications'
  | 'resume'
  | 'messages';

export const AdminDashboard: React.FC = () => {
  const { isAuthenticated, isLoading, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [loading, setLoading] = useState<boolean>(true);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Data states
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [skills, setSkills] = useState<SkillData[]>([]);
  const [internships, setInternships] = useState<InternshipData[]>([]);
  const [education, setEducation] = useState<EducationData[]>([]);
  const [achievements, setAchievements] = useState<AchievementData[]>([]);
  const [certifications, setCertifications] = useState<CertificationData[]>([]);
  const [messages, setMessages] = useState<ContactMessageData[]>([]);

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');

  // Modals state
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Partial<ProjectData> | null>(null);

  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Partial<SkillData> | null>(null);

  const [internshipModalOpen, setInternshipModalOpen] = useState(false);
  const [editingInternship, setEditingInternship] = useState<Partial<InternshipData> | null>(null);

  const [educationModalOpen, setEducationModalOpen] = useState(false);
  const [editingEducation, setEditingEducation] = useState<Partial<EducationData> | null>(null);

  const [achievementModalOpen, setAchievementModalOpen] = useState(false);
  const [editingAchievement, setEditingAchievement] = useState<Partial<AchievementData> | null>(null);

  const [certModalOpen, setCertModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<Partial<CertificationData> | null>(null);

  const [viewMessageModal, setViewMessageModal] = useState<ContactMessageData | null>(null);
  const [resumeUploading, setResumeUploading] = useState(false);

  // Authentication check
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, isLoading, navigate]);

  // Load all data
  const loadAllData = async () => {
    try {
      setLoading(true);
      const [
        profileRes,
        projectsRes,
        skillsRes,
        internshipsRes,
        educationRes,
        achievementsRes,
        certificationsRes,
        messagesRes,
      ] = await Promise.all([
        api.getProfile().catch(() => ({ profile: null as any })),
        api.getProjects().catch(() => ({ projects: [] })),
        api.getSkills().catch(() => ({ skills: [] })),
        api.getInternships().catch(() => ({ internships: [] })),
        api.getEducation().catch(() => ({ education: [] })),
        api.getAchievements().catch(() => ({ achievements: [] })),
        api.getCertifications().catch(() => ({ certifications: [] })),
        api.getContactMessages().catch(() => ({ messages: [] })),
      ]);

      if (profileRes.profile) setProfile(profileRes.profile);
      setProjects(projectsRes.projects || []);
      setSkills(skillsRes.skills || []);
      setInternships(internshipsRes.internships || []);
      setEducation(educationRes.education || []);
      setAchievements(achievementsRes.achievements || []);
      setCertifications(certificationsRes.certifications || []);
      setMessages(messagesRes.messages || []);
    } catch (err) {
      setFeedback({ type: 'error', message: 'Failed to load portfolio management data' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated]);

  const showToast = (type: 'success' | 'error', message: string) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 4000);
  };

  // --- Profile Handler ---
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    try {
      const res = await api.updateProfile(profile);
      setProfile(res.profile);
      showToast('success', 'Profile updated successfully!');
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  // --- Project Handlers ---
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    try {
      if (editingProject._id) {
        await api.updateProject(editingProject._id, editingProject);
        showToast('success', 'Project updated successfully!');
      } else {
        await api.createProject(editingProject);
        showToast('success', 'Project created successfully!');
      }
      setProjectModalOpen(false);
      setEditingProject(null);
      const res = await api.getProjects();
      setProjects(res.projects);
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await api.deleteProject(id);
      showToast('success', 'Project deleted successfully!');
      setProjects(projects.filter((p) => p._id !== id));
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  // --- Skill Handlers ---
  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill) return;
    try {
      if (editingSkill._id) {
        await api.updateSkill(editingSkill._id, editingSkill);
        showToast('success', 'Skill updated successfully!');
      } else {
        await api.createSkill(editingSkill);
        showToast('success', 'Skill created successfully!');
      }
      setSkillModalOpen(false);
      setEditingSkill(null);
      const res = await api.getSkills();
      setSkills(res.skills);
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this skill?')) return;
    try {
      await api.deleteSkill(id);
      showToast('success', 'Skill deleted successfully!');
      setSkills(skills.filter((s) => s._id !== id));
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  // --- Internship Handlers ---
  const handleSaveInternship = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingInternship) return;
    try {
      if (editingInternship._id) {
        await api.updateInternship(editingInternship._id, editingInternship);
        showToast('success', 'Internship updated successfully!');
      } else {
        await api.createInternship(editingInternship);
        showToast('success', 'Internship created successfully!');
      }
      setInternshipModalOpen(false);
      setEditingInternship(null);
      const res = await api.getInternships();
      setInternships(res.internships);
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  const handleDeleteInternship = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this internship?')) return;
    try {
      await api.deleteInternship(id);
      showToast('success', 'Internship deleted successfully!');
      setInternships(internships.filter((i) => i._id !== id));
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  // --- Education Handlers ---
  const handleSaveEducation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEducation) return;
    try {
      if (editingEducation._id) {
        await api.updateEducation(editingEducation._id, editingEducation);
        showToast('success', 'Education record updated successfully!');
      } else {
        await api.createEducation(editingEducation);
        showToast('success', 'Education record created successfully!');
      }
      setEducationModalOpen(false);
      setEditingEducation(null);
      const res = await api.getEducation();
      setEducation(res.education);
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  const handleDeleteEducation = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this education record?')) return;
    try {
      await api.deleteEducation(id);
      showToast('success', 'Education record deleted successfully!');
      setEducation(education.filter((e) => e._id !== id));
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  // --- Achievement Handlers ---
  const handleSaveAchievement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAchievement) return;
    try {
      if (editingAchievement._id) {
        await api.updateAchievement(editingAchievement._id, editingAchievement);
        showToast('success', 'Achievement updated successfully!');
      } else {
        await api.createAchievement(editingAchievement);
        showToast('success', 'Achievement created successfully!');
      }
      setAchievementModalOpen(false);
      setEditingAchievement(null);
      const res = await api.getAchievements();
      setAchievements(res.achievements);
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  const handleDeleteAchievement = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this achievement?')) return;
    try {
      await api.deleteAchievement(id);
      showToast('success', 'Achievement deleted successfully!');
      setAchievements(achievements.filter((a) => a._id !== id));
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  // --- Certification Handlers ---
  const handleSaveCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCert) return;
    try {
      if (editingCert._id) {
        await api.updateCertification(editingCert._id, editingCert);
        showToast('success', 'Certification updated successfully!');
      } else {
        await api.createCertification(editingCert);
        showToast('success', 'Certification created successfully!');
      }
      setCertModalOpen(false);
      setEditingCert(null);
      const res = await api.getCertifications();
      setCertifications(res.certifications);
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  const handleDeleteCert = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this certification?')) return;
    try {
      await api.deleteCertification(id);
      showToast('success', 'Certification deleted successfully!');
      setCertifications(certifications.filter((c) => c._id !== id));
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  // --- Message Handlers ---
  const handleUpdateMessageStatus = async (id: string, status: 'new' | 'read' | 'replied') => {
    try {
      await api.updateContactStatus(id, status);
      setMessages(messages.map((m) => (m._id === id ? { ...m, status } : m)));
      showToast('success', `Message marked as ${status}`);
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      await api.deleteContactMessage(id);
      setMessages(messages.filter((m) => m._id !== id));
      showToast('success', 'Message deleted successfully!');
    } catch (err) {
      showToast('error', (err as Error).message);
    }
  };

  // --- Resume Upload Handler ---
  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setResumeUploading(true);
      const res = await api.uploadResume(file);
      if (profile) {
        setProfile({ ...profile, resumeUrl: res.resumeUrl });
      }
      showToast('success', 'Resume PDF uploaded and replaced successfully!');
    } catch (err) {
      showToast('error', (err as Error).message);
    } finally {
      setResumeUploading(false);
    }
  };

  if (isLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-text-primary gap-4">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <p className="text-sm text-text-secondary">Loading Admin Dashboard...</p>
      </div>
    );
  }

  const unreadCount = messages.filter((m) => m.status === 'new').length;

  const navItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'projects', label: 'Projects', icon: FolderGit2, badge: projects.length },
    { id: 'skills', label: 'Skills', icon: Cpu, badge: skills.length },
    { id: 'experience', label: 'Experience', icon: Briefcase, badge: internships.length },
    { id: 'education', label: 'Education', icon: GraduationCap, badge: education.length },
    { id: 'achievements', label: 'Achievements', icon: Trophy, badge: achievements.length },
    { id: 'certifications', label: 'Certifications', icon: Award, badge: certifications.length },
    { id: 'resume', label: 'Resume', icon: FileDown },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadCount > 0 ? unreadCount : undefined },
  ];

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col lg:flex-row">
      {/* Toast alert */}
      {feedback && (
        <div
          className={`fixed top-5 right-5 z-50 p-4 rounded-xl shadow-2xl flex items-center gap-3 text-sm border animate-slideIn ${
            feedback.type === 'success'
              ? 'bg-surface text-emerald-400 border-emerald-500/30'
              : 'bg-surface text-rose-400 border-rose-500/30'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-surface border-r border-border flex flex-col shrink-0">
        {/* Brand header */}
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-mono font-bold">
              D
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight">Admin Console</h2>
              <span className="text-[10px] text-text-secondary">Divya Sri V Portfolio</span>
            </div>
          </div>
          <ThemeToggle />
        </div>

        {/* Navigation list */}
        <nav className="p-3 space-y-1 flex-grow overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as ActiveTab)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  active
                    ? 'bg-primary text-white shadow-glow'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-light'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                      active ? 'bg-white/20 text-white' : 'bg-surface-light text-text-secondary'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar bottom */}
        <div className="p-4 border-t border-border space-y-2">
          <Link
            to="/"
            target="_blank"
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-text-secondary hover:text-primary hover:bg-surface-light transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Public Site</span>
          </Link>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 lg:p-10 overflow-y-auto max-w-7xl">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold capitalize text-text-primary">
              {activeTab} Management
            </h1>
            <p className="text-xs sm:text-sm text-text-secondary mt-1">
              Live database updates reflected immediately across your public portfolio.
            </p>
          </div>
          <button
            onClick={loadAllData}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-surface border border-border hover:bg-surface-light text-text-secondary hover:text-text-primary transition-colors self-start sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Data</span>
          </button>
        </div>

        {/* ================= TAB 1: OVERVIEW ================= */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Metric Overview Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-card p-5 rounded-2xl">
                <span className="text-xs font-semibold uppercase text-text-secondary block">
                  Total Projects
                </span>
                <div className="text-3xl font-extrabold text-primary mt-2">
                  {projects.length}
                </div>
              </div>
              <div className="glass-card p-5 rounded-2xl">
                <span className="text-xs font-semibold uppercase text-text-secondary block">
                  Total Skills
                </span>
                <div className="text-3xl font-extrabold text-cyan-400 mt-2">
                  {skills.length}
                </div>
              </div>
              <div className="glass-card p-5 rounded-2xl">
                <span className="text-xs font-semibold uppercase text-text-secondary block">
                  Certifications
                </span>
                <div className="text-3xl font-extrabold text-purple-400 mt-2">
                  {certifications.length}
                </div>
              </div>
              <div className="glass-card p-5 rounded-2xl">
                <span className="text-xs font-semibold uppercase text-text-secondary block">
                  Incoming Messages
                </span>
                <div className="text-3xl font-extrabold text-amber-400 mt-2 flex items-center gap-2">
                  <span>{messages.length}</span>
                  {unreadCount > 0 && (
                    <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400">
                      {unreadCount} new
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Recent Messages Section */}
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Recent Contact Inquiries</h3>
                <button
                  onClick={() => setActiveTab('messages')}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  View All ({messages.length})
                </button>
              </div>

              {messages.length === 0 ? (
                <p className="text-sm text-text-secondary py-4">No contact messages received yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs text-text-secondary uppercase">
                        <th className="py-2.5">Name</th>
                        <th className="py-2.5">Email</th>
                        <th className="py-2.5">Subject</th>
                        <th className="py-2.5">Status</th>
                        <th className="py-2.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {messages.slice(0, 5).map((msg) => (
                        <tr key={msg._id} className="hover:bg-surface-light/40">
                          <td className="py-3 font-semibold">{msg.name}</td>
                          <td className="py-3 text-text-secondary">{msg.email}</td>
                          <td className="py-3 max-w-xs truncate">{msg.subject}</td>
                          <td className="py-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase ${
                                msg.status === 'new'
                                  ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                  : msg.status === 'read'
                                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                  : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              }`}
                            >
                              {msg.status}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            <button
                              onClick={() => setViewMessageModal(msg)}
                              className="p-1.5 rounded-lg hover:bg-surface text-primary"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= TAB 2: PROFILE ================= */}
        {activeTab === 'profile' && profile && (
          <div className="glass-card p-6 sm:p-8 rounded-2xl max-w-3xl">
            <form onSubmit={handleProfileSave} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Current Role
                  </label>
                  <input
                    type="text"
                    value={profile.title}
                    onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Career Focus
                  </label>
                  <input
                    type="text"
                    value={profile.careerFocus}
                    onChange={(e) => setProfile({ ...profile, careerFocus: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    University / College
                  </label>
                  <input
                    type="text"
                    value={profile.university}
                    onChange={(e) => setProfile({ ...profile, university: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="text"
                    value={profile.linkedin}
                    onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    GitHub Profile URL
                  </label>
                  <input
                    type="text"
                    value={profile.github}
                    onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                  Profile Summary / Bio
                </label>
                <textarea
                  rows={5}
                  value={profile.summary}
                  onChange={(e) => setProfile({ ...profile, summary: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-light border border-border text-sm resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-hover shadow-glow transition-all"
              >
                Save Profile Changes
              </button>
            </form>
          </div>
        )}

        {/* ================= TAB 3: PROJECTS ================= */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="relative w-64">
                <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-surface border border-border text-text-primary"
                />
              </div>
              <button
                onClick={() => {
                  setEditingProject({
                    title: '',
                    category: 'AI',
                    description: '',
                    technologies: [],
                    features: [],
                    challenges: '',
                    solution: '',
                    featured: true,
                    order: projects.length + 1,
                  });
                  setProjectModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-primary text-white hover:bg-primary-hover shadow-glow"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Project</span>
              </button>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-text-secondary uppercase bg-surface-light/40">
                    <th className="p-4">Title</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Technologies</th>
                    <th className="p-4">Order</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {projects
                    .filter((p) => p.title.toLowerCase().includes(searchTerm.toLowerCase()))
                    .map((proj) => (
                      <tr key={proj._id} className="hover:bg-surface-light/30">
                        <td className="p-4 font-bold text-text-primary">{proj.title}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                            {proj.category}
                          </span>
                        </td>
                        <td className="p-4 text-xs text-text-secondary max-w-xs truncate">
                          {proj.technologies.join(', ')}
                        </td>
                        <td className="p-4 font-mono text-xs">{proj.order}</td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => {
                              setEditingProject(proj);
                              setProjectModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg hover:bg-surface text-primary"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => proj._id && handleDeleteProject(proj._id)}
                            className="p-1.5 rounded-lg hover:bg-surface text-rose-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= TAB 4: SKILLS ================= */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-xs text-text-secondary">Manage {skills.length} technical skills</p>
              <button
                onClick={() => {
                  setEditingSkill({
                    name: '',
                    category: 'Programming',
                    order: skills.length + 1,
                  });
                  setSkillModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-primary text-white hover:bg-primary-hover shadow-glow"
              >
                <Plus className="w-4 h-4" />
                <span>Add Skill</span>
              </button>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-text-secondary uppercase bg-surface-light/40">
                    <th className="p-4">Skill Name</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Order</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {skills.map((skill) => (
                    <tr key={skill._id} className="hover:bg-surface-light/30">
                      <td className="p-4 font-semibold text-text-primary">{skill.name}</td>
                      <td className="p-4 text-text-secondary">{skill.category}</td>
                      <td className="p-4 font-mono text-xs">{skill.order}</td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingSkill(skill);
                            setSkillModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg hover:bg-surface text-primary"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => skill._id && handleDeleteSkill(skill._id)}
                          className="p-1.5 rounded-lg hover:bg-surface text-rose-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= TAB 5: EXPERIENCE ================= */}
        {activeTab === 'experience' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-xs text-text-secondary">{internships.length} Internships recorded</p>
              <button
                onClick={() => {
                  setEditingInternship({
                    company: '',
                    role: '',
                    mode: 'Offline',
                    duration: '',
                    description: [],
                    technologies: [],
                    order: internships.length + 1,
                  });
                  setInternshipModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-primary text-white hover:bg-primary-hover shadow-glow"
              >
                <Plus className="w-4 h-4" />
                <span>Add Internship</span>
              </button>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-text-secondary uppercase bg-surface-light/40">
                    <th className="p-4">Role</th>
                    <th className="p-4">Company</th>
                    <th className="p-4">Duration</th>
                    <th className="p-4">Mode</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {internships.map((intern) => (
                    <tr key={intern._id} className="hover:bg-surface-light/30">
                      <td className="p-4 font-bold text-text-primary">{intern.role}</td>
                      <td className="p-4 text-text-secondary">{intern.company}</td>
                      <td className="p-4 text-xs font-mono">{intern.duration}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-secondary/10 text-secondary">
                          {intern.mode}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingInternship(intern);
                            setInternshipModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg hover:bg-surface text-primary"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => intern._id && handleDeleteInternship(intern._id)}
                          className="p-1.5 rounded-lg hover:bg-surface text-rose-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= TAB 6: EDUCATION ================= */}
        {activeTab === 'education' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-xs text-text-secondary">{education.length} Education records</p>
              <button
                onClick={() => {
                  setEditingEducation({
                    institution: '',
                    degree: '',
                    year: '',
                    score: '',
                    location: '',
                    order: education.length + 1,
                  });
                  setEducationModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-primary text-white hover:bg-primary-hover shadow-glow"
              >
                <Plus className="w-4 h-4" />
                <span>Add Record</span>
              </button>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-text-secondary uppercase bg-surface-light/40">
                    <th className="p-4">Institution</th>
                    <th className="p-4">Degree</th>
                    <th className="p-4">Year</th>
                    <th className="p-4">Score</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {education.map((edu) => (
                    <tr key={edu._id} className="hover:bg-surface-light/30">
                      <td className="p-4 font-bold text-text-primary">{edu.institution}</td>
                      <td className="p-4 text-text-secondary">{edu.degree}</td>
                      <td className="p-4 text-xs font-mono">{edu.year}</td>
                      <td className="p-4 text-xs font-semibold text-emerald-400">{edu.score || '—'}</td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingEducation(edu);
                            setEducationModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg hover:bg-surface text-primary"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => edu._id && handleDeleteEducation(edu._id)}
                          className="p-1.5 rounded-lg hover:bg-surface text-rose-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= TAB 7: ACHIEVEMENTS ================= */}
        {activeTab === 'achievements' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-xs text-text-secondary">{achievements.length} Achievements recorded</p>
              <button
                onClick={() => {
                  setEditingAchievement({
                    title: '',
                    award: '',
                    organization: '',
                    description: '',
                    year: '2026',
                    order: achievements.length + 1,
                  });
                  setAchievementModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-primary text-white hover:bg-primary-hover shadow-glow"
              >
                <Plus className="w-4 h-4" />
                <span>Add Achievement</span>
              </button>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-text-secondary uppercase bg-surface-light/40">
                    <th className="p-4">Title</th>
                    <th className="p-4">Award</th>
                    <th className="p-4">Organization</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {achievements.map((ach) => (
                    <tr key={ach._id} className="hover:bg-surface-light/30">
                      <td className="p-4 font-bold text-text-primary">{ach.title}</td>
                      <td className="p-4 text-amber-400 font-semibold">{ach.award}</td>
                      <td className="p-4 text-text-secondary">{ach.organization}</td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingAchievement(ach);
                            setAchievementModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg hover:bg-surface text-primary"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => ach._id && handleDeleteAchievement(ach._id)}
                          className="p-1.5 rounded-lg hover:bg-surface text-rose-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= TAB 8: CERTIFICATIONS ================= */}
        {activeTab === 'certifications' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-xs text-text-secondary">{certifications.length} Certifications recorded</p>
              <button
                onClick={() => {
                  setEditingCert({
                    title: '',
                    organization: '',
                    score: '',
                    description: '',
                    year: '2025',
                    order: certifications.length + 1,
                  });
                  setCertModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-primary text-white hover:bg-primary-hover shadow-glow"
              >
                <Plus className="w-4 h-4" />
                <span>Add Certification</span>
              </button>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-text-secondary uppercase bg-surface-light/40">
                    <th className="p-4">Certification</th>
                    <th className="p-4">Organization</th>
                    <th className="p-4">Score / Grade</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {certifications.map((c) => (
                    <tr key={c._id} className="hover:bg-surface-light/30">
                      <td className="p-4 font-bold text-text-primary">{c.title}</td>
                      <td className="p-4 text-text-secondary">{c.organization}</td>
                      <td className="p-4 text-emerald-400 font-semibold">{c.score || '—'}</td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingCert(c);
                            setCertModalOpen(true);
                          }}
                          className="p-1.5 rounded-lg hover:bg-surface text-primary"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => c._id && handleDeleteCert(c._id)}
                          className="p-1.5 rounded-lg hover:bg-surface text-rose-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ================= TAB 9: RESUME ================= */}
        {activeTab === 'resume' && profile && (
          <div className="glass-card p-6 sm:p-8 rounded-2xl max-w-2xl space-y-6">
            <div>
              <h3 className="text-lg font-bold text-text-primary mb-1">
                Resume PDF Management
              </h3>
              <p className="text-xs sm:text-sm text-text-secondary">
                Upload a newly updated resume in PDF format. This replaces the active link across all public portfolio download buttons immediately.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface-light border border-border flex items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase text-text-secondary font-semibold block">
                  Active Resume Path
                </span>
                <span className="text-sm font-mono text-primary font-medium break-all">
                  {profile.resumeUrl}
                </span>
              </div>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-primary text-white shrink-0 hover:bg-primary-hover"
              >
                Download Current
              </a>
            </div>

            <div className="border-2 border-dashed border-border hover:border-primary/50 p-8 rounded-2xl text-center transition-colors">
              <Upload className="w-10 h-10 text-primary mx-auto mb-3" />
              <label
                htmlFor="resume-file-input"
                className="cursor-pointer text-sm font-bold text-primary hover:underline"
              >
                Choose new PDF file to upload
              </label>
              <input
                id="resume-file-input"
                type="file"
                accept="application/pdf"
                onChange={handleResumeUpload}
                disabled={resumeUploading}
                className="hidden"
              />
              <p className="text-xs text-text-secondary mt-2">
                Maximum file size: 15MB. Format: PDF only.
              </p>
              {resumeUploading && (
                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-primary font-semibold">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Uploading resume...</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================= TAB 10: MESSAGES ================= */}
        {activeTab === 'messages' && (
          <div className="space-y-6">
            <div className="glass-card rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-text-secondary uppercase bg-surface-light/40">
                    <th className="p-4">Sender</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Subject</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {messages.map((msg) => (
                    <tr key={msg._id} className="hover:bg-surface-light/30">
                      <td className="p-4 font-bold text-text-primary">{msg.name}</td>
                      <td className="p-4 text-text-secondary">{msg.email}</td>
                      <td className="p-4 max-w-xs truncate">{msg.subject}</td>
                      <td className="p-4">
                        <select
                          value={msg.status}
                          onChange={(e) =>
                            handleUpdateMessageStatus(msg._id, e.target.value as any)
                          }
                          className="text-xs font-semibold px-2 py-1 rounded-lg bg-surface border border-border"
                        >
                          <option value="new">New</option>
                          <option value="read">Read</option>
                          <option value="replied">Replied</option>
                        </select>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => setViewMessageModal(msg)}
                          className="p-1.5 rounded-lg hover:bg-surface text-primary"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteMessage(msg._id)}
                          className="p-1.5 rounded-lg hover:bg-surface text-rose-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* --- MODAL: Add/Edit Project --- */}
        {projectModalOpen && editingProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md overflow-y-auto">
            <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 max-w-2xl w-full my-auto shadow-2xl max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-bold mb-4">
                {editingProject._id ? 'Edit Project' : 'Add New Project'}
              </h3>
              <form onSubmit={handleSaveProject} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.title || ''}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, title: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                      Category *
                    </label>
                    <select
                      value={editingProject.category || 'AI'}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, category: e.target.value as any })
                      }
                      className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                    >
                      <option value="AI">AI</option>
                      <option value="Mobile">Mobile</option>
                      <option value="Web">Web</option>
                      <option value="IoT">IoT</option>
                      <option value="Data Analytics">Data Analytics</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                      Display Order
                    </label>
                    <input
                      type="number"
                      value={editingProject.order || 0}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, order: Number(e.target.value) })
                      }
                      className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={editingProject.description || ''}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, description: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Technologies (comma separated) *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.technologies?.join(', ') || ''}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        technologies: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    placeholder="Flutter, Firebase, AI"
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Features (comma separated)
                  </label>
                  <input
                    type="text"
                    value={editingProject.features?.join(', ') || ''}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        features: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      })
                    }
                    placeholder="Feature 1, Feature 2"
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                      GitHub URL (leave blank if unavailable)
                    </label>
                    <input
                      type="text"
                      value={editingProject.githubUrl || ''}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, githubUrl: e.target.value })
                      }
                      className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                      Live URL (leave blank if unavailable)
                    </label>
                    <input
                      type="text"
                      value={editingProject.liveUrl || ''}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, liveUrl: e.target.value })
                      }
                      className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setProjectModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-surface-light text-text-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-primary text-white font-bold"
                  >
                    Save Project
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- MODAL: Add/Edit Skill --- */}
        {skillModalOpen && editingSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
              <h3 className="text-xl font-bold mb-4">
                {editingSkill._id ? 'Edit Skill' : 'Add New Skill'}
              </h3>
              <form onSubmit={handleSaveSkill} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Skill Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingSkill.name || ''}
                    onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Category *
                  </label>
                  <select
                    value={editingSkill.category || 'Programming'}
                    onChange={(e) =>
                      setEditingSkill({ ...editingSkill, category: e.target.value as any })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  >
                    <option value="Programming">Programming</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Mobile Development">Mobile Development</option>
                    <option value="Database">Database</option>
                    <option value="Data & Analytics">Data & Analytics</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Soft Skills">Soft Skills</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Order
                  </label>
                  <input
                    type="number"
                    value={editingSkill.order || 0}
                    onChange={(e) =>
                      setEditingSkill({ ...editingSkill, order: Number(e.target.value) })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setSkillModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-surface-light text-text-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-primary text-white font-bold"
                  >
                    Save Skill
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- MODAL: Add/Edit Internship --- */}
        {internshipModalOpen && editingInternship && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md overflow-y-auto">
            <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-bold mb-4">
                {editingInternship._id ? 'Edit Internship' : 'Add New Internship'}
              </h3>
              <form onSubmit={handleSaveInternship} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Company *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingInternship.company || ''}
                    onChange={(e) =>
                      setEditingInternship({ ...editingInternship, company: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Role *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingInternship.role || ''}
                    onChange={(e) =>
                      setEditingInternship({ ...editingInternship, role: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                      Mode
                    </label>
                    <select
                      value={editingInternship.mode || 'Offline'}
                      onChange={(e) =>
                        setEditingInternship({ ...editingInternship, mode: e.target.value as any })
                      }
                      className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                    >
                      <option value="Offline">Offline</option>
                      <option value="Virtual">Virtual</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                      Duration *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingInternship.duration || ''}
                      onChange={(e) =>
                        setEditingInternship({ ...editingInternship, duration: e.target.value })
                      }
                      placeholder="e.g. Present"
                      className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Responsibilities (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editingInternship.description?.join('\n') || ''}
                    onChange={(e) =>
                      setEditingInternship({
                        ...editingInternship,
                        description: e.target.value.split('\n').filter((l) => l.trim()),
                      })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setInternshipModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-surface-light text-text-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-primary text-white font-bold"
                  >
                    Save Internship
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- MODAL: Add/Edit Education --- */}
        {educationModalOpen && editingEducation && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
              <h3 className="text-xl font-bold mb-4">
                {editingEducation._id ? 'Edit Education' : 'Add Education Record'}
              </h3>
              <form onSubmit={handleSaveEducation} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Institution *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingEducation.institution || ''}
                    onChange={(e) =>
                      setEditingEducation({ ...editingEducation, institution: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Degree / Course *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingEducation.degree || ''}
                    onChange={(e) =>
                      setEditingEducation({ ...editingEducation, degree: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                      Year *
                    </label>
                    <input
                      type="text"
                      required
                      value={editingEducation.year || ''}
                      onChange={(e) =>
                        setEditingEducation({ ...editingEducation, year: e.target.value })
                      }
                      className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                      Score / Percentage
                    </label>
                    <input
                      type="text"
                      value={editingEducation.score || ''}
                      onChange={(e) =>
                        setEditingEducation({ ...editingEducation, score: e.target.value })
                      }
                      placeholder="e.g. 91.17%"
                      className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setEducationModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-surface-light text-text-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-primary text-white font-bold"
                  >
                    Save Record
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- MODAL: Add/Edit Achievement --- */}
        {achievementModalOpen && editingAchievement && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
              <h3 className="text-xl font-bold mb-4">
                {editingAchievement._id ? 'Edit Achievement' : 'Add Achievement'}
              </h3>
              <form onSubmit={handleSaveAchievement} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingAchievement.title || ''}
                    onChange={(e) =>
                      setEditingAchievement({ ...editingAchievement, title: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Award / Recognition *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingAchievement.award || ''}
                    onChange={(e) =>
                      setEditingAchievement({ ...editingAchievement, award: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingAchievement.organization || ''}
                    onChange={(e) =>
                      setEditingAchievement({ ...editingAchievement, organization: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Year
                  </label>
                  <input
                    type="text"
                    value={editingAchievement.year || ''}
                    onChange={(e) =>
                      setEditingAchievement({ ...editingAchievement, year: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setAchievementModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-surface-light text-text-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-primary text-white font-bold"
                  >
                    Save Achievement
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- MODAL: Add/Edit Certification --- */}
        {certModalOpen && editingCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
              <h3 className="text-xl font-bold mb-4">
                {editingCert._id ? 'Edit Certification' : 'Add Certification'}
              </h3>
              <form onSubmit={handleSaveCert} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingCert.title || ''}
                    onChange={(e) =>
                      setEditingCert({ ...editingCert, title: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                    Issuing Organization
                  </label>
                  <input
                    type="text"
                    value={editingCert.organization || ''}
                    onChange={(e) =>
                      setEditingCert({ ...editingCert, organization: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                      Score / Grade
                    </label>
                    <input
                      type="text"
                      value={editingCert.score || ''}
                      onChange={(e) =>
                        setEditingCert({ ...editingCert, score: e.target.value })
                      }
                      className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-text-secondary mb-1">
                      Year
                    </label>
                    <input
                      type="text"
                      value={editingCert.year || ''}
                      onChange={(e) =>
                        setEditingCert({ ...editingCert, year: e.target.value })
                      }
                      className="w-full px-4 py-2 rounded-xl bg-surface-light border border-border text-sm"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setCertModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-surface-light text-text-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-primary text-white font-bold"
                  >
                    Save Certification
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- MODAL: View Message Details --- */}
        {viewMessageModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase font-semibold text-text-secondary">
                  Message Details
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase ${
                    viewMessageModal.status === 'new'
                      ? 'bg-rose-500/10 text-rose-400'
                      : viewMessageModal.status === 'read'
                      ? 'bg-amber-500/10 text-amber-400'
                      : 'bg-emerald-500/10 text-emerald-400'
                  }`}
                >
                  {viewMessageModal.status}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-1">{viewMessageModal.subject}</h3>
              <p className="text-xs text-text-secondary mb-4">
                From: <span className="font-semibold text-text-primary">{viewMessageModal.name}</span> ({viewMessageModal.email})
              </p>

              <div className="p-4 rounded-xl bg-surface-light text-sm leading-relaxed mb-6 whitespace-pre-wrap">
                {viewMessageModal.message}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <a
                  href={`mailto:${viewMessageModal.email}?subject=Re: ${encodeURIComponent(viewMessageModal.subject)}`}
                  onClick={() => handleUpdateMessageStatus(viewMessageModal._id, 'replied')}
                  className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover"
                >
                  Reply via Email
                </a>
                <button
                  onClick={() => setViewMessageModal(null)}
                  className="px-4 py-2 rounded-xl bg-surface-light text-text-secondary text-xs font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
