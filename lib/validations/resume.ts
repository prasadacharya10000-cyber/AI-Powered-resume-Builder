// import * as z from "zod";
// import { stripHtml } from "../utils";

// export const name = z.string().trim().min(1, { message: "Name is required" });

// export const jobTitle = z
//   .string()
//   .trim()
//   .min(2, { message: "Job title must be at least 2 characters" })
//   .max(100);

// export const address = z
//   .string()
//   .trim()
//   .min(5, { message: "Address must be at least 5 characters" })
//   .max(200);

// export const phone = z
//   .string()
//   .trim()
//   .regex(/^\+?[0-9]\d{8,14}$/, {
//     message: "Phone number must be a valid number between 9-15 digits",
//   });

// export const email = z.string().email({ message: "Invalid email address" });

// export const summary = z
//   .string()
//   .min(10, { message: "Summary must be at least 10 characters" })
//   .max(1000);

// export const title = z
//   .string()
//   .min(3, { message: "Position title must be at least 3 characters" });

// export const companyName = z
//   .string()
//   .min(3, { message: "Company name must be at least 3 characters" });

// export const city = z.string().min(1, { message: "City is required" });
// export const state = z.string().min(1, { message: "State is required" });

// export const startDate = z
//   .string()
//   .min(1, { message: "Start date is required" });

// export const endDate = z.string().optional();

// export const descriptionSchema = z
//   .string()
//   .trim()
//   .min(10, { message: "Description must be at least 10 characters" })
//   .max(1500, { message: "Description too long" })
//   .refine(
//     (value) => {
//       const plainText = stripHtml(value);
//       return plainText.length > 0;
//     },
//     { message: "Description cannot be empty" }
//   );

// export const universityName = z
//   .string()
//   .min(3, { message: "University name must be at least 3 characters" });

// export const degree = z
//   .string()
//   .min(2, { message: "Degree must be at least 2 characters" });

// export const major = z
//   .string()
//   .min(3, { message: "Major must be at least 3 characters" });

// /* ✅ CGPA validator */
// export const cgpa = z
//   .string()
//   .optional()
//   .refine((v) => {
//     if (!v) return true;
//     if (!/^\d+(\.\d+)?$/.test(v)) return false;
//     const num = Number(v);
//     return num >= 0 && num <= 10;
//   }, "Enter a valid CGPA between 0 and 10");

// /* ✅ USN only for verification (optional for resume) */
// export const usn = z
//   .string()
//   .trim()
//   .max(50, { message: "USN too long" })
//   .optional();

// export const ResumeNameValidationSchema = z.object({
//   name,
// });

// export const PersonalDetailValidationSchema = z.object({
//   firstName: name,
//   lastName: name,
//   jobTitle,
//   address,
//   phone,
//   email,
// });

// export const SummaryValidationSchema = z.object({
//   summary,
// });

// export const ExperienceValidationSchema = z.object({
//   experience: z.array(
//     z
//       .object({
//         title,
//         companyName,
//         city,
//         state,
//         startDate,
//         endDate,
//         workSummary: descriptionSchema,
//       })
//       .refine(
//         (data) => {
//           if (data.endDate) {
//             const start = new Date(String(data.startDate));
//             const end = new Date(String(data.endDate));
//             return end >= start;
//           }
//           return true;
//         },
//         {
//           message: "End date must be after start date",
//           path: ["endDate"],
//         }
//       )
//   ),
// });

// /* ✅ Education schema with cgpa + usn (and date validation) */
// export const EducationValidationSchema = z.object({
//   education: z.array(
//     z
//       .object({
//         universityName,
//         degree,
//         major,
//         startDate,
//         endDate,
//         description: descriptionSchema,
//         cgpa,
//         usn,
//       })
//       .refine(
//         (data) => {
//           if (data.endDate) {
//             const start = new Date(String(data.startDate));
//             const end = new Date(String(data.endDate));
//             return end >= start;
//           }
//           return true;
//         },
//         {
//           message: "End date must be after start date",
//           path: ["endDate"],
//         }
//       )
//       .refine(
//         (data) => {
//           const hasCgpa =
//             data.cgpa !== undefined &&
//             data.cgpa !== null &&
//             String(data.cgpa).trim() !== "";
//           const hasUsn =
//             data.usn !== undefined &&
//             data.usn !== null &&
//             String(data.usn).trim() !== "";
//           // ✅ Require USN only if CGPA entered
//           return !hasCgpa || (hasCgpa && hasUsn);
//         },
//         {
//           message: "USN required if CGPA is provided",
//           path: ["usn"],
//         }
//       )
//   ),
// });

// export const SkillValidationSchema = z.object({
//   skills: z.array(
//     z.object({
//       name,
//       rating: z.number().min(1, { message: "Rating must be at least 1" }),
//     })
//   ),
// });
// lib/validations/resume.ts
import * as z from "zod";
import { stripHtml } from "../utils";

/* -------------------------------------------------------------------------- */
/* Basic reusable field validators                                            */
/* -------------------------------------------------------------------------- */

export const name = z.string().trim().min(1, { message: "Name is required" });

export const jobTitle = z
  .string()
  .trim()
  .min(2, { message: "Job title must be at least 2 characters" })
  .max(100);

export const address = z
  .string()
  .trim()
  .min(5, { message: "Address must be at least 5 characters" })
  .max(200);

export const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9]\d{8,14}$/, {
    message: "Phone number must be a valid number between 9–15 digits",
  });

export const email = z.string().email({ message: "Invalid email address" });

export const summary = z
  .string()
  .min(10, { message: "Summary must be at least 10 characters" })
  .max(1000);

export const title = z
  .string()
  .min(3, { message: "Position title must be at least 3 characters" });

export const companyName = z
  .string()
  .min(3, { message: "Company name must be at least 3 characters" });

export const city = z.string().min(1, { message: "City is required" });
export const state = z.string().min(1, { message: "State is required" });

export const startDate = z
  .string()
  .min(1, { message: "Start date is required" });

export const endDate = z.string().optional();

export const descriptionSchema = z
  .string()
  .trim()
  .min(10, { message: "Description must be at least 10 characters" })
  .max(1500, { message: "Description too long" })
  .refine(
    (value) => {
      const plainText = stripHtml(value);
      return plainText.length > 0;
    },
    { message: "Description cannot be empty" }
  );

export const universityName = z
  .string()
  .min(3, { message: "University name must be at least 3 characters" });

export const degree = z
  .string()
  .min(2, { message: "Degree must be at least 2 characters" });

export const major = z
  .string()
  .min(3, { message: "Major must be at least 3 characters" });

/* CGPA validator */
export const cgpa = z
  .string()
  .optional()
  .refine((v) => {
    if (!v) return true;
    if (!/^\d+(\.\d+)?$/.test(v)) return false;
    const num = Number(v);
    return num >= 0 && num <= 10;
  }, "Enter a valid CGPA between 0 and 10");

/* USN only for verification (optional for resume) */
export const usn = z
  .string()
  .trim()
  .max(50, { message: "USN too long" })
  .optional();

/* -------------------------------------------------------------------------- */
/* Top-level validation schemas                                               */
/* -------------------------------------------------------------------------- */

export const ResumeNameValidationSchema = z.object({
  name,
});

export const PersonalDetailValidationSchema = z.object({
  firstName: name,
  lastName: name,
  jobTitle,
  address,
  phone,
  email,
});

export const SummaryValidationSchema = z.object({
  summary,
});

/* Experience schema */
export const ExperienceValidationSchema = z.object({
  experience: z.array(
    z
      .object({
        title,
        companyName,
        city,
        state,
        startDate,
        endDate,
        workSummary: descriptionSchema,
      })
      .refine(
        (data) => {
          if (data.endDate) {
            const start = new Date(String(data.startDate));
            const end = new Date(String(data.endDate));
            return end >= start;
          }
          return true;
        },
        {
          message: "End date must be after start date",
          path: ["endDate"],
        }
      )
  ),
});

/* Education schema with CGPA + USN + date validation */
export const EducationValidationSchema = z.object({
  education: z.array(
    z
      .object({
        universityName,
        degree,
        major,
        startDate,
        endDate,
        description: descriptionSchema,
        cgpa,
        usn,
      })
      .refine(
        (data) => {
          if (data.endDate) {
            const start = new Date(String(data.startDate));
            const end = new Date(String(data.endDate));
            return end >= start;
          }
          return true;
        },
        {
          message: "End date must be after start date",
          path: ["endDate"],
        }
      )
      .refine(
        (data) => {
          const hasCgpa =
            data.cgpa && String(data.cgpa).trim() !== "";
          const hasUsn =
            data.usn && String(data.usn).trim() !== "";
          return !hasCgpa || (hasCgpa && hasUsn);
        },
        {
          message: "USN required if CGPA is provided",
          path: ["usn"],
        }
      )
  ),
});

export const SkillValidationSchema = z.object({
  skills: z.array(
    z.object({
      name,
      rating: z.number().min(1, { message: "Rating must be at least 1" }),
    })
  ),
});

/* -------------------------------------------------------------------------- */
/* Extra sections: Projects, Internships, Certificates, Organizations, etc.   */
/* -------------------------------------------------------------------------- */

/* Projects */
export const ProjectsValidationSchema = z.object({
  projects: z.array(
    z
      .object({
        title: z.string().min(1, { message: "Project title is required" }),
        link: z
          .string()
          .url({ message: "Enter a valid project link" })
          .optional(),
        startDate: startDate.optional(),
        endDate: endDate.optional(),
        description: descriptionSchema.optional(),
        techStack: z.string().optional(),
      })
      .refine(
        (data) => {
          if (data.startDate && data.endDate) {
            const start = new Date(String(data.startDate));
            const end = new Date(String(data.endDate));
            return end >= start;
          }
          return true;
        },
        {
          message: "Project end date must be after start date",
          path: ["endDate"],
        }
      )
  ),
});

/* Internships */
export const InternshipsValidationSchema = z.object({
  internships: z.array(
    z
      .object({
        role: z.string().min(1, { message: "Role is required" }),
        companyName,
        city: city.optional(),
        startDate: startDate.optional(),
        endDate: endDate.optional(),
        description: descriptionSchema.optional(),
      })
      .refine(
        (data) => {
          if (data.startDate && data.endDate) {
            const start = new Date(String(data.startDate));
            const end = new Date(String(data.endDate));
            return end >= start;
          }
          return true;
        },
        {
          message: "Internship end date must be after start date",
          path: ["endDate"],
        }
      )
  ),
});

/* Certificates */
export const CertificatesValidationSchema = z.object({
  certificates: z.array(
    z.object({
      certificateName: z
        .string()
        .min(1, { message: "Certificate name is required" }),
      organization: z.string().optional(),
      year: z
        .string()
        .regex(/^\d{4}$/, { message: "Enter a valid year (YYYY)" })
        .optional(),
      description: descriptionSchema.optional(),
    })
  ),
});

/* Organizations */
export const OrganizationsValidationSchema = z.object({
  organizations: z.array(
    z
      .object({
        organizationName: z
          .string()
          .min(1, { message: "Organization name is required" }),
        role: z.string().optional(),
        startDate: startDate.optional(),
        endDate: endDate.optional(),
        description: descriptionSchema.optional(),
      })
      .refine(
        (data) => {
          if (data.startDate && data.endDate) {
            const start = new Date(String(data.startDate));
            const end = new Date(String(data.endDate));
            return end >= start;
          }
          return true;
        },
        {
          message: "Organization end date must be after start date",
          path: ["endDate"],
        }
      )
  ),
});

/* Courses */
export const CoursesValidationSchema = z.object({
  courses: z.array(
    z.object({
      courseName: z
        .string()
        .min(1, { message: "Course name is required" }),
      provider: z.string().optional(),
      year: z
        .string()
        .regex(/^\d{4}$/, { message: "Enter a valid year (YYYY)" })
        .optional(),
      description: descriptionSchema.optional(),
    })
  ),
});

/* Awards */
export const AwardsValidationSchema = z.object({
  awards: z.array(
    z.object({
      title: z.string().min(1, { message: "Award title is required" }),
      issuer: z.string().optional(),
      year: z
        .string()
        .regex(/^\d{4}$/, { message: "Enter a valid year (YYYY)" })
        .optional(),
      description: descriptionSchema.optional(),
    })
  ),
});

/* Languages */
export const LanguagesValidationSchema = z.object({
  languages: z.array(
    z.object({
      language: z.string().min(1, { message: "Language name required" }),
      proficiency: z
        .string()
        .optional()
        .refine((v) => (v ? v.length <= 50 : true), {
          message: "Proficiency too long",
        }),
    })
  ),
});

/* Interests */
export const InterestsValidationSchema = z.object({
  interests: z.array(z.string().min(1, { message: "Interest cannot be empty" })),
});

/* Optional combined schema */
export const ExtrasValidationSchema = z.object({
  certificates: CertificatesValidationSchema.shape.certificates.optional(),
  projects: ProjectsValidationSchema.shape.projects.optional(),
  internships: InternshipsValidationSchema.shape.internships.optional(),
  organizations: OrganizationsValidationSchema.shape.organizations.optional(),
  courses: CoursesValidationSchema.shape.courses.optional(),
  awards: AwardsValidationSchema.shape.awards.optional(),
  languages: LanguagesValidationSchema.shape.languages.optional(),
  interests: InterestsValidationSchema.shape.interests.optional(),
});
