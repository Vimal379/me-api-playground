import Profile from "../models/Profile.model.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * GET /profile
 * Fetch candidate profile
 */
export const getProfile = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne()
    .populate("projects")
    .populate("work");

  if (!profile) {
    throw new AppError("Profile not found", 404);
  }

  res.status(200).json(profile);
});

/**
 * PUT /profile
 * Update profile details
 */
export const updateProfile = asyncHandler(async (req, res) => {
  const updatedProfile = await Profile.findOneAndUpdate(
    {},
    req.body,
    { new: true, runValidators: true }
  )
    .populate("projects")
    .populate("work");

  if (!updatedProfile) {
    throw new AppError("Profile not found", 404);
  }

  res.status(200).json(updatedProfile);
});
