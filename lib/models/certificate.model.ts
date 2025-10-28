import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema({
  certificateName: { type: String },
  organization: { type: String },
  year: { type: String },
  description: { type: String },
});

const Certificate = mongoose.models.Certificate || mongoose.model("Certificate", certificateSchema);

export default Certificate;
