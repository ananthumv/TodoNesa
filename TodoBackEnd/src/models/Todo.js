import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
   status: {
    type: String,
    enum: ["pending", "in-progress", "completed"],
    default: "pending",
    lowercase: true,  
    trim: true,
    },
  },
  {
    timestamps: true,
  }
);

/* 🔑 THIS IS THE PART YOU ASKED ABOUT */
todoSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_, ret) => {
    ret.id = ret._id;   // frontend will use `id`
    delete ret._id;     // hide Mongo `_id`
  },
});

export default mongoose.model("Todo", todoSchema);
