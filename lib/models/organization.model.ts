import mongoose from "mongoose";

const organizationSchema = new mongoose.Schema({
  organizationName: { type: String },
  role: { type: String },
  startDate: { type: String },
  endDate: { type: String },
  description: { type: String },
});

const Organization = mongoose.models.Organization || mongoose.model("Organization", organizationSchema);

export default Organization;
