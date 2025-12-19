import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String, // local file path
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
