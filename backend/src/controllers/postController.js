import Post from "../models/Post.js";
import Comment from "../models/Comment.js";

export const getPosts = async (req, res) => {
  const keyword = req.query.search
    ? {
        $or: [
          { title: { $regex: req.query.search, $options: "i" } },
          { content: { $regex: req.query.search, $options: "i" } },
          { tags: { $regex: req.query.search, $options: "i" } }
        ]
      }
    : {};

  const posts = await Post.find(keyword)
    .populate("author", "name email")
    .sort({ createdAt: -1 });

  res.json(posts);
};

export const getPostById = async (req, res) => {
  const post = await Post.findById(req.params.id).populate("author", "name email");

  if (!post) return res.status(404).json({ message: "Post not found" });

  const comments = await Comment.find({ post: post._id })
    .populate("user", "name")
    .sort({ createdAt: -1 });

  res.json({ post, comments });
};

export const createPost = async (req, res) => {
  const { title, content, coverImage, tags } = req.body;

  const post = await Post.create({
    title,
    content,
    coverImage,
    tags: tags || [],
    author: req.user._id
  });

  const populatedPost = await post.populate("author", "name email");
  res.status(201).json(populatedPost);
};

export const updatePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ message: "Post not found" });

  if (post.author.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "You can edit only your own posts" });
  }

  post.title = req.body.title ?? post.title;
  post.content = req.body.content ?? post.content;
  post.coverImage = req.body.coverImage ?? post.coverImage;
  post.tags = req.body.tags ?? post.tags;

  const updated = await post.save();
  res.json(await updated.populate("author", "name email"));
};

export const deletePost = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ message: "Post not found" });

  if (post.author.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "You can delete only your own posts" });
  }

  await Comment.deleteMany({ post: post._id });
  await post.deleteOne();

  res.json({ message: "Post and its comments deleted successfully" });
};
