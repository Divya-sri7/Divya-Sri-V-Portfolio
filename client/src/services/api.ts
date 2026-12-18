import {
  ProfileData,
  ProjectData,
  SkillData,
  InternshipData,
  EducationData,
  AchievementData,
  CertificationData,
  ContactMessageData,
} from '../types';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const getHeaders = (isFormData = false) => {
  const headers: Record<string, string> = {};
  if (!isFormData) {
    headers['Content-Type'] = 'application/json';
  }
  const token = localStorage.getItem('portfolio_admin_token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let errorMsg = 'An error occurred';
    try {
      const data = await res.json();
      errorMsg = data.message || errorMsg;
    } catch {
      errorMsg = res.statusText || errorMsg;
    }
    throw new Error(errorMsg);
  }
  return res.json();
}

export const api = {
  // Public Endpoints
  async getProfile(): Promise<{ profile: ProfileData }> {
    const res = await fetch(`${API_BASE}/profile`);
    return handleResponse(res);
  },

  async getProjects(params?: { category?: string; search?: string; featured?: boolean }): Promise<{ projects: ProjectData[] }> {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'All') query.append('category', params.category);
    if (params?.search) query.append('search', params.search);
    if (params?.featured) query.append('featured', 'true');
    const res = await fetch(`${API_BASE}/projects?${query.toString()}`);
    return handleResponse(res);
  },

  async getProjectBySlug(slug: string): Promise<{ project: ProjectData }> {
    const res = await fetch(`${API_BASE}/projects/${slug}`);
    return handleResponse(res);
  },

  async getSkills(): Promise<{ skills: SkillData[] }> {
    const res = await fetch(`${API_BASE}/skills`);
    return handleResponse(res);
  },

  async getInternships(): Promise<{ internships: InternshipData[] }> {
    const res = await fetch(`${API_BASE}/internships`);
    return handleResponse(res);
  },

  async getEducation(): Promise<{ education: EducationData[] }> {
    const res = await fetch(`${API_BASE}/education`);
    return handleResponse(res);
  },

  async getAchievements(): Promise<{ achievements: AchievementData[] }> {
    const res = await fetch(`${API_BASE}/achievements`);
    return handleResponse(res);
  },

  async getCertifications(): Promise<{ certifications: CertificationData[] }> {
    const res = await fetch(`${API_BASE}/certifications`);
    return handleResponse(res);
  },

  async sendContact(data: { name: string; email: string; subject: string; message: string }): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  // Auth
  async login(credentials: { email: string; password: string }): Promise<{ token: string; admin: { id: string; email: string } }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return handleResponse(res);
  },

  async getMe(): Promise<{ admin: { id: string; email: string } }> {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Admin Profile
  async updateProfile(data: Partial<ProfileData>): Promise<{ profile: ProfileData; message: string }> {
    const res = await fetch(`${API_BASE}/profile`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  // Admin Projects
  async createProject(data: Partial<ProjectData>): Promise<{ project: ProjectData; message: string }> {
    const res = await fetch(`${API_BASE}/projects`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateProject(id: string, data: Partial<ProjectData>): Promise<{ project: ProjectData; message: string }> {
    const res = await fetch(`${API_BASE}/projects/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteProject(id: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/projects/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Admin Skills
  async createSkill(data: Partial<SkillData>): Promise<{ skill: SkillData; message: string }> {
    const res = await fetch(`${API_BASE}/skills`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateSkill(id: string, data: Partial<SkillData>): Promise<{ skill: SkillData; message: string }> {
    const res = await fetch(`${API_BASE}/skills/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteSkill(id: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/skills/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Admin Internships
  async createInternship(data: Partial<InternshipData>): Promise<{ internship: InternshipData; message: string }> {
    const res = await fetch(`${API_BASE}/internships`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateInternship(id: string, data: Partial<InternshipData>): Promise<{ internship: InternshipData; message: string }> {
    const res = await fetch(`${API_BASE}/internships/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteInternship(id: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/internships/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Admin Education
  async createEducation(data: Partial<EducationData>): Promise<{ education: EducationData; message: string }> {
    const res = await fetch(`${API_BASE}/education`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateEducation(id: string, data: Partial<EducationData>): Promise<{ education: EducationData; message: string }> {
    const res = await fetch(`${API_BASE}/education/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteEducation(id: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/education/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Admin Achievements
  async createAchievement(data: Partial<AchievementData>): Promise<{ achievement: AchievementData; message: string }> {
    const res = await fetch(`${API_BASE}/achievements`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateAchievement(id: string, data: Partial<AchievementData>): Promise<{ achievement: AchievementData; message: string }> {
    const res = await fetch(`${API_BASE}/achievements/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteAchievement(id: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/achievements/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Admin Certifications
  async createCertification(data: Partial<CertificationData>): Promise<{ certification: CertificationData; message: string }> {
    const res = await fetch(`${API_BASE}/certifications`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async updateCertification(id: string, data: Partial<CertificationData>): Promise<{ certification: CertificationData; message: string }> {
    const res = await fetch(`${API_BASE}/certifications/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return handleResponse(res);
  },

  async deleteCertification(id: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/certifications/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // Admin Contact Messages
  async getContactMessages(): Promise<{ messages: ContactMessageData[] }> {
    const res = await fetch(`${API_BASE}/contact`, {
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  async updateContactStatus(id: string, status: 'new' | 'read' | 'replied'): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/contact/${id}/status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status }),
    });
    return handleResponse(res);
  },

  async deleteContactMessage(id: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/contact/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse(res);
  },

  // File Uploads
  async uploadResume(file: File): Promise<{ resumeUrl: string; message: string }> {
    const formData = new FormData();
    formData.append('resume', file);
    const res = await fetch(`${API_BASE}/upload/resume`, {
      method: 'POST',
      headers: getHeaders(true),
      body: formData,
    });
    return handleResponse(res);
  },

  async uploadImage(file: File): Promise<{ imageUrl: string; message: string }> {
    const formData = new FormData();
    formData.append('image', file);
    const res = await fetch(`${API_BASE}/upload/image`, {
      method: 'POST',
      headers: getHeaders(true),
      body: formData,
    });
    return handleResponse(res);
  },
};
