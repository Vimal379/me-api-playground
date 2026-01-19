// models/Work.js
import mongoose from "mongoose";

const WorkSchema = new mongoose.Schema({
  company: {
    type: String,
    required: true
  },
  role: String,
  duration: String,
  description: String

}, { timestamps: true });

const Work = mongoose.model("Work", WorkSchema);

export default Work;