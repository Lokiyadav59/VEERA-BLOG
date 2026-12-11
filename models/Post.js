const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 120
    },

    category: {
        type: String,
        required: true,
        enum: [
            "Technology",
            "Education",
            "Lifestyle",
            "Business",
            "Travel",
            "Personal",
            "Other"
        ]
    },

    content: {
        type: String,
        required: true,
        maxlength: 10000
    },

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    comments: [
        {
            user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User"
            },
            text: {
                type: String,
                required: true
            },
            createdAt: {
                type: Date,
                default: Date.now
            }
        }
    ]

}, {
    timestamps: true
});

module.exports = mongoose.model("Post", postSchema);