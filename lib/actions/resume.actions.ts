// "use server";

// import { useUser } from "@clerk/nextjs";
// import Education from "../models/education.model";
// import Experience from "../models/experience.model";
// import Resume from "../models/resume.model";
// import Skill from "../models/skill.model";

// import { connectToDB } from "../mongoose";
// import { revalidatePath } from "next/cache";

// export async function createResume({
//   resumeId,
//   userId,
//   title,
// }: {
//   resumeId: string;
//   userId: string;
//   title: string;
// }) {
//   try {
//     await connectToDB();

//     const newResume = await Resume.create({
//       resumeId,
//       userId,
//       title,
//     });

//     return { success: true, data: JSON.stringify(newResume) };
//   } catch (error: any) {
//     console.error(`Failed to create resume: ${error.message}`);
//     return { success: false, error: error.message };
//   }
// }

// export async function fetchResume(resumeId: string) {
//   try {
//     await connectToDB();

//     const resume = await Resume.findOne({ resumeId: resumeId })
//       .populate({
//         path: "experience",
//         model: Experience,
//       })
//       .populate({
//         path: "education",
//         model: Education,
//       })
//       .populate({
//         path: "skills",
//         model: Skill,
//       });

//     return JSON.stringify(resume);
//   } catch (error: any) {
//     throw new Error(`Failed to fetch resume: ${error.message}`);
//   }
// }

// export async function fetchUserResumes(userId: string) {
//   if (userId === "") {
//     return [];
//   }

//   try {
//     await connectToDB();

//     const resumes = await Resume.find({ userId: userId });

//     return JSON.stringify(resumes);
//   } catch (error: any) {
//     throw new Error(`Failed to fetch user resumes: ${error.message}`);
//   }
// }

// export async function checkResumeOwnership(userId: string, resumeId: string) {
//   if (userId === "") {
//     return false;
//   }

//   try {
//     await connectToDB();

//     const resume = await Resume.findOne({ resumeId: resumeId, userId: userId });

//     return resume ? true : false;
//   } catch (error: any) {
//     throw new Error(`Failed to check resume ownership: ${error.message}`);
//   }
// }

// export async function updateResume({
//   resumeId,
//   updates,
// }: {
//   resumeId: string;
//   updates: Partial<{
//     firstName: string;
//     lastName: string;
//     jobTitle: string;
//     address: string;
//     phone: string;
//     email: string;
//     summary: string;
//     themeColor: string;
//   }>;
// }) {
//   try {
//     await connectToDB();

//     const resume = await Resume.findOne({ resumeId: resumeId });

//     if (!resume) {
//       return { success: false, error: "Resume not found" };
//     }

//     Object.keys(updates).forEach((key) => {
//       const updateValue = updates[key as keyof typeof updates];

//       if (updateValue !== undefined) {
//         resume[key as keyof typeof updates] = updateValue;
//       }
//     });

//     resume.updatedAt = new Date();

//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error(`Failed to update resume: ${error.message}`);
//     return { success: false, error: error.message };
//   }
// }

// export async function addExperienceToResume(
//   resumeId: string,
//   experienceDataArray: any
// ) {
//   try {
//     const resume = await Resume.findOne({ resumeId: resumeId });

//     if (!resume) {
//       throw new Error("Resume not found");
//     }

//     const savedExperiences = await Promise.all(
//       experienceDataArray.map(async (experienceData: any) => {
//         if (experienceData._id) {
//           const existingExperience = await Experience.findById(
//             experienceData._id
//           );
//           if (existingExperience) {
//             return await Experience.findByIdAndUpdate(
//               experienceData._id,
//               experienceData,
//               { new: true }
//             );
//           }
//         }
//         const newExperience = new Experience(experienceData);
//         return await newExperience.save();
//       })
//     );

//     const experienceIds = savedExperiences.map((experience) => experience._id);
//     resume.experience = experienceIds;

//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating experience to resume: ", error);
//     return { success: false, error: error?.message };
//   }
// }

// export async function addEducationToResume(
//   resumeId: string,
//   educationDataArray: any
// ) {
//   try {
//     const resume = await Resume.findOne({ resumeId: resumeId });

//     if (!resume) {
//       throw new Error("Resume not found");
//     }

//     const savedEducation = await Promise.all(
//       educationDataArray.map(async (educationData: any) => {
//         if (educationData._id) {
//           const existingEducation = await Education.findById(educationData._id);
//           if (existingEducation) {
//             return await Education.findByIdAndUpdate(
//               educationData._id,
//               educationData,
//               { new: true }
//             );
//           }
//         }
//         const newEducation = new Education(educationData);
//         return await newEducation.save();
//       })
//     );

//     const educationIds = savedEducation.map((education) => education._id);
//     resume.education = educationIds;

//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating education to resume: ", error);
//     return { success: false, error: error?.message };
//   }
// }

// export async function addSkillToResume(
//   resumeId: string,
//   skillDataArray: any
// ) {
//   try {
//     const resume = await Resume.findOne({ resumeId: resumeId });

//     if (!resume) {
//       throw new Error("Resume not found");
//     }

//     const savedSkills = await Promise.all(
//       skillDataArray.map(async (skillData: any) => {
//         if (skillData._id) {
//           const existingSkill = await Skill.findById(skillData._id);
//           if (existingSkill) {
//             return await Skill.findByIdAndUpdate(skillData._id, skillData, {
//               new: true,
//             });
//           }
//         }
//         const newSkill = new Skill(skillData);
//         return await newSkill.save();
//       })
//     );

//     const skillIds = savedSkills.map((skill) => skill._id);
//     resume.skills = skillIds;

//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating skill to resume: ", error);
//     return { success: false, error: error?.message };
//   }
// }

// export async function deleteResume(resumeId: string, path: string) {
//   try {
//     await connectToDB();

//     await Resume.findOneAndDelete({ resumeId: resumeId });

//     revalidatePath(path);

//     return { success: true };
//   } catch (error: any) {
//     console.error(`Failed to delete resume: ${error.message}`);
//     return { success: false, error: error.message };
//   }
// }
// export async function addProjectsToResume(resumeId: string, projectDataArray: any) {
//   try {
//     const resume = await Resume.findOne({ resumeId: resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const savedProjects = await Promise.all(
//       projectDataArray.map(async (projectData: any) => {
//         if (projectData._id) {
//           const existing = await Project.findById(projectData._id);
//           if (existing) {
//             return await Project.findByIdAndUpdate(projectData._id, projectData, { new: true });
//           }
//         }
//         const newProject = new Project(projectData);
//         return await newProject.save();
//       })
//     );

//     const projectIds = savedProjects.map((p) => p._id);
//     resume.projects = projectIds;
//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating projects: ", error);
//     return { success: false, error: error.message };
//   }
// }
// export async function addInternshipsToResume(resumeId: string, internshipDataArray: any) {
//   try {
//     const resume = await Resume.findOne({ resumeId: resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const savedInternships = await Promise.all(
//       internshipDataArray.map(async (data: any) => {
//         if (data._id) {
//           const existing = await Internship.findById(data._id);
//           if (existing) {
//             return await Internship.findByIdAndUpdate(data._id, data, { new: true });
//           }
//         }
//         const newInternship = new Internship(data);
//         return await newInternship.save();
//       })
//     );

//     const internshipIds = savedInternships.map((i) => i._id);
//     resume.internships = internshipIds;
//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating internships: ", error);
//     return { success: false, error: error.message };
//   }
// }
// export async function addCertificatesToResume(resumeId: string, certificateDataArray: any) {
//   try {
//     const resume = await Resume.findOne({ resumeId: resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const savedCertificates = await Promise.all(
//       certificateDataArray.map(async (data: any) => {
//         if (data._id) {
//           const existing = await Certificate.findById(data._id);
//           if (existing) {
//             return await Certificate.findByIdAndUpdate(data._id, data, { new: true });
//           }
//         }
//         const newCertificate = new Certificate(data);
//         return await newCertificate.save();
//       })
//     );

//     const certificateIds = savedCertificates.map((c) => c._id);
//     resume.certificates = certificateIds;
//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating certificates: ", error);
//     return { success: false, error: error.message };
//   }
// }
// "use server";

// import { useUser } from "@clerk/nextjs";
// import Education from "../models/education.model";
// import Experience from "../models/experience.model";
// import Resume from "../models/resume.model";
// import Skill from "../models/skill.model";
// import Project from "../models/project.model";
// import Internship from "../models/internship.model";
// import Certificate from "../models/certificate.model";
// import Award from "../models/award.model";
// import Organization from "../models/organization.model";

// import { connectToDB } from "../mongoose";
// import { revalidatePath } from "next/cache";

// export async function createResume({
//   resumeId,
//   userId,
//   title,
// }: {
//   resumeId: string;
//   userId: string;
//   title: string;
// }) {
//   try {
//     await connectToDB();

//     const newResume = await Resume.create({
//       resumeId,
//       userId,
//       title,
//     });

//     return { success: true, data: JSON.stringify(newResume) };
//   } catch (error: any) {
//     console.error(`Failed to create resume: ${error.message}`);
//     return { success: false, error: error.message };
//   }
// }

// export async function fetchResume(resumeId: string) {
//   try {
//     await connectToDB();

//     const resume = await Resume.findOne({ resumeId: resumeId })
//       .populate({ path: "experience", model: Experience })
//       .populate({ path: "education", model: Education })
//       .populate({ path: "skills", model: Skill })
//       .populate({ path: "projects", model: Project })
//       .populate({ path: "internships", model: Internship })
//       .populate({ path: "certificates", model: Certificate })
//       .populate({ path: "awards", model: Award })
//       .populate({ path: "organizations", model: Organization });

//     return JSON.stringify(resume);
//   } catch (error: any) {
//     throw new Error(`Failed to fetch resume: ${error.message}`);
//   }
// }

// /* fetchUserResumes, checkResumeOwnership, updateResume same as before (keep your implementation) */
// /* ... (keep your existing functions for fetchUserResumes, checkResumeOwnership, updateResume, deleteResume) ... */

// /* Add / update functions to add projects, internships, certificates already present.
//    Add new ones for awards and organizations. */

// export async function addProjectsToResume(resumeId: string, projectDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId: resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const savedProjects = await Promise.all(
//       projectDataArray.map(async (projectData: any) => {
//         if (projectData._id) {
//           const existing = await Project.findById(projectData._id);
//           if (existing) {
//             return await Project.findByIdAndUpdate(projectData._id, projectData, { new: true });
//           }
//         }
//         const newProject = new Project(projectData);
//         return await newProject.save();
//       })
//     );

//     const projectIds = savedProjects.map((p) => p._id);
//     resume.projects = projectIds;
//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating projects: ", error);
//     return { success: false, error: error.message };
//   }
// }

// export async function addInternshipsToResume(resumeId: string, internshipDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId: resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const savedInternships = await Promise.all(
//       internshipDataArray.map(async (data: any) => {
//         if (data._id) {
//           const existing = await Internship.findById(data._id);
//           if (existing) {
//             return await Internship.findByIdAndUpdate(data._id, data, { new: true });
//           }
//         }
//         const newInternship = new Internship(data);
//         return await newInternship.save();
//       })
//     );

//     const internshipIds = savedInternships.map((i) => i._id);
//     resume.internships = internshipIds;
//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating internships: ", error);
//     return { success: false, error: error.message };
//   }
// }

// export async function addCertificatesToResume(resumeId: string, certificateDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId: resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const savedCertificates = await Promise.all(
//       certificateDataArray.map(async (data: any) => {
//         if (data._id) {
//           const existing = await Certificate.findById(data._id);
//           if (existing) {
//             return await Certificate.findByIdAndUpdate(data._id, data, { new: true });
//           }
//         }
//         const newCertificate = new Certificate(data);
//         return await newCertificate.save();
//       })
//     );

//     const certificateIds = savedCertificates.map((c) => c._id);
//     resume.certificates = certificateIds;
//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating certificates: ", error);
//     return { success: false, error: error.message };
//   }
// }

// export async function addAwardsToResume(resumeId: string, awardDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId: resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const savedAwards = await Promise.all(
//       awardDataArray.map(async (data: any) => {
//         if (data._id) {
//           const existing = await Award.findById(data._id);
//           if (existing) {
//             return await Award.findByIdAndUpdate(data._id, data, { new: true });
//           }
//         }
//         const newAward = new Award(data);
//         return await newAward.save();
//       })
//     );

//     const awardIds = savedAwards.map((a) => a._id);
//     resume.awards = awardIds;
//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating awards: ", error);
//     return { success: false, error: error.message };
//   }
// }

// export async function addOrganizationsToResume(resumeId: string, organizationDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId: resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const savedOrgs = await Promise.all(
//       organizationDataArray.map(async (data: any) => {
//         if (data._id) {
//           const existing = await Organization.findById(data._id);
//           if (existing) {
//             return await Organization.findByIdAndUpdate(data._id, data, { new: true });
//           }
//         }
//         const newOrg = new Organization(data);
//         return await newOrg.save();
//       })
//     );

//     const orgIds = savedOrgs.map((o) => o._id);
//     resume.organizations = orgIds;
//     const updatedResume = await resume.save();

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating organizations: ", error);
//     return { success: false, error: error.message };
//   }
// }
// export async function addEducationToResume(resumeId: string, educationDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const savedEducation = await Promise.all(
//       educationDataArray.map(async (data: any) => {
//         if (data._id) {
//           const existing = await Education.findById(data._id);
//           if (existing) {
//             return await Education.findByIdAndUpdate(data._id, data, { new: true });
//           }
//         }
//         const newEdu = new Education(data);
//         return await newEdu.save();
//       })
//     );

//     resume.education = savedEducation.map((e) => e._id);
//     const updatedResume = await resume.save();

//     // Revalidate cache if you use static rendering
//     revalidatePath(`/resume/${resumeId}`);

//     return { success: true, data: JSON.stringify(updatedResume) };
//   } catch (error: any) {
//     console.error("Error adding or updating education: ", error);
//     return { success: false, error: error.message };
//   }
// }


// /* keep your other exported functions (fetchUserResumes, checkResumeOwnership, updateResume, deleteResume) unchanged */
// // at the bottom of lib/actions/resume.actions.ts
// lib/actions/resume.actions.ts



// "use server";

// import { useUser } from "@clerk/nextjs";
// import Education from "../models/education.model";
// import Experience from "../models/experience.model";
// import Resume from "../models/resume.model";
// import Skill from "../models/skill.model";
// import Project from "../models/project.model";
// import Internship from "../models/internship.model";
// import Certificate from "../models/certificate.model";
// import Award from "../models/award.model";
// import Organization from "../models/organization.model";

// import { connectToDB } from "../mongoose";
// import { revalidatePath } from "next/cache";

// /* ---------------------------
//    Resume CRUD + helpers
//    --------------------------- */

// export async function createResume({
//   resumeId,
//   userId,
//   title,
// }: {
//   resumeId: string;
//   userId: string;
//   title: string;
// }) {
//   try {
//     await connectToDB();

//     const newResume = await Resume.create({
//       resumeId,
//       userId,
//       title,
//     });

//     return { success: true, data: JSON.stringify(newResume) };
//   } catch (error: any) {
//     console.error(`Failed to create resume: ${error?.message}`);
//     return { success: false, error: error?.message ?? String(error) };
//   }
// }

// export async function fetchResume(resumeId: string) {
//   try {
//     await connectToDB();

//     const resume = await Resume.findOne({ resumeId })
//       .populate({ path: "experience", model: Experience })
//       .populate({ path: "education", model: Education })
//       .populate({ path: "skills", model: Skill })
//       .populate({ path: "projects", model: Project })
//       .populate({ path: "internships", model: Internship })
//       .populate({ path: "certificates", model: Certificate })
//       .populate({ path: "awards", model: Award })
//       .populate({ path: "organizations", model: Organization });

//     return JSON.stringify(resume);
//   } catch (error: any) {
//     throw new Error(`Failed to fetch resume: ${error?.message ?? String(error)}`);
//   }
// }

// export async function fetchUserResumes(userId: string) {
//   if (!userId) return "[]";
//   try {
//     await connectToDB();
//     const resumes = await Resume.find({ userId });
//     return JSON.stringify(resumes);
//   } catch (error: any) {
//     throw new Error(`Failed to fetch user resumes: ${error?.message ?? String(error)}`);
//   }
// }

// export async function checkResumeOwnership(userId: string, resumeId: string) {
//   if (!userId) return false;
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId, userId });
//     return !!resume;
//   } catch (error: any) {
//     throw new Error(`Failed to check resume ownership: ${error?.message ?? String(error)}`);
//   }
// }

// export async function updateResume({
//   resumeId,
//   updates,
// }: {
//   resumeId: string;
//   updates: Partial<{
//     firstName: string;
//     lastName: string;
//     jobTitle: string;
//     address: string;
//     phone: string;
//     email: string;
//     summary: string;
//     themeColor: string;
//     themeFont: string;  // ✅ added
//     fontSize: string;   // ✅ added (optional)
//     title: string;
//   }>;
// }) {
//   try {
//     await connectToDB();

//     const resume = await Resume.findOne({ resumeId });
//     if (!resume) return { success: false, error: "Resume not found" };

//     Object.keys(updates).forEach((key) => {
//       const k = key as keyof typeof updates;
//       const val = updates[k];
//       if (val !== undefined) {
//         // @ts-ignore dynamic assign on mongoose doc
//         resume[k] = val;
//       }
//     });

//     resume.updatedAt = new Date();
//     const saved = await resume.save();
//     return { success: true, data: JSON.stringify(saved) };
//   } catch (error: any) {
//     console.error(`Failed to update resume: ${error?.message ?? String(error)}`);
//     return { success: false, error: error?.message ?? String(error) };
//   }
// }

// export async function deleteResume(resumeId: string, path: string) {
//   try {
//     await connectToDB();
//     await Resume.findOneAndDelete({ resumeId });
//     revalidatePath(path);
//     return { success: true };
//   } catch (error: any) {
//     console.error(`Failed to delete resume: ${error?.message ?? String(error)}`);
//     return { success: false, error: error?.message ?? String(error) };
//   }
// }

// /* ---------------------------
//    Add/Update sections
//    --------------------------- */

// export async function addExperienceToResume(resumeId: string, experienceDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const saved = await Promise.all(
//       experienceDataArray.map(async (d: any) => {
//         if (d._id) {
//           const exists = await Experience.findById(d._id);
//           if (exists) return await Experience.findByIdAndUpdate(d._id, d, { new: true });
//         }
//         const doc = new Experience(d);
//         return await doc.save();
//       })
//     );

//     resume.experience = saved.map((s) => s._id);
//     const updated = await resume.save();
//     return { success: true, data: JSON.stringify(updated) };
//   } catch (error: any) {
//     console.error("Error adding/updating experience:", error);
//     return { success: false, error: error?.message ?? String(error) };
//   }
// }

// export async function addEducationToResume(resumeId: string, educationDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const saved = await Promise.all(
//       educationDataArray.map(async (d: any) => {
//         if (d._id) {
//           const exists = await Education.findById(d._id);
//           if (exists) return await Education.findByIdAndUpdate(d._id, d, { new: true });
//         }
//         const doc = new Education(d);
//         return await doc.save();
//       })
//     );

//     resume.education = saved.map((s) => s._id);
//     const updated = await resume.save();
//     return { success: true, data: JSON.stringify(updated) };
//   } catch (error: any) {
//     console.error("Error adding/updating education:", error);
//     return { success: false, error: error?.message ?? String(error) };
//   }
// }

// export async function addSkillToResume(resumeId: string, skillDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const saved = await Promise.all(
//       skillDataArray.map(async (d: any) => {
//         if (d._id) {
//           const exists = await Skill.findById(d._id);
//           if (exists) return await Skill.findByIdAndUpdate(d._id, d, { new: true });
//         }
//         const doc = new Skill(d);
//         return await doc.save();
//       })
//     );

//     resume.skills = saved.map((s) => s._id);
//     const updated = await resume.save();
//     return { success: true, data: JSON.stringify(updated) };
//   } catch (error: any) {
//     console.error("Error adding/updating skills:", error);
//     return { success: false, error: error?.message ?? String(error) };
//   }
// }

// export async function addProjectsToResume(resumeId: string, projectDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const saved = await Promise.all(
//       projectDataArray.map(async (d: any) => {
//         if (d._id) {
//           const exists = await Project.findById(d._id);
//           if (exists) return await Project.findByIdAndUpdate(d._id, d, { new: true });
//         }
//         const doc = new Project(d);
//         return await doc.save();
//       })
//     );

//     resume.projects = saved.map((s) => s._id);
//     const updated = await resume.save();
//     return { success: true, data: JSON.stringify(updated) };
//   } catch (error: any) {
//     console.error("Error adding/updating projects:", error);
//     return { success: false, error: error?.message ?? String(error) };
//   }
// }

// export async function addInternshipsToResume(resumeId: string, internshipDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const saved = await Promise.all(
//       internshipDataArray.map(async (d: any) => {
//         if (d._id) {
//           const exists = await Internship.findById(d._id);
//           if (exists) return await Internship.findByIdAndUpdate(d._id, d, { new: true });
//         }
//         const doc = new Internship(d);
//         return await doc.save();
//       })
//     );

//     resume.internships = saved.map((s) => s._id);
//     const updated = await resume.save();
//     return { success: true, data: JSON.stringify(updated) };
//   } catch (error: any) {
//     console.error("Error adding/updating internships:", error);
//     return { success: false, error: error?.message ?? String(error) };
//   }
// }

// export async function addCertificatesToResume(resumeId: string, certificateDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const saved = await Promise.all(
//       certificateDataArray.map(async (d: any) => {
//         if (d._id) {
//           const exists = await Certificate.findById(d._id);
//           if (exists) return await Certificate.findByIdAndUpdate(d._id, d, { new: true });
//         }
//         const doc = new Certificate(d);
//         return await doc.save();
//       })
//     );

//     resume.certificates = saved.map((s) => s._id);
//     const updated = await resume.save();
//     return { success: true, data: JSON.stringify(updated) };
//   } catch (error: any) {
//     console.error("Error adding/updating certificates:", error);
//     return { success: false, error: error?.message ?? String(error) };
//   }
// }

// export async function addAwardsToResume(resumeId: string, awardDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const saved = await Promise.all(
//       awardDataArray.map(async (d: any) => {
//         if (d._id) {
//           const exists = await Award.findById(d._id);
//           if (exists) return await Award.findByIdAndUpdate(d._id, d, { new: true });
//         }
//         const doc = new Award(d);
//         return await doc.save();
//       })
//     );

//     resume.awards = saved.map((s) => s._id);
//     const updated = await resume.save();
//     return { success: true, data: JSON.stringify(updated) };
//   } catch (error: any) {
//     console.error("Error adding/updating awards:", error);
//     return { success: false, error: error?.message ?? String(error) };
//   }
// }

// export async function addOrganizationsToResume(resumeId: string, organizationDataArray: any) {
//   try {
//     await connectToDB();
//     const resume = await Resume.findOne({ resumeId });
//     if (!resume) throw new Error("Resume not found");

//     const saved = await Promise.all(
//       organizationDataArray.map(async (d: any) => {
//         if (d._id) {
//           const exists = await Organization.findById(d._id);
//           if (exists) return await Organization.findByIdAndUpdate(d._id, d, { new: true });
//         }
//         const doc = new Organization(d);
//         return await doc.save();
//       })
//     );

//     resume.organizations = saved.map((s) => s._id);
//     const updated = await resume.save();
//     return { success: true, data: JSON.stringify(updated) };
//   } catch (error: any) {
//     console.error("Error adding/updating organizations:", error);
//     return { success: false, error: error?.message ?? String(error) };
//   }
// }





// lib/actions/gemini.actions.ts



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

// ✅ Gemini AI helpers (for summary / description generation)
import {
  generateAISectionDescription,
  generateSummary,
  generateEducationDescription,
  generateExperienceDescription,
} from "./gemini.actions";

/* ---------------------------
   Resume CRUD + helpers
--------------------------- */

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
    const newResume = await Resume.create({ resumeId, userId, title });
    return { success: true, data: JSON.stringify(newResume) };
  } catch (error: any) {
    console.error(`Failed to create resume: ${error?.message}`);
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
    throw new Error(`Failed to fetch resume: ${error?.message ?? String(error)}`);
  }
}

export async function fetchUserResumes(userId: string) {
  if (!userId) return "[]";
  try {
    await connectToDB();
    const resumes = await Resume.find({ userId });
    return JSON.stringify(resumes);
  } catch (error: any) {
    throw new Error(`Failed to fetch user resumes: ${error?.message ?? String(error)}`);
  }
}

export async function checkResumeOwnership(userId: string, resumeId: string) {
  if (!userId) return false;
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId, userId });
    return !!resume;
  } catch (error: any) {
    throw new Error(`Failed to check resume ownership: ${error?.message ?? String(error)}`);
  }
}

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
  }>;
}) {
  try {
    await connectToDB();

    const resume = await Resume.findOne({ resumeId });
    if (!resume) return { success: false, error: "Resume not found" };

    Object.keys(updates).forEach((key) => {
      const k = key as keyof typeof updates;
      const val = updates[k];
      if (val !== undefined) {
        // @ts-ignore dynamic assignment on mongoose doc
        resume[k] = val;
      }
    });

    resume.updatedAt = new Date();
    const saved = await resume.save();
    return { success: true, data: JSON.stringify(saved) };
  } catch (error: any) {
    console.error(`Failed to update resume: ${error?.message ?? String(error)}`);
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
    console.error(`Failed to delete resume: ${error?.message ?? String(error)}`);
    return { success: false, error: error?.message ?? String(error) };
  }
}

/* ---------------------------
   Section Add/Update Methods
--------------------------- */

export async function addExperienceToResume(resumeId: string, experienceDataArray: any) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await Promise.all(
      experienceDataArray.map(async (d: any) => {
        if (d._id) {
          const exists = await Experience.findById(d._id);
          if (exists) return await Experience.findByIdAndUpdate(d._id, d, { new: true });
        }
        return await new Experience(d).save();
      })
    );

    resume.experience = saved.map((s) => s._id);
    await resume.save();
    return { success: true, data: JSON.stringify(resume) };
  } catch (error: any) {
    console.error("Error adding/updating experience:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addEducationToResume(resumeId: string, educationDataArray: any) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await Promise.all(
      educationDataArray.map(async (d: any) => {
        if (d._id) {
          const exists = await Education.findById(d._id);
          if (exists) return await Education.findByIdAndUpdate(d._id, d, { new: true });
        }
        return await new Education(d).save();
      })
    );

    resume.education = saved.map((s) => s._id);
    await resume.save();
    return { success: true, data: JSON.stringify(resume) };
  } catch (error: any) {
    console.error("Error adding/updating education:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addSkillToResume(resumeId: string, skillDataArray: any) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await Promise.all(
      skillDataArray.map(async (d: any) => {
        if (d._id) {
          const exists = await Skill.findById(d._id);
          if (exists) return await Skill.findByIdAndUpdate(d._id, d, { new: true });
        }
        return await new Skill(d).save();
      })
    );

    resume.skills = saved.map((s) => s._id);
    await resume.save();
    return { success: true, data: JSON.stringify(resume) };
  } catch (error: any) {
    console.error("Error adding/updating skills:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addProjectsToResume(resumeId: string, projectDataArray: any) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await Promise.all(
      projectDataArray.map(async (d: any) => {
        if (d._id) {
          const exists = await Project.findById(d._id);
          if (exists) return await Project.findByIdAndUpdate(d._id, d, { new: true });
        }
        return await new Project(d).save();
      })
    );

    resume.projects = saved.map((s) => s._id);
    await resume.save();
    return { success: true, data: JSON.stringify(resume) };
  } catch (error: any) {
    console.error("Error adding/updating projects:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addInternshipsToResume(resumeId: string, internshipDataArray: any) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await Promise.all(
      internshipDataArray.map(async (d: any) => {
        if (d._id) {
          const exists = await Internship.findById(d._id);
          if (exists) return await Internship.findByIdAndUpdate(d._id, d, { new: true });
        }
        return await new Internship(d).save();
      })
    );

    resume.internships = saved.map((s) => s._id);
    await resume.save();
    return { success: true, data: JSON.stringify(resume) };
  } catch (error: any) {
    console.error("Error adding/updating internships:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addCertificatesToResume(resumeId: string, certificateDataArray: any) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await Promise.all(
      certificateDataArray.map(async (d: any) => {
        if (d._id) {
          const exists = await Certificate.findById(d._id);
          if (exists) return await Certificate.findByIdAndUpdate(d._id, d, { new: true });
        }
        return await new Certificate(d).save();
      })
    );

    resume.certificates = saved.map((s) => s._id);
    await resume.save();
    return { success: true, data: JSON.stringify(resume) };
  } catch (error: any) {
    console.error("Error adding/updating certificates:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addAwardsToResume(resumeId: string, awardDataArray: any) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await Promise.all(
      awardDataArray.map(async (d: any) => {
        if (d._id) {
          const exists = await Award.findById(d._id);
          if (exists) return await Award.findByIdAndUpdate(d._id, d, { new: true });
        }
        return await new Award(d).save();
      })
    );

    resume.awards = saved.map((s) => s._id);
    await resume.save();
    return { success: true, data: JSON.stringify(resume) };
  } catch (error: any) {
    console.error("Error adding/updating awards:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}

export async function addOrganizationsToResume(resumeId: string, organizationDataArray: any) {
  try {
    await connectToDB();
    const resume = await Resume.findOne({ resumeId });
    if (!resume) throw new Error("Resume not found");

    const saved = await Promise.all(
      organizationDataArray.map(async (d: any) => {
        if (d._id) {
          const exists = await Organization.findById(d._id);
          if (exists) return await Organization.findByIdAndUpdate(d._id, d, { new: true });
        }
        return await new Organization(d).save();
      })
    );

    resume.organizations = saved.map((s) => s._id);
    await resume.save();
    return { success: true, data: JSON.stringify(resume) };
  } catch (error: any) {
    console.error("Error adding/updating organizations:", error);
    return { success: false, error: error?.message ?? String(error) };
  }
}
