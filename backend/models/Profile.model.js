// models/Profile.js
import mongoose from "mongoose";

const ProfileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  education: String,

  skills: {
    type: [String],
    index: true
  },

  projects: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Project"
  }],

  work: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Work"
  }],

  links: {
    github: String,
    linkedin: String,
    portfolio: String
  }

}, { timestamps: true });

const Profile  =  mongoose.model("Profile", ProfileSchema);

export default Profile;
