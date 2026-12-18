import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { ENV } from '../config/env';
import { Admin } from '../models/Admin';
import { Profile } from '../models/Profile';
import { Project } from '../models/Project';
import { Skill } from '../models/Skill';
import { Internship } from '../models/Internship';
import { Education } from '../models/Education';
import { Achievement } from '../models/Achievement';
import { Certification } from '../models/Certification';
import {
  initialProfile,
  initialProjects,
  initialSkills,
  initialInternships,
  initialEducation,
  initialAchievements,
  initialCertifications,
} from './seedData';

export const seedDatabase = async () => {
  console.log('[Seeder] Starting database seeding process...');

  try {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(ENV.MONGODB_URI);
      console.log(`[Seeder] Connected to MongoDB at ${ENV.MONGODB_URI}`);
    }

    // 1. Admin setup
    const normalizedAdminEmail = ENV.ADMIN_EMAIL.toLowerCase().trim();
    const existingAdmin = await Admin.findOne({ email: normalizedAdminEmail });
    if (!existingAdmin) {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(ENV.ADMIN_PASSWORD, salt);
      await Admin.create({
        email: normalizedAdminEmail,
        passwordHash,
      });
      console.log(`[Seeder] Created default admin account: ${normalizedAdminEmail}`);
    } else {
      console.log(`[Seeder] Admin account already exists: ${normalizedAdminEmail}`);
    }

    // 2. Profile
    const existingProfile = await Profile.findOne();
    if (!existingProfile) {
      await Profile.create(initialProfile);
      console.log('[Seeder] Seeded profile details.');
    } else {
      console.log('[Seeder] Profile already exists, skipping.');
    }

    // 3. Projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      await Project.insertMany(initialProjects);
      console.log(`[Seeder] Seeded ${initialProjects.length} projects.`);
    } else {
      console.log(`[Seeder] ${projectCount} projects already exist.`);
    }

    // 4. Skills
    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      await Skill.insertMany(initialSkills);
      console.log(`[Seeder] Seeded ${initialSkills.length} skills.`);
    } else {
      console.log(`[Seeder] ${skillCount} skills already exist.`);
    }

    // 5. Internships
    const internshipCount = await Internship.countDocuments();
    if (internshipCount === 0) {
      await Internship.insertMany(initialInternships);
      console.log(`[Seeder] Seeded ${initialInternships.length} internships.`);
    } else {
      console.log(`[Seeder] ${internshipCount} internships already exist.`);
    }

    // 6. Education
    const educationCount = await Education.countDocuments();
    if (educationCount === 0) {
      await Education.insertMany(initialEducation);
      console.log(`[Seeder] Seeded ${initialEducation.length} education entries.`);
    } else {
      console.log(`[Seeder] ${educationCount} education entries already exist.`);
    }

    // 7. Achievements
    const achievementCount = await Achievement.countDocuments();
    if (achievementCount === 0) {
      await Achievement.insertMany(initialAchievements);
      console.log(`[Seeder] Seeded ${initialAchievements.length} achievements.`);
    } else {
      console.log(`[Seeder] ${achievementCount} achievements already exist.`);
    }

    // 8. Certifications
    const certCount = await Certification.countDocuments();
    if (certCount === 0) {
      await Certification.insertMany(initialCertifications);
      console.log(`[Seeder] Seeded ${initialCertifications.length} certifications.`);
    } else {
      console.log(`[Seeder] ${certCount} certifications already exist.`);
    }

    console.log('[Seeder] Database seeding finished successfully.');
  } catch (error) {
    console.error('[Seeder] Error seeding database:', error);
  }
};

// If run directly from CLI
if (require.main === module) {
  seedDatabase().then(() => {
    process.exit(0);
  });
}
