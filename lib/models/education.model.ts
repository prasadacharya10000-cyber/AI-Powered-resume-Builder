// import mongoose from "mongoose";

// const educationSchema = new mongoose.Schema({
//   universityName: { type: String },
//   degree: { type: String },
//   major: { type: String },
//   startDate: { type: String },
//   endDate: { type: String },
//   description: { type: String },
// });

// const Education =
//   mongoose.models.Education || mongoose.model("Education", educationSchema);

// export default Education;

// lib/models/education.model.ts
import mongoose from "mongoose";

const educationSchema = new mongoose.Schema({
  universityName: { type: String },
  degree: { type: String },
  major: { type: String },
  startDate: { type: String },
  endDate: { type: String },
  description: { type: String },

  // NEW: persist CGPA and verification flags for each education entry
  cgpa: { type: String, default: "" },           // store as string to keep formatting
  cgpaVerified: { type: Boolean, default: false },
  usn: { type: String, default: "" }             // if you store USN per entry
});

const Education =
  mongoose.models.Education || mongoose.model("Education", educationSchema);

export default Education;
