import mongoose, { Schema } from "mongoose";

const articleSchema = new Schema({
    title: {
        type: String,
        required: true,
        maxlength: 100,
        trim: true
    },
    author: {
        type: String,
        required: true,
        maxlength: 20,
    },
    content: {
        type: String,
        required: true,
    },
    tags: {
        type: [String],
        default: [],
    },
    isPublished: {
        type: Boolean,
    }
}, { timestamps: true })

const Article = mongoose.model("Article", articleSchema)
export { Article }