import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  title: { type: String },
  link: { type: String },
  startDate: { type: String },
  endDate: { type: String },
  description: { type: String },
  techStack: { type: String },
});

const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);

export default Project;
