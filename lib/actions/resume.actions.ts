"use server";

import Education from "../models/education.model";
import Experience from "../models/experience.model";
import Resume from "../models/resume.model";
import Skill from "../models/skill.model";
import Project from "../models/project.model";
import Internship from "../models/internship.model";
import Certificate from "../models/certificate.model";
import Award from "../models/award.model";
import Organization from "../models/organization.model";

import { connectToDB } from "../mongoose";
import { revalidatePath } from "next/cache";

/* -------------------------------------------------------------------------- */
/*                            RESUME CRUD + HELPERS                           */
/* -------------------------------------------------------------------------- */

export async function createResume({
  resumeId,
  userId,
  title,
}: {
  resumeId: string;
  userId: string;
  title: string;
}) {
  try {
    await connectToDB();

    const newResume = await Resume.create({
      resumeId,
      userId,
      title,
    });

    return { success: true, data: JSON.stringify(newResume) };
  } catch (error: any) {
    console.error(`❌ Failed to create resume: ${error?.message}`);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function fetchResume(resumeId: string) {
  try {
    await connectToDB();

    const resume = await Resume.findOne({ resumeId })
      .populate({ path: "experience", model: Experience })
      .populate({ path: "education", model: Education })
      .populate({ path: "skills", model: Skill })
      .populate({ path: "projects", model: Project })
      .populate({ path: "internships", model: Internship })
      .populate({ path: "certificates", model: Certificate })
      .populate({ path: "awards", model: Award })
      .populate({ path: "organizations", model: Organization });

    return JSON.stringify(resume);
  } catch (error: any) {
    throw new Error(`❌ Failed to fetch resume: ${error?.message ?? String(error)}`);
  }
}

export async function fetchUserResumes(userId: string) {
  if (!userId) return "[]";
  try {
    await connectToDB();
    const resumes = await Resume.find({ userId });
    return JSON.stringify(resumes);
  } catch (error: any) {
    throw new Error(`❌ Failed to fetch user resumes: ${error?.message ?? String(error)}`);
  }
}

export async function checkResumeOwnership(userId: string, resumeId: string) {
  if (!userId) return false;
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId, userId });
    return !!resume;
  } catch (error: any) {
    throw new Error(`❌ Failed to check ownership: ${error?.message ?? String(error)}`);
  }
}

/* -------------------------------------------------------------------------- */
/*                               UPDATE RESUME                                */
/* -------------------------------------------------------------------------- */

export async function updateResume({
  resumeId,
  updates,
}: {
  resumeId: string;
  updates: Partial<{
    firstName: string;
    lastName: string;
    jobTitle: string;
    address: string;
    phone: string;
    email: string;
    summary: string;
    themeColor: string;
    themeFont: string;
    fontSize: string;
    title: string;
    cgpaVerified: boolean;
cgpa: number | string;
cgpaVerifiedIndex: number | null;
  }>;
}) {
  try {
    await connectToDB();

    const resume = await Resume.findOne({ resumeId });
    if (!resume) return { success: false, error: "Resume not found" };

    Object.entries(updates).forEach(([key, val]) => {
      if (val !== undefined) {
        // @ts-ignore
        resume[key] = val;
      }
    });

    resume.updatedAt = new Date();
    const saved = await resume.save();
    return { success: true, data: JSON.stringify(saved) };
  } catch (error: any) {
    console.error(`❌ Failed to update resume: ${error?.message ?? String(error)}`);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function deleteResume(resumeId: string, path: string) {
  try {
    await connectToDB();
    await Resume.findOneAndDelete({ resumeId });
    revalidatePath(path);
    return { success: true };
  } catch (error: any) {
    console.error(`❌ Failed to delete resume: ${error?.message ?? String(error)}`);
    return { success: false, error: error?.message ?? String(error) };
  }
}

/* -------------------------------------------------------------------------- */
/*                            ADD / UPDATE SECTIONS                           */
/* -------------------------------------------------------------------------- */

async function upsertDocuments(Model: any, dataArray: any[]) {
  return await Promise.all(
    dataArray.map(async (d: any) => {
      if (d._id) {
        const exists = await Model.findById(d._id);
        if (exists) return await Model.findByIdAndUpdate(d._id, d, { new: true });
      }
      const doc = new Model(d);
      return await doc.save();
    })
  );
}

export async function addExperienceToResume(resumeId: string, experienceDataArray: any[]) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await upsertDocuments(Experience, experienceDataArray);
    resume.experience = saved.map((s) => s._id);
    const updated = await resume.save();

    return { success: true, data: JSON.stringify(updated) };
  } catch (error: any) {
    console.error("❌ Error adding/updating experience:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addEducationToResume(resumeId: string, educationDataArray: any[]) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await upsertDocuments(Education, educationDataArray);
    resume.education = saved.map((s) => s._id);
    const updated = await resume.save();

    return { success: true, data: JSON.stringify(updated) };
  } catch (error: any) {
    console.error("❌ Error adding/updating education:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addSkillToResume(resumeId: string, skillDataArray: any[]) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await upsertDocuments(Skill, skillDataArray);
    resume.skills = saved.map((s) => s._id);
    const updated = await resume.save();

    return { success: true, data: JSON.stringify(updated) };
  } catch (error: any) {
    console.error("❌ Error adding/updating skills:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addProjectsToResume(resumeId: string, projectDataArray: any[]) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await upsertDocuments(Project, projectDataArray);
    resume.projects = saved.map((s) => s._id);
    const updated = await resume.save();

    return { success: true, data: JSON.stringify(updated) };
  } catch (error: any) {
    console.error("❌ Error adding/updating projects:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addInternshipsToResume(resumeId: string, internshipDataArray: any[]) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await upsertDocuments(Internship, internshipDataArray);
    resume.internships = saved.map((s) => s._id);
    const updated = await resume.save();

    return { success: true, data: JSON.stringify(updated) };
  } catch (error: any) {
    console.error("❌ Error adding/updating internships:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addCertificatesToResume(resumeId: string, certificateDataArray: any[]) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await upsertDocuments(Certificate, certificateDataArray);
    resume.certificates = saved.map((s) => s._id);
    const updated = await resume.save();

    return { success: true, data: JSON.stringify(updated) };
  } catch (error: any) {
    console.error("❌ Error adding/updating certificates:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addAwardsToResume(resumeId: string, awardDataArray: any[]) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await upsertDocuments(Award, awardDataArray);
    resume.awards = saved.map((s) => s._id);
    const updated = await resume.save();

    return { success: true, data: JSON.stringify(updated) };
  } catch (error: any) {
    console.error("❌ Error adding/updating awards:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addOrganizationsToResume(resumeId: string, organizationDataArray: any[]) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await upsertDocuments(Organization, organizationDataArray);
    resume.organizations = saved.map((s) => s._id);
    const updated = await resume.save();

    return { success: true, data: JSON.stringify(updated) };
  } catch (error: any) {
    console.error("❌ Error adding/updating organizations:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}
