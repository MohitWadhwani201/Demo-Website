import Project from "../models/Project.js";
import { cropImage } from "../utils/imageCropper.js";

export const createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    if (!req.file) {
      const err = new Error("Image required");
      err.statusCode = 400;
      throw err;
    }

    const croppedImagePath = await cropImage(req.file.path);

    const project = await Project.create({
      name,
      description,
      image: croppedImagePath,
    });

    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
};

export const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    next(err);
  }
};
