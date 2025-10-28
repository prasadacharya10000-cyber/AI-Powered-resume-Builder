import { z } from "zod";
import {
  EducationValidationSchema,
  ExperienceValidationSchema,
} from "./validations/resume";

export const personalDetailFields = [
  { name: "firstName", label: "First Name", type: "text", fullWidth: false },
  { name: "lastName", label: "Last Name", type: "text", fullWidth: false },
  { name: "jobTitle", label: "Job Title", type: "text", fullWidth: true },
  { name: "address", label: "Address", type: "text", fullWidth: true },
  { name: "phone", label: "Phone", type: "number", fullWidth: false },
  { name: "email", label: "Email", type: "email", fullWidth: false },
] as const;

type Experience = z.infer<
  typeof ExperienceValidationSchema
>["experience"][number];

interface ExperienceFields {
  name: keyof Experience;
  label: string;
  type: "text" | "date" | "richText";
  colSpan?: string;
}

export const experienceFields: ExperienceFields[] = [
  { name: "title", label: "Position Title", type: "text" },
  { name: "companyName", label: "Company Name", type: "text" },
  { name: "city", label: "City", type: "text" },
  { name: "state", label: "State", type: "text" },
  { name: "startDate", label: "Start Date", type: "date" },
  { name: "endDate", label: "End Date", type: "date" },
  {
    name: "workSummary",
    label: "Summary",
    type: "richText",
    colSpan: "col-span-2",
  },
];

type Education = z.infer<typeof EducationValidationSchema>["education"][number];

interface EducationField {
  name: keyof Education;
  label: string;
  type: "text" | "date" | "textarea";
  colSpan?: string;
}

// lib/fields.ts (updated educationFields)
export const educationFields: EducationField[] = [
  {
    name: "universityName",
    label: "Name of Institute",
    type: "text",
    colSpan: "col-span-2",
  },
  { name: "degree", label: "Degree", type: "text" },
  { name: "major", label: "Major / Branch", type: "text" }, // fixed label
  { name: "cgpa", label: "CGPA", type: "text" },
  { name: "usn", label: "USN / Roll No.", type: "text" }, // <-- added
  { name: "startDate", label: "Start Date", type: "date" },
  { name: "endDate", label: "End Date", type: "date" },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    colSpan: "col-span-2",
  },
];
// append to existing file or add these exports

export const projectFields = [
  { name: "title", label: "Project Title", type: "text" },
  { name: "link", label: "Project Link", type: "text" },
  { name: "startDate", label: "Start Date", type: "date" },
  { name: "endDate", label: "End Date", type: "date" },
  { name: "techStack", label: "Tech Stack", type: "text" },
  { name: "description", label: "Description", type: "textarea", colSpan: "col-span-2" },
];

export const internshipFields = [
  { name: "role", label: "Role", type: "text" },
  { name: "companyName", label: "Company Name", type: "text" },
  { name: "city", label: "City", type: "text" },
  { name: "startDate", label: "Start Date", type: "date" },
  { name: "endDate", label: "End Date", type: "date" },
  { name: "description", label: "Description", type: "textarea", colSpan: "col-span-2" },
];

export const certificateFields = [
  { name: "certificateName", label: "Certificate Name", type: "text" },
  { name: "organization", label: "Issuing Organization", type: "text" },
  { name: "year", label: "Year", type: "text" },
  { name: "description", label: "Description", type: "textarea", colSpan: "col-span-2" },
];

export const organizationFields = [
  { name: "organizationName", label: "Organization", type: "text" },
  { name: "role", label: "Role", type: "text" },
  { name: "startDate", label: "Start Date", type: "date" },
  { name: "endDate", label: "End Date", type: "date" },
  { name: "description", label: "Description", type: "textarea", colSpan: "col-span-2" },
];

export const awardFields = [
  { name: "title", label: "Award / Achievement", type: "text" },
  { name: "issuer", label: "Issuer", type: "text" },
  { name: "year", label: "Year", type: "text" },
  { name: "description", label: "Description", type: "textarea", colSpan: "col-span-2" },
];

export const availableFonts = [
  { label: "Inter (default)", value: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue'" },
  { label: "Roboto", value: "Roboto, system-ui, -apple-system, 'Segoe UI', sans-serif" },
  { label: "Lora (serif)", value: "Lora, Georgia, 'Times New Roman', serif" },
  { label: "Montserrat", value: "Montserrat, system-ui, -apple-system, 'Segoe UI', sans-serif" },
  { label: "Poppins", value: "Poppins, system-ui, -apple-system, 'Segoe UI', sans-serif" },
];

