import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 200,
    },
    author: {
      type: String,
      required: [true, "Author is required"],
      trim: true,
      maxlength: 120,
    },
    tags: {
      type: [String],
      default: [],
      set: (tags) =>
        Array.isArray(tags)
          ? tags.map((t) => t.trim().toLowerCase()).filter(Boolean)
          : [],
    },
    status: {
      type: String,
      enum: ["want_to_read", "reading", "completed"],
      default: "want_to_read",
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },
    coverColor: {
      type: String,
      default: "#6366f1",
    },
  },
  { timestamps: true }
);

bookSchema.index({ title: "text", author: "text", tags: "text" });

const Book = mongoose.model("Book", bookSchema);
export default Book;
