import Profile from "../models/Profile.model.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getTopSkills = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne();

  if (!profile) {
    throw new AppError("Profile not found", 404);
  }

  res.status(200).json(profile.skills.slice(0, 5));
});
