import Work from "../models/Work.model.js";
import Profile from "../models/Profile.model.js";
import AppError from "../utils/AppError.js";
import asyncHandler from "../utils/asyncHandler.js";

/**
 * GET /work
 * Fetch all work experiences
 */
export const getWork = asyncHandler(async (req, res) => {
  const work = await Work.find();

  if (!work || work.length === 0) {
    throw new AppError("No work experience found", 404);
  }

  res.status(200).json(work);
});

/**
 * POST /work
 * Add new work experience and attach to profile
 */
export const createWork = asyncHandler(async (req, res) => {
  const work = await Work.create(req.body);

  const profile = await Profile.findOneAndUpdate(
    {},
    { $push: { work: work._id } },
    { new: true }
  );

  if (!profile) {
    throw new AppError("Profile not found", 404);
  }

  res.status(201).json(work);
});
