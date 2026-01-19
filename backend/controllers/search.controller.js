import Project from "../models/Project.model.js";
import asyncHandler from "../utils/asyncHandler.js";

export const searchProjects = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.status(200).json([]);
  }

  const projects = await Project.find({
    $text: { $search: q }
  });
  console.log(projects)
  res.status(200).json(projects);
});
