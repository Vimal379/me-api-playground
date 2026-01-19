import Project from "../models/Project.model.js";
import Profile from "../models/Profile.model.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * GET /projects
 * Optional query: ?skill=React
 */
export const getProjects = asyncHandler(async (req, res) => {
  const { skill } = req.query;

  const query = skill ? { skillsUsed: skill } : {};
  const projects = await Project.find(query);

  if (!projects || projects.length === 0) {
    throw new AppError("No projects found", 404);
  }

  res.status(200).json(projects);
});

/**
 * POST /projects
 * Create new project and attach to profile
 */
export const createProject = asyncHandler(async (req, res) => {
  const project = await Project.create(req.body);

  // Attach project to profile
  const profile = await Profile.findOneAndUpdate(
    {},
    { $push: { projects: project._id } },
    { new: true }
  );

  if (!profile) {
    throw new AppError("Profile not found", 404);
  }

  res.status(201).json(project);
});
