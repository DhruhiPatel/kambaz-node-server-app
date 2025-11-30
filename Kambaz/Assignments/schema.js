import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    _id: String,
    course: { type: String, ref: "CourseModel" }, // FK to Course
    title: String,
    description: String,
    points: Number,
    due: Date,
    available: Date,
    until: Date
  },
  { collection: "assignments" }
);

export default assignmentSchema;
