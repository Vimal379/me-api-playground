// models/Project.js
import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,

  skillsUsed: {
    type: [String],
    index: true
  },

  links: [String]

}, { timestamps: true });

ProjectSchema.index({
  title: "text",
  description: "text"
});

const Project = mongoose.model("Project", ProjectSchema);

export default Project;
