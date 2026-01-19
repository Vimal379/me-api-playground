import mongoose from "mongoose";
// import dotenv from "dotenv";

import Profile from "../models/Profile.model.js";
import Project from "../models/Project.model.js";
import Work from "../models/Work.model.js";

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to DB");

    // Clean existing data
    await Profile.deleteMany();
    await Project.deleteMany();
    await Work.deleteMany();

    // ---------------- Projects ----------------
    const expenseTracker = await Project.create({
      title: "Expense Tracker",
      description: "React-based expense tracker with local storage and charts",
      skillsUsed: ["React", "JavaScript"],
      links: ["https://github.com/Vimal379"]
    });

    const gameWebsite = await Project.create({
      title: "Game Listing Website",
      description: "Game listing app using RAWG API with authentication",
      skillsUsed: ["React", "API Integration"],
      links: ["https://github.com/Vimal379"]
    });

    // ---------------- Work ----------------
    const internship = await Work.create({
      company: "LinuxWorld Informatics Pvt Ltd",
      role: "MERN Stack Intern",
      duration: "Summer 2025",
      description: "Worked on MERN stack projects under industry mentorship"
    });

    // ---------------- Profile ----------------
    await Profile.create({
      name: "Vimal Kumar",
      email: "vimalprajapat379@gmail.com",
      education: "MCA (Pursuing) – Poornima University",
      skills: [
        "JavaScript",
        "React",
        "Node.js",
        "MongoDB",
        "Java",
        "Python"
      ],
      projects: [expenseTracker._id, gameWebsite._id],
      work: [internship._id],
      links: {
        github: "https://github.com/Vimal379",
        linkedin: "https://www.linkedin.com/in/vimal-kumar-93b60a23b",
        portfolio: "https://vimal-portfolio.netlify.app"
      }
    });

    console.log("Real data seeded successfully");
    process.exit(0);

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedData();
