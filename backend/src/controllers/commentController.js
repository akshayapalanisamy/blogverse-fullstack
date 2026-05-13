import Comment from "../models/Comment.js";
import Post from "../models/Post.js";

export const addComment = async (req, res) => {
  const { postId, text } = req.body;

  const post = await Post.findById(postId);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const comment = await Comment.create({
    text,
    post: postId,
    user: req.user._id
  });

  res.status(201).json(await comment.populate("user", "name"));
};

export const deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);

  if (!comment) return res.status(404).json({ message: "Comment not found" });

  if (comment.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "You can delete only your own comments" });
  }

  await comment.deleteOne();
  res.json({ message: "Comment deleted" });
};
