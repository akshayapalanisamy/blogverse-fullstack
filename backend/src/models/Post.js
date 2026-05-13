import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 120
    },
    content: {
      type: String,
      required: [true, "Content is required"],
      minlength: 20
    },
    coverImage: {
      type: String,
      default: ""
    },
    tags: [{
      type: String,
      trim: true
    }],
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

const Post = mongoose.model("Post", postSchema);
export default Post;
