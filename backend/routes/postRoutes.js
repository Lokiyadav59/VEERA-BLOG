
const express = require("express");
const Post = require("../models/Post");
const protect = require("../middlewares/authMiddleware");

const router = express.Router();

const categories = [
    "Technology",
    "Education",
    "Lifestyle",
    "Business",
    "Travel",
    "Personal",
    "Other"
];

// GET ALL BLOG POSTS
router.get("/", async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("author", "name")
            .populate("comments.user", "name")
            .sort({ createdAt: -1 });

        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch blogs",
            error: error.message
        });
    }
});

// CREATE BLOG POST
router.post("/", protect, async (req, res) => {
    try {
        const { title, category, content } = req.body;

        if (!title || !category || !content) {
            return res.status(400).json({
                message: "Please fill all blog fields"
            });
        }

        if (
            typeof title !== "string" ||
            typeof content !== "string"
        ) {
            return res.status(400).json({
                message: "Invalid title or content"
            });
        }

        if (
            !categories.includes(category) ||
            !title.trim() ||
            !content.trim()
        ) {
            return res.status(400).json({
                message: "Invalid blog details"
            });
        }

        const post = await Post.create({
            title: title.trim(),
            category,
            content: content.trim(),
            author: req.user._id
        });

        const savedPost = await post.populate("author", "name");

        res.status(201).json({
            message: "Blog published successfully!",
            post: savedPost
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to create blog",
            error: error.message
        });
    }
});

// ADD COMMENT
router.post("/:id/comments", protect, async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || typeof text !== "string" || !text.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty"
            });
        }

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        post.comments.push({
            user: req.user._id,
            text: text.trim()
        });

        await post.save();
        await post.populate("comments.user", "name");

        res.status(201).json({
            message: "Comment added successfully!",
            comments: post.comments
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to add comment",
            error: error.message
        });
    }
});

// DELETE OWN BLOG
router.delete("/:id", protect, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        if (
            post.author.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "You can delete only your own blog"
            });
        }

        await post.deleteOne();

        res.status(200).json({
            message: "Blog deleted successfully!"
        });
    } catch (error) {
        res.status(500).json({
            message: "Delete failed",
            error: error.message
        });
    }
});

module.exports = router;
