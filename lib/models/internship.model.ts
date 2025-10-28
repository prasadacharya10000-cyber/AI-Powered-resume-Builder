import mongoose from "mongoose";

const internshipSchema = new mongoose.Schema({
  role: { type: String },
  companyName: { type: String },
  city: { type: String },
  startDate: { type: String },
  endDate: { type: String },
  description: { type: String },
});

const Internship = mongoose.models.Internship || mongoose.model("Internship", internshipSchema);

export default Internship;
