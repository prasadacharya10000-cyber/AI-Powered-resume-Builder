// import mongoose from "mongoose";
// import { themeColors } from "../utils";

// const resumeSchema = new mongoose.Schema({
//   resumeId: { type: String, required: true, unique: true },
//   userId: { type: String, required: true },
//   title: { type: String, required: true },
//   updatedAt: { type: Date, default: Date.now },
//   firstName: { type: String },
//   lastName: { type: String },
//   jobTitle: { type: String },
//   address: { type: String },
//   phone: { type: String },
//   email: { type: String },
//   summary: { type: String },
//   experience: [{ type: mongoose.Schema.Types.ObjectId, ref: "Experience" }],
//   education: [{ type: mongoose.Schema.Types.ObjectId, ref: "Education" }],
//   skills: [{ type: mongoose.Schema.Types.ObjectId, ref: "Skill" }],
//   projects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }],
//   internships: [{ type: mongoose.Schema.Types.ObjectId, ref: "Internship" }],
//   certificates: [{ type: mongoose.Schema.Types.ObjectId, ref: "Certificate" }],

//   themeColor: { type: String, default: themeColors[0] },
// });

// const Resume = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

// export default Resume;
// import mongoose from "mongoose";
// import { themeColors } from "../utils";

// const resumeSchema = new mongoose.Schema({
//   resumeId: { type: String, required: true, unique: true },
//   userId: { type: String, required: true },
//   title: { type: String, required: true },
//   updatedAt: { type: Date, default: Date.now },

//   firstName: { type: String },
//   lastName: { type: String },
//   jobTitle: { type: String },
//   address: { type: String },
//   phone: { type: String },
//   email: { type: String },
//   summary: { type: String },

//   experience: [{ type: mongoose.Schema.Types.ObjectId, ref: "Experience" }],
//   education: [{ type: mongoose.Schema.Types.ObjectId, ref: "Education" }],
//   skills: [{ type: mongoose.Schema.Types.ObjectId, ref: "Skill" }],
//   projects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }],
//   internships: [{ type: mongoose.Schema.Types.ObjectId, ref: "Internship" }],
//   certificates: [{ type: mongoose.Schema.Types.ObjectId, ref: "Certificate" }],
//   awards: [{ type: mongoose.Schema.Types.ObjectId, ref: "Award" }],
//   organizations: [{ type: mongoose.Schema.Types.ObjectId, ref: "Organization" }],

//   themeColor: { type: String, default: themeColors[0] },

//   // New font controls
//   themeFont: { type: String, default: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto" },
//   themeFontSize: { type: Number, default: 12 }, // base font size in px
// });

// const Resume = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

// export default Resume;
// // resume.model.ts (excerpt)
// import mongoose from "mongoose";
// import { themeColors } from "../utils";

// const resumeSchema = new mongoose.Schema({
//   resumeId: { type: String, required: true, unique: true },
//   userId: { type: String, required: true },
//   title: { type: String, required: true },
//   updatedAt: { type: Date, default: Date.now },

//   firstName: { type: String },
//   lastName: { type: String },
//   jobTitle: { type: String },
//   address: { type: String },
//   phone: { type: String },
//   email: { type: String },
//   summary: { type: String },

//   experience: [{ type: mongoose.Schema.Types.ObjectId, ref: "Experience" }],
//   education: [{ type: mongoose.Schema.Types.ObjectId, ref: "Education" }],
//   skills: [{ type: mongoose.Schema.Types.ObjectId, ref: "Skill" }],
//   projects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }],
//   internships: [{ type: mongoose.Schema.Types.ObjectId, ref: "Internship" }],
//   certificates: [{ type: mongoose.Schema.Types.ObjectId, ref: "Certificate" }],
//   awards: [{ type: mongoose.Schema.Types.ObjectId, ref: "Award" }],
//   organizations: [{ type: mongoose.Schema.Types.ObjectId, ref: "Organization" }],

//   themeColor: { type: String, default: themeColors[0] },

//   // ← new fields:
//   themeFont: { type: String, default: "Inter" },
//   themeFontSize: { type: String, default: "14px" },
// });

// const Resume = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

// export default Resume;

import mongoose from "mongoose";
import { themeColors } from "../utils";

const resumeSchema = new mongoose.Schema({
  resumeId: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  title: { type: String, required: true },
  updatedAt: { type: Date, default: Date.now },

  /* -------------------- Personal Details -------------------- */
  firstName: { type: String },
  lastName: { type: String },
  jobTitle: { type: String },
  address: { type: String },
  phone: { type: String },
  email: { type: String },
  summary: { type: String },

  /* -------------------- Resume Sections -------------------- */
  experience: [{ type: mongoose.Schema.Types.ObjectId, ref: "Experience" }],
  education: [{ type: mongoose.Schema.Types.ObjectId, ref: "Education" }],
  skills: [{ type: mongoose.Schema.Types.ObjectId, ref: "Skill" }],
  projects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }],
  internships: [{ type: mongoose.Schema.Types.ObjectId, ref: "Internship" }],
  certificates: [{ type: mongoose.Schema.Types.ObjectId, ref: "Certificate" }],
  awards: [{ type: mongoose.Schema.Types.ObjectId, ref: "Award" }],
  organizations: [{ type: mongoose.Schema.Types.ObjectId, ref: "Organization" }],

  /* -------------------- Theme Settings -------------------- */
  themeColor: { type: String, default: themeColors[0] },
  themeFont: { type: String, default: "Inter" },
  themeFontSize: { type: String, default: "14px" },

  /* -------------------- CGPA Verification (FIX) -------------------- */
  cgpa: { type: Number, default: null },              // verified CGPA value
  cgpaVerified: { type: Boolean, default: false },    // verification flag
  cgpaVerifiedIndex: { type: Number, default: null }, // which education entry it belongs to
});

const Resume =
  mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

export default Resume;
