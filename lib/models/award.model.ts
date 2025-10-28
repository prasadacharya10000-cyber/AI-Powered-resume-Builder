import mongoose from "mongoose";

const awardSchema = new mongoose.Schema({
  title: { type: String },
  issuer: { type: String },
  year: { type: String },
  description: { type: String },
});

const Award = mongoose.models.Award || mongoose.model("Award", awardSchema);

export default Award;
